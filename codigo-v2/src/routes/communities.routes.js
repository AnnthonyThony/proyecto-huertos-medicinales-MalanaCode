function registerCommunityRoutes(app, ctx) {
  with (ctx) {
  app.get('/api/comunidades/:id/backend-summary', requireAuth, wrap(async (req, res) => {
    const community = await prisma.community.findUnique({ where: { id: req.params.id }, select: { id: true, name: true, ownerId: true, _count: { select: { members: true, gardens: true } } } });
    if (!community) return res.status(404).json({ error: 'El recurso solicitado no existe o fue retirado.' });
    res.json({ community });
  }));
    app.get('/api/comunidades', requireAuth, wrap(async (req, res) => {
      const isAdm = req.user.role === 'ADMINISTRADOR';

      const owned = await prisma.community.findMany({
        where: { ownerId: req.user.id },
        include: {
          owner: { select: { id: true, name: true, email: true } },
          members: {
            where: { status: 'ACTIVO' },
            include: { user: { select: { id: true, name: true, email: true, level: true, role: true } } }
          },
          _count: { select: { gardens: true, members: true } }
        },
        orderBy: { createdAt: 'desc' }
      });

      const sharedMemberships = await prisma.communityMember.findMany({
        where: {
          userId: req.user.id,
          status: 'ACTIVO',
          community: { ownerId: { not: req.user.id } }
        },
        include: {
          community: {
            include: {
              owner: { select: { id: true, name: true, email: true } },
              members: {
                where: { status: 'ACTIVO' },
                include: { user: { select: { id: true, name: true, email: true, level: true, role: true } } }
              },
              _count: { select: { gardens: true, members: true } }
            }
          }
        },
        orderBy: { joinedAt: 'desc' }
      });

      const shared = sharedMemberships.map(sm => ({
        ...sm.community,
        myPermissions: sm.permissions,
        membershipStatus: sm.status,
        joinedAt: sm.joinedAt
      }));

      let all = undefined;
      if (isAdm) {
        all = await prisma.community.findMany({
          include: {
            owner: { select: { id: true, name: true, email: true } },
            members: {
              where: { status: 'ACTIVO' },
              include: { user: { select: { id: true, name: true, email: true, level: true, role: true } } }
            },
            _count: { select: { gardens: true, members: true } }
          },
          orderBy: { createdAt: 'desc' }
        });
      }

      const formatCommunity = c => ({
        ...c,
        leader: c.owner,
        leaderId: c.ownerId,
        isOwner: c.ownerId === req.user.id,
        canInvite: isAdm || c.ownerId === req.user.id
      });

      const formattedOwned = owned.map(formatCommunity);
      const formattedShared = shared.map(formatCommunity);
      const formattedAll = all ? all.map(formatCommunity) : undefined;
      const combined = isAdm ? formattedAll : [...formattedOwned, ...formattedShared];

      res.json({
        communities: combined,
        owned: formattedOwned,
        shared: formattedShared,
        all: formattedAll
      });
    }));


    app.post('/api/comunidades', requireAuth, wrap(async (req, res) => {
      const name = str(req.body.name, 'Nombre de comunidad', 100);
      const type = option(req.body.type, ['INDIVIDUAL', 'FAMILIAR', 'CONDOMINIO', 'BARRIAL'], 'Tipo');
      const phone = str(req.body.phone, 'Teléfono', 30, true);
      const description = str(req.body.description, 'Descripción', 400, true);

      const community = await prisma.$transaction(async (tx) => {
        const c = await tx.community.create({
          data: {
            name,
            type,
            phone,
            description: description || null,
            ownerId: req.user.id,
            members: {
              create: {
                userId: req.user.id,
                status: 'ACTIVO',
                permissions: ALL_PERMISSIONS
              }
            }
          },
          include: {
            owner: { select: { id: true, name: true, email: true } },
            members: { include: { user: { select: { id: true, name: true, email: true, level: true, role: true } } } },
            _count: { select: { gardens: true, members: true } }
          }
        });
        return c;
      });

      await logAudit({
        userId: req.user.id,
        communityId: community.id,
        action: 'COMMUNITY_CREATED',
        entityType: 'COMMUNITY',
        entityId: community.id,
        details: { name, type },
        req
      });

      res.status(201).json({
        community: {
          ...community,
          leader: community.owner,
          leaderId: community.ownerId,
          isOwner: true,
          canInvite: true
        }
      });
    }));


    app.patch('/api/comunidades/:id', requireAuth, wrap(async (req, res) => {
      const access = await resolveCommunityAccess(req.params.id, req.user);
      if (!access.isOwner && !access.isAdmin) {
        fail(403, 'Solo el propietario de la comunidad o el administrador pueden editarla.');
      }
      const data = {};
      if (req.body.name !== undefined) data.name = str(req.body.name, 'Nombre de comunidad', 100);
      if (req.body.type !== undefined) data.type = option(req.body.type, ['INDIVIDUAL', 'FAMILIAR', 'CONDOMINIO', 'BARRIAL'], 'Tipo');
      if (req.body.phone !== undefined) data.phone = str(req.body.phone, 'Teléfono', 30, true);
      if (req.body.description !== undefined) data.description = str(req.body.description, 'Descripción', 400, true) || null;

      const updated = await prisma.community.update({
        where: { id: access.community.id },
        data
      });

      await logAudit({
        userId: req.user.id,
        communityId: access.community.id,
        action: 'COMMUNITY_UPDATED',
        entityType: 'COMMUNITY',
        entityId: access.community.id,
        details: data,
        req
      });

      res.json({ community: updated });
    }));


    app.delete('/api/comunidades/:id', requireAuth, wrap(async (req, res) => {
      const access = await resolveCommunityAccess(req.params.id, req.user);
      if (!access.isOwner && !access.isAdmin) {
        fail(403, 'Solo el propietario de la comunidad o el administrador pueden eliminarla.');
      }

      await prisma.community.delete({ where: { id: access.community.id } });

      await logAudit({
        userId: req.user.id,
        communityId: access.community.id,
        action: 'COMMUNITY_DELETED',
        entityType: 'COMMUNITY',
        entityId: access.community.id,
        details: { name: access.community.name },
        req
      });

      res.json({ ok: true, message: 'Comunidad eliminada correctamente.' });
    }));

    // Invitaciones a comunidades

    app.post('/api/comunidades/:id/invitaciones', requireAuth, wrap(async (req, res) => {
      const access = await resolveCommunityAccess(req.params.id, req.user);
      if (!access.isOwner && !access.isAdmin) {
        fail(403, 'Solo el propietario de la comunidad o el administrador pueden enviar invitaciones.');
      }

      const invitedEmail = emailNormalize(req.body.email);
      if (!/^\S+@\S+\.\S+$/.test(invitedEmail)) {
        fail(400, 'Introduce un correo electrónico válido.');
      }

      let permissions = [];
      if (req.body.preset && PRESET_PROFILES[req.body.preset]) {
        permissions = [...PRESET_PROFILES[req.body.preset].permissions];
      } else if (Array.isArray(req.body.permissions)) {
        permissions = req.body.permissions.filter(p => ALL_PERMISSIONS.includes(p));
      }
      if (!permissions.length) {
        permissions = [...PRESET_PROFILES.READ_ONLY.permissions];
      }

      const existingUser = await prisma.user.findUnique({ where: { email: invitedEmail } });
      if (existingUser && existingUser.id === access.community.ownerId) {
        fail(400, 'No puedes invitar al propietario de la comunidad.');
      }

      if (existingUser) {
        const existingMember = await prisma.communityMember.findUnique({
          where: { userId_communityId: { userId: existingUser.id, communityId: access.community.id } }
        });
        if (existingMember && existingMember.status === 'ACTIVO') {
          fail(409, 'El usuario ya es integrante activo de esta comunidad.');
        }
      }

      const pendingInv = await prisma.communityInvitation.findFirst({
        where: {
          communityId: access.community.id,
          invitedEmail,
          status: 'PENDIENTE'
        }
      });
      if (pendingInv) {
        fail(409, 'Ya existe una invitación pendiente para este correo.');
      }

      const invitation = await prisma.communityInvitation.create({
        data: {
          communityId: access.community.id,
          senderId: req.user.id,
          invitedEmail,
          invitedUserId: existingUser?.id || null,
          permissions,
          status: 'PENDIENTE'
        },
        include: {
          community: { select: { id: true, name: true } },
          sender: { select: { id: true, name: true, email: true } },
          invitedUser: { select: { id: true, name: true, email: true } }
        }
      });

      await logAudit({
        userId: req.user.id,
        communityId: access.community.id,
        action: 'INVITATION_SENT',
        entityType: 'INVITATION',
        entityId: invitation.id,
        details: { invitedEmail, permissions, preset: req.body.preset || 'CUSTOM' },
        req
      });

      res.status(201).json({ invitation, message: 'Invitación enviada correctamente.' });
    }));


    app.get('/api/comunidades/:id/invitaciones', requireAuth, wrap(async (req, res) => {
      const access = await resolveCommunityAccess(req.params.id, req.user);
      if (!access.isOwner && !access.isAdmin) {
        fail(403, 'Solo el propietario o el administrador pueden ver las invitaciones.');
      }

      const invitations = await prisma.communityInvitation.findMany({
        where: { communityId: access.community.id },
        include: {
          sender: { select: { id: true, name: true, email: true } },
          invitedUser: { select: { id: true, name: true, email: true } }
        },
        orderBy: { createdAt: 'desc' }
      });

      res.json({ invitations });
    }));


    app.delete('/api/comunidades/:id/invitaciones/:invitationId', requireAuth, wrap(async (req, res) => {
      const access = await resolveCommunityAccess(req.params.id, req.user);
      if (!access.isOwner && !access.isAdmin) {
        fail(403, 'Solo el propietario o el administrador pueden cancelar invitaciones.');
      }

      const invitation = await prisma.communityInvitation.findUnique({
        where: { id: req.params.invitationId }
      });
      if (!invitation || invitation.communityId !== access.community.id) {
        fail(404, 'Invitación no encontrada.');
      }

      await prisma.communityInvitation.update({
        where: { id: invitation.id },
        data: { status: 'CANCELADA' }
      });

      await logAudit({
        userId: req.user.id,
        communityId: access.community.id,
        action: 'INVITATION_CANCELLED',
        entityType: 'INVITATION',
        entityId: invitation.id,
        details: { invitedEmail: invitation.invitedEmail },
        req
      });

      res.json({ ok: true, message: 'Invitación cancelada.' });
    }));


    app.get('/api/invitaciones/pendientes', requireAuth, wrap(async (req, res) => {
      const invitations = await prisma.communityInvitation.findMany({
        where: {
          status: 'PENDIENTE',
          OR: [
            { invitedUserId: req.user.id },
            { invitedEmail: req.user.email.toLowerCase() }
          ]
        },
        include: {
          community: {
            select: {
              id: true,
              name: true,
              type: true,
              owner: { select: { id: true, name: true, email: true } }
            }
          },
          sender: { select: { id: true, name: true, email: true } }
        },
        orderBy: { createdAt: 'desc' }
      });

      res.json({ invitations });
    }));


    app.patch('/api/invitaciones/:id/responder', requireAuth, wrap(async (req, res) => {
      const action = option(req.body.action, ['ACEPTAR', 'RECHAZAR'], 'Acción');
      const invitation = await prisma.communityInvitation.findUnique({
        where: { id: req.params.id },
        include: { community: true }
      });
      if (!invitation || invitation.status !== 'PENDIENTE') {
        fail(404, 'Invitación no encontrada o ya resuelta.');
      }

      const isRecipient = invitation.invitedUserId === req.user.id ||
                          invitation.invitedEmail.toLowerCase() === req.user.email.toLowerCase();
      if (!isRecipient && req.user.role !== 'ADMINISTRADOR') {
        fail(403, 'Esta invitación no fue enviada a tu cuenta.');
      }

      if (action === 'ACEPTAR') {
        await prisma.$transaction(async (tx) => {
          const updated = await tx.communityInvitation.updateMany({
            where: { id: invitation.id, status: 'PENDIENTE' },
            data: { status: 'ACEPTADA', respondedAt: new Date(), invitedUserId: req.user.id }
          });
          if (updated.count === 0) {
            fail(409, 'La invitación ya fue procesada o cancelada.');
          }
          await tx.communityMember.upsert({
            where: { userId_communityId: { userId: req.user.id, communityId: invitation.communityId } },
            create: {
              userId: req.user.id,
              communityId: invitation.communityId,
              status: 'ACTIVO',
              permissions: invitation.permissions
            },
            update: {
              status: 'ACTIVO',
              permissions: invitation.permissions
            }
          });
        });

        await logAudit({
          userId: req.user.id,
          communityId: invitation.communityId,
          action: 'INVITATION_ACCEPTED',
          entityType: 'INVITATION',
          entityId: invitation.id,
          details: { permissions: invitation.permissions },
          req
        });

        res.json({ ok: true, message: `Te has unido a ${invitation.community.name}.` });
      } else {
        const updated = await prisma.communityInvitation.updateMany({
          where: { id: invitation.id, status: 'PENDIENTE' },
          data: { status: 'RECHAZADA', respondedAt: new Date(), invitedUserId: req.user.id }
        });
        if (updated.count === 0) {
          fail(409, 'La invitación ya fue procesada o cancelada.');
        }

        await logAudit({
          userId: req.user.id,
          communityId: invitation.communityId,
          action: 'INVITATION_REJECTED',
          entityType: 'INVITATION',
          entityId: invitation.id,
          req
        });

        res.json({ ok: true, message: 'Invitación rechazada.' });
      }
    }));

    // Integrantes y permisos de la comunidad

    app.get('/api/comunidades/:id/miembros', requireAuth, wrap(async (req, res) => {
      const access = await resolveCommunityAccess(req.params.id, req.user, 'VIEW_MEMBERS');
      const members = await prisma.communityMember.findMany({
        where: { communityId: access.community.id, status: 'ACTIVO' },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              level: true,
              points: true,
              role: true,
              suspended: true
            }
          }
        },
        orderBy: { joinedAt: 'asc' }
      });

      res.json({
        members: members.map(m => ({
          id: m.id,
          userId: m.userId,
          name: m.user.name,
          email: m.user.email,
          level: m.user.level,
          points: m.user.points,
          role: m.user.role,
          suspended: m.user.suspended,
          isOwner: m.userId === access.community.ownerId,
          permissions: m.userId === access.community.ownerId ? ALL_PERMISSIONS : m.permissions,
          joinedAt: m.joinedAt
        })),
        canManage: access.isOwner || access.isAdmin
      });
    }));


    app.patch('/api/comunidades/:id/miembros/:memberId/permisos', requireAuth, wrap(async (req, res) => {
      const access = await resolveCommunityAccess(req.params.id, req.user);
      if (!access.isOwner && !access.isAdmin) {
        fail(403, 'Solo el propietario o el administrador pueden cambiar permisos.');
      }

      const member = await prisma.communityMember.findUnique({
        where: { id: req.params.memberId },
        include: { user: true }
      });
      if (!member || member.communityId !== access.community.id) {
        fail(404, 'Integrante no encontrado en esta comunidad.');
      }

      if (member.userId === access.community.ownerId) {
        fail(400, 'No se pueden restringir los permisos del propietario de la comunidad.');
      }

      let permissions = [];
      if (req.body.preset && PRESET_PROFILES[req.body.preset]) {
        permissions = [...PRESET_PROFILES[req.body.preset].permissions];
      } else if (Array.isArray(req.body.permissions)) {
        permissions = req.body.permissions.filter(p => ALL_PERMISSIONS.includes(p));
      }

      const updated = await prisma.communityMember.update({
        where: { id: member.id },
        data: { permissions }
      });

      await logAudit({
        userId: req.user.id,
        communityId: access.community.id,
        action: 'PERMISSIONS_UPDATED',
        entityType: 'MEMBER',
        entityId: member.id,
        details: { targetUserId: member.userId, permissions },
        req
      });

      res.json({ member: updated, message: 'Permisos actualizados correctamente.' });
    }));


    app.delete('/api/comunidades/:id/miembros/:memberId', requireAuth, wrap(async (req, res) => {
      const access = await resolveCommunityAccess(req.params.id, req.user);
      if (!access.isOwner && !access.isAdmin) {
        fail(403, 'Solo el propietario o el administrador pueden retirar integrantes.');
      }

      const member = await prisma.communityMember.findUnique({
        where: { id: req.params.memberId },
        include: { user: true }
      });
      if (!member || member.communityId !== access.community.id) {
        fail(404, 'Integrante no encontrado en esta comunidad.');
      }

      if (member.userId === access.community.ownerId) {
        fail(400, 'No se puede expulsar al propietario de la comunidad.');
      }

      await prisma.communityMember.delete({ where: { id: member.id } });

      await logAudit({
        userId: req.user.id,
        communityId: access.community.id,
        action: 'MEMBER_REMOVED',
        entityType: 'MEMBER',
        entityId: member.id,
        details: { targetUserId: member.userId, targetEmail: member.user?.email },
        req
      });

      res.json({ ok: true, message: 'Integrante retirado de la comunidad.' });
    }));

  }
}

module.exports = { registerCommunityRoutes };

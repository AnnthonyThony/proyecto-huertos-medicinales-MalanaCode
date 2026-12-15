function registerGamificationRoutes(app, ctx) {
  with (ctx) {
  app.get('/api/gamificacion/estado', requireAuth, wrap(async (req, res) => {
    const user = await prisma.user.findUnique({ where: { id: req.user.id }, select: { points: true, level: true } });
    res.json({ points: user.points, level: user.level });
  }));
    app.get('/api/ranking', wrap(async (req, res) => {
      if (req.query.status) {
        const st = option(req.query.status, ['PENDIENTE', 'ACTIVO', 'OBSERVADO'], 'Estado');
        where = { AND: [where, { status: st }] };
      }

      const gardens = await prisma.garden.findMany({
        where: { status: 'ACTIVO' },
        include: {
          community: { select: { id: true, name: true, type: true } },
          crops: { select: { id: true, activities: { where: { status: 'APROBADA' }, select: { pointsAwarded: true } } } }
        }
      });

      const ranking = gardens.map(g => {
        const pts = g.crops.reduce((s, c) => s + c.activities.reduce((a, x) => a + x.pointsAwarded, 0), 0);
        return {
          id: g.id,
          name: g.name,
          community: g.community.name,
          type: g.community.type,
          activeCrops: g.crops.length,
          approvedPoints: pts,
          score: rankingScore(pts, g.crops.length)
        };
      }).filter(g => g.activeCrops > 0)
        .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, 'es'))
        .map((g, i) => ({ ...g, position: i + 1 }));

      res.json({ ranking });
    }));

    // Resumen / Dashboard

    app.get('/api/dashboard', requireAuth, wrap(async (req, res) => {
      const isAdm = req.user.role === 'ADMINISTRADOR';
      const [communities, gardens, pending, approved, pendingInvitations] = await Promise.all([
        prisma.community.count({
          where: isAdm ? {} : {
            OR: [
              { ownerId: req.user.id },
              { members: { some: { userId: req.user.id, status: 'ACTIVO' } } }
            ]
          }
        }),
        prisma.garden.count({
          where: isAdm ? {} : {
            OR: [
              { community: { ownerId: req.user.id } },
              { community: { members: { some: { userId: req.user.id, status: 'ACTIVO' } } } }
            ]
          }
        }),
        prisma.activity.count({ where: { volunteerId: req.user.id, status: 'PENDIENTE' } }),
        prisma.activity.count({ where: { volunteerId: req.user.id, status: 'APROBADA' } }),
        prisma.communityInvitation.count({
          where: {
            status: 'PENDIENTE',
            OR: [
              { invitedUserId: req.user.id },
              { invitedEmail: req.user.email.toLowerCase() }
            ]
          }
        })
      ]);

      res.json({
        communities,
        gardens,
        pending,
        approved,
        pendingInvitations,
        points: req.user.points,
        level: req.user.level,
        role: req.user.role
      });
    }));

    // Panel y acciones de administración global

    app.get('/api/talentos/mis-talentos', requireAuth, wrap(async (req, res) => {
      const talents = await prisma.userTalent.findMany({
        where: { userId: req.user.id },
        include: { reviewedBy: { select: { id: true, name: true } } },
        orderBy: { createdAt: 'desc' }
      });
      res.json({ talents });
    }));


    app.post('/api/talentos', requireAuth, wrap(async (req, res) => {
      const name = str(req.body.name, 'Nombre del saber o talento', 120);
      const category = option(req.body.category, Object.keys(TALENT_CATEGORIES), 'Categoría');
      const description = str(req.body.description, 'Descripción del saber', 800);
      const experience = str(req.body.experience, 'Trayectoria o experiencia', 500);
      const evidenceUrl = req.body.evidenceUrl ? str(req.body.evidenceUrl, 'Enlace de evidencia', 300, true) : null;

      const talent = await prisma.userTalent.create({
        data: {
          userId: req.user.id,
          name,
          category,
          description,
          experience,
          evidenceUrl,
          status: 'PENDIENTE'
        }
      });

      await logAudit({
        userId: req.user.id,
        action: 'TALENT_DECLARED',
        entityType: 'TALENT',
        entityId: talent.id,
        details: { name, category },
        req
      });

      res.status(201).json({ talent });
    }));


    app.delete('/api/talentos/:id', requireAuth, wrap(async (req, res) => {
      const talent = await prisma.userTalent.findUnique({ where: { id: req.params.id } });
      if (!talent) fail(404, 'Talento no encontrado.');
      if (talent.userId !== req.user.id && req.user.role !== 'ADMINISTRADOR') {
        fail(403, 'No tienes permiso para eliminar este talento.');
      }
      await prisma.userTalent.delete({ where: { id: talent.id } });
      res.json({ message: 'Talento eliminado correctamente.' });
    }));


    app.get('/api/talentos/pendientes', requireAuth, wrap(async (req, res) => {
      const isMaestroOrAdmin = req.user.role === 'ADMINISTRADOR' || req.user.level === 'MAESTRO';
      if (!isMaestroOrAdmin) {
        fail(403, 'Solo administradores o usuarios con nivel Maestro pueden validar talentos.');
      }

      const talents = await prisma.userTalent.findMany({
        where: { status: 'PENDIENTE' },
        include: { user: { select: { id: true, name: true, email: true, points: true, level: true } } },
        orderBy: { createdAt: 'desc' }
      });
      res.json({ talents });
    }));


    app.patch('/api/talentos/:id/validar', requireAuth, wrap(async (req, res) => {
      const isMaestroOrAdmin = req.user.role === 'ADMINISTRADOR' || req.user.level === 'MAESTRO';
      if (!isMaestroOrAdmin) {
        fail(403, 'Solo administradores o usuarios con nivel Maestro pueden certificar talentos.');
      }

      const talent = await prisma.userTalent.findUnique({ where: { id: req.params.id }, include: { user: true } });
      if (!talent) fail(404, 'Talento no encontrado.');
      if (talent.userId === req.user.id && req.user.role !== 'ADMINISTRADOR') {
        fail(403, 'No puedes autovalidar tus propios talentos.');
      }

      const status = option(req.body.status, ['VALIDADO', 'RECHAZADO'], 'Estado');
      const reviewNote = str(req.body.reviewNote, 'Observación o criterio', 500, true);
      if (status === 'RECHAZADO' && !reviewNote) fail(400, 'El rechazo debe incluir una observación.');

      const updated = await prisma.$transaction(async (tx) => {
        const updatedCount = await tx.userTalent.updateMany({
          where: { id: talent.id, status: 'PENDIENTE' },
          data: {
            status,
            reviewNote,
            reviewedById: req.user.id,
            reviewedAt: new Date()
          }
        });

        if (updatedCount.count === 0) {
          fail(409, 'Este talento ya se encuentra validado o procesado.');
        }

        if (status === 'VALIDADO') {
          const bonusPoints = 25;
          const u = await tx.user.update({
            where: { id: talent.userId },
            data: { points: { increment: bonusPoints } }
          });
          await tx.user.update({
            where: { id: u.id },
            data: { level: levelForPoints(u.points) }
          });
        }

        return tx.userTalent.findUnique({ where: { id: talent.id } });
      });

      await logAudit({
        userId: req.user.id,
        action: status === 'VALIDADO' ? 'TALENT_CERTIFIED' : 'TALENT_REJECTED',
        entityType: 'TALENT',
        entityId: talent.id,
        details: { status, candidateId: talent.userId },
        req
      });

      res.json({ talent: updated });
    }));

    // --- RETOS Y MISIONES COMUNITARIAS ---

    app.get('/api/retos', requireAuth, wrap(async (req, res) => {
      const challenges = await prisma.challenge.findMany({
        where: { active: true },
        include: {
          userProgress: {
            where: { userId: req.user.id }
          }
        },
        orderBy: { createdAt: 'desc' }
      });

      const mapped = challenges.map(c => {
        const p = c.userProgress[0];
        return {
          id: c.id,
          title: c.title,
          description: c.description,
          category: c.category,
          targetType: c.targetType,
          targetCount: c.targetCount,
          pointsReward: c.pointsReward,
          startDate: c.startDate,
          endDate: c.endDate,
          progress: p ? p.progress : 0,
          completed: p ? p.completed : false,
          completedAt: p?.completedAt || null,
          rewardClaimed: p ? p.rewardClaimed : false,
          claimedAt: p?.claimedAt || null
        };
      });

      res.json({ challenges: mapped });
    }));


    app.post('/api/retos/:id/reclamar', requireAuth, wrap(async (req, res) => {
      const challenge = await prisma.challenge.findUnique({ where: { id: req.params.id } });
      if (!challenge) fail(404, 'Reto no encontrado.');

      const result = await prisma.$transaction(async (tx) => {
        const userChallenge = await tx.userChallenge.findUnique({
          where: { userId_challengeId: { userId: req.user.id, challengeId: challenge.id } }
        });

        if (!userChallenge || !userChallenge.completed) {
          fail(400, 'Aún no has completado los objetivos de este reto.');
        }
        if (userChallenge.rewardClaimed) {
          fail(409, 'Ya has reclamado la recompensa de este reto anteriormente.');
        }

        const claimRes = await tx.userChallenge.updateMany({
          where: { id: userChallenge.id, rewardClaimed: false, completed: true },
          data: {
            rewardClaimed: true,
            claimedAt: new Date()
          }
        });

        if (claimRes.count === 0) {
          fail(409, 'La recompensa ya fue reclamada.');
        }

        const user = await tx.user.update({
          where: { id: req.user.id },
          data: { points: { increment: challenge.pointsReward } }
        });

        await tx.user.update({
          where: { id: user.id },
          data: { level: levelForPoints(user.points) }
        });

        return { userChallenge: { ...userChallenge, rewardClaimed: true, claimedAt: new Date() }, pointsAwarded: challenge.pointsReward, newTotalPoints: user.points };
      });

      await logAudit({
        userId: req.user.id,
        action: 'CHALLENGE_REWARD_CLAIMED',
        entityType: 'CHALLENGE',
        entityId: challenge.id,
        details: { title: challenge.title, pointsAwarded: challenge.pointsReward },
        req
      });

      res.json(result);
    }));

  }
}

module.exports = { registerGamificationRoutes };

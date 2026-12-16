function registerActivityRoutes(app, ctx) {
  with (ctx) {
  app.get('/api/actividades/reglas', wrap(async (req, res) => res.json({ hoursWorked: { min: 0.25, max: 12 }, bonus: { pointsPerHour: 2, cap: 8 } })));
    app.post('/api/cultivos/:id/actividades', requireAuth, upload.single('photo'), wrap(async (req, res) => {
      try {
        const crop = await prisma.crop.findUnique({
          where: { id: req.params.id },
          include: { garden: true }
        });
        if (!crop) fail(404, 'Cultivo no encontrado.');

        const access = await resolveCommunityAccess(crop.garden.communityId, req.user, 'REGISTER_ACTIVITIES');

        if (req.file) {
          if (!access.permissions.includes('UPLOAD_EVIDENCE') && !access.isOwner && !access.isAdmin) {
            fail(403, 'No tienes permiso para subir evidencias fotográficas (UPLOAD_EVIDENCE).');
          }
          if (!checkImageSignature(req.file)) fail(400, 'El archivo no corresponde a una imagen JPG, PNG o WEBP válida.');
        } else {
          fail(400, 'Adjunta una fotografía en formato JPG, PNG o WEBP (máximo 5 MB).');
        }

        const task = option(req.body.task, TASKS, 'Tipo de actividad');
        const hoursWorked = req.body.hoursWorked === undefined || req.body.hoursWorked === '' ? null : number(req.body.hoursWorked, 0.25, 12, 'Horas trabajadas');
        const harvestPart = task === 'COSECHA' ? (req.body.harvestPart ? str(req.body.harvestPart, 'Parte cosechada', 80) : null) : null;
        const harvestQuantity = task === 'COSECHA' && req.body.harvestQuantity ? number(req.body.harvestQuantity, 0.01, 10000, 'Cantidad cosechada') : null;
        const harvestUnit = task === 'COSECHA' && req.body.harvestUnit ? option(req.body.harvestUnit, ['g', 'kg', 'lb', 'atados', 'unidades'], 'Unidad') : null;
        const irrigationType = task === 'RIEGO' ? (req.body.irrigationType ? option(req.body.irrigationType, VALID_IRRIGATION, 'Tipo de riego') : (crop.garden.irrigation || 'GOTEO')) : null;

        const moon = moonPhase();
        const optimal = evaluateLunar(task, moon.id, harvestPart);

        const activity = await prisma.activity.create({
          data: {
            cropId: crop.id,
            volunteerId: req.user.id,
            task,
            harvestPart,
            harvestQuantity,
            harvestUnit,
            irrigationType,
            note: str(req.body.note, 'Descripción', 600),
            imageName: req.file.filename,
            phase: moon.id,
            lunarOptimal: optimal,
            factor: optimal ? 1.25 : 1
            , hoursWorked
          }
        });

        await logAudit({
          userId: req.user.id,
          communityId: crop.garden.communityId,
          action: 'ACTIVITY_REGISTERED',
          entityType: 'ACTIVITY',
          entityId: activity.id,
          details: { task, cropId: crop.id },
          req
        });

        res.status(201).json({ activity });
      } catch (err) {
        if (req.file) fs.unlink(req.file.path, () => {});
        throw err;
      }
    }));


    app.get('/api/actividades', requireAuth, wrap(async (req, res) => {
      const where = req.user.role === 'ADMINISTRADOR' ? {} : {
        OR: [
          { volunteerId: req.user.id },
          { crop: { garden: { community: { ownerId: req.user.id } } } },
          { crop: { garden: { community: { members: { some: { userId: req.user.id, status: 'ACTIVO', permissions: { has: 'VIEW_LOGS' } } } } } } }
        ]
      };
      if (req.query.gardenId) where.AND = [...(where.AND || []), { crop: { gardenId: str(req.query.gardenId, 'Huerto', 60) } }];
      if (req.query.status) where.status = option(req.query.status, ['PENDIENTE', 'APROBADA', 'RECHAZADA'], 'Estado');
      if (req.query.pendingReview === 'true') {
        where.status = 'PENDIENTE';
        if (req.user.role !== 'ADMINISTRADOR') {
          where.AND = [
            ...(where.AND || []),
            { crop: { garden: { community: { ownerId: req.user.id } } } },
            { volunteerId: { not: req.user.id } }
          ];
        }
      }

      const activities = await prisma.activity.findMany({
        where,
        include: {
          volunteer: { select: { name: true, id: true } },
          crop: {
            include: {
              plant: { select: { commonName: true, scientific: true, imageUrl: true } },
              garden: { select: { id: true, name: true, community: { select: { id: true, ownerId: true } } } }
            }
          }
        },
        orderBy: { createdAt: 'desc' },
        take: 100
      });

      const mapped = activities.map(a => ({
        ...a,
        crop: {
          ...a.crop,
          garden: {
            ...a.crop.garden,
            community: {
              ...a.crop.garden.community,
              leaderId: a.crop.garden.community.ownerId
            }
          }
        }
      }));

      res.json({ activities: mapped });
    }));


    app.patch('/api/actividades/:id', requireAuth, wrap(async (req, res) => {
      const activity = await prisma.activity.findUnique({
        where: { id: req.params.id },
        include: { crop: { include: { garden: true } } }
      });
      if (!activity) fail(404, 'Actividad no encontrada.');
      if (activity.status !== 'PENDIENTE') fail(409, 'Solo se pueden editar actividades en estado pendiente.');

      const access = await resolveCommunityAccess(activity.crop.garden.communityId, req.user);
      const isAuthor = activity.volunteerId === req.user.id;
      const canEdit = isAuthor && (access.permissions.includes('EDIT_OWN_ACTIVITIES') || access.isOwner || access.isAdmin);
      if (!canEdit && !access.isAdmin) fail(403, 'No tienes permiso para modificar esta actividad.');

      const data = {};
      if (req.body.note) data.note = str(req.body.note, 'Descripción', 600);
      if (req.body.task) data.task = option(req.body.task, TASKS, 'Tipo de actividad');
      if (req.body.hoursWorked !== undefined) {
        data.hoursWorked = req.body.hoursWorked === '' || req.body.hoursWorked === null
          ? null
          : number(req.body.hoursWorked, 0.25, 12, 'Horas trabajadas');
      }

      const updated = await prisma.activity.update({ where: { id: activity.id }, data });
      res.json({ activity: updated });
    }));


    app.patch('/api/actividades/:id/validar-maestro', requireAuth, wrap(async (req, res) => {
      const current = await prisma.activity.findUnique({
        where: { id: req.params.id },
        include: { crop: { include: { garden: { include: { community: true } } } } }
      });
      if (!current) fail(404, 'Actividad no encontrada.');

      const isGlobalAdmin = req.user.role === 'ADMINISTRADOR';
      const isCommunityOwner = current.crop.garden.community.ownerId === req.user.id;

      if (!isGlobalAdmin && !isCommunityOwner) {
        fail(403, 'Solo el propietario de la comunidad o el administrador pueden validar evidencias.');
      }

      // Prevención estricta: un usuario no puede autovalidarse sus propias evidencias para inflar puntos
      if (!isGlobalAdmin && current.volunteerId === req.user.id) {
        fail(403, 'Por transparencia comunitaria, no puedes autovalidar tus propias evidencias.');
      }

      const status = option(req.body.status, ['APROBADA', 'RECHAZADA'], 'Estado');
      const reviewNote = str(req.body.reviewNote, 'Observación', 500, true);
      if (status === 'RECHAZADA' && !reviewNote) fail(400, 'El rechazo debe incluir una observación.');
      if (current.status !== 'PENDIENTE') fail(409, 'Esta evidencia ya fue revisada.');

      const activity = await prisma.$transaction(async (tx) => {
        const points = Number(process.env.POINTS_PER_ACTIVITY || 10) * current.factor + calcularBonoHoras(current.hoursWorked);
        const changed = await tx.activity.updateMany({
          where: { id: current.id, status: 'PENDIENTE' },
          data: {
            status,
            reviewNote,
            reviewedById: req.user.id,
            reviewedAt: new Date(),
            pointsAwarded: status === 'APROBADA' ? points : 0
          }
        });
        if (changed.count !== 1) fail(409, 'La evidencia ya fue procesada por otro usuario.');

        if (status === 'APROBADA') {
          const updatedUser = await tx.user.update({
            where: { id: current.volunteerId },
            data: { points: { increment: points } }
          });
          await tx.user.update({
            where: { id: updatedUser.id },
            data: { level: levelForPoints(updatedUser.points) }
          });
          const stage = current.task === 'COSECHA'
            ? 'COSECHA'
            : current.task === 'SIEMBRA'
              ? 'SIEMBRA'
              : ['RIEGO', 'CUIDADO', 'BANO_PLANTAS'].includes(current.task)
                ? 'CRECIMIENTO'
                : null;
          if (stage) await tx.crop.update({ where: { id: current.cropId }, data: { stage } });

          await incrementChallengeProgress(tx, current.volunteerId, 'ACTIVITIES_APPROVED', 1);
          if (current.task === 'RIEGO') {
            await incrementChallengeProgress(tx, current.volunteerId, 'IRRIGATION_LOGGED', 1);
          } else if (current.task === 'COSECHA') {
            await incrementChallengeProgress(tx, current.volunteerId, 'HARVEST_LOGGED', 1);
          }
        }

        return tx.activity.findUnique({ where: { id: current.id } });
      });

      await logAudit({
        userId: req.user.id,
        communityId: current.crop.garden.communityId,
        action: 'ACTIVITY_VALIDATED',
        entityType: 'ACTIVITY',
        entityId: activity.id,
        details: { status, pointsAwarded: activity.pointsAwarded, volunteerId: current.volunteerId },
        req
      });

      res.json({ activity });
    }));

    // Ranking comunitario justo
  }
}

module.exports = { registerActivityRoutes };

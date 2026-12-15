function registerGardenRoutes(app, ctx) {
  with (ctx) {
  app.get('/api/huertos/mapa', optionalAuth, wrap(async (req, res) => {
    const where = { status: req.query.status ? option(req.query.status, ['PENDIENTE', 'ACTIVO', 'OBSERVADO'], 'Estado') : 'ACTIVO' };
    if (req.query.province) where.province = str(req.query.province, 'Provincia', 80);
    if (req.query.soil) where.soil = str(req.query.soil, 'Suelo', 30);
    const gardens = await prisma.garden.findMany({ where, include: { community: { select: { name: true } }, _count: { select: { crops: { where: { active: true } } } } }, orderBy: { createdAt: 'desc' }, take: 200 });
    res.json({ gardens: gardens.map(g => ({ id: g.id, name: g.name, communityName: g.community.name, province: g.province, parish: g.parish, latitude: g.latitude, longitude: g.longitude, area: g.area, architecture: g.architecture, fence: g.fence, soil: g.soil, status: g.status, activeCropsCount: g._count.crops })) });
  }));
    app.get('/__legacy/api/huertos/mapa', optionalAuth, wrap(async (req, res) => {
      const where = { status: req.query.status ? option(req.query.status, ['PENDIENTE', 'ACTIVO', 'OBSERVADO'], 'Estado') : 'ACTIVO' };
      if (req.query.province) where.province = str(req.query.province, 'Provincia', 80);
      if (req.query.soil) where.soil = option(req.query.soil, SOILS, 'Suelo');
      const gardens = await prisma.garden.findMany({ where, include: { community: { select: { name: true } }, _count: { select: { crops: { where: { active: true } } } } }, orderBy: { createdAt: 'desc' }, take: 200 });
      res.json({ gardens: gardens.map(g => ({ id: g.id, name: g.name, communityName: g.community.name, province: g.province, parish: g.parish, latitude: g.latitude, longitude: g.longitude, area: g.area, architecture: g.architecture, fence: g.fence, soil: g.soil, status: g.status, activeCropsCount: g._count.crops })) });
    }));


    app.get('/api/huertos', optionalAuth, wrap(async (req, res) => {
      let where = { status: 'ACTIVO' };
      if (req.user) {
        if (req.user.role === 'ADMINISTRADOR') {
          where = {};
        } else {
          where = {
            OR: [
              { status: 'ACTIVO' },
              { community: { ownerId: req.user.id } },
              {
                community: {
                  members: {
                    some: {
                      userId: req.user.id,
                      status: 'ACTIVO',
                      permissions: { has: 'VIEW_GARDENS' }
                    }
                  }
                }
              }
            ]
          };
        }
      }

      if (req.query.status) {
        const st = option(req.query.status, ['PENDIENTE', 'ACTIVO', 'OBSERVADO'], 'Estado');
        where = { AND: [where, { status: st }] };
      }

      const gardens = await prisma.garden.findMany({
        where,
        include: {
          community: { select: { id: true, name: true, ownerId: true } },
          createdBy: { select: { id: true, name: true } },
          _count: { select: { crops: true } }
        },
        orderBy: { createdAt: 'desc' },
        take: 100
      });

      const mapped = gardens.map(g => ({
        ...g,
        community: {
          ...g.community,
          leaderId: g.community.ownerId
        }
      }));

      res.json({ gardens: mapped });
    }));


    app.post('/api/huertos', requireAuth, wrap(async (req, res) => {
      const communityId = str(req.body.communityId, 'Comunidad', 50);
      const access = await resolveCommunityAccess(communityId, req.user, 'CREATE_GARDENS');

      const area = number(req.body.area, 1, 400, 'Área');
      const latitude = number(req.body.latitude ?? -1.831239, -5.5, 2.1, 'Latitud aproximada de Ecuador');
      const longitude = number(req.body.longitude ?? -78.183406, -92.5, -74.5, 'Longitud aproximada de Ecuador');

      const rows = integer(req.body.rows ?? 3, 1, MAX_GARDEN_ROWS, 'Filas');
      const cols = integer(req.body.cols ?? 4, 1, MAX_GARDEN_COLS, 'Columnas');
      if (rows * cols > MAX_GARDEN_CELLS) {
        fail(400, `La cuadrícula (${rows} × ${cols} = ${rows * cols} casillas) supera el límite operativo de ${MAX_GARDEN_CELLS} parcelas por huerto.`);
      }

      const garden = await prisma.garden.create({
        data: {
          name: str(req.body.name, 'Nombre del huerto', 100),
          communityId: access.community.id,
          createdById: req.user.id,
          province: str(req.body.province, 'Provincia', 90),
          parish: str(req.body.parish, 'Parroquia', 90),
          latitude,
          longitude,
          area,
          orientation: option(req.body.orientation || 'NORTE', ['NORTE', 'SUR', 'ESTE', 'OESTE'], 'Orientación'),
          architecture: option(req.body.architecture || 'TIERRA', ['TIERRA', 'VERTICAL', 'COLGANTE', 'PISO'], 'Tipología'),
          fence: option(req.body.fence || 'NO', ['SI', 'NO'], 'Cerramiento'),
          soil: option(req.body.soil, SOILS, 'Suelo'),
          irrigation: option(req.body.irrigation || 'GOTEO', VALID_IRRIGATION, 'Riego'),
          fertilizer: option(req.body.fertilizer || 'COMPOST', ['COMPOST', 'HUMUS', 'ORGANICO', 'NINGUNO'], 'Abono'),
          rows,
          cols,
          description: str(req.body.description, 'Descripción', 400, true) || null
        }
      });

      await logAudit({
        userId: req.user.id,
        communityId: access.community.id,
        action: 'GARDEN_CREATED',
        entityType: 'GARDEN',
        entityId: garden.id,
        details: { name: garden.name },
        req
      });

      res.status(201).json({ garden });
    }));


    app.patch('/api/huertos/:id', requireAuth, wrap(async (req, res) => {
      const garden = await prisma.garden.findUnique({ where: { id: req.params.id }, include: { crops: { select: { cell: true } } } });
      if (!garden) fail(404, 'Huerto no encontrado.');
      const access = await resolveCommunityAccess(garden.communityId, req.user, 'EDIT_GARDENS');

      const data = {};
      if (req.body.name !== undefined) data.name = str(req.body.name, 'Nombre', 100);
      if (req.body.province !== undefined) data.province = str(req.body.province, 'Provincia', 90);
      if (req.body.parish !== undefined) data.parish = str(req.body.parish, 'Parroquia', 90);
      if (req.body.latitude !== undefined && req.body.latitude !== '') data.latitude = number(req.body.latitude, -5.5, 2.1, 'Latitud aproximada de Ecuador');
      if (req.body.longitude !== undefined && req.body.longitude !== '') data.longitude = number(req.body.longitude, -92.5, -74.5, 'Longitud aproximada de Ecuador');
      if (req.body.soil) data.soil = option(req.body.soil, SOILS, 'Suelo');
      if (req.body.area !== undefined && req.body.area !== '') data.area = number(req.body.area, 1, 400, 'Área');
      if (req.body.orientation) data.orientation = option(req.body.orientation, ['NORTE', 'SUR', 'ESTE', 'OESTE'], 'Orientación');
      if (req.body.architecture) data.architecture = option(req.body.architecture, ['TIERRA', 'VERTICAL', 'COLGANTE', 'PISO'], 'Tipología');
      if (req.body.fence) data.fence = option(req.body.fence, ['SI', 'NO'], 'Cerramiento');
      if (req.body.irrigation) data.irrigation = option(req.body.irrigation, VALID_IRRIGATION, 'Riego');
      if (req.body.fertilizer) data.fertilizer = option(req.body.fertilizer, ['COMPOST', 'HUMUS', 'ORGANICO', 'NINGUNO'], 'Abono');
      if (req.body.description !== undefined) data.description = str(req.body.description, 'Descripción', 400, true) || null;

      const nextRows = req.body.rows !== undefined && req.body.rows !== '' ? integer(req.body.rows, 1, MAX_GARDEN_ROWS, 'Filas') : garden.rows;
      const nextCols = req.body.cols !== undefined && req.body.cols !== '' ? integer(req.body.cols, 1, MAX_GARDEN_COLS, 'Columnas') : garden.cols;
      if (nextRows * nextCols > MAX_GARDEN_CELLS) {
        fail(400, `La cuadrícula (${nextRows} × ${nextCols} = ${nextRows * nextCols} casillas) supera el límite operativo de ${MAX_GARDEN_CELLS} parcelas por huerto.`);
      }
      if (nextRows !== garden.rows || nextCols !== garden.cols) {
        const affectedCells = [];
        for (const c of garden.crops) {
          const clean = c.cell.replace('-', '');
          const rIdx = clean.charCodeAt(0) - 64;
          const cIdx = Number(clean.slice(1));
          if (rIdx > nextRows || cIdx > nextCols) {
            affectedCells.push(clean);
          }
        }
        if (affectedCells.length) {
          fail(409, `No puedes reducir la cuadrícula porque hay cultivos activos fuera del nuevo rango (${affectedCells.join(', ')}).`);
        }
        data.rows = nextRows;
        data.cols = nextCols;
      }

      const updated = await prisma.garden.update({ where: { id: garden.id }, data });

      await logAudit({
        userId: req.user.id,
        communityId: garden.communityId,
        action: 'GARDEN_UPDATED',
        entityType: 'GARDEN',
        entityId: garden.id,
        details: data,
        req
      });

      res.json({ garden: updated });
    }));


    app.delete('/api/huertos/:id', requireAuth, wrap(async (req, res) => {
      const garden = await prisma.garden.findUnique({ where: { id: req.params.id } });
      if (!garden) fail(404, 'Huerto no encontrado.');
      const access = await resolveCommunityAccess(garden.communityId, req.user);
      if (!access.isOwner && !access.isAdmin) {
        fail(403, 'Solo el propietario de la comunidad o el administrador pueden eliminar el huerto.');
      }

      await prisma.garden.delete({ where: { id: garden.id } });

      await logAudit({
        userId: req.user.id,
        communityId: garden.communityId,
        action: 'GARDEN_DELETED',
        entityType: 'GARDEN',
        entityId: garden.id,
        details: { name: garden.name },
        req
      });

      res.json({ ok: true, message: 'Huerto eliminado correctamente.' });
    }));


    app.patch('/api/huertos/:id/validar-msp', requireAuth, wrap(async (req, res) => {
      requireAdmin(req);
      const status = option(req.body.status, ['ACTIVO', 'OBSERVADO'], 'Estado');
      const observations = str(req.body.observations, 'Observaciones', 500, true);
      if (status === 'OBSERVADO' && !observations) fail(400, 'Para observar un huerto escribe el motivo.');
      const garden = await prisma.garden.update({
        where: { id: req.params.id },
        data: { status, observations, validatedAt: status === 'ACTIVO' ? new Date() : null }
      });
      await logAudit({ userId: req.user.id, action: 'GARDEN_VALIDATED_MSP', entityType: 'GARDEN', entityId: garden.id, details: { status, observations }, req });
      res.json({ garden });
    }));


    app.get('/api/huertos/:id/virtual-grid', optionalAuth, wrap(async (req, res) => {
      const baseGarden = await prisma.garden.findUnique({
        where: { id: req.params.id },
        include: {
          community: {
            include: {
              owner: { select: { id: true, name: true, email: true } },
              members: {
                where: { status: 'ACTIVO' },
                select: { userId: true, permissions: true }
              }
            }
          }
        }
      });
      if (!baseGarden) fail(404, 'Huerto no encontrado.');

      const user = req.user;
      const isAdm = Boolean(user && user.role === 'ADMINISTRADOR');
      const isOwner = Boolean(user && baseGarden.community.ownerId === user.id);
      const member = user ? baseGarden.community.members.find(m => m.userId === user.id) : null;
      const isMember = Boolean(isOwner || member);
      const userPerms = isOwner || isAdm ? ALL_PERMISSIONS : (member?.permissions || []);

      if (baseGarden.status !== 'ACTIVO' && !isMember && !isAdm) {
        fail(403, 'Este huerto todavía no está disponible públicamente.');
      }

      const canManageCrops = isAdm || isOwner || userPerms.includes('MANAGE_CROPS');
      const canRegisterActivity = isAdm || isOwner || userPerms.includes('REGISTER_ACTIVITIES');
      const canUploadEvidence = isAdm || isOwner || userPerms.includes('UPLOAD_EVIDENCE');
      const canEditGarden = isAdm || isOwner || userPerms.includes('EDIT_GARDENS');
      const canViewLogs = isAdm || isOwner || userPerms.includes('VIEW_LOGS');
      const canViewStats = isAdm || isOwner || userPerms.includes('VIEW_STATS');

      const garden = await prisma.garden.findUnique({
        where: { id: req.params.id },
        include: {
          community: {
            include: {
              owner: { select: { id: true, name: true, email: true } }
            }
          },
          crops: {
            where: { active: true },
            include: {
              plant: { include: { soils: true } },
              activities: {
                where: canViewLogs ? {} : { status: 'APROBADA' },
                include: { volunteer: { select: { id: true, name: true } } },
                orderBy: { createdAt: 'desc' },
                take: 20
              }
            },
            orderBy: { cell: 'asc' }
          },
          _count: { select: { crops: { where: { active: true } } } }
        }
      });
      const archivedCropsCount = await prisma.crop.count({ where: { gardenId: garden.id, active: false } });

      res.json({
        garden: {
          ...garden,
          community: {
            ...garden.community,
            leader: garden.community.owner,
            leaderId: garden.community.ownerId
          }
        },
        canEdit: canManageCrops,
        canManageCrops,
        canRegisterActivity,
        canUploadEvidence,
        canEditGarden,
        canViewLogs,
        canViewStats,
        isOwner,
        isMember,
        userPermissions: userPerms,
        archivedCropsCount,
        soilRecommendations: garden.soil === 'MARGOSO' ? ['Mantener drenaje y materia orgánica.'] : []
      });
    }));


    app.get('/api/huertos/:id/estadisticas', optionalAuth, wrap(async (req, res) => {
      const garden = await prisma.garden.findUnique({
        where: { id: req.params.id },
        include: {
          community: {
            include: {
              members: { where: { status: 'ACTIVO' }, select: { userId: true, permissions: true } }
            }
          },
          crops: {
            include: {
              plant: { select: { thermal: true, commonName: true } },
              activities: {
                include: { volunteer: { select: { id: true, name: true } } }
              }
            }
          }
        }
      });
      if (!garden) fail(404, 'Huerto no encontrado.');

      const user = req.user;
      const isAdm = Boolean(user && user.role === 'ADMINISTRADOR');
      const isOwner = Boolean(user && garden.community.ownerId === user.id);
      const member = user ? garden.community.members.find(m => m.userId === user.id) : null;
      const perms = isOwner || isAdm ? ALL_PERMISSIONS : (member?.permissions || []);

      if (garden.status !== 'ACTIVO' && !isOwner && !isAdm && !member) {
        fail(403, 'No tienes acceso a este huerto.');
      }
      if (user && member && !isOwner && !isAdm && !perms.includes('VIEW_STATS')) {
        fail(403, 'Permiso denegado: se requiere VIEW_STATS.');
      }

      const totalCells = garden.rows * garden.cols;
      const occupiedCells = garden.crops.length;
      const freeCells = Math.max(0, totalCells - occupiedCells);
      const stages = { PREPARACION: 0, SIEMBRA: 0, CRECIMIENTO: 0, COSECHA: 0 };
      const thermal = { CALIENTE: 0, FRIA: 0 };
      const activitiesByStatus = { PENDIENTE: 0, APROBADA: 0, RECHAZADA: 0 };
      const activitiesByTask = { PREPARACION: 0, SIEMBRA: 0, RIEGO: 0, CUIDADO: 0, COSECHA: 0 };
      let lunarOptimalCount = 0;
      let totalActivities = 0;
      let totalApprovedPoints = 0;
      const contributorMap = new Map();

      for (const c of garden.crops) {
        if (stages[c.stage] !== undefined) stages[c.stage]++;
        if (thermal[c.plant.thermal] !== undefined) thermal[c.plant.thermal]++;
        for (const a of c.activities) {
          totalActivities++;
          if (activitiesByStatus[a.status] !== undefined) activitiesByStatus[a.status]++;
          if (activitiesByTask[a.task] !== undefined) activitiesByTask[a.task]++;
          if (a.lunarOptimal) lunarOptimalCount++;
          if (a.status === 'APROBADA') {
            totalApprovedPoints += a.pointsAwarded;
            const prev = contributorMap.get(a.volunteerId) || { name: a.volunteer.name, points: 0, count: 0 };
            prev.points += a.pointsAwarded;
            prev.count += 1;
            contributorMap.set(a.volunteerId, prev);
          }
        }
      }

      const contributors = [...contributorMap.values()].sort((a, b) => b.points - a.points).slice(0, 10);
      res.json({
        stats: {
          totalCells,
          occupiedCells,
          freeCells,
          occupancyPct: totalCells > 0 ? Math.round((occupiedCells / totalCells) * 100) : 0,
          stages,
          thermal,
          totalActivities,
          activitiesByStatus,
          activitiesByTask,
          lunarOptimalCount,
          lunarCompliancePct: totalActivities > 0 ? Math.round((lunarOptimalCount / totalActivities) * 100) : 0,
          totalApprovedPoints,
          rankingScore: rankingScore(totalApprovedPoints, occupiedCells),
          contributors
        }
      });
    }));

    async function incrementChallengeProgressLegacy(client, userId, targetType, amount = 1) {
      try {
        const now = new Date();
        const activeChallenges = await client.challenge.findMany({
          where: {
            active: true,
            targetType,
            startDate: { lte: now },
            endDate: { gte: now }
          }
        });

        for (const challenge of activeChallenges) {
          const existing = await client.userChallenge.findUnique({
            where: { userId_challengeId: { userId, challengeId: challenge.id } }
          });

          const currentProgress = existing ? existing.progress : 0;
          const newProgress = currentProgress + amount;
          const isCompleted = newProgress >= challenge.targetCount;

          if (existing) {
            await client.userChallenge.update({
              where: { id: existing.id },
              data: {
                progress: newProgress,
                completed: existing.completed || isCompleted,
                completedAt: (isCompleted && !existing.completed) ? now : existing.completedAt
              }
            });
          } else {
            await client.userChallenge.create({
              data: {
                userId,
                challengeId: challenge.id,
                progress: newProgress,
                completed: isCompleted,
                completedAt: isCompleted ? now : null
              }
            });
          }
        }
      } catch (err) {
        console.error('[CHALLENGE_PROGRESS_ERROR]', err);
      }
    }

    // All new gamification flows use the shared service; the legacy helper remains
    // available only for backward-compatible routes that still pass a transaction.
    const incrementChallengeProgress = challengeService;

  }
}

module.exports = { registerGardenRoutes };

function registerAdminRoutes(app, ctx) {
  with (ctx) {
  app.get('/api/admin/backend/status', requireAuth, auth.requireAdmin, wrap(async (req, res) => res.json({ ok: true, service: 'backend-v2' })));
    app.get('/api/admin/usuarios', requireAuth, wrap(async (req, res) => {
      requireAdmin(req);
      const users = await prisma.user.findMany({
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          level: true,
          points: true,
          suspended: true,
          createdAt: true,
          _count: {
            select: {
              ownedCommunities: true,
              communities: true,
              activities: true
            }
          }
        },
        orderBy: { createdAt: 'desc' }
      });
      res.json({ users });
    }));


    app.patch('/api/admin/usuarios/:id/suspender', requireAuth, wrap(async (req, res) => {
      requireAdmin(req);
      const target = await prisma.user.findUnique({ where: { id: req.params.id } });
      if (!target) fail(404, 'Usuario no encontrado.');
      if (target.id === req.user.id) fail(400, 'No puedes suspender tu propia cuenta de administrador.');

      const suspended = req.body.suspended !== undefined ? Boolean(req.body.suspended) : !target.suspended;
      const updated = await prisma.user.update({
        where: { id: target.id },
        data: { suspended }
      });

      await logAudit({
        userId: req.user.id,
        action: suspended ? 'USER_SUSPENDED' : 'USER_REACTIVATED',
        entityType: 'USER',
        entityId: target.id,
        details: { email: target.email, suspended },
        req
      });

      res.json({ user: publicUser(updated), message: suspended ? 'Usuario suspendido.' : 'Usuario reactivado.' });
    }));


    app.get('/api/admin/auditoria', requireAuth, wrap(async (req, res) => {
      requireAdmin(req);
      const logs = await prisma.auditLog.findMany({
        include: {
          user: { select: { id: true, name: true, email: true } },
          community: { select: { id: true, name: true } }
        },
        orderBy: { createdAt: 'desc' },
        take: 100
      });
      res.json({ logs });
    }));

    // --- SABERES TRADICIONALES Y TALENTOS COMUNITARIOS ---

    app.post('/api/admin/retos', requireAuth, wrap(async (req, res) => {
      requireAdmin(req);
      const title = str(req.body.title, 'Título del reto', 120);
      const description = str(req.body.description, 'Descripción', 500);
      const category = option(req.body.category || 'ACTIVIDADES', CHALLENGE_CATEGORIES, 'Categoría');
      const targetType = option(req.body.targetType, CHALLENGE_TARGET_TYPES, 'Tipo de objetivo');
      const targetCount = integer(req.body.targetCount, 1, 1000, 'Cantidad objetivo');
      const pointsReward = number(req.body.pointsReward, 1, 500, 'Recompensa en puntos');
      const endDate = req.body.endDate ? new Date(req.body.endDate) : new Date(Date.now() + 30 * 86400000);

      const challenge = await prisma.challenge.create({
        data: {
          title,
          description,
          category,
          targetType,
          targetCount,
          pointsReward,
          endDate
        }
      });

      res.status(201).json({ challenge });
    }));


    app.patch('/api/admin/retos/:id', requireAuth, wrap(async (req, res) => {
      requireAdmin(req);
      const challenge = await prisma.challenge.findUnique({ where: { id: req.params.id } });
      if (!challenge) fail(404, 'Reto no encontrado.');

      const data = {};
      if (req.body.title) data.title = str(req.body.title, 'Título', 120);
      if (req.body.description) data.description = str(req.body.description, 'Descripción', 500);
      if (req.body.active !== undefined) data.active = Boolean(req.body.active);
      if (req.body.pointsReward) data.pointsReward = number(req.body.pointsReward, 1, 500, 'Puntos');

      const updated = await prisma.challenge.update({ where: { id: challenge.id }, data });
      res.json({ challenge: updated });
    }));

    // --- FORO COMUNITARIO: LA ASAMBLEA ---
  }
}

module.exports = { registerAdminRoutes };

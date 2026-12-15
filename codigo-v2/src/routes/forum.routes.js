function registerForumRoutes(app, { prisma, wrap, requireAuth }) {
  app.get('/api/foro/moderacion/estado', requireAuth, wrap(async (req, res) => {
    if (req.user.role !== 'ADMINISTRADOR') return res.status(403).json({ error: 'No tienes permisos suficientes para realizar esta acción.' });
    const pending = await prisma.forumReport.count({ where: { status: 'PENDIENTE' } });
    res.json({ pendingReports: pending });
  }));
}
module.exports = { registerForumRoutes };

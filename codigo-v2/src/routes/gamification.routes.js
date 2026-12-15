function registerGamificationRoutes(app, { prisma, wrap, requireAuth }) {
  app.get('/api/gamificacion/estado', requireAuth, wrap(async (req, res) => {
    const user = await prisma.user.findUnique({ where: { id: req.user.id }, select: { points: true, level: true } });
    res.json({ points: user.points, level: user.level });
  }));
}
module.exports = { registerGamificationRoutes };

function registerCommunityRoutes(app, { prisma, wrap, requireAuth }) {
  app.get('/api/comunidades/:id/backend-summary', requireAuth, wrap(async (req, res) => {
    const community = await prisma.community.findUnique({ where: { id: req.params.id }, select: { id: true, name: true, ownerId: true, _count: { select: { members: true, gardens: true } } } });
    if (!community) return res.status(404).json({ error: 'El recurso solicitado no existe o fue retirado.' });
    res.json({ community });
  }));
}
module.exports = { registerCommunityRoutes };

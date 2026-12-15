function registerGardenRoutes(app, { prisma, wrap, str, option, optionalAuth }) {
  app.get('/api/huertos/mapa', optionalAuth, wrap(async (req, res) => {
    const where = { status: req.query.status ? option(req.query.status, ['PENDIENTE', 'ACTIVO', 'OBSERVADO'], 'Estado') : 'ACTIVO' };
    if (req.query.province) where.province = str(req.query.province, 'Provincia', 80);
    if (req.query.soil) where.soil = str(req.query.soil, 'Suelo', 30);
    const gardens = await prisma.garden.findMany({ where, include: { community: { select: { name: true } }, _count: { select: { crops: { where: { active: true } } } } }, orderBy: { createdAt: 'desc' }, take: 200 });
    res.json({ gardens: gardens.map(g => ({ id: g.id, name: g.name, communityName: g.community.name, province: g.province, parish: g.parish, latitude: g.latitude, longitude: g.longitude, area: g.area, architecture: g.architecture, fence: g.fence, soil: g.soil, status: g.status, activeCropsCount: g._count.crops })) });
  }));
}

module.exports = { registerGardenRoutes };

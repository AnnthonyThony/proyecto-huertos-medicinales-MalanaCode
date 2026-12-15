function registerPlantRoutes(app, { prisma, wrap, fail, str, option, plantFields, requireAuth, requireAdmin, logAudit }) {
  app.post('/api/plantas/propuestas', requireAuth, wrap(async (req, res) => {
    const fields = plantFields(req.body);
    const plant = await prisma.plant.create({ data: { ...fields.data, soils: { create: fields.soils.map(soil => ({ soil })) }, status: 'PENDIENTE', verified: false, proposedById: req.user.id } });
    await logAudit({ userId: req.user.id, action: 'PLANT_PROPOSAL_CREATED', entityType: 'PLANT', entityId: plant.id, req });
    res.status(201).json({ plant, message: 'Propuesta enviada al Administrador MSP para validación técnica.' });
  }));

  app.get('/api/admin/plantas/propuestas', requireAuth, requireAdmin, wrap(async (req, res) => {
    const plants = await prisma.plant.findMany({ where: { status: 'PENDIENTE' }, include: { soils: true, proposedBy: { select: { id: true, name: true, email: true } } }, orderBy: { createdAt: 'asc' } });
    res.json({ plants });
  }));

  app.patch('/api/admin/plantas/:id/autorizar', requireAuth, requireAdmin, wrap(async (req, res) => {
    const decision = option(req.body.decision, ['APROBADA', 'RECHAZADA'], 'Decisión');
    const reviewNote = str(req.body.reviewNote, 'Motivo de revisión', 500, true) || null;
    if (decision === 'RECHAZADA' && !reviewNote) fail(400, 'El motivo de rechazo es obligatorio.');
    const plant = await prisma.plant.update({ where: { id: req.params.id }, data: { status: decision, verified: decision === 'APROBADA', reviewedById: req.user.id, reviewNote } });
    await logAudit({ userId: req.user.id, action: 'PLANT_PROPOSAL_REVIEWED', entityType: 'PLANT', entityId: plant.id, details: { decision }, req });
    res.json({ plant });
  }));
}

module.exports = { registerPlantRoutes };

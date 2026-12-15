function registerAdminRoutes(app, { wrap, requireAuth, requireAdmin }) {
  app.get('/api/admin/backend/status', requireAuth, requireAdmin, wrap(async (req, res) => res.json({ ok: true, service: 'backend-v2' })));
}
module.exports = { registerAdminRoutes };

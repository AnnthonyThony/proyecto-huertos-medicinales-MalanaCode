function registerActivityRoutes(app, { wrap }) {
  app.get('/api/actividades/reglas', wrap(async (req, res) => res.json({ hoursWorked: { min: 0.25, max: 12 }, bonus: { pointsPerHour: 2, cap: 8 } })));
}
module.exports = { registerActivityRoutes };

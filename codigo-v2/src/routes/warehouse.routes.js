function registerWarehouseRoutes(app, { wrap }) {
  app.get('/api/bodega/categorias', wrap(async (req, res) => res.json({ categories: ['HERRAMIENTAS', 'IMPLEMENTOS', 'SEMILLAS', 'ABONOS'] })));
}
module.exports = { registerWarehouseRoutes };

function registerSystemRoutes(app, ctx) {
  with (ctx) {
    app.get('/api/health', wrap(async (req, res) => {
      await prisma.$queryRaw`SELECT 1`;
      res.json({ ok: true, service: 'Kawsapacha MVP', roles: ['ADMINISTRADOR', 'USUARIO'] });
    }));


    app.get('/api/reloj-lunar/actual', (req, res) => res.json({
      moon: moonPhase(),
      phases: MOON,
      upcoming: moonUpcoming(8)
    }));
  }
}

module.exports = { registerSystemRoutes };

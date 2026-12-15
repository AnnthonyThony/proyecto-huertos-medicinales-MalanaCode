const { app, prisma } = require('./routes/api.routes');

const port = Number(process.env.PORT || 3000);

if (require.main === module) {
  app.listen(port, '0.0.0.0', () => {
    console.log(`Kawsapacha MVP disponible en puerto ${port}`);
  });
}

module.exports = { app, prisma };

function registerWarehouseRoutes(app, ctx) {
  with (ctx) {
  app.get('/api/bodega/categorias', wrap(async (req, res) => res.json({ categories: ['HERRAMIENTAS', 'IMPLEMENTOS', 'SEMILLAS', 'ABONOS'] })));
    app.get('/api/comunidades/:cid/bodega/items', requireAuth, wrap(async (req, res) => {
      const access = await resolveCommunityAccess(req.params.cid, req.user, 'VIEW_COMMUNITY');
      const items = await prisma.inventoryItem.findMany({
        where: { communityId: access.community.id },
        orderBy: [{ category: 'asc' }, { name: 'asc' }]
      });

      const lowStock = items.filter(it => it.quantity <= it.minQuantity);
      res.json({ items, lowStockCount: lowStock.length });
    }));


    app.post('/api/comunidades/:cid/bodega/items', requireAuth, wrap(async (req, res) => {
      const access = await resolveCommunityAccess(req.params.cid, req.user, 'CREATE_GARDENS');
      const name = str(req.body.name, 'Nombre del insumo', 120);
      const category = option(req.body.category, Object.keys(INVENTORY_CATEGORIES), 'Categoría de inventario');
      const unit = str(req.body.unit, 'Unidad de medida', 30);
      const quantity = number(req.body.quantity ?? 0, 0, 100000, 'Cantidad inicial');
      const minQuantity = number(req.body.minQuantity ?? 0, 0, 100000, 'Stock mínimo de alerta');
      const location = req.body.location ? str(req.body.location, 'Ubicación física', 100, true) : null;
      const description = req.body.description ? str(req.body.description, 'Descripción', 400, true) : null;

      const item = await prisma.inventoryItem.create({
        data: {
          communityId: access.community.id,
          name,
          category,
          unit,
          quantity,
          minQuantity,
          location,
          description
        }
      });

      if (quantity > 0) {
        await prisma.inventoryMovement.create({
          data: {
            itemId: item.id,
            type: 'ENTRADA',
            quantity,
            balanceAfter: quantity,
            reason: 'Inventario inicial registrado',
            responsibleUserId: req.user.id
          }
        });
      }

      res.status(201).json({ item });
    }));


    app.post('/api/comunidades/:cid/bodega/items/:id/movimiento', requireAuth, wrap(async (req, res) => {
      const access = await resolveCommunityAccess(req.params.cid, req.user, 'REGISTER_ACTIVITIES');
      const item = await prisma.inventoryItem.findUnique({
        where: { id: req.params.id }
      });
      if (!item || item.communityId !== access.community.id) fail(404, 'Insumo no encontrado en la comunidad.');

      const type = option(req.body.type, INVENTORY_MOVEMENT_TYPES, 'Tipo de movimiento');
      const qty = number(req.body.quantity, 0.01, 100000, 'Cantidad');
      const reason = str(req.body.reason, 'Motivo o labor asociada', 300);

      const result = await prisma.$transaction(async (tx) => {
        const currentItem = await tx.inventoryItem.findUnique({
          where: { id: item.id }
        });
        if (!currentItem) fail(404, 'Insumo no encontrado en la comunidad.');

        let balanceAfter = currentItem.quantity;
        if (type === 'ENTRADA') {
          balanceAfter += qty;
        } else if (type === 'SALIDA') {
          if (currentItem.quantity < qty) {
            fail(400, `Stock insuficiente: disponible ${currentItem.quantity} ${currentItem.unit}, intentas retirar ${qty} ${currentItem.unit}.`);
          }
          balanceAfter -= qty;
        } else if (type === 'AJUSTE') {
          balanceAfter = qty;
        }

        const updatedItem = await tx.inventoryItem.update({
          where: { id: currentItem.id },
          data: { quantity: balanceAfter }
        });

        const movement = await tx.inventoryMovement.create({
          data: {
            itemId: currentItem.id,
            type,
            quantity: qty,
            balanceAfter,
            reason,
            responsibleUserId: req.user.id
          },
          include: { responsibleUser: { select: { id: true, name: true } } }
        });

        return { item: updatedItem, movement };
      });

      res.status(201).json(result);
    }));


    app.get('/api/comunidades/:cid/bodega/movimientos', requireAuth, wrap(async (req, res) => {
      const access = await resolveCommunityAccess(req.params.cid, req.user, 'VIEW_COMMUNITY');
      const movements = await prisma.inventoryMovement.findMany({
        where: { item: { communityId: access.community.id } },
        include: {
          item: { select: { id: true, name: true, category: true, unit: true } },
          responsibleUser: { select: { id: true, name: true } }
        },
        orderBy: { createdAt: 'desc' },
        take: 100
      });
      res.json({ movements });
    }));

    // Lotes de Secado y Conservación Postcosecha

    app.get('/api/comunidades/:cid/bodega/secados', requireAuth, wrap(async (req, res) => {
      const access = await resolveCommunityAccess(req.params.cid, req.user, 'VIEW_COMMUNITY');
      const batches = await prisma.dryingBatch.findMany({
        where: { communityId: access.community.id },
        include: {
          plant: { select: { id: true, commonName: true, scientific: true } },
          responsibleUser: { select: { id: true, name: true } }
        },
        orderBy: { createdAt: 'desc' }
      });
      res.json({ batches });
    }));


    app.post('/api/comunidades/:cid/bodega/secados', requireAuth, wrap(async (req, res) => {
      const access = await resolveCommunityAccess(req.params.cid, req.user, 'REGISTER_ACTIVITIES');
      const plantId = str(req.body.plantId, 'Planta', 60);
      const plant = await prisma.plant.findUnique({ where: { id: plantId } });
      if (!plant) fail(404, 'Especie botánica no encontrada.');

      const harvestDate = req.body.harvestDate ? new Date(req.body.harvestDate) : new Date();
      const initialWeightGrams = req.body.initialWeightGrams ? number(req.body.initialWeightGrams, 1, 100000, 'Peso inicial fresco (g)') : null;
      const conditions = req.body.conditions ? str(req.body.conditions, 'Condiciones de secado', 300, true) : 'Sombra, ventilación natural andina, 18-22°C';
      const notes = req.body.notes ? str(req.body.notes, 'Notas de lote', 400, true) : null;

      const countToday = await prisma.dryingBatch.count();
      const dateStr = harvestDate.toISOString().slice(0, 10).replace(/-/g, '');
      const lotNumber = `SEC-${dateStr}-${String(countToday + 1).padStart(4, '0')}`;

      const batch = await prisma.dryingBatch.create({
        data: {
          communityId: access.community.id,
          plantId: plant.id,
          cropId: req.body.cropId ? str(req.body.cropId, 'Cultivo', 60, true) : null,
          lotNumber,
          harvestDate,
          dryingStartDate: new Date(),
          initialWeightGrams,
          conditions,
          notes,
          responsibleUserId: req.user.id
        },
        include: {
          plant: { select: { id: true, commonName: true, scientific: true } },
          responsibleUser: { select: { id: true, name: true } }
        }
      });

      res.status(201).json({ batch });
    }));


    app.patch('/api/comunidades/:cid/bodega/secados/:id', requireAuth, wrap(async (req, res) => {
      const access = await resolveCommunityAccess(req.params.cid, req.user, 'REGISTER_ACTIVITIES');
      const batch = await prisma.dryingBatch.findUnique({ where: { id: req.params.id } });
      if (!batch || batch.communityId !== access.community.id) fail(404, 'Lote de secado no encontrado.');

      const data = {};
      if (req.body.status) data.status = option(req.body.status, DRYING_STATUSES, 'Estado de secado');
      if (req.body.dryWeightGrams !== undefined && req.body.dryWeightGrams !== '') {
        data.dryWeightGrams = number(req.body.dryWeightGrams, 0.1, 100000, 'Peso seco final (g)');
      }
      if (req.body.notes) data.notes = str(req.body.notes, 'Notas', 400, true);
      if (data.status === 'FINALIZADO' && !batch.dryingEndDate) {
        data.dryingEndDate = new Date();
      }

      const updated = await prisma.dryingBatch.update({
        where: { id: batch.id },
        data,
        include: {
          plant: { select: { id: true, commonName: true, scientific: true } },
          responsibleUser: { select: { id: true, name: true } }
        }
      });
      res.json({ batch: updated });
    }));


    app.get('/api/comunidades/:cid/bodega/secados/:id/etiqueta', requireAuth, wrap(async (req, res) => {
      const access = await resolveCommunityAccess(req.params.cid, req.user, 'VIEW_COMMUNITY');
      const batch = await prisma.dryingBatch.findUnique({
        where: { id: req.params.id },
        include: {
          plant: true,
          community: true,
          responsibleUser: { select: { id: true, name: true, email: true } }
        }
      });
      if (!batch || batch.communityId !== access.community.id) fail(404, 'Lote de secado no encontrado.');

      const harvestStr = batch.harvestDate.toISOString().slice(0, 10);
      const dryStr = batch.dryingEndDate ? batch.dryingEndDate.toISOString().slice(0, 10) : 'En proceso';
      const label = {
        lotNumber: batch.lotNumber,
        product: batch.plant.commonName,
        scientific: batch.plant.scientific,
        harvestPart: batch.plant.harvestPart || 'Hojas y sumidades floridas',
        thermalCode: batch.plant.thermal,
        thermal: batch.plant.thermal === 'CALIENTE' ? 'Cálida (Señalética roja)' : 'Fresca / fría (Señalética verde/blanca)',
        uses: batch.plant.uses || 'Uso tradicional educativo y cultural (pendiente de validación clínica MSP).',
        cautions: batch.plant.cautions || 'No sustituye diagnóstico ni prescripción médica profesional.',
        netWeight: '100 g',
        communityName: batch.community.name,
        parish: batch.community.parish || 'Parroquia Comunitaria',
        province: batch.community.province || 'Ecuador',
        harvestDate: harvestStr,
        packingDate: dryStr,
        expiryDate: new Date(batch.harvestDate.getTime() + 365 * 86400000).toISOString().slice(0, 10),
        conditions: batch.conditions || 'Conservar en lugar fresco, seco y oscuro',
        responsible: batch.responsibleUser.name,
        standard: 'Norma Técnica MSP 2017 — Plantas Medicinales Ancestrales',
        qrPayload: `KAWSAPACHA:LOTE=${batch.lotNumber}:PLANTA=${batch.plant.scientific}:COMUNIDAD=${batch.community.id}`
      };

      res.json({ label });
    }));
  }
}

module.exports = { registerWarehouseRoutes };

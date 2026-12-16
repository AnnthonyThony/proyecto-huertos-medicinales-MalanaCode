import { state, INVENTORY_CATEGORIES, INVENTORY_CATEGORIES_V1 } from './state.js';

export function createWarehouseModule({
  $, e, icon, fmt, shortDate, field, select, form, showModal, closeModal,
  render, toast, request, post
}) {
  // --- BODEGA COMUNITARIA / EL RESGUARDO (V2) ---
  let filteredCommunityId = null;
  let warehouseCategory = 'TODAS';
  let warehouseSearch = '';
  let warehouseSelectionVersion = 0;
  let warehouseLoadVersion = 0;
  let dryingPlants = [];
  let openingDryingBatch = false;
  let labelRequestVersion = 0;
  let finishingBatch = null;

  function syncWarehouseCommunity(cid) {
    if (filteredCommunityId === cid) return;
    filteredCommunityId = cid;
    warehouseCategory = 'TODAS';
    warehouseSearch = '';
    dryingPlants = [];
    warehouseSelectionVersion++;
  }

  function selectedWarehouseCommunity(cid = state.warehouseCommunityId) {
    const selected = state.warehouseCommunityId;
    const communities = [...(state.communities || []), ...(state.ownedCommunities || []), ...(state.sharedCommunities || [])];
    if (!selected || cid !== selected || !communities.some(c => c.id === selected)) {
      throw new Error('No hay una comunidad disponible para esta operación. Abre una bodega comunitaria e inténtalo nuevamente.');
    }
    return selected;
  }

  function requireWarehouseId(id, name) {
    if (typeof id !== 'string' || !id.trim() || id === 'undefined' || id === 'null') {
      throw new Error(`No se pudo identificar ${name}. Actualiza la bodega e inténtalo nuevamente.`);
    }
    return id;
  }

  function renderWarehouseItems() {
    const items = state.warehouseItems || [];
    const query = warehouseSearch.trim().toLocaleLowerCase('es');
    const visible = items.filter(it =>
      (warehouseCategory === 'TODAS' || it.category === warehouseCategory) &&
      String(it.name || '').toLocaleLowerCase('es').includes(query)
    );

    return `
      <p class="small mb-3" aria-live="polite">${visible.length} de ${items.length} insumos visibles</p>
      <div class="row g-3">
        ${visible.length ? visible.map(it => {
          const isLow = it.quantity <= it.minQuantity;
          return `
            <div class="col-md-6 col-lg-4">
              <div class="card p-3 border rounded-3 h-100 d-flex flex-column justify-content-between kp-inventory-card">
                <div>
                  <div class="d-flex justify-content-between align-items-center mb-1">
                    <span class="badge text-bg-success">${e(INVENTORY_CATEGORIES[it.category] || it.category)}</span>
                    ${isLow ? '<span class="badge bg-danger">Stock bajo</span>' : '<span class="badge bg-success">Abastecido</span>'}
                  </div>
                  <h3 class="card-title mb-1" style="font-size:16px">${e(it.name)}</h3>
                  <div class="display-6 fw-bold text-forest mb-2" style="font-size:24px">${fmt(it.quantity)} <small class="text-muted fs-6">${e(it.unit)}</small></div>
                  ${it.location ? `<div class="tiny-note text-muted mb-1">${icon('geo-alt')} Ubicación: ${e(it.location)}</div>` : ''}
                  <div class="tiny-note text-muted">Mínimo de alerta: ${fmt(it.minQuantity)} ${e(it.unit)}</div>
                  ${it.description ? `<p class="small text-muted mt-2 mb-0">${e(it.description)}</p>` : ''}
                </div>
                <div class="mt-3 pt-2 border-top text-end">
                  <button type="button" class="btn btn-sm btn-outline-forest" data-action="open-item-movement" data-id="${e(it.id)}" data-name="${e(it.name)}" data-unit="${e(it.unit)}" data-qty="${it.quantity}">
                    ${icon('arrow-left-right')} Registrar movimiento
                  </button>
                </div>
              </div>
            </div>`;
        }).join('') : `<div class="col-12"><div class="p-5 text-center bg-paper border rounded-3">${items.length ? 'Ningún insumo coincide con los filtros.' : 'Aún no hay insumos registrados en esta comunidad.'}</div></div>`}
      </div>`;
  }

  function refreshWarehouseItemsMount() {
    const mount = $('#warehouseItemsMount');
    if (mount) mount.innerHTML = renderWarehouseItems();
  }

  function updateWarehouseCategory(value) {
    warehouseCategory = value === 'TODAS' || Object.hasOwn(INVENTORY_CATEGORIES, value) ? value : 'TODAS';
    refreshWarehouseItemsMount();
  }

  function updateWarehouseSearch(value) {
    warehouseSearch = value;
    refreshWarehouseItemsMount();
  }

  function clearWarehouseFilters() {
    warehouseCategory = 'TODAS';
    warehouseSearch = '';
    const category = $('#warehouseCategoryFilter');
    const search = $('#warehouseItemSearchInput');
    if (category) category.value = 'TODAS';
    if (search) search.value = '';
    refreshWarehouseItemsMount();
  }

  function warehousePage() {
    const cid = state.warehouseCommunityId;
    const comm = [...(state.communities || []), ...(state.ownedCommunities || []), ...(state.sharedCommunities || [])]
      .find(c => c.id === cid);
    syncWarehouseCommunity(comm?.id || null);
    const items = comm ? state.warehouseItems || [] : [];
    const movements = comm ? state.warehouseMovements || [] : [];
    const batches = comm ? state.warehouseBatches || [] : [];
    const currentTab = state.warehouseTab || 'items';

    return `
      <section class="section-heading">
        <div>
          <p class="kicker">Gestión de insumos y postcosecha</p>
          <h1>${icon('box-seam')} El Resguardo — Bodega Comunitaria</h1>
          <p class="mb-0">${e(comm?.name || 'Comunidad')} · Trazabilidad de herramientas, semillas, abonos y secado postcosecha.</p>
        </div>
        ${comm ? `<div class="d-flex gap-2">
          <button type="button" class="btn btn-outline-forest btn-sm" data-action="new-drying-batch" data-cid="${e(cid)}">${icon('sun')} Nuevo lote de secado</button>
          <button type="button" class="btn btn-forest btn-sm" data-action="new-warehouse-item" data-cid="${e(cid)}">${icon('plus-lg')} Nuevo insumo</button>
        </div>` : ''}
      </section>

      ${comm ? '' : '<div class="kp-inline-notice">No hay una comunidad disponible. Abre una bodega comunitaria para consultar o registrar insumos y lotes de secado.</div>'}

      <!-- Pestañas de Bodega -->
      <ul class="nav nav-pills mt-3 mb-3 gap-2">
        <li class="nav-item">
          <button type="button" class="btn btn-sm ${currentTab === 'items' ? 'btn-forest' : 'btn-outline-forest'}" data-action="switch-warehouse-tab" data-tab="items">${icon('boxes')} Insumos en stock (${items.length})</button>
        </li>
        <li class="nav-item">
          <button type="button" class="btn btn-sm ${currentTab === 'batches' ? 'btn-forest' : 'btn-outline-forest'}" data-action="switch-warehouse-tab" data-tab="batches">${icon('thermometer-sun')} Lotes de secado (${batches.length})</button>
        </li>
        <li class="nav-item">
          <button type="button" class="btn btn-sm ${currentTab === 'movements' ? 'btn-forest' : 'btn-outline-forest'}" data-action="switch-warehouse-tab" data-tab="movements">${icon('clock-history')} Movimientos auditados (${movements.length})</button>
        </li>
      </ul>

      ${currentTab === 'items' ? `
        <!-- Cuadrícula de Insumos -->
        ${comm ? `<div class="d-flex flex-wrap align-items-end gap-3 mb-3">
          <div>
            <label class="field-label" for="warehouseCategoryFilter">Categoría</label>
            <select id="warehouseCategoryFilter" class="form-select" aria-label="Filtrar insumos por categoría">
              <option value="TODAS">Todas</option>
              ${Object.entries(INVENTORY_CATEGORIES).map(([key, label]) => `<option value="${e(key)}" ${warehouseCategory === key ? 'selected' : ''}>${e(label)}</option>`).join('')}
            </select>
          </div>
          <div class="flex-grow-1">
            <label class="field-label" for="warehouseItemSearchInput">Buscar insumo</label>
            <input type="search" id="warehouseItemSearchInput" class="form-control" value="${e(warehouseSearch)}" placeholder="Nombre del insumo">
          </div>
          <button type="button" class="btn btn-outline-forest" data-action="clear-warehouse-filters">Limpiar filtros</button>
        </div>
        <div id="warehouseItemsMount">${renderWarehouseItems()}</div>` : ''}
      ` : currentTab === 'batches' ? `
        <!-- Lotes de Secado -->
        <div class="row g-3">
          ${batches.length ? batches.map(b => `
            <div class="col-md-6 col-lg-4">
              <div class="card p-3 border rounded-3 h-100 d-flex flex-column justify-content-between kp-drying-card">
                <div>
                  <div class="d-flex justify-content-between align-items-center mb-1">
                    <span class="badge bg-secondary font-monospace">${e(b.lotNumber)}</span>
                    <span class="tag ${b.status === 'FINALIZADO' ? 'tag-approved' : b.status === 'DESCARTADO' ? 'tag-hot' : 'tag-neutral'}">${e(b.status)}</span>
                  </div>
                  <h3 class="card-title mb-1" style="font-size:16px">${e(b.plant.commonName)}</h3>
                  <p class="small fst-italic text-muted mb-2">${e(b.plant.scientific)}</p>
                  <div class="small mb-1">Cosecha: <strong>${shortDate(b.harvestDate)}</strong></div>
                  <div class="small mb-1">Peso fresco inicial: <strong>${fmt(b.initialWeightGrams)} g</strong></div>
                  ${b.dryWeightGrams ? `<div class="small mb-1 text-forest">Peso seco final: <strong>${fmt(b.dryWeightGrams)} g</strong></div>` : ''}
                  <div class="tiny-note text-muted mt-2">Condiciones: ${e(b.conditions || 'Sombra y ventilación')}</div>
                </div>
                <div class="mt-3 pt-2 border-top d-flex justify-content-between align-items-center gap-2">
                  ${b.status === 'EN_SECADO' ? `
                    <button type="button" class="btn btn-sm btn-outline-success" data-action="finish-drying-batch" data-id="${e(b.id)}">
                      ${icon('check2-circle')} Finalizar secado
                    </button>
                  ` : '<span></span>'}
                  <button type="button" class="btn btn-sm btn-forest" data-action="view-trace-label" data-id="${e(b.id)}" data-cid="${e(cid)}">
                    ${icon('qr-code')} Etiqueta 100g
                  </button>
                </div>
              </div>
            </div>
          `).join('') : '<div class="col-12"><div class="p-5 text-center text-muted bg-paper border rounded-3">No hay lotes de secado postcosecha registrados.</div></div>'}
        </div>
      ` : `
        <!-- Tabla de Movimientos Auditados -->
        <div class="table-responsive bg-paper rounded-3 border">
          <table class="table table-sm table-striped align-middle mb-0 kp-responsive-table">
            <thead>
              <tr class="table-light">
                <th>Fecha</th>
                <th>Insumo</th>
                <th>Tipo</th>
                <th>Cantidad</th>
                <th>Saldo final</th>
                <th>Motivo / Labor</th>
                <th>Responsable</th>
              </tr>
            </thead>
            <tbody>
              ${movements.length ? movements.map(m => `
                <tr>
                  <td data-label="Fecha" class="text-nowrap">${shortDate(m.createdAt)}</td>
                  <td data-label="Insumo"><strong>${e(m.item.name)}</strong></td>
                  <td data-label="Tipo"><span class="badge ${m.type === 'ENTRADA' ? 'bg-success' : m.type === 'SALIDA' ? 'bg-warning text-dark' : 'bg-info text-dark'}">${e(m.type)}</span></td>
                  <td data-label="Cantidad">${m.type === 'AJUSTE' ? 'Nuevo saldo: ' : m.type === 'SALIDA' ? '-' : '+'}${fmt(m.quantity)} ${e(m.item.unit)}</td>
                  <td data-label="Saldo final"><strong>${fmt(m.balanceAfter)} ${e(m.item.unit)}</strong></td>
                  <td data-label="Motivo"><small>${e(m.reason)}</small></td>
                  <td data-label="Responsable"><small>${e(m.responsibleUser.name)}</small></td>
                </tr>
              `).join('') : '<tr><td colspan="7" class="text-center p-4 text-muted">No se registran movimientos aún.</td></tr>'}
            </tbody>
          </table>
        </div>
      `}
    `;
  }

  // --- MODALES V2: BODEGA ---
  function warehouseItemModal(cid) {
    selectedWarehouseCommunity(cid);
    form(
      'warehouse-item',
      `<input type="hidden" name="communityId" value="${e(cid)}">
       <div class="mb-3">
         ${field('Nombre del insumo', 'name', 'text', 'required maxlength="120" placeholder="Ej.: Azadón andino, Semillas de Manzanilla, Compost maduro"')}
       </div>
       <div class="mb-3">
         ${select('Categoría de insumo', 'category', Object.entries(INVENTORY_CATEGORIES))}
       </div>
       <div class="row g-2 mb-3">
         <div class="col-6">
           ${field('Cantidad inicial', 'quantity', 'number', 'min="0" step="0.1" value="0" required')}
         </div>
         <div class="col-6">
           ${field('Unidad de medida', 'unit', 'text', 'required placeholder="Ej.: unidades, kg, sobres, litros"')}
         </div>
       </div>
       <div class="mb-3">
         ${field('Stock mínimo de alerta', 'minQuantity', 'number', 'min="0" step="0.1" value="5" required')}
       </div>
       <div class="mb-3">
         ${field('Ubicación física en bodega', 'location', 'text', 'placeholder="Ej.: Estantería A, Gaveta 3"')}
       </div>
       <div class="mb-3">
         <label class="field-label" for="f_item_desc">Descripción u origen</label>
         <textarea id="f_item_desc" name="description" class="form-control" rows="2" maxlength="400" placeholder="Ej.: Donación comunitaria o producción local..."></textarea>
       </div>`,
      'Guardar insumo',
      'md',
      'Nuevo insumo en El Resguardo'
    );
  }

  function warehouseMovementModal(itemId, itemName, unit, currentQty) {
    const cid = selectedWarehouseCommunity();
    requireWarehouseId(itemId, 'el insumo');
    form(
      'warehouse-movement',
      `<input type="hidden" name="communityId" value="${e(cid)}">
       <input type="hidden" name="itemId" value="${e(itemId)}">
       <div class="p-2 mb-3 rounded bg-light border">
         <span class="tiny-note text-muted d-block">Insumo</span>
         <strong>${e(itemName)}</strong> · Stock disponible actual: <strong class="text-forest">${fmt(currentQty)} ${e(unit)}</strong>
       </div>
       <div class="mb-3">
         ${select('Tipo de movimiento', 'type', [['ENTRADA', 'Entrada / Adquisición / Cosecha'], ['SALIDA', 'Salida / Uso en huerto / Distribución'], ['AJUSTE', 'Ajuste por conteo físico']], 'SALIDA')}
          <p class="kp-inline-notice mt-2 mb-0">AJUSTE establece el saldo final según el conteo físico; no suma unidades al stock anterior.</p>
       </div>
       <div class="mb-3">
         ${field(`Cantidad a registrar (${e(unit)})`, 'quantity', 'number', 'min="0.01" step="0.01" required')}
       </div>
       <div class="mb-3">
         ${field('Motivo o labor asociada', 'reason', 'text', 'required maxlength="300" placeholder="Ej.: Aplicación en parcelas A1-A4 o siembra comunitaria"')}
       </div>`,
      'Registrar movimiento',
      'md',
      'Movimiento de inventario'
    );
  }

  function ensureDryingCommunity(cid, version) {
    if (version !== warehouseSelectionVersion || state.warehouseCommunityId !== cid) {
      throw new Error('La comunidad seleccionada cambió durante la carga. Abre nuevamente el registro de secado.');
    }
    selectedWarehouseCommunity(cid);
  }

  async function loadDryingPlants(cid, version) {
    const plantsById = new Map();
    let totalPages = 1;
    for (let page = 1; page <= totalPages; page++) {
      ensureDryingCommunity(cid, version);
      const data = await request(`/api/plantas?limit=200&page=${page}`);
      ensureDryingCommunity(cid, version);
      if (!data || !Array.isArray(data.plants) || !Number.isInteger(data.total) ||
          !Number.isInteger(data.page) || data.page !== page ||
          !Number.isInteger(data.pages) || data.pages < 1 || data.pages > 1000) {
        throw new Error('No se pudo leer la lista de especies botánicas. Inténtalo nuevamente.');
      }
      if (page === 1) totalPages = data.pages;
      data.plants.forEach(plant => {
        if (plant?.id) plantsById.set(plant.id, plant);
      });
    }
    return [...plantsById.values()];
  }

  async function dryingBatchModal(cid) {
    if (openingDryingBatch) return;
    const selectedCid = selectedWarehouseCommunity(cid);
    const version = warehouseSelectionVersion;
    openingDryingBatch = true;
    try {
      const plants = await loadDryingPlants(selectedCid, version);
      ensureDryingCommunity(selectedCid, version);
      dryingPlants = plants;
      if (!plants.length) {
        toast('No hay especies botánicas disponibles para registrar un lote de secado.', false);
        return;
      }

      form(
        'drying-batch',
        `<input type="hidden" name="communityId" value="${e(selectedCid)}">
       <div class="mb-3">
         ${select('Especie botánica recolectada', 'plantId', plants.map(p => [p.id, `${p.commonName} (${p.scientific})`]))}
       </div>
       <div class="row g-2 mb-3">
         <div class="col-6">
           ${field('Fecha de recolección', 'harvestDate', 'date', `value="${new Date().toISOString().slice(0, 10)}" required`)}
         </div>
         <div class="col-6">
           ${field('Peso fresco inicial (g)', 'initialWeightGrams', 'number', 'min="1" step="1" required placeholder="Ej.: 1200"')}
         </div>
       </div>
       <div class="mb-3">
         ${field('Condiciones de secado', 'conditions', 'text', 'value="Sombra, ventilación natural andina, 18-22°C" required')}
       </div>
       <div class="mb-3">
         <label class="field-label" for="f_dry_notes">Notas del lote</label>
         <textarea id="f_dry_notes" name="notes" class="form-control" rows="2" maxlength="400" placeholder="Ej.: Recolección matutina sin rocío, sumidades seleccionadas..."></textarea>
       </div>`,
        'Crear lote de secado',
        'md',
        'Registro de secado postcosecha'
      );
    } finally {
      openingDryingBatch = false;
    }
  }

  function finishDryingBatchModal(id) {
    const cid = selectedWarehouseCommunity();
    requireWarehouseId(id, 'el lote de secado');
    finishingBatch = { id, cid };
    form(
      'finish-drying',
      `<input type="hidden" name="id" value="${e(id)}">
       <div class="mb-3">
         ${field('Peso seco final obtenido (g)', 'dryWeightGrams', 'number', 'min="0.1" step="0.1" required placeholder="Ej.: 240.5"')}
       </div>
       <div class="mb-3">
         <label class="field-label" for="f_finish_notes">Observaciones finales de calidad</label>
         <textarea id="f_finish_notes" name="notes" class="form-control" rows="2" maxlength="400" placeholder="Ej.: Aroma intenso, coloración verde oliva óptima, listo para fraccionamiento en 100g."></textarea>
       </div>`,
      'Finalizar secado y archivar',
      'sm',
      'Finalizar proceso de secado'
    );
  }

  async function traceabilityLabelModal(batchId, cid) {
    selectedWarehouseCommunity(cid);
    requireWarehouseId(batchId, 'el lote de secado');
    const selectionVersion = warehouseSelectionVersion;
    const loadVersion = warehouseLoadVersion;
    const requestVersion = ++labelRequestVersion;
    const data = await request(`/api/comunidades/${encodeURIComponent(cid)}/bodega/secados/${encodeURIComponent(batchId)}/etiqueta`);
    if (state.screen !== 'bodega' || state.warehouseCommunityId !== cid ||
        selectionVersion !== warehouseSelectionVersion || loadVersion !== warehouseLoadVersion ||
        requestVersion !== labelRequestVersion) return;
    const l = data.label;

    const html = `
      <div class="kp-trace-label-100g p-4 border rounded-3 bg-white text-dark shadow-sm" style="font-family: Georgia, serif; max-width: 480px; margin: 0 auto; color: #17281e;">
        <div class="text-center border-bottom pb-2 mb-3">
          <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #2d5a3e; font-weight: bold;">Kawsapacha · Tierra & Comunidad</div>
          <h2 style="font-size: 22px; margin: 4px 0 2px 0; color: #173d31;">${e(l.product)}</h2>
          <div style="font-size: 13px; font-style: italic; color: #555;">${e(l.scientific)}</div>
          <div style="font-size: 11px; color: #666; margin-top: 2px;">Parte: ${e(l.harvestPart)}</div>
          ${l.thermal ? `<div class="mt-2"><span class="tag ${l.thermalCode === 'CALIENTE' ? 'tag-hot' : 'tag-cold'}">${e(l.thermal)}</span></div>` : ''}
        </div>

        <div class="row g-2 mb-3" style="font-size: 12px;">
          <div class="col-6">
            <span style="color:#777; display:block; font-size:10px; text-transform:uppercase;">Número de Lote</span>
            <strong style="font-family:monospace; font-size:13px;">${e(l.lotNumber)}</strong>
          </div>
          <div class="col-6 text-end">
            <span style="color:#777; display:block; font-size:10px; text-transform:uppercase;">Contenido Neto</span>
            <strong style="font-size:15px; color:#173d31;">${e(l.netWeight)}</strong>
          </div>
          <div class="col-6">
            <span style="color:#777; display:block; font-size:10px; text-transform:uppercase;">Fecha Cosecha</span>
            <strong>${e(l.harvestDate)}</strong>
          </div>
          <div class="col-6 text-end">
            <span style="color:#777; display:block; font-size:10px; text-transform:uppercase;">Envasado / Secado</span>
            <strong>${e(l.packingDate)}</strong>
          </div>
          <div class="col-6">
            <span style="color:#777; display:block; font-size:10px; text-transform:uppercase;">Consumo Preferente</span>
            <strong>${e(l.expiryDate)}</strong>
          </div>
          <div class="col-6 text-end">
            <span style="color:#777; display:block; font-size:10px; text-transform:uppercase;">Origen</span>
            <strong>${e(l.parish)}, ${e(l.province)}</strong>
          </div>
        </div>

        <div class="p-2 rounded bg-light border mb-2" style="font-size: 11px; line-height: 1.45;">
          <strong>Indicaciones (uso tradicional):</strong> ${e(l.uses || 'Pendiente de registro.')}<br>
          <strong>Precauciones:</strong> ${e(l.cautions || 'No sustituye prescripción médica.')}<br>
          <span style="color:#666;">Uso educativo y cultural; no sustituye diagnóstico ni tratamiento médico profesional.</span>
        </div>

        <div class="p-2 rounded bg-light border mb-3" style="font-size: 11px; line-height: 1.4;">
          <strong>Conservación:</strong> ${e(l.conditions)}<br>
          <strong>Comunidad custodia:</strong> ${e(l.communityName)}<br>
          <strong>Responsable técnico:</strong> ${e(l.responsible)}
        </div>

        <div class="text-center pt-2 border-top" style="font-size: 10px; color: #666;">
          <div>${e(l.standard)}</div>
          <div style="font-family:monospace; font-size:9px; color:#999; margin-top:2px;">${e(l.qrPayload)}</div>
        </div>
      </div>
    `;

    showModal(
      `Etiqueta de trazabilidad · ${l.product} 100g`,
      html,
      {
        size: 'md',
        subtitle: `Lote ${l.lotNumber}`,
        footerHtml: `
          <button type="button" class="btn btn-outline-secondary btn-sm px-3" data-bs-dismiss="modal">Cerrar</button>
          <button type="button" class="btn btn-forest btn-sm px-3" data-action="print-label">${icon('printer')} Imprimir etiqueta</button>
        `
      }
    );
  }

  async function loadWarehouseData(id) {
    const loadVersion = ++warehouseLoadVersion;
    const commRes = await request('/api/comunidades');
    if (loadVersion !== warehouseLoadVersion || state.screen !== 'bodega') return;
    state.communities = commRes.communities || [];
    state.ownedCommunities = commRes.owned || [];
    state.sharedCommunities = commRes.shared || [];
    const allComms = [...state.ownedCommunities, ...state.sharedCommunities, ...state.communities];
    const selected = id
      ? allComms.find(c => c.id === id)
      : allComms.find(c => c.id === state.warehouseCommunityId) || allComms[0];
    const targetCid = selected?.id || null;
    state.warehouseCommunityId = targetCid;
    syncWarehouseCommunity(targetCid);
    if (targetCid) {
      const [itemsRes, movsRes, secadosRes] = await Promise.all([
        request(`/api/comunidades/${encodeURIComponent(targetCid)}/bodega/items`),
        request(`/api/comunidades/${encodeURIComponent(targetCid)}/bodega/movimientos`),
        request(`/api/comunidades/${encodeURIComponent(targetCid)}/bodega/secados`)
      ]);
      if (loadVersion !== warehouseLoadVersion || state.warehouseCommunityId !== targetCid || state.screen !== 'bodega') return;
      state.warehouseItems = itemsRes.items || [];
      state.warehouseMovements = movsRes.movements || [];
      state.warehouseBatches = secadosRes.batches || [];
    } else {
      state.warehouseItems = [];
      state.warehouseMovements = [];
      state.warehouseBatches = [];
    }
  }

  async function switchWarehouseTab(tab) {
    state.warehouseTab = tab;
    await render();
  }

  async function createWarehouseItem(v) {
    const cid = selectedWarehouseCommunity(v.communityId);
    if (!Object.hasOwn(INVENTORY_CATEGORIES, v.category)) {
      throw new Error('Selecciona una categoría válida de bodega (Herramientas, Implementos, Semillas o Abonos).');
    }
    await post(`/api/comunidades/${encodeURIComponent(cid)}/bodega/items`, v);
    closeModal();
    toast('Insumo guardado en El Resguardo.');
    await render();
  }

  async function createWarehouseMovement(v) {
    const cid = selectedWarehouseCommunity(v.communityId);
    const itemId = requireWarehouseId(v.itemId, 'el insumo');
    await post(`/api/comunidades/${encodeURIComponent(cid)}/bodega/items/${encodeURIComponent(itemId)}/movimiento`, v);
    closeModal();
    toast('Movimiento registrado en inventario.');
    await render();
  }

  async function createDryingBatch(v) {
    const cid = selectedWarehouseCommunity(v.communityId);
    if (!dryingPlants.some(plant => plant.id === v.plantId)) {
      throw new Error('Selecciona una especie botánica de la lista cargada para este lote.');
    }
    await post(`/api/comunidades/${encodeURIComponent(cid)}/bodega/secados`, v);
    closeModal();
    toast('Lote de secado postcosecha registrado.');
    await render();
  }

  async function finishDryingBatch(v) {
    const batchId = requireWarehouseId(v.id, 'el lote de secado');
    if (!finishingBatch || finishingBatch.id !== batchId) {
      throw new Error('El lote de secado seleccionado cambió. Abre nuevamente el formulario de finalización.');
    }
    await post(`/api/comunidades/${encodeURIComponent(finishingBatch.cid)}/bodega/secados/${encodeURIComponent(batchId)}`, {
      status: 'FINALIZADO',
      dryWeightGrams: v.dryWeightGrams,
      notes: v.notes
    }, 'PATCH');
    finishingBatch = null;
    closeModal();
    toast('Secado finalizado con éxito.');
    await render();
  }

  return { warehousePage, warehouseItemModal, warehouseMovementModal,
    dryingBatchModal, finishDryingBatchModal, traceabilityLabelModal,
    loadWarehouseData, switchWarehouseTab, updateWarehouseCategory,
    updateWarehouseSearch, clearWarehouseFilters, createWarehouseItem,
    createWarehouseMovement, createDryingBatch, finishDryingBatch };
}

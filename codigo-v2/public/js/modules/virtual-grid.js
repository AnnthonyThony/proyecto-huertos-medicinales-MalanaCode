import { state, STAGE_LABELS, TASK_LABELS, IRRIGATION_LABELS, ARCH_LABELS, ARCH_IMAGES, FENCE_TYPES } from './state.js';
import { plantThumb } from './catalog.js';

const FENCE_LABELS = Object.freeze({
  CERCA_VIVA: 'Cerca viva',
  MADERA: 'Madera',
  MALLA: 'Malla',
  PIEDRA: 'Piedra',
  NINGUNA: 'Sin cerramiento'
});

export function describeGardenFence(value) {
  const isHistorical = value === 'SI' || value === 'NO';
  let visualType = null;
  if (value === 'SI') visualType = 'MADERA';
  else if (value === 'NO') visualType = 'NINGUNA';
  else if (FENCE_TYPES.includes(value)) visualType = value;

  const label = value === 'SI' ? 'Con cerramiento (registro anterior)'
    : visualType ? FENCE_LABELS[visualType] : 'Cerramiento no disponible';
  const classes = [];
  if (visualType) classes.push(`fence-${visualType}`);
  if (isHistorical) classes.push(`fence-${value}`);
  if (visualType && visualType !== 'NINGUNA') classes.push('has-fence');

  return { label, classes: classes.join(' ') };
}

const STAGE_PROGRESS = Object.freeze({
  PREPARACION: 25,
  SIEMBRA: 50,
  CRECIMIENTO: 75,
  COSECHA: 100
});

export function createVirtualGridModule({
  $, $$, e, cap, icon, fmt, shortDate, status, empty, kvGrid, select, form,
  openWizardModal, showModal, closeModal, confirmActionModal, render, toast,
  activityCard, request, post, playAchievement
}) {
  let activeGardenId = null;
  let gardenTab = 'board';
  let activeCropsQuery = '';

  function syncGardenView(gardenId) {
    if (activeGardenId === gardenId) return;
    activeGardenId = gardenId;
    gardenTab = 'board';
    activeCropsQuery = '';
  }

  function renderGrowthIndicator(stage, compact = false) {
    if (!Object.hasOwn(STAGE_PROGRESS, stage)) {
      return '<div class="w-100"><span class="kp-growth-pill badge text-bg-secondary text-wrap">Avance no disponible</span></div>';
    }
    const percent = STAGE_PROGRESS[stage];
    const label = STAGE_LABELS[stage];
    return `
      <div class="w-100">
        <span class="kp-growth-pill badge text-bg-success text-wrap" style="max-width:100%">${compact ? `${percent}%` : `${e(label)} · ${percent}%`}</span>
        <div class="kp-growth-bar progress mt-1" role="progressbar" aria-label="Avance del cultivo: ${e(label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}" style="height:0.4rem">
          <div class="progress-bar bg-success" style="width:${percent}%"></div>
        </div>
      </div>`;
  }

  function renderParcelCell(cell, crop, canManageCrops) {
    if (!crop) {
      return `
        <button type="button" class="garden-parcel is-empty" data-cell-id="${e(cell)}" data-row="${e(cell[0])}" data-col="${e(cell.slice(1))}" data-plant="" data-stage="" data-thermal="" data-occupancy="LIBRE" ${canManageCrops ? `data-action="new-crop" data-cell="${e(cell)}"` : 'disabled title="No tienes permiso para asociar plantas"'}>
          <span class="parcel-soil-layer" aria-hidden="true"></span>
          <span class="parcel-coord">${e(cell)}</span>
          <span class="parcel-empty-cta">${icon(canManageCrops ? 'plus-circle' : 'lock')} ${canManageCrops ? 'Sembrar' : 'Libre'}</span>
        </button>`;
    }

    const watering = crop.activities?.find(a => a.task === 'RIEGO');
    const plantImg = crop.plant.imageUrl;

    return `
      <button type="button" class="garden-parcel stage-${e(crop.stage)} thermal-${e(crop.plant.thermal)}" data-action="crop-detail" data-id="${e(crop.id)}" data-cell-id="${e(cell)}" data-row="${e(cell[0])}" data-col="${e(cell.slice(1))}" data-plant="${e(crop.plant.commonName)}" data-stage="${e(crop.stage)}" data-thermal="${e(crop.plant.thermal)}" data-occupancy="OCUPADA">
        <span class="parcel-soil-layer" aria-hidden="true"></span>
        <div class="parcel-top">
          <span class="parcel-coord">${e(cell)}</span>
          <span class="parcel-thermal-dot ${crop.plant.thermal === 'CALIENTE' ? 'hot' : 'cold'}" title="${crop.plant.thermal === 'CALIENTE' ? 'Planta cálida' : 'Planta fresca / fría'}"></span>
        </div>
        <div class="parcel-plant-layer" data-stage="${e(crop.stage)}" aria-hidden="true">
          <img class="parcel-sprout-img" src="/assets/plants/brote-inicial.svg" alt="">
          ${plantImg
            ? `<img class="parcel-plant-img" src="${e(plantImg)}" loading="lazy" alt="${e(crop.plant.commonName)}">`
            : `<span class="parcel-prep-chip">${icon('flower2')} ${e(cap(crop.stage))}</span>`}
        </div>
        <div class="parcel-signage">
          <h3>${e(crop.plant.commonName)}</h3>
          <div class="parcel-signage-meta">
            <span>${e(Object.hasOwn(STAGE_PROGRESS, crop.stage) ? cap(crop.stage) : 'Etapa no disponible')}</span>
            <span>${icon('droplet-half')} ${watering ? shortDate(watering.createdAt) : 'Sin riego'}</span>
          </div>
          ${renderGrowthIndicator(crop.stage, true)}
        </div>
      </button>`;
  }

  function getFilteredGardenCells(garden) {
    const cropsMap = new Map(garden.crops.map(c => [c.cell.replace('-', ''), c]));
    const f = state.gridFilter;
    const q = (f.q || '').trim().toLowerCase();
    const list = [];
    for (let r = 0; r < garden.rows; r++) {
      const rowLetter = String.fromCharCode(65 + r);
      for (let c = 1; c <= garden.cols; c++) {
        const cell = `${rowLetter}${c}`;
        const crop = cropsMap.get(cell) || null;
        const rowMatch = f.row === 'TODAS' || f.row === rowLetter;
        const colMatch = f.col === 'TODAS' || f.col === String(c);
        const plantMatch = f.plant === 'TODAS' || crop?.plant.commonName === f.plant;
        const stageMatch = f.stage === 'TODAS' || crop?.stage === f.stage;
        const thermalMatch = f.thermal === 'TODAS' || crop?.plant.thermal === f.thermal;
        const occMatch = f.occupancy === 'TODAS' || (f.occupancy === 'OCUPADA' ? Boolean(crop) : !crop);
        const qMatch = !q || (crop && (crop.plant.commonName.toLowerCase().includes(q) || crop.plant.scientific.toLowerCase().includes(q))) || cell.toLowerCase().includes(q);
        list.push({ cell, rowLetter, colNum: c, crop, visible: rowMatch && colMatch && plantMatch && stageMatch && thermalMatch && occMatch && qMatch });
      }
    }
    return list;
  }

  function renderGardenGridOrTable(garden, canManageCrops) {
    const items = getFilteredGardenCells(garden);
    const visibleItems = items.filter(x => x.visible);

    if (state.gridFilter.view === 'list') {
      return `
        <!-- Vista Desktop: Tabla compacta -->
        <div class="management-table-wrap table-responsive mt-3 d-none d-md-block">
          <table class="table table-sm table-hover align-middle mb-0 kp-parcel-table">
            <thead>
              <tr class="table-light">
                <th style="width: 80px;">Casilla</th>
                <th>Especie cultivada</th>
                <th style="width: 100px;">Cualidad</th>
                <th style="width: 120px;">Etapa</th>
                <th>Siembra / Técnica</th>
                <th>Último riego</th>
                <th style="width: 110px;" class="text-end">Acción</th>
              </tr>
            </thead>
            <tbody>
              ${visibleItems.length ? visibleItems.map(item => {
                if (!item.crop) {
                  return `
                    <tr class="kp-row-empty">
                      <td><span class="badge bg-secondary font-monospace">${e(item.cell)}</span></td>
                      <td class="text-muted fst-italic">Disponible para siembra</td>
                      <td>—</td>
                      <td><span class="tag tag-neutral">Disponible</span></td>
                      <td>—</td>
                      <td>—</td>
                      <td class="text-end">${canManageCrops ? `<button type="button" class="btn btn-sm btn-outline-success py-1 px-2" data-action="new-crop" data-cell="${e(item.cell)}">${icon('plus-lg')} Sembrar</button>` : '<span class="small text-muted">Solo lectura</span>'}</td>
                    </tr>`;
                }
                const c = item.crop;
                const watering = c.activities?.find(a => a.task === 'RIEGO');
                return `
                  <tr class="kp-row-occupied">
                    <td><span class="badge bg-forest font-monospace">${e(item.cell)}</span></td>
                    <td>
                      <div class="management-plant-cell">
                        ${c.plant.imageUrl ? `<img src="${e(c.plant.imageUrl)}" alt="${e(c.plant.commonName)}">` : icon('flower2')}
                        <div><strong>${e(c.plant.commonName)}</strong><div class="small text-muted fst-italic">${e(c.plant.scientific)}</div></div>
                      </div>
                    </td>
                    <td><span class="tag ${c.plant.thermal === 'CALIENTE' ? 'tag-hot' : 'tag-cold'}">${c.plant.thermal === 'CALIENTE' ? 'Cálida' : 'Fresca'}</span></td>
                    <td><span class="tag tag-approved">${e(STAGE_LABELS[c.stage] || 'Etapa no disponible')}</span>${renderGrowthIndicator(c.stage, true)}</td>
                    <td><small class="d-block text-forest fw-medium">${e(cap(c.technique))}</small><small class="text-muted">${shortDate(c.createdAt)}</small></td>
                    <td><small class="d-block ${watering ? 'text-forest' : 'text-muted'}">${watering ? shortDate(watering.createdAt) : 'Sin registro'}</small><small class="text-muted">${watering?.irrigationType ? (IRRIGATION_LABELS[watering.irrigationType] || watering.irrigationType) : ''}</small></td>
                    <td class="text-end"><button type="button" class="btn btn-sm btn-outline-forest py-1 px-2" data-action="crop-detail" data-id="${e(c.id)}">Gestionar</button></td>
                  </tr>`;
              }).join('') : `<tr><td colspan="7" class="text-center p-4 text-muted">Ninguna casilla coincide con los filtros actuales.</td></tr>`}
            </tbody>
          </table>
        </div>

        <!-- Vista Mobile: Tarjetas estructuradas -->
        <div class="kp-parcel-mobile-cards d-md-none mt-3">
          ${visibleItems.length ? visibleItems.map(item => {
            if (!item.crop) {
              return `
                <div class="kp-parcel-card is-empty">
                  <div class="d-flex justify-content-between align-items-center">
                    <span class="badge bg-secondary font-monospace">Casilla ${e(item.cell)}</span>
                    <span class="tag tag-neutral">Disponible</span>
                  </div>
                  <div class="small text-muted mt-2">Casilla lista para siembra comunitaria</div>
                  <div class="mt-2 text-end">
                    ${canManageCrops ? `<button type="button" class="btn btn-sm btn-outline-success" data-action="new-crop" data-cell="${e(item.cell)}">${icon('plus-lg')} Sembrar</button>` : '<span class="small text-muted">Solo lectura</span>'}
                  </div>
                </div>`;
            }
            const c = item.crop;
            const watering = c.activities?.find(a => a.task === 'RIEGO');
            return `
              <div class="kp-parcel-card is-occupied">
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <span class="badge bg-forest font-monospace">Casilla ${e(item.cell)}</span>
                  <div class="d-flex gap-1">
                    <span class="tag ${c.plant.thermal === 'CALIENTE' ? 'tag-hot' : 'tag-cold'}">${c.plant.thermal === 'CALIENTE' ? 'Cálida' : 'Fresca'}</span>
                    <span class="tag tag-approved">${e(STAGE_LABELS[c.stage] || 'Etapa no disponible')}</span>
                  </div>
                </div>
                <div class="mb-2">${renderGrowthIndicator(c.stage, true)}</div>
                <div class="d-flex align-items-center gap-2 mb-2">
                  ${c.plant.imageUrl ? `<img src="${e(c.plant.imageUrl)}" alt="${e(c.plant.commonName)}" class="rounded-circle" style="width:36px;height:36px;object-fit:cover">` : icon('flower2', 'fs-3 text-success')}
                  <div>
                    <strong class="d-block text-forest">${e(c.plant.commonName)}</strong>
                    <small class="text-muted fst-italic">${e(c.plant.scientific)}</small>
                  </div>
                </div>
                <div class="small text-muted d-flex justify-content-between py-1 border-top border-bottom mb-2">
                  <span>Técnica: <strong>${e(cap(c.technique))}</strong></span>
                  <span>Riego: <strong>${watering ? shortDate(watering.createdAt) : 'Sin registro'}</strong></span>
                </div>
                <div class="text-end">
                  <button type="button" class="btn btn-sm btn-outline-forest" data-action="crop-detail" data-id="${e(c.id)}">Gestionar parcela</button>
                </div>
              </div>`;
          }).join('') : `<div class="p-4 text-center text-muted bg-paper rounded-3 border">Ninguna casilla coincide con los filtros actuales.</div>`}
        </div>`;
    }

    const rowLetters = Array.from({ length: garden.rows }, (_, i) => String.fromCharCode(65 + i));
    const colNumbers = Array.from({ length: garden.cols }, (_, i) => i + 1);
    const byCell = new Map(items.map(x => [x.cell, x]));
    const fence = describeGardenFence(garden.fence);

    return `
      <div class="garden-plot-shell arch-${e(garden.architecture)} ${fence.classes} mt-3">
        <div class="garden-plot-banner">
          <div>
            <strong>${e(ARCH_LABELS[garden.architecture] || cap(garden.architecture))}</strong> · Suelo ${e(cap(garden.soil))} · Cerramiento: ${e(fence.label)}
          </div>
          <div class="garden-drip-bar">
            ${icon('droplet-fill')} Riego: ${e(cap(garden.irrigation))} · Abono: ${e(cap(garden.fertilizer))}
          </div>
        </div>
        <div class="garden-matrix-scroll">
          <div class="garden-matrix" id="gardenMatrix" data-zoom="${e(state.gridFilter.zoom || 'normal')}" style="--grid-cols:${garden.cols}">
            <div class="grid-corner-head" title="Fila / Columna">F/C</div>
            ${colNumbers.map(c => `<div class="grid-col-head">${c}</div>`).join('')}
            ${rowLetters.map(r => `
              <div class="grid-row-head">${r}</div>
              ${colNumbers.map(c => {
                const cell = `${r}${c}`;
                const item = byCell.get(cell);
                const html = renderParcelCell(cell, item?.crop, canManageCrops);
                return item?.visible ? html : html.replace('<button ', '<button hidden ');
              }).join('')}
            `).join('')}
          </div>
        </div>
      </div>`;
  }

  function renderActiveCropsCatalog() {
    const crops = (state.gardenDetail?.garden?.crops || [])
      .filter(crop => crop.active !== false)
      .slice()
      .sort((a, b) => String(a.cell || '').replace('-', '').localeCompare(
        String(b.cell || '').replace('-', ''), 'es', { numeric: true, sensitivity: 'base' }
      ));
    const query = activeCropsQuery.trim().toLocaleLowerCase('es');
    const visibleCrops = crops.filter(crop => [crop.plant?.commonName, crop.plant?.scientific, crop.cell]
      .some(value => String(value || '').toLocaleLowerCase('es').includes(query)));

    return `
      <p class="small text-muted mb-3" aria-live="polite">${visibleCrops.length} de ${crops.length} cultivos activos visibles</p>
      ${!crops.length
        ? '<div class="garden-log-empty">Aún no hay cultivos activos en este huerto.</div>'
        : !visibleCrops.length
          ? '<div class="garden-log-empty">Ningún cultivo coincide con la búsqueda.</div>'
          : `<div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">
            ${visibleCrops.map(crop => {
              const plant = crop.plant;
              const thumb = plantThumb(plant);
              const cycleMonths = plant?.cycleMonths;
              return `
                <div class="col">
                  <article class="panel h-100 d-flex flex-column border rounded-3 p-3" data-crop-id="${e(crop.id)}" data-cell="${e(crop.cell)}">
                    <div class="d-flex gap-3 align-items-start mb-2">
                      ${thumb
                        ? `<img src="${e(thumb)}" data-fallback-src="/assets/plants/planta-fallback.svg" loading="lazy" alt="${e(plant.commonName)}" class="rounded" style="width:76px;height:76px;object-fit:cover">`
                        : `<span class="fs-2 text-success" aria-hidden="true">${icon('flower2')}</span>`}
                      <div class="min-w-0">
                        <span class="badge text-bg-success font-monospace">Casilla ${e(crop.cell)}</span>
                        <h3 class="card-title mt-2 mb-1">${e(plant.commonName)}</h3>
                        <p class="small fst-italic text-muted mb-0">${e(plant.scientific)}</p>
                      </div>
                    </div>
                    <div class="d-flex gap-2 flex-wrap mb-2">
                      <span class="tag tag-approved">${e(STAGE_LABELS[crop.stage] || 'Etapa no disponible')}</span>
                      <span class="tag ${plant.thermal === 'CALIENTE' ? 'tag-hot' : 'tag-cold'}">${plant.thermal === 'CALIENTE' ? 'Cálida' : 'Fresca / fría'}</span>
                      ${Number.isInteger(cycleMonths) && cycleMonths > 0 ? `<span class="kp-cycle-badge badge text-bg-light">Ciclo estimado: ${e(cycleMonths)} ${cycleMonths === 1 ? 'mes' : 'meses'}</span>` : ''}
                    </div>
                    ${renderGrowthIndicator(crop.stage)}
                    <div class="small text-muted mt-2 mb-3">
                      ${crop.createdAt ? `<div>Registrado: ${e(shortDate(crop.createdAt))}</div>` : ''}
                      ${crop.technique ? `<div>Técnica: ${e(cap(crop.technique))}</div>` : ''}
                    </div>
                    <div class="mt-auto d-flex flex-wrap gap-2">
                      <button type="button" class="btn btn-sm btn-outline-forest" data-action="crop-detail" data-id="${e(crop.id)}">Consultar cultivo</button>
                      ${state.gardenDetail?.canManageCrops ? `<button type="button" class="kp-rotate-btn btn-sm" data-action="rotate-crop" data-id="${e(crop.id)}">${icon('arrow-repeat')} Finalizar ciclo / Rotar</button>` : ''}
                    </div>
                  </article>
                </div>`;
            }).join('')}
          </div>`}`;
  }

  function renderHistoryCatalog() {
    const history = state.gardenHistory || [];
    if (!history.length) {
      return '<div class="garden-log-empty">Aún no existen ciclos finalizados en este huerto. Cuando coseches y pulses «Finalizar ciclo / Rotar casilla», el cultivo se archivará aquí conservando sus evidencias y puntos.</div>';
    }
    return `
      <p class="small text-muted mb-3">${history.length} ${history.length === 1 ? 'ciclo archivado' : 'ciclos archivados'} (todas las evidencias y puntos se conservan intactos).</p>
      <div class="row row-cols-1 row-cols-md-2 g-3">
        ${history.map(crop => {
          const plant = crop.plant || {};
          const approvedCount = crop._count?.activities ?? 0;
          return `
            <div class="col">
              <article class="kp-history-card h-100">
                <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
                  <div>
                    <span class="badge text-bg-secondary font-monospace me-1">Casilla ${e(crop.cell)}</span>
                    <span class="tag ${plant.thermal === 'CALIENTE' ? 'tag-hot' : 'tag-cold'}">${plant.thermal === 'CALIENTE' ? 'Cálida' : 'Fresca / fría'}</span>
                  </div>
                  <span class="badge bg-success-subtle text-success border border-success-subtle">${icon('check2-circle')} ${e(approvedCount)} evidencias</span>
                </div>
                <h3 class="kp-history-title h6 mt-2">${e(plant.commonName || 'Especie archivada')}</h3>
                <p class="kp-history-meta fst-italic mb-2">${e(plant.scientific || '')}</p>
                <div class="small text-muted">
                  <div>${icon('calendar-check')} Finalizado: <strong>${e(shortDate(crop.finishedAt))}</strong></div>
                  <div>${icon('layers')} Técnica: ${e(cap(crop.technique))} · Propagación: ${e(cap(crop.propagation))}</div>
                  ${crop.rotationNote ? `<div class="mt-1 fst-italic">«${e(crop.rotationNote)}»</div>` : ''}
                </div>
              </article>
            </div>`;
        }).join('')}
      </div>`;
  }

  function rotateCropModal(cropId) {
    const g = state.gardenDetail?.garden;
    const c = g?.crops?.find(x => x.id === cropId);
    if (!g || !c) return;
    const recommended = (state.plants || []).filter(p => p.soils?.some(s => s.soil === g.soil) && p.id !== c.plantId);
    const others = (state.plants || []).filter(p => !recommended.some(r => r.id === p.id));
    const plantOptions = [
      ['', 'Solo archivar ciclo y dejar la casilla libre'],
      ...recommended.map(p => [p.id, `★ ${p.commonName} (${p.scientific}) — Recomendada para suelo ${cap(g.soil)}`]),
      ...others.map(p => [p.id, `${p.commonName} (${p.scientific})`])
    ];

    form(
      'rotate-crop',
      `<input type="hidden" name="gardenId" value="${e(g.id)}">
       <input type="hidden" name="cropId" value="${e(c.id)}">
       <div class="p-3 rounded-3 bg-paper border mb-3 small">
         <strong>Casilla ${e(c.cell)} · ${e(c.plant.commonName)}</strong>
         <p class="mb-0 text-muted mt-1">Al finalizar este ciclo, todas las evidencias fotográficas y puntos acreditados se conservarán intactos en el <strong>Historial de Ciclos Cosechados</strong>.</p>
       </div>
       <div class="mb-3">
         <label class="field-label" for="f_rotationNote">Nota de cierre o cosecha (opcional)</label>
         <textarea id="f_rotationNote" name="rotationNote" class="form-control" rows="2" maxlength="500" placeholder="Ej.: Cosecha finalizada satisfactoriamente en luna menguante..."></textarea>
       </div>
       <div class="mb-3">
         ${select('¿Deseas sembrar una nueva especie en esta misma casilla?', 'replacementPlantId', plantOptions, '')}
       </div>
       <div class="form-grid mb-2">
         ${select('Técnica de siembra (si reemplazas)', 'technique', ['SURCOS', 'TERRAZAS', 'CAMELLONES', 'RECIPIENTES'], 'SURCOS')}
         ${select('Propagación (si reemplazas)', 'propagation', ['SEMILLAS', 'ESTACAS', 'ESQUEJES', 'PLANTULAS'], 'SEMILLAS')}
       </div>
       <div>
         <label class="field-label" for="f_rot_notes">Notas para el nuevo ciclo (opcional)</label>
         <input id="f_rot_notes" name="notes" type="text" class="form-control" maxlength="300" placeholder="Ej.: Rotación recomendada para descansar el suelo">
       </div>`,
      'Finalizar ciclo y confirmar',
      'md',
      `Finalizar ciclo / Rotar casilla ${c.cell}`,
      g.name
    );
  }

  async function submitRotateCrop(values) {
    const payload = {
      rotationNote: values.rotationNote || ''
    };
    if (values.replacementPlantId) {
      payload.replacement = {
        plantId: values.replacementPlantId,
        technique: values.technique || 'SURCOS',
        propagation: values.propagation || 'SEMILLAS',
        notes: values.notes || ''
      };
    }
    const out = await post(`/api/huertos/${encodeURIComponent(values.gardenId)}/cultivos/${encodeURIComponent(values.cropId)}/rotar`, payload);
    closeModal();
    toast(out.message || 'Ciclo finalizado y archivado correctamente.');
    playAchievement('crop-seeded');
    await render();
  }

  function setGardenTab(tab) {
    if (!['board', 'catalog', 'history'].includes(tab) || !state.gardenDetail) return;
    syncGardenView(state.gardenDetail.garden.id);
    gardenTab = tab;
    for (const name of ['board', 'catalog', 'history']) {
      const panel = $(`#garden-panel-${name}`);
      const button = $(`#garden-tab-${name}`);
      if (panel) {
        panel.hidden = name !== tab;
        panel.classList.toggle('d-none', name !== tab);
      }
      if (button) {
        button.setAttribute('aria-pressed', name === tab ? 'true' : 'false');
        button.setAttribute('aria-selected', name === tab ? 'true' : 'false');
        button.classList.toggle('active', name === tab);
        button.classList.toggle('btn-forest', name === tab);
        button.classList.toggle('btn-outline-forest', name !== tab);
      }
    }
  }

  function updateActiveCropsSearch(value) {
    if (!state.gardenDetail) return;
    syncGardenView(state.gardenDetail.garden.id);
    activeCropsQuery = value;
    const mount = $('#activeCropsCatalogMount');
    if (mount) mount.innerHTML = renderActiveCropsCatalog();
  }

  function gardenPage() {
    const data = state.gardenDetail;
    if (!data) return empty('exclamation-circle', 'Huerto no disponible', 'No se ha podido abrir la ficha de este huerto.');
    const { garden: g, canManageCrops, canRegisterActivity, canEditGarden, canViewStats, isOwner } = data;
    const fence = describeGardenFence(g.fence);
    syncGardenView(g.id);
    const isAdmin = state.user?.role === 'ADMINISTRADOR';
    const allItems = getFilteredGardenCells(g);
    const visibleCount = allItems.filter(x => x.visible).length;

    const headerActions = `
      ${canEditGarden ? `<button type="button" class="btn-outline-forest btn-sm-soft" data-action="edit-garden" data-id="${e(g.id)}">${icon('pencil-square')} Editar huerto</button>` : ''}
      ${isAdmin && g.status !== 'ACTIVO' ? `<button type="button" class="btn-forest btn-sm-soft" data-action="approve-garden" data-id="${e(g.id)}">${icon('check-lg')} Aprobar huerto</button>` : ''}
      ${isAdmin && g.status === 'PENDIENTE' ? `<button type="button" class="btn-outline-forest btn-sm-soft" data-action="observe-garden" data-id="${e(g.id)}">${icon('chat-left-text')} Observar</button>` : ''}
      ${status(g.status)}
    `;

    const selector = (key, title, values) => `
      <label>${title}
        <select class="form-select" data-grid-filter="${key}">
          ${values.map(([v, label]) => `<option value="${e(v)}" ${state.gridFilter[key] === v ? 'selected' : ''}>${e(label)}</option>`).join('')}
        </select>
      </label>`;
    const opts = values => [['TODAS', 'Todas'], ...values.map(x => [x, cap(x)])];

    const stats = state.gardenStats;
    const statsHtml = (canViewStats && stats) ? `
      <section class="mt-4">
        <div class="section-heading">
          <div>
            <p class="kicker">Métricas en tiempo real</p>
            <h2>Estadísticas del huerto</h2>
          </div>
          <span class="tag tag-approved">PRJ: ${fmt(stats.rankingScore)}</span>
        </div>
        <div class="stats-grid-4">
          <div class="stat-mini-box"><span>Ocupación de parcelas</span><strong>${stats.occupiedCells} / ${stats.totalCells} (${stats.occupancyPct}%)</strong></div>
          <div class="stat-mini-box"><span>Balance térmico</span><strong>${stats.thermal.CALIENTE} cálidas · ${stats.thermal.FRIA} frías</strong></div>
          <div class="stat-mini-box"><span>Apego lunar</span><strong>${stats.lunarCompliancePct}% (${stats.lunarOptimalCount}/${stats.totalActivities})</strong></div>
          <div class="stat-mini-box"><span>Puntos acreditados</span><strong>${fmt(stats.totalApprovedPoints)} pts</strong></div>
        </div>
      </section>` : '';

    const logItems = state.gardenActivities || [];

    return `
      <div class="garden-compact-header mb-3">
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
          <div class="d-flex align-items-center gap-2">
            <button type="button" class="link-inline" data-nav="huertos">${icon('arrow-left')} Huertos</button>
            <span class="text-muted">/</span>
            <span class="text-muted small">${e(g.community.name)}</span>
          </div>
          <div class="d-flex align-items-center gap-2 flex-wrap">
            ${headerActions}
          </div>
        </div>

        <div class="d-flex justify-content-between align-items-baseline flex-wrap gap-2">
          <div>
            <h1 class="garden-compact-title m-0">${e(g.name)}</h1>
            <div class="garden-meta-pills d-flex align-items-center gap-2 flex-wrap mt-1">
              <span class="badge bg-light text-dark border">${icon('geo-alt')} ${e(g.parish)}, ${e(g.province)}</span>
              <span class="badge bg-light text-dark border">${icon('grid-3x3')} ${g.rows} × ${g.cols} (${g.rows * g.cols} parcelas)</span>
              <span class="badge bg-light text-dark border">${icon('rulers')} ${fmt(g.area)} m²</span>
              <span class="badge bg-light text-dark border">${icon('droplet')} ${e(IRRIGATION_LABELS[g.irrigation]?.label || g.irrigation)}</span>
              <span class="badge bg-light text-dark border">${icon('layers')} Suelo ${e(cap(g.soil))}</span>
              ${!isOwner && !isAdmin && state.user ? `<span class="badge bg-success-subtle text-success border border-success-subtle">${icon('shield-check')} Colaborador</span>` : ''}
            </div>
          </div>
        </div>

        ${g.observations ? `<div class="demo-alert mt-2 py-1 px-3 small">${icon('chat-left-text')} <strong>Observación técnica:</strong> ${e(g.observations)}</div>` : ''}
      </div>

      <div class="garden-section">
        <div>
          <div class="panel">
            <nav class="kp-garden-tabs d-flex gap-2 flex-wrap mb-3" aria-label="Vistas del huerto">
              <button type="button" id="garden-tab-board" class="btn fw-semibold ${gardenTab === 'board' ? 'btn-forest active' : 'btn-outline-forest'}" data-action="garden-tab" data-garden-tab="board" aria-controls="garden-panel-board" aria-pressed="${gardenTab === 'board'}" aria-selected="${gardenTab === 'board'}">Tablero 2D (Espejo Digital)</button>
              <button type="button" id="garden-tab-catalog" class="btn fw-semibold ${gardenTab === 'catalog' ? 'btn-forest active' : 'btn-outline-forest'}" data-action="garden-tab" data-garden-tab="catalog" aria-controls="garden-panel-catalog" aria-pressed="${gardenTab === 'catalog'}" aria-selected="${gardenTab === 'catalog'}">Mis Plantas Activas (${(g.crops || []).length})</button>
              <button type="button" id="garden-tab-history" class="btn fw-semibold ${gardenTab === 'history' ? 'btn-forest active' : 'btn-outline-forest'}" data-action="garden-tab" data-garden-tab="history" aria-controls="garden-panel-history" aria-pressed="${gardenTab === 'history'}" aria-selected="${gardenTab === 'history'}">Historial de Ciclos (${(state.gardenHistory || []).length})</button>
            </nav>
            <section id="garden-panel-board" role="region" aria-labelledby="garden-tab-board" ${gardenTab !== 'board' ? 'hidden class="d-none"' : ''}>
            <div class="section-heading mt-0 mb-3">
              <div>
                <h2>Mapa de parcelas (${g.rows} × ${g.cols})</h2>
                <p>Selecciona una parcela libre para sembrar o una ocupada para consultar y registrar labores.</p>
              </div>
              <div class="d-flex gap-2 align-items-center">
                <div class="btn-group btn-group-sm" role="group" aria-label="Modo de visualización">
                  <button type="button" class="btn ${state.gridFilter.view === 'grid' ? 'btn-success' : 'btn-outline-secondary'}" data-action="grid-view" data-view="grid">${icon('grid-3x3-gap')} Vista de huerto</button>
                  <button type="button" class="btn ${state.gridFilter.view === 'list' ? 'btn-success' : 'btn-outline-secondary'}" data-action="grid-view" data-view="list">${icon('table')} Vista de gestión</button>
                </div>
              </div>
            </div>

            <div class="garden-filter-toolbar">
              <div class="garden-filter-heading">
                <strong>${icon('sliders')} Filtros y exploración</strong>
                <div class="d-flex align-items-center gap-2">
                  <span id="gridCount">${visibleCount} de ${allItems.length} parcelas visibles</span>
                  <button type="button" class="btn btn-sm btn-outline-secondary py-0 px-2" data-action="reset-grid-filters" title="Limpiar filtros">Limpiar</button>
                </div>
              </div>
              <div class="garden-filter-fields">
                <label>Buscar planta o casilla
                  <input type="search" class="form-control form-control-sm" id="gridSearchInput" placeholder="Ej. A1, Ruda..." value="${e(state.gridFilter.q || '')}" style="height:36px;padding:6px 10px!important;">
                </label>
                ${selector('row', 'Fila', opts(Array.from({ length: g.rows }, (_, i) => String.fromCharCode(65 + i))))}
                ${selector('col', 'Columna', opts(Array.from({ length: g.cols }, (_, i) => String(i + 1))))}
                ${selector('plant', 'Planta', opts([...new Set(g.crops.map(c => c.plant.commonName))]))}
                ${selector('stage', 'Etapa', opts(['PREPARACION', 'SIEMBRA', 'CRECIMIENTO', 'COSECHA']))}
                ${selector('thermal', 'Cualidad térmica', opts(['CALIENTE', 'FRIA']))}
                ${selector('occupancy', 'Espacio', [['TODAS', 'Todos'], ['LIBRE', 'Libres'], ['OCUPADA', 'Ocupadas']])}
                <label>Escala visual
                  <select class="form-select" data-grid-filter="zoom">
                    <option value="compact" ${state.gridFilter.zoom === 'compact' ? 'selected' : ''}>Compacta</option>
                    <option value="normal" ${state.gridFilter.zoom === 'normal' ? 'selected' : ''}>Normal</option>
                    <option value="large" ${state.gridFilter.zoom === 'large' ? 'selected' : ''}>Amplia</option>
                  </select>
                </label>
              </div>
            </div>

            <div id="gardenGridMount">${renderGardenGridOrTable(g, canManageCrops)}</div>

            <div class="garden-legend-bar mt-3">
              <span><span class="tag tag-hot">Borde rojo</span> Planta cálida</span>
              <span><span class="tag tag-cold">Borde verde</span> Planta fresca/fría</span>
              <span><strong>Preparación:</strong> ${STAGE_PROGRESS.PREPARACION}% · Solo tierra</span>
              <span><strong>Siembra:</strong> ${STAGE_PROGRESS.SIEMBRA}% · Brote</span>
              <span><strong>Crecimiento:</strong> ${STAGE_PROGRESS.CRECIMIENTO}% · Planta en desarrollo</span>
              <span><strong>Cosecha:</strong> ${STAGE_PROGRESS.COSECHA}% · Planta lista para cosecha</span>
            </div>
            </section>
            <section id="garden-panel-catalog" role="region" aria-labelledby="garden-tab-catalog" ${gardenTab !== 'catalog' ? 'hidden class="d-none"' : ''}>
              <h2 class="card-title mb-2">Mis Plantas Activas del Huerto</h2>
              <label class="field-label" for="activeCropsSearchInput">Buscar cultivo por planta o casilla</label>
              <input type="search" id="activeCropsSearchInput" class="form-control mb-3" value="${e(activeCropsQuery)}" placeholder="Nombre común, científico o casilla">
              <div id="activeCropsCatalogMount">${renderActiveCropsCatalog()}</div>
            </section>
            <section id="garden-panel-history" role="region" aria-labelledby="garden-tab-history" ${gardenTab !== 'history' ? 'hidden class="d-none"' : ''}>
              <h2 class="card-title mb-2">Historial de Ciclos Cosechados</h2>
              <div id="gardenHistoryMount">${renderHistoryCatalog()}</div>
            </section>
          </div>

          ${statsHtml}

          <div class="section-heading">
            <h2>Plantas recomendadas para suelo ${e(cap(g.soil))}</h2>
          </div>
          <div class="panel">
            <p class="card-copy">Compatibilidad agronómica basada en las fichas botánicas registradas en el catálogo.</p>
            <div class="d-flex gap-2 flex-wrap">
              ${state.plants.filter(p => p.soils.some(s => s.soil === g.soil)).map(p => `<button type="button" class="tag tag-neutral border-0" data-action="plant-detail" data-id="${e(p.id)}">${e(p.commonName)}</button>`).join('') || '<span class="tiny-note">No hay plantas registradas para este suelo aún.</span>'}
            </div>
          </div>
        </div>

        <aside class="garden-aside">
          <div class="panel">
            <p class="kicker">Ficha del terreno</p>
            <div class="mb-3 rounded-3 overflow-hidden" style="height:130px;border:1px solid var(--line)">
              <img src="${e(ARCH_IMAGES[g.architecture] || ARCH_IMAGES.TIERRA)}" alt="${e(ARCH_LABELS[g.architecture] || g.architecture)}" style="width:100%;height:100%;object-fit:cover;">
            </div>
            ${[
              ['Comunidad', g.community.name],
              ['Tipología', ARCH_LABELS[g.architecture] || cap(g.architecture)],
              ['Área', fmt(g.area) + ' m²'],
              ['Coordenadas', `${fmt(g.latitude)}, ${fmt(g.longitude)}`],
              ['Orientación', cap(g.orientation)],
              ['Cerramiento', fence.label],
              ['Tipo de suelo', cap(g.soil)],
              ['Riego', cap(g.irrigation)],
              ['Abono', cap(g.fertilizer)]
            ].map(([a, b]) => `<div class="field-pair"><span>${e(a)}</span><span>${e(b)}</span></div>`).join('')}
          </div>
          <div class="panel">
            <p class="kicker">Bitácora del huerto</p>
            <h3 class="card-title" style="font-size:20px">Cada labor cuenta.</h3>
            <p class="card-copy">${canRegisterActivity ? 'Selecciona una parcela ocupada para registrar su labor con fotografía real.' : 'Consulta las labores registradas abajo.'}</p>
            <button type="button" class="btn-forest w-100" data-action="scroll-log">Ver bitácora del huerto ${icon('arrow-down')}</button>
          </div>
        </aside>
      </div>

      <section class="garden-log" id="garden-log">
        <div class="section-heading">
          <div>
            <p class="kicker">Historial del huerto</p>
            <h2>Bitácora de actividades</h2>
            <p>Labores y evidencias registradas en ${e(g.name)}.</p>
          </div>
          <span class="tag tag-neutral">${logItems.length} registros</span>
        </div>
        ${logItems.length
          ? `<div class="activities-list">${logItems.map(a => activityCard(a)).join('')}</div>`
          : `<div class="garden-log-empty">${icon('journal-richtext')}<div><strong>Aún no hay actividades en este huerto.</strong><span>Selecciona una planta del tablero para registrar su cuidado.</span></div></div>`}
      </section>`;
  }

  function cropModal(cell) {
    const g = state.gardenDetail.garden;
    if (!state.plants.length) {
      toast('El catálogo aún no tiene plantas registradas.', false);
      return;
    }
    const recommended = state.plants.filter(p => p.soils.some(s => s.soil === g.soil));
    const rest = state.plants.filter(p => !recommended.some(r => r.id === p.id));
    const orderedPlants = [...recommended, ...rest];
    let plantaSeleccionada = orderedPlants[0];

    const renderCompactPlant = (p) => {
      if (!p) return '';
      const thumb = plantThumb(p);
      const isCompat = p.soils?.some(s => s.soil === g.soil);
      return `
        <div class="kp-selected-plant-thumb ${p.thermal === 'CALIENTE' ? 'hot' : ''}">
          ${thumb ? `<img src="${e(thumb)}" data-fallback-src="/assets/plants/planta-fallback.svg" alt="${e(p.commonName)}">` : icon('flower2')}
        </div>
        <div class="kp-selected-plant-info">
          <div class="d-flex align-items-center gap-2 flex-wrap">
            <strong>${e(p.commonName)}</strong>
            <span class="tag ${p.thermal === 'CALIENTE' ? 'tag-hot' : 'tag-cold'}">${p.thermal === 'CALIENTE' ? 'Cálida' : 'Fresca'}</span>
            ${isCompat ? `<span class="tag tag-approved">Compatible con ${e(cap(g.soil))}</span>` : ''}
          </div>
          <div class="tiny-note fst-italic">${e(p.scientific)}</div>
          <div class="tiny-note">${icon('layers')} Suelos: ${e(p.soils?.map(s => cap(s.soil)).join(', ') || 'General')}</div>
        </div>`;
    };

    openWizardModal({
      key: 'crop',
      icon: 'flower1',
      title: 'Asociar planta a casilla',
      subtitle: `Casilla ${cell} · ${g.name}`,
      submitLabel: 'Guardar cultivo',
      extraHiddenHtml: `
        <input type="hidden" name="gardenId" value="${e(g.id)}">
        <input type="hidden" name="cell" value="${e(cell)}">
        <input type="hidden" name="plantId" id="selectedCropPlantId" value="${e(plantaSeleccionada.id)}">`,
      steps: [
        {
          stepId: 'select-plant',
          title: 'Selección de especie botánica',
          subtitle: 'Elige la planta del catálogo medicinal',
          html: `
            <div class="kp-parcel-context-bar mb-2">
              <span>${icon('geo-alt')} Parcela <strong>${e(cell)}</strong></span>
              <span>${icon('layers')} Suelo <strong>${e(cap(g.soil))}</strong></span>
              <span>${e(g.name)}</span>
            </div>

            <div class="kp-selected-plant-strip mb-2" id="cropPlantPreview">
              ${renderCompactPlant(plantaSeleccionada)}
            </div>

            <div class="kp-plant-picker mb-2">
              <div class="d-flex align-items-center justify-content-between gap-2 mb-1">
                <label class="field-label mb-0" for="cropPlantSearch">Especies disponibles (${orderedPlants.length})</label>
                <input type="search" id="cropPlantSearch" class="form-control form-control-sm kp-picker-search" placeholder="Filtrar planta...">
              </div>
              <div class="kp-plant-picker-list" id="cropPlantPickerList" role="listbox" aria-label="Especies medicinales" style="max-height: 190px;">
                ${orderedPlants.map((p, idx) => {
                  const thumb = plantThumb(p);
                  const compat = p.soils?.some(s => s.soil === g.soil);
                  return `
                    <button type="button" class="kp-picker-option ${idx === 0 ? 'selected' : ''}" data-pick-plant="${e(p.id)}" data-search-text="${e((p.commonName + ' ' + p.scientific + ' ' + (p.soils || []).map(s => s.soil).join(' ')).toLowerCase())}" role="option" aria-selected="${idx === 0 ? 'true' : 'false'}">
                      <span class="kp-opt-thumb">${thumb ? `<img src="${e(thumb)}" data-fallback-src="/assets/plants/planta-fallback.svg" alt="">` : icon('flower2')}</span>
                      <span class="kp-opt-text">
                        <strong>${e(p.commonName)}</strong>
                        <small>${e(p.scientific)}</small>
                      </span>
                      <span class="kp-opt-badges">
                        ${compat ? '<span class="tag tag-approved">Suelo OK</span>' : ''}
                        <span class="parcel-thermal-dot ${p.thermal === 'CALIENTE' ? 'hot' : 'cold'}"></span>
                      </span>
                    </button>`;
                }).join('')}
              </div>
            </div>`
        },
        {
          stepId: 'technique',
          title: 'Manejo agronómico y técnicas',
          subtitle: 'Técnica de siembra y forma de propagación',
          html: `
            <div class="form-grid mb-3">
              ${select('Técnica de siembra', 'technique', ['SURCOS', 'TERRAZAS', 'CAMELLONES', 'RECIPIENTES'])}
              ${select('Forma de propagación', 'propagation', ['SEMILLAS', 'ESTACAS', 'ESQUEJES', 'PLANTULAS'])}
            </div>
            <div>
              <label class="field-label" for="f_crop_notes">Notas de parcela (opcional)</label>
              <input id="f_crop_notes" name="notes" type="text" class="form-control" maxlength="300" placeholder="Observaciones breves de siembra...">
            </div>`
        },
        {
          stepId: 'review',
          title: 'Revisión y siembra',
          subtitle: 'Confirma la asociación del cultivo',
          html: `
            <div class="p-3 bg-light border rounded-3 mb-3">
              <h6 class="fw-bold mb-2 text-forest">${icon('flower2')} Resumen de siembra</h6>
              <div class="d-grid gap-2 small">
                <div class="d-flex justify-content-between"><span class="text-muted">Planta:</span> <strong id="w_crop_pname">—</strong></div>
                <div class="d-flex justify-content-between"><span class="text-muted">Parcela:</span> <strong id="w_crop_cell">${e(cell)}</strong></div>
                <div class="d-flex justify-content-between"><span class="text-muted">Técnica:</span> <span id="w_crop_tech">—</span></div>
                <div class="d-flex justify-content-between"><span class="text-muted">Propagación:</span> <span id="w_crop_prop">—</span></div>
              </div>
            </div>
            <div class="p-2 bg-paper border rounded-3 small">
              <strong class="text-forest">${icon('moon-stars')} Calendario lunar:</strong>
              <span>Siembra recomendada en luna creciente para potenciar el vigor y desarrollo vegetativo.</span>
            </div>`,
          onEnter: (stepEl, formEl) => {
            const pId = formEl.querySelector('#selectedCropPlantId')?.value;
            const p = state.plants.find(x => x.id === pId) || plantaSeleccionada;
            const tech = formEl.querySelector('select[name="technique"]')?.value || '—';
            const prop = formEl.querySelector('select[name="propagation"]')?.value || '—';
            const pnEl = $('#w_crop_pname');
            const ptEl = $('#w_crop_tech');
            const ppEl = $('#w_crop_prop');
            if (pnEl) pnEl.textContent = `${p.commonName} (${p.scientific})`;
            if (ptEl) ptEl.textContent = cap(tech);
            if (ppEl) ppEl.textContent = cap(prop);
          }
        }
      ],
      onInit: (modalEl, formEl) => {
        const hiddenId = formEl.querySelector('#selectedCropPlantId');
        const box = formEl.querySelector('#cropPlantPreview');
        const list = formEl.querySelector('#cropPlantPickerList');
        const searchInp = formEl.querySelector('#cropPlantSearch');

        if (list && hiddenId && box) {
          list.addEventListener('click', ev => {
            const opt = ev.target.closest('[data-pick-plant]');
            if (!opt) return;
            const p = state.plants.find(x => x.id === opt.dataset.pickPlant);
            if (!p) return;
            plantaSeleccionada = p;
            hiddenId.value = p.id;
            list.querySelectorAll('.kp-picker-option').forEach(b => {
              const active = b === opt;
              b.classList.toggle('selected', active);
              b.setAttribute('aria-selected', active ? 'true' : 'false');
            });
            box.innerHTML = renderCompactPlant(p);
          });
        }
        if (searchInp && list) {
          searchInp.addEventListener('input', () => {
            const q = searchInp.value.trim().toLowerCase();
            list.querySelectorAll('.kp-picker-option').forEach(opt => {
              opt.hidden = Boolean(q && !opt.dataset.searchText.includes(q));
            });
          });
        }
      }
    });
  }

  function cropDetailModal(id) {
    const c = state.gardenDetail.garden.crops.find(x => x.id === id);
    if (!c) return;
    const g = state.gardenDetail.garden;
    const fence = describeGardenFence(g.fence);
    const { canRegisterActivity, canUploadEvidence, canManageCrops, isOwner } = state.gardenDetail;
    const isAdmin = state.user?.role === 'ADMINISTRADOR';
    const canLog = isAdmin || isOwner || (canRegisterActivity && canUploadEvidence);
    const canEditCrop = isAdmin || isOwner || canManageCrops;
    const watering = c.activities?.find(a => a.task === 'RIEGO');
    const approvedActivities = (c.activities || []).filter(a => a.status === 'APROBADA');
    const allActivities = c.activities || [];

    const footerActions = `
      <div class="d-flex justify-content-between align-items-center w-100 gap-2 flex-wrap">
        <div class="d-flex gap-2 flex-wrap">
          ${canEditCrop ? `<button type="button" class="kp-rotate-btn btn-sm" data-action="rotate-crop" data-id="${e(c.id)}">${icon('arrow-repeat')} Finalizar ciclo / Rotar</button>` : ''}
          ${canEditCrop && approvedActivities.length === 0 ? `<button type="button" class="btn btn-sm btn-outline-danger" data-action="delete-crop" data-id="${e(c.id)}" data-gid="${e(c.gardenId)}">${icon('trash')} Liberar casilla</button>` : ''}
        </div>
        <div class="d-flex gap-2">
          <button type="button" class="btn btn-outline-secondary btn-sm px-3" data-bs-dismiss="modal">Cerrar</button>
          ${canLog ? `<button type="button" class="btn btn-sm btn-success px-3" data-action="new-activity" data-id="${e(c.id)}">${icon('camera')} Registrar actividad</button>` : ''}
        </div>
      </div>`;

    showModal(
      c.plant.commonName,
      `<!-- 1. HÉROE BOTÁNICO -->
       <div class="plant-detail-hero ${c.plant.thermal === 'CALIENTE' ? 'hot' : ''}">
         <div class="plant-detail-img-wrap">
           ${c.plant.imageUrl ? `<img src="${e(c.plant.imageUrl)}" alt="${e(c.plant.commonName)}" style="cursor:pointer" data-action="photo-zoom" data-src="${e(c.plant.imageUrl)}" data-title="${e(c.plant.commonName)}">` : icon('flower2', 'fs-1')}
         </div>
         <div>
           <div class="d-flex gap-2 flex-wrap mb-2">
             <span class="tag tag-neutral fw-bold">Casilla ${e(c.cell)}</span>
             <span class="tag ${c.plant.thermal === 'CALIENTE' ? 'tag-hot' : 'tag-cold'}">${c.plant.thermal === 'CALIENTE' ? 'Cálida' : 'Fresca / fría'}</span>
             <span class="tag tag-approved">${e(STAGE_LABELS[c.stage] || 'Etapa no disponible')}</span>
           </div>
           <h3 class="card-title mb-1">${e(c.plant.commonName)}</h3>
           <p class="small fst-italic text-muted mb-0">${e(c.plant.scientific)}${c.plant.family ? ` · Familia ${e(c.plant.family)}` : ''}</p>
         </div>
       </div>
       <div class="mt-2">${renderGrowthIndicator(c.stage)}</div>

       <!-- 2. INFORMACIÓN DE LA PARCELA -->
       <div class="kp-detail-section mt-3">
         <h3 class="kp-detail-heading">${icon('geo-alt')} Ubicación y contexto físico</h3>
         ${kvGrid([
           ['Huerto medicinal', g.name],
           ['Ubicación comunitaria', `${g.parish}, ${g.province}`],
           ['Suelo y arquitectura', `Suelo ${cap(g.soil)} · ${ARCH_LABELS[g.architecture] || cap(g.architecture)}`],
           ['Orientación y cerramiento', `Orientación ${cap(g.orientation)} · Cerramiento: ${fence.label}`]
         ])}
       </div>

       <!-- 3. DATOS AGRÍCOLAS DEL CULTIVO -->
       <div class="kp-detail-section mt-3">
         <h3 class="kp-detail-heading">${icon('flower1')} Datos agronómicos</h3>
         ${kvGrid([
           ['Fecha de siembra', shortDate(c.createdAt)],
           ['Técnica aplicada', cap(c.technique)],
           ['Método de propagación', cap(c.propagation)],
           ['Evidencias aprobadas', `${approvedActivities.length} de ${allActivities.length}`],
           ...(c.notes ? [['Observaciones agronómicas', c.notes]] : [])
         ])}
       </div>

       <!-- 4. SEGUIMIENTO HÍDRICO Y RIEGO -->
       <div class="kp-detail-section mt-3 kp-hydric-section">
         <h3 class="kp-detail-heading">${icon('droplet-fill')} Seguimiento hídrico y riego</h3>
         <div class="kp-hydric-card p-3 rounded-3 border">
           <div class="row g-2">
             <div class="col-sm-6">
               <span class="tiny-note text-muted d-block">Tipo de riego configurado</span>
               <strong class="text-forest">${icon('water')} ${IRRIGATION_LABELS[g.irrigation] || g.irrigation || 'Goteo'}</strong>
             </div>
             <div class="col-sm-6">
               <span class="tiny-note text-muted d-block">Último riego registrado</span>
               <strong class="${watering ? 'text-forest' : 'text-muted'}">${watering ? shortDate(watering.createdAt) : 'Pendiente de primer riego'}</strong>
             </div>
             ${watering ? `
               <div class="col-sm-6 mt-2">
                 <span class="tiny-note text-muted d-block">Método aplicado</span>
                 <span class="tag tag-neutral">${IRRIGATION_LABELS[watering.irrigationType] || watering.irrigationType || 'Goteo'}</span>
               </div>
               <div class="col-sm-6 mt-2">
                 <span class="tiny-note text-muted d-block">Fase lunar / Responsable</span>
                 <small>${watering.phase || 'Luna propicia'} · ${e(watering.volunteer?.name || 'Comunidad')}</small>
               </div>
               ${watering.note ? `<div class="col-12 mt-1"><small class="text-muted fst-italic">"${e(watering.note)}"</small></div>` : ''}
             ` : ''}
           </div>
           ${canLog ? `
             <div class="mt-3 pt-2 border-top text-end">
               <button type="button" class="btn btn-sm btn-outline-forest" data-action="new-activity" data-id="${e(c.id)}" data-default-task="RIEGO">
                 ${icon('droplet-half')} Registrar riego directo
               </button>
             </div>` : ''}
         </div>
       </div>

       <!-- 5. HISTORIAL DE ACTIVIDADES Y EVIDENCIAS CON ZOOM -->
       <div class="kp-detail-section mt-3">
         <h3 class="kp-detail-heading">${icon('journal-bookmark')} Historial de labores y evidencias (${allActivities.length})</h3>
         ${allActivities.length ? `
           <div class="d-grid gap-2">
             ${allActivities.slice(0, 6).map(a => `
               <div class="approved-media p-2 border rounded-3 align-items-center">
                 <button type="button" class="kp-validation-photo-btn kp-mini-photo" data-action="photo-zoom" data-src="/uploads/${e(a.imageName)}" data-title="${e(TASK_LABELS[a.task] || cap(a.task))} · ${e(c.cell)}" data-caption="${e(a.note || '')}" aria-label="Ampliar fotografía">
                   <img src="/uploads/${e(a.imageName)}" alt="Evidencia de ${e(TASK_LABELS[a.task] || cap(a.task))}">
                 </button>
                 <div class="flex-grow-1 min-w-0">
                   <div class="d-flex justify-content-between align-items-center gap-2 flex-wrap">
                     <strong style="font-size:12.5px">${e(TASK_LABELS[a.task] || cap(a.task))}</strong>
                     ${status(a.status)}
                   </div>
                   <span class="tiny-note d-block">${shortDate(a.createdAt)}${a.volunteer ? ` · ${e(a.volunteer.name)}` : ''}</span>
                   ${a.task === 'COSECHA' && (a.harvestPart || a.harvestQuantity) ? `<span class="badge bg-success-subtle text-success small d-inline-block my-1">${icon('basket')} Cosecha: ${e(a.harvestPart || '')}${a.harvestQuantity ? ` (${a.harvestQuantity} ${a.harvestUnit || 'g'})` : ''}</span>` : ''}
                   ${a.task === 'RIEGO' && a.irrigationType ? `<span class="badge bg-info-subtle text-info small d-inline-block my-1">${icon('droplet')} ${IRRIGATION_LABELS[a.irrigationType] || a.irrigationType}</span>` : ''}
                   ${a.note ? `<span class="tiny-note d-block text-break">${e(a.note)}</span>` : ''}
                 </div>
               </div>
             `).join('')}
           </div>
         ` : '<p class="tiny-note mb-0">Aún no se registran labores en esta parcela. Registra la primera evidencia para acreditar su cuidado.</p>'}
       </div>

       ${(!canLog && canRegisterActivity) ? '<div class="kp-inline-notice mt-3">Tienes permiso para registrar actividades, pero requieres <strong>UPLOAD_EVIDENCE</strong> para adjuntar fotografía.</div>' : ''}`,
      { size: 'lg', subtitle: `Parcela ${c.cell} · ${g.name}`, footerHtml: footerActions }
    );
  }

  function refreshGardenGridMount() {
    const mount = $('#gardenGridMount');
    const detail = state.gardenDetail;
    if (!mount || !detail) return;
    mount.innerHTML = renderGardenGridOrTable(detail.garden, detail.canManageCrops);
    const allItems = getFilteredGardenCells(detail.garden);
    const vis = allItems.filter(x => x.visible).length;
    const countEl = $('#gridCount');
    if (countEl) countEl.textContent = `${vis} de ${allItems.length} parcelas visibles`;
    $$('[data-action="grid-view"]').forEach(btn => {
      const active = btn.dataset.view === state.gridFilter.view;
      btn.classList.toggle('btn-success', active);
      btn.classList.toggle('btn-outline-secondary', !active);
    });
  }

  function setGridView(view) {
    state.gridFilter.view = view;
    refreshGardenGridMount();
  }

  function resetGridFilters() {
    state.gridFilter = { ...state.gridFilter, row: 'TODAS', col: 'TODAS', q: '', plant: 'TODAS', stage: 'TODAS', thermal: 'TODAS', occupancy: 'TODAS' };
    if ($('#gridSearchInput')) $('#gridSearchInput').value = '';
    $$('[data-grid-filter]').forEach(sel => {
      if (sel.dataset.gridFilter !== 'zoom') sel.value = 'TODAS';
    });
    refreshGardenGridMount();
  }

  function updateGridSearch(value) {
    state.gridFilter.q = value;
    refreshGardenGridMount();
  }

  function updateGridFilter(key, value) {
    state.gridFilter[key] = value;
    refreshGardenGridMount();
  }

  function deleteCrop(cropId, gardenId) {
    confirmActionModal({
      title: 'Liberar casilla',
      message: '¿Deseas retirar este cultivo y dejar libre la parcela? Solo está permitido cuando no existen evidencias aprobadas.',
      confirmLabel: 'Liberar casilla',
      onConfirm: async () => {
        await request(`/api/huertos/${encodeURIComponent(gardenId)}/cultivos/${encodeURIComponent(cropId)}`, { method: 'DELETE' });
        closeModal();
        toast('Casilla liberada.');
        await render();
      }
    });
  }

  function scrollGardenLog() {
    document.getElementById('garden-log')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }

  async function submitCrop(values) {
    await post(`/api/huertos/${encodeURIComponent(values.gardenId)}/cultivos`, values);
    closeModal();
    await render();
    toast('Cultivo asignado a la parcela.');
    playAchievement('crop-seeded');
  }

  return { renderParcelCell, getFilteredGardenCells, renderGardenGridOrTable, gardenPage,
    cropModal, cropDetailModal, rotateCropModal, submitRotateCrop, refreshGardenGridMount,
    setGridView, resetGridFilters, updateGridSearch, updateGridFilter, renderActiveCropsCatalog,
    setGardenTab, updateActiveCropsSearch, deleteCrop, scrollGardenLog, submitCrop };
}

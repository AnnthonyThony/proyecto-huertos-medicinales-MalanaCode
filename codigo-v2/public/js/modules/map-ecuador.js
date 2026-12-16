import { state, SOILS, ARCH_LABELS } from './state.js';
import { describeGardenFence } from './virtual-grid.js';

const ECUADOR_PROVINCES = [
  'Azuay', 'Bolívar', 'Cañar', 'Carchi', 'Chimborazo', 'Cotopaxi', 'El Oro',
  'Esmeraldas', 'Galápagos', 'Guayas', 'Imbabura', 'Loja', 'Los Ríos',
  'Manabí', 'Morona Santiago', 'Napo', 'Orellana', 'Pastaza', 'Pichincha',
  'Santa Elena', 'Santo Domingo de los Tsáchilas', 'Sucumbíos', 'Tungurahua',
  'Zamora Chinchipe'
];

// Proyección equirectangular calibrada al viewBox 800x600 (ratio 4:3)
// Continental: lon [-81.2, -75.0] -> x [34%, 93%]; lat [1.6, -5.1] -> y [8%, 92%]
// Galápagos (recuadro): lon [-92.0, -89.0] -> x [6%, 26%]; lat [0.8, -1.6] -> y [11%, 36%]
function projectCoordinate(lat, lon) {
  const numLat = Number(lat);
  const numLon = Number(lon);
  if (!Number.isFinite(numLat) || !Number.isFinite(numLon)) {
    return { xPct: 58, yPct: 35, isGalapagos: false };
  }
  if (numLon < -84) {
    const xPct = 6 + ((Math.max(-92.0, Math.min(-89.0, numLon)) - (-92.0)) / 3.0) * 20;
    const yPct = 11 + ((0.8 - Math.max(-1.6, Math.min(0.8, numLat))) / 2.4) * 25;
    return { xPct, yPct, isGalapagos: true };
  }
  const clampedLon = Math.max(-81.2, Math.min(-75.0, numLon));
  const clampedLat = Math.max(-5.1, Math.min(1.6, numLat));
  const xPct = 34 + ((clampedLon - (-81.2)) / 6.2) * 59;
  const yPct = 8 + ((1.6 - clampedLat) / 6.7) * 84;
  return { xPct, yPct, isGalapagos: false };
}

function ecuadorSvgMarkup() {
  return `
    <svg viewBox="0 0 800 600" role="img" aria-label="Mapa geográfico del Ecuador con ubicación de huertos medicinales" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="kpEcLand" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#c6e8b8" />
          <stop offset="50%" stop-color="#a8d8a0" />
          <stop offset="100%" stop-color="#7ec48c" />
        </linearGradient>
        <linearGradient id="kpEcAndes" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#5d9c6c" stop-opacity="0.32" />
          <stop offset="100%" stop-color="#3f7d52" stop-opacity="0.22" />
        </linearGradient>
      </defs>

      <!-- Retícula suave de referencia -->
      <g stroke="rgba(23, 61, 49, 0.1)" stroke-width="1" stroke-dasharray="4 6">
        <line x1="0" y1="150" x2="800" y2="150" />
        <line x1="0" y1="300" x2="800" y2="300" />
        <line x1="0" y1="450" x2="800" y2="450" />
        <line x1="272" y1="0" x2="272" y2="600" />
        <line x1="480" y1="0" x2="480" y2="600" />
        <line x1="650" y1="0" x2="650" y2="600" />
      </g>

      <!-- Línea ecuatorial (Lat 0°) -->
      <line x1="250" y1="168" x2="780" y2="168" stroke="rgba(181, 86, 40, 0.35)" stroke-width="1.5" stroke-dasharray="6 4" />
      <text x="690" y="162" font-size="11" fill="#8c4420" font-weight="600">Línea Ecuatorial 0°</text>

      <!-- Recuadro Galápagos -->
      <rect x="28" y="42" width="196" height="196" rx="14" fill="rgba(255,255,255,0.45)" stroke="rgba(47, 138, 78, 0.35)" stroke-width="1.5" stroke-dasharray="5 4" />
      <text x="42" y="64" font-size="12" fill="#1d4d3a" font-weight="700">Islas Galápagos</text>
      <!-- Silueta simplificada del archipiélago -->
      <g fill="url(#kpEcLand)" stroke="#2f6f46" stroke-width="1.6">
        <path d="M84,126 C78,136 82,160 94,174 C104,172 108,158 102,144 C106,134 98,122 84,126 Z" />
        <ellipse cx="128" cy="158" rx="14" ry="10" />
        <ellipse cx="158" cy="176" rx="11" ry="7" />
        <ellipse cx="114" cy="134" rx="9" ry="7" />
        <ellipse cx="144" cy="126" rx="7" ry="5" />
        <ellipse cx="126" cy="188" rx="8" ry="6" />
      </g>

      <!-- Silueta geográfica aproximada de Ecuador Continental -->
      <path
        d="M 412,56
           L 468,66 L 520,104 L 598,118 L 690,126 L 748,176
           L 724,228 L 700,278 L 656,312 L 620,360 L 570,404
           L 534,462 L 494,508 L 460,552 L 418,522 L 386,486
           L 348,476 L 354,432 L 382,396 L 368,368 L 326,356
           L 292,318 L 284,264 L 296,214 L 322,162 L 366,112 Z"
        fill="url(#kpEcLand)"
        stroke="#27633d"
        stroke-width="2.5"
        stroke-linejoin="round"
      />

      <!-- Franja cordillera de los Andes -->
      <path
        d="M 476,84 C 460,165 448,255 432,350 C 424,415 436,472 454,530 C 482,495 496,420 500,342 C 508,248 518,162 520,104 Z"
        fill="url(#kpEcAndes)"
      />

      <!-- Etiquetas de regiones naturales -->
      <text x="320" y="278" font-size="13" fill="#1c4a37" font-weight="700" opacity="0.8">COSTA</text>
      <text x="442" y="294" font-size="13" fill="#1c4a37" font-weight="700" opacity="0.85">SIERRA</text>
      <text x="568" y="246" font-size="13" fill="#1c4a37" font-weight="700" opacity="0.8">AMAZONÍA</text>

      <!-- Referencia de ciudades clave -->
      <g fill="#173d31" font-size="10.5" font-weight="600" opacity="0.72">
        <circle cx="484" cy="182" r="2.5" /><text x="492" y="185">Quito</text>
        <circle cx="366" cy="342" r="2.5" /><text x="374" y="346">Guayaquil</text>
        <circle cx="456" cy="402" r="2.5" /><text x="464" y="406">Cuenca</text>
        <circle cx="566" cy="212" r="2.5" /><text x="574" y="216">Tena</text>
      </g>
    </svg>`;
}

export function createMapEcuadorModule({
  $, e, cap, icon, fmt, pageHead, status, empty, request
}) {
  const filters = { province: 'TODAS', soil: 'TODAS' };
  let selectedId = null;
  let loadStatus = 'idle';
  let loadError = '';

  async function loadMapGardens() {
    loadStatus = 'loading';
    loadError = '';
    const params = new URLSearchParams();
    if (filters.province !== 'TODAS') params.set('province', filters.province);
    if (filters.soil !== 'TODAS') params.set('soil', filters.soil);
    const qs = params.toString();
    try {
      const data = await request(`/api/huertos/mapa${qs ? '?' + qs : ''}`);
      state.mapGardens = Array.isArray(data.gardens) ? data.gardens : [];
      if (selectedId && !state.mapGardens.some(g => g.id === selectedId)) {
        selectedId = state.mapGardens[0]?.id || null;
      } else if (!selectedId && state.mapGardens.length) {
        selectedId = state.mapGardens[0].id;
      }
      loadStatus = 'ready';
    } catch (err) {
      loadStatus = 'error';
      loadError = err.message;
      state.mapGardens = [];
    }
    refreshMapMount();
  }

  function popupHtml(garden, coords) {
    if (!garden) return '';
    const fence = describeGardenFence(garden.fence);
    const leftClamp = Math.max(18, Math.min(62, coords.xPct + 2));
    const topClamp = Math.max(8, Math.min(54, coords.yPct - 6));
    return `
      <div class="kp-map-popup" style="left:${leftClamp.toFixed(1)}%;top:${topClamp.toFixed(1)}%" role="dialog" aria-label="Ficha del huerto ${e(garden.name)}">
        <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
          <h4 class="kp-map-popup-title">${e(garden.name)}</h4>
          <button type="button" class="btn-close btn-sm" data-action="close-map-popup" aria-label="Cerrar ficha"></button>
        </div>
        <p class="mb-2">${icon('people')} <strong>${e(garden.communityName)}</strong> · ${e(garden.parish)}, ${e(garden.province)}</p>
        <div class="d-flex flex-wrap gap-1 mb-2">
          ${status(garden.status)}
          <span class="tag tag-neutral">Suelo ${e(cap(garden.soil))}</span>
          <span class="tag tag-neutral">${e(garden.activeCropsCount ?? 0)} cultivos activos</span>
        </div>
        <div class="small text-muted mb-2">
          <div>${icon('rulers')} ${fmt(garden.area)} m² · ${e(ARCH_LABELS[garden.architecture] || cap(garden.architecture))}</div>
          <div>${icon('shield')} Cerramiento: ${e(fence.label)}</div>
          <div>${icon('geo-alt')} ${fmt(garden.latitude)}, ${fmt(garden.longitude)}</div>
        </div>
        <button type="button" class="btn btn-sm btn-forest w-100" data-action="open-garden" data-id="${e(garden.id)}">
          Visitar huerto 2D ${icon('arrow-right')}
        </button>
      </div>`;
  }

  function renderMapContent() {
    if (loadStatus === 'loading') {
      return '<div class="p-5 text-center text-muted" role="status"><span class="spinner-border spinner-border-sm text-success" aria-hidden="true"></span> Cargando huertos en el mapa del Ecuador...</div>';
    }
    if (loadStatus === 'error') {
      return `<div class="p-4 bg-paper border rounded-3" role="alert"><p class="mb-2">${e(loadError)}</p><button type="button" class="btn btn-sm btn-outline-forest" data-action="retry-map">Reintentar</button></div>`;
    }

    const gardens = state.mapGardens || [];
    const projected = gardens.map(g => ({ garden: g, coords: projectCoordinate(g.latitude, g.longitude) }));
    const selectedItem = projected.find(item => item.garden.id === selectedId) || null;

    return `
      <div class="row g-3 align-items-start">
        <div class="col-lg-8">
          <div class="kp-ecuador-map-shell">
            <div class="kp-map-canvas">
              ${ecuadorSvgMarkup()}
              ${projected.map(({ garden, coords }) => {
                const isSelected = garden.id === selectedId;
                const statusClass = garden.status === 'ACTIVO' ? 'is-active' : garden.status === 'PENDIENTE' ? 'is-pending' : 'is-observed';
                return `
                  <button
                    type="button"
                    class="kp-map-pin ${statusClass} ${isSelected ? 'border-dark' : ''}"
                    style="left:${coords.xPct.toFixed(2)}%;top:${coords.yPct.toFixed(2)}%"
                    data-action="select-map-garden"
                    data-id="${e(garden.id)}"
                    data-status="${e(garden.status)}"
                    aria-label="Huerto ${e(garden.name)} en ${e(garden.province)}"
                    aria-pressed="${isSelected ? 'true' : 'false'}"
                    title="${e(garden.name)} (${e(garden.province)})">
                  </button>`;
              }).join('')}
              ${selectedItem ? popupHtml(selectedItem.garden, selectedItem.coords) : ''}
            </div>
            <div class="kp-map-legend" aria-label="Leyenda del mapa">
              <span class="kp-legend-item"><span class="kp-legend-dot" style="background:#22a05a"></span> Huerto activo validado</span>
              <span class="kp-legend-item"><span class="kp-legend-dot" style="background:#d39a2a"></span> Pendiente MSP</span>
              <span class="kp-legend-item"><span class="kp-legend-dot" style="background:#d95f4c"></span> Observado</span>
              <span class="ms-auto small fw-semibold">${gardens.length} ${gardens.length === 1 ? 'huerto georreferenciado' : 'huertos georreferenciados'}</span>
            </div>
          </div>
        </div>
        <div class="col-lg-4">
          <div class="panel">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <h2 class="h6 fw-bold mb-0">${icon('geo-alt-fill')} Huertos encontrados (${gardens.length})</h2>
              ${(filters.province !== 'TODAS' || filters.soil !== 'TODAS') ? '<button type="button" class="btn btn-sm btn-outline-secondary py-0 px-2" data-action="clear-map-filters">Limpiar</button>' : ''}
            </div>
            ${gardens.length ? `
              <div class="d-grid gap-2" style="max-height:460px;overflow-y:auto">
                ${gardens.map(g => {
                  const active = g.id === selectedId;
                  return `
                    <div class="p-2 rounded-3 border ${active ? 'border-success bg-success-subtle bg-opacity-10' : 'bg-paper'}">
                      <div class="d-flex justify-content-between align-items-start gap-2">
                        <button type="button" class="btn btn-link p-0 text-start text-decoration-none fw-bold small" data-action="select-map-garden" data-id="${e(g.id)}">${e(g.name)}</button>
                        ${status(g.status)}
                      </div>
                      <div class="tiny-note text-muted">${e(g.communityName)} · ${e(g.parish)}, ${e(g.province)}</div>
                      <div class="d-flex justify-content-between align-items-center mt-2">
                        <span class="tiny-note">${icon('layers')} ${e(cap(g.soil))} · ${e(g.activeCropsCount ?? 0)} cultivos</span>
                        <button type="button" class="btn btn-sm btn-outline-forest py-0 px-2" data-action="open-garden" data-id="${e(g.id)}">Abrir 2D</button>
                      </div>
                    </div>`;
                }).join('')}
              </div>
            ` : empty('geo-alt', 'Sin huertos con estos filtros', 'Prueba limpiando la provincia o el tipo de suelo para explorar todo el territorio ecuatoriano.')}
          </div>
        </div>
      </div>`;
  }

  function refreshMapMount() {
    const mount = $('#ecuadorMapMount');
    if (mount) mount.innerHTML = renderMapContent();
  }

  function mapPage() {
    const provincesInData = [...new Set([...ECUADOR_PROVINCES, ...(state.mapGardens || []).map(g => g.province).filter(Boolean)])].sort((a, b) => a.localeCompare(b, 'es'));
    const header = state.user
      ? pageHead('Territorio nacional', 'Mapa de Huertos Medicinales (Ecuador)', 'Explora los huertos comunitarios activos georreferenciados en las regiones del Ecuador y consulta su ficha 2D.')
      : `<section class="public-content public-section">${pageHead('Territorio nacional', 'Mapa de Huertos Medicinales (Ecuador)', 'Explora públicamente los huertos medicinales comunitarios validados a nivel nacional.')}`;

    return `
      ${header}
      <div class="catalog-tools mb-3">
        <select class="form-select" id="mapProvinceFilter" aria-label="Filtrar huertos por provincia" style="width:auto">
          <option value="TODAS">Todas las provincias</option>
          ${provincesInData.map(prov => `<option value="${e(prov)}" ${filters.province === prov ? 'selected' : ''}>${e(prov)}</option>`).join('')}
        </select>
        <select class="form-select" id="mapSoilFilter" aria-label="Filtrar huertos por tipo de suelo" style="width:auto">
          <option value="TODAS">Todos los suelos (MSP 2017)</option>
          ${SOILS.map(s => `<option value="${e(s)}" ${filters.soil === s ? 'selected' : ''}>Suelo ${e(cap(s))}</option>`).join('')}
        </select>
        <button type="button" class="btn btn-sm btn-outline-forest" data-action="clear-map-filters">${icon('arrow-counterclockwise')} Limpiar filtros</button>
      </div>
      <div id="ecuadorMapMount">${renderMapContent()}</div>
      ${!state.user ? '</section>' : ''}`;
  }

  async function setMapProvince(province) {
    filters.province = province || 'TODAS';
    await loadMapGardens();
  }

  async function setMapSoil(soil) {
    filters.soil = soil || 'TODAS';
    await loadMapGardens();
  }

  async function clearMapFilters() {
    filters.province = 'TODAS';
    filters.soil = 'TODAS';
    const provSel = $('#mapProvinceFilter');
    const soilSel = $('#mapSoilFilter');
    if (provSel) provSel.value = 'TODAS';
    if (soilSel) soilSel.value = 'TODAS';
    await loadMapGardens();
  }

  function selectMapGarden(id) {
    selectedId = id || null;
    refreshMapMount();
  }

  function closeMapPopup() {
    selectedId = null;
    refreshMapMount();
  }

  return {
    mapPage,
    loadMapGardens,
    setMapProvince,
    setMapSoil,
    clearMapFilters,
    selectMapGarden,
    closeMapPopup
  };
}

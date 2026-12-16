import { state, SOILS, LOCAL_PLANT_ASSETS } from './state.js';

// The thumbnail helper is also used by the home page and planting wizard.
export function isLocalCutout(url) {
  return typeof url === 'string' && (url.startsWith('/assets/plants/') || url.startsWith('/uploads/plants/'));
}

export function plantThumb(p) {
  return p?.imageThumbUrl || p?.imageUrl || '';
}

export function createCatalogModule({
  e, cap, icon, pageHead, empty, kvGrid, field, select, form,
  showModal, openWizardModal, closeModal, reviewModal, render, toast, request, post, $
}) {
  const catalog = { plants: [], total: 0, pages: 1, status: 'idle', error: '' };
  let catalogRequestId = 0;
  let catalogController = null;
  let searchTimer = null;

  const onCatalogRoute = () => (globalThis.location?.hash.replace(/^#/, '').split('/')[0] || state.screen) === 'plantas';
  const inCatalog = () => state.screen === 'plantas' && onCatalogRoute();
  const normalizedSearch = () => (state.search || '').replace(/\s+/g, ' ').trim().slice(0, 80);
  const hasFilters = () => Boolean(normalizedSearch()) || state.filter !== 'TODAS' ||
    state.soilFilter !== 'TODAS' || state.cycleFilter !== 'TODAS' || state.verifiedFilter !== 'TODAS';
  const validCycleMonths = p => Number.isInteger(p.cycleMonths) && p.cycleMonths > 0;
  const statusText = { PENDIENTE: 'Estado de ficha: pendiente', APROBADA: 'Estado de ficha: aprobada', RECHAZADA: 'Estado de ficha: rechazada' };

  function altitudeText(p) {
    if (p.minAltitude != null && p.maxAltitude != null) return `${p.minAltitude} – ${p.maxAltitude} m s. n. m.`;
    if (p.minAltitude != null) return `Desde ${p.minAltitude} m s. n. m.`;
    if (p.maxAltitude != null) return `Hasta ${p.maxAltitude} m s. n. m.`;
    return 'Altitud no registrada';
  }

  function safeSourceUrl(value) {
    if (typeof value !== 'string' || !value.trim()) return null;
    try {
      const url = new URL(value, globalThis.location?.origin || 'http://localhost');
      return ['http:', 'https:'].includes(url.protocol) ? url.href : null;
    } catch {
      return null;
    }
  }

  function plantCard(p) {
    const thumb = plantThumb(p);
    const imgHtml = thumb
      ? `<img class="${isLocalCutout(thumb) ? 'plant-cutout' : 'plant-photo-rect'}" src="${e(thumb)}" data-fallback-src="/assets/plants/planta-fallback.svg" loading="lazy" alt="${e(p.commonName)} (${e(p.scientific)})">`
      : icon('flower2');
    return `
      <article class="plant-card">
        <div class="plant-visual ${p.thermal === 'CALIENTE' ? 'hot' : ''}">
          ${imgHtml}
          <span class="thermal-pill tag ${p.thermal === 'CALIENTE' ? 'tag-hot' : 'tag-cold'}">${p.thermal === 'CALIENTE' ? 'Cálida' : 'Fresca / fría'}</span>
        </div>
        <div class="plant-body">
          <h3 class="card-title">${e(p.commonName)}</h3>
          <div class="latin">${e(p.scientific)}${p.family ? ` · ${e(p.family)}` : ''}</div>
          <div class="plant-meta-row">
            <span>${icon('arrow-repeat')} Ciclo ${e(cap(p.cycle))}</span>
            ${validCycleMonths(p) ? `<span>${e(p.cycleMonths)} ${p.cycleMonths === 1 ? 'mes' : 'meses'}</span>` : ''}
            <span>${icon('geo-alt')} ${e(altitudeText(p))}</span>
          </div>
          <p class="card-copy">${e(p.uses || 'Información pendiente de registro.')}</p>
          <div class="plant-soils">${icon('layers')} ${e(p.soils?.map(s => cap(s.soil)).join(' · ') || 'Suelo por determinar')}</div>
          <div class="card-footer-line flex-wrap">
            <span class="tag ${p.verified ? 'tag-approved' : 'tag-demo'}">${p.verified ? 'Validación editorial registrada' : 'Sin validación editorial'}</span>
            ${Object.hasOwn(statusText, p.status) ? `<span class="tag tag-neutral">${statusText[p.status]}</span>` : ''}
            <div class="d-flex gap-2">
              <button type="button" class="detail-btn" data-action="plant-detail" data-id="${e(p.id)}" aria-label="Ver ficha de ${e(p.commonName)}">Ver ficha ${icon('eye')}</button>
              ${state.user?.role === 'ADMINISTRADOR' ? `<button type="button" class="detail-btn" data-action="edit-plant" data-id="${e(p.id)}" aria-label="Editar ficha de ${e(p.commonName)}">Editar ${icon('pencil-square')}</button>` : ''}
            </div>
          </div>
        </div>
      </article>`;
  }

  function filteredSortedPlants() {
    // El servidor ya filtró, ordenó y paginó esta colección.
    return catalog.plants;
  }

  function catalogUrl() {
    const params = new URLSearchParams({ page: String(state.plantPage), limit: '12', sort: state.plantSort });
    if (normalizedSearch()) params.set('q', normalizedSearch());
    if (state.filter !== 'TODAS') params.set('thermal', state.filter);
    if (state.soilFilter !== 'TODAS') params.set('soil', state.soilFilter);
    if (state.cycleFilter !== 'TODAS') params.set('cycle', state.cycleFilter);
    if (state.verifiedFilter === 'VERIFIED') params.set('verified', 'true');
    if (state.verifiedFilter === 'PENDING') params.set('verified', 'false');
    return `/api/plantas?${params.toString()}`;
  }

  function stopCatalogRequest() {
    catalogRequestId++;
    catalogController?.abort();
    catalogController = null;
    if (searchTimer) clearTimeout(searchTimer);
    searchTimer = null;
  }

  function leaveCatalog() {
    stopCatalogRequest();
  }

  function updateCatalogResults() {
    if (!inCatalog()) return;
    const target = $('#plantResults');
    if (target) target.innerHTML = plantResults();
  }

  async function loadCatalog() {
    const requestId = ++catalogRequestId;
    catalogController?.abort();
    catalogController = new AbortController();
    catalog.status = 'loading';
    catalog.error = '';
    updateCatalogResults();
    try {
      const data = await request(catalogUrl(), { signal: catalogController.signal });
      if (requestId !== catalogRequestId || !inCatalog()) return null;
      const pages = Math.max(1, Number(data.pages) || 1);
      if (state.plantPage > pages) {
        state.plantPage = pages;
        return loadCatalog();
      }
      catalog.plants = Array.isArray(data.plants) ? data.plants : [];
      catalog.total = Math.max(0, Number(data.total) || 0);
      catalog.pages = pages;
      state.plantPage = Number(data.page) || state.plantPage;
      catalog.status = 'ready';
      updateCatalogResults();
      return true;
    } catch (error) {
      if (requestId !== catalogRequestId || !inCatalog()) return null;
      catalog.status = 'error';
      catalog.error = error.message;
      updateCatalogResults();
      return false;
    } finally {
      if (requestId === catalogRequestId) catalogController = null;
    }
  }

  async function retryCatalog() {
    return loadCatalog();
  }

  function plantResults() {
    if (catalog.status === 'loading' || catalog.status === 'idle') {
      return '<p class="text-center text-muted p-4" role="status" aria-live="polite">Cargando especies...</p>';
    }
    if (catalog.status === 'error') {
      return `<div class="p-4 bg-paper border rounded-3" role="alert"><p>${e(catalog.error)}</p><button type="button" class="btn btn-sm btn-outline-forest" data-action="retry-catalog">Reintentar</button></div>`;
    }
    if (!catalog.plants.length) {
      return `<div role="status" aria-live="polite">${empty(
        'search',
        hasFilters() ? 'No se encontraron plantas' : 'Catálogo sin especies registradas',
        hasFilters() ? 'Prueba cambiando los filtros de búsqueda, suelo, ciclo o cualidad térmica.' : 'Todavía no hay especies disponibles en el catálogo.',
        hasFilters() ? `<button type="button" class="btn-outline-forest btn-sm" data-action="clear-plant-filters">${icon('arrow-counterclockwise')} Limpiar filtros</button>` : ''
      )}</div>`;
    }
    return `
      <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <span class="tag tag-neutral" role="status" aria-live="polite">${catalog.total} especie${catalog.total === 1 ? '' : 's'} ${hasFilters() ? 'coincidente' + (catalog.total === 1 ? '' : 's') : 'registrada' + (catalog.total === 1 ? '' : 's')}</span>
        ${hasFilters() ? `<button type="button" class="btn btn-sm btn-outline-forest" data-action="clear-plant-filters">${icon('x-circle')} Limpiar filtros</button>` : ''}
      </div>
      <div class="grid-3">${filteredSortedPlants().map(plantCard).join('')}</div>
      ${catalog.pages > 1 ? `
        <nav class="d-flex justify-content-center align-items-center gap-2 mt-4" aria-label="Paginación del catálogo">
          <button type="button" class="btn btn-sm btn-outline-forest" data-action="plant-page" data-page="${state.plantPage - 1}" ${state.plantPage <= 1 ? 'disabled' : ''}>Anterior</button>
          <span class="small text-muted">Página ${state.plantPage} de ${catalog.pages} (${catalog.total} especies)</span>
          <button type="button" class="btn btn-sm btn-outline-forest" data-action="plant-page" data-page="${state.plantPage + 1}" ${state.plantPage >= catalog.pages ? 'disabled' : ''}>Siguiente</button>
        </nav>
      ` : ''}`;
  }

  function catalogPage() {
    const isAdmin = state.user?.role === 'ADMINISTRADOR';
    const actions = [
      state.user ? `<button type="button" class="btn btn-outline-forest btn-sm" data-action="propose-plant">${icon('send-plus')} Proponer nueva planta al MSP</button>` : '',
      isAdmin ? `<button type="button" class="btn-forest" data-action="new-plant">${icon('plus-lg')} Agregar planta</button>` : ''
    ].filter(Boolean).join('');
    const header = state.user
      ? pageHead('La tierra', 'Catálogo botánico medicinal', 'Fichas con fotografías, pisos altitudinales y compatibilidad de suelos. Las propuestas comunitarias pasan por validación MSP.', actions)
      : `<section class="public-content public-section">${pageHead('La tierra', 'Catálogo botánico medicinal', 'Fichas de referencia botánica y cultural. Los datos clínicos no validados se muestran claramente como pendientes.')}`;

    return `
      ${header}
      <div class="catalog-tools">
        <div class="search-box">
          ${icon('search')}
          <input id="searchPlants" type="search" maxlength="80" placeholder="Buscar por nombre común, científico, familia o uso..." aria-label="Buscar planta" value="${e(state.search || '')}">
        </div>
        <select class="form-select" id="thermalFilter" aria-label="Filtrar por cualidad térmica" style="width:auto">
          <option value="TODAS">Todas las cualidades</option>
          <option value="FRIA" ${state.filter === 'FRIA' ? 'selected' : ''}>Frescas / frías</option>
          <option value="CALIENTE" ${state.filter === 'CALIENTE' ? 'selected' : ''}>Cálidas</option>
        </select>
        <select class="form-select" id="soilCatalogFilter" aria-label="Filtrar por suelo" style="width:auto">
          <option value="TODAS">Todos los suelos</option>
          ${SOILS.map(s => `<option value="${s}" ${state.soilFilter === s ? 'selected' : ''}>Suelo ${e(cap(s))}</option>`).join('')}
        </select>
        <select class="form-select" id="cycleCatalogFilter" aria-label="Filtrar por ciclo" style="width:auto">
          <option value="TODAS">Todos los ciclos</option>
          <option value="CORTO" ${state.cycleFilter === 'CORTO' ? 'selected' : ''}>Ciclo corto</option>
          <option value="LARGO" ${state.cycleFilter === 'LARGO' ? 'selected' : ''}>Ciclo largo</option>
        </select>
        <select class="form-select" id="verifiedCatalogFilter" aria-label="Filtrar por validación" style="width:auto">
          <option value="TODAS">Toda validación</option>
          <option value="VERIFIED" ${state.verifiedFilter === 'VERIFIED' ? 'selected' : ''}>Validadas</option>
          <option value="PENDING" ${state.verifiedFilter === 'PENDING' ? 'selected' : ''}>Sin validación editorial</option>
        </select>
        <select class="form-select" id="sortPlants" aria-label="Ordenar plantas" style="width:auto">
          <option value="name_asc" ${state.plantSort === 'name_asc' ? 'selected' : ''}>Nombre A–Z</option>
          <option value="name_desc" ${state.plantSort === 'name_desc' ? 'selected' : ''}>Nombre Z–A</option>
          <option value="thermal" ${state.plantSort === 'thermal' ? 'selected' : ''}>Cualidad térmica</option>
          <option value="cycle" ${state.plantSort === 'cycle' ? 'selected' : ''}>Ciclo</option>
        </select>
      </div>
      <div id="plantResults">${plantResults()}</div>
      ${!state.user ? '</section>' : ''}`;
  }

  function findPlant(id) {
    const currentPagePlant = catalog.plants.find(x => x.id === id);
    const sharedPlant = state.plants.find(x => x.id === id);
    return state.screen === 'plantas' ? (currentPagePlant || sharedPlant) : (sharedPlant || currentPagePlant);
  }

  function plantDetailModal(id) {
    const p = findPlant(id);
    if (!p) return;
    const isAdmin = state.user?.role === 'ADMINISTRADOR';
    const detailImage = p.imageUrl || plantThumb(p);
    const sourceUrl = safeSourceUrl(p.imageSource);
    const photoCredit = (p.imageAttribution || p.imageLicense || p.imageSource) ? `
      <div class="kp-credit-bar">
        ${p.imageAttribution ? `<span><strong>Autor de la fotografía:</strong> ${e(p.imageAttribution)}</span>` : ''}
        ${p.imageLicense ? `<span> · Licencia: ${e(p.imageLicense)}</span>` : ''}
        ${p.imageSource ? `<span> · Fuente fotográfica: ${sourceUrl ? `<a href="${e(sourceUrl)}" target="_blank" rel="noopener noreferrer">${e(p.imageSource)}</a>` : e(p.imageSource)}</span>` : ''}
      </div>` : '';
    const soilTags = p.soils?.length
      ? p.soils.map(s => `<span class="tag tag-neutral">${e(cap(s.soil))}</span>`).join('')
      : '<span class="tiny-note">Pendiente de definición agronómica.</span>';
    const footerActions = `
      <button type="button" class="btn btn-outline-secondary btn-sm px-3" data-bs-dismiss="modal">Cerrar</button>
      ${isAdmin ? `<button type="button" class="btn btn-sm btn-success px-3" data-action="edit-plant" data-id="${e(p.id)}" aria-label="Editar ficha de ${e(p.commonName)}">${icon('pencil')} Editar ficha</button>` : ''}`;

    showModal(
      p.commonName,
      `<div class="plant-detail-hero ${p.thermal === 'CALIENTE' ? 'hot' : ''}">
         <div class="plant-detail-img-wrap">
           ${detailImage ? `<img src="${e(detailImage)}" data-fallback-src="/assets/plants/planta-fallback.svg" alt="${e(p.commonName)}">` : icon('flower2', 'fs-1')}
         </div>
         <div>
           <div class="d-flex gap-2 flex-wrap mb-2">
             <span class="tag ${p.thermal === 'CALIENTE' ? 'tag-hot' : 'tag-cold'}">${p.thermal === 'CALIENTE' ? 'Cálida' : 'Fresca / fría'}</span>
             <span class="tag tag-neutral">Ciclo ${e(cap(p.cycle))}</span>
             ${validCycleMonths(p) ? `<span class="tag tag-neutral">${e(p.cycleMonths)} ${p.cycleMonths === 1 ? 'mes' : 'meses'}</span>` : ''}
             <span class="tag ${p.verified ? 'tag-approved' : 'tag-demo'}">${p.verified ? 'Validación editorial registrada' : 'Sin validación editorial'}</span>
             ${Object.hasOwn(statusText, p.status) ? `<span class="tag tag-neutral">${statusText[p.status]}</span>` : ''}
           </div>
           <h3 class="card-title mb-1">${e(p.commonName)}</h3>
           <p class="fst-italic text-muted mb-0">${e(p.scientific)}${p.family ? ` · Familia ${e(p.family)}` : ''}</p>
         </div>
       </div>

       <div class="kp-detail-section">
         <h3 class="kp-detail-heading">Características de cultivo</h3>
         ${kvGrid([
           ['Cualidad térmica', p.thermal === 'CALIENTE' ? 'Planta cálida' : 'Planta fresca / fría'],
           ['Ciclo de desarrollo', cap(p.cycle)],
           ['Piso altitudinal', altitudeText(p)],
           ['Estado editorial', p.verified ? 'Validación editorial registrada' : 'Sin validación editorial registrada']
         ])}
       </div>

       <div class="kp-detail-section mt-3">
         <h3 class="kp-detail-heading">Compatibilidad de suelo</h3>
         <div class="d-flex flex-wrap gap-2">${soilTags}</div>
       </div>

       <div class="kp-detail-section mt-3">
         <h3 class="kp-detail-heading">Usos y precauciones</h3>
         <p class="tiny-note mb-2">Los usos tradicionales aquí descritos no constituyen indicación clínica ni dosis recomendada.</p>
         <div class="kp-two-col-info">
           <div class="kp-info-box">
             <small>Usos tradicionales</small>
             <p class="mb-0">${e(p.uses || 'Información tradicional pendiente de registro.')}</p>
           </div>
           <div class="kp-info-box">
             <small>Precauciones y contraindicaciones</small>
             <p class="mb-0">${e(p.cautions || 'Información pendiente de registro.')}</p>
           </div>
         </div>
       </div>

       <div class="kp-detail-section mt-3">
         <h3 class="kp-detail-heading">${icon('basket')} Recolección y cosecha</h3>
         ${kvGrid([
           ['Parte recolectada', p.harvestPart || 'Información pendiente de registro'],
           ['Momento y etapa', p.harvestStage || 'Información pendiente de registro'],
           ['Condiciones climáticas', p.harvestConditions || 'Información pendiente de registro'],
           ['Técnica de recolección', p.harvestTechnique || 'Información pendiente de registro'],
           ['Conservación postcosecha', p.harvestConservation || 'Información pendiente de registro'],
           ['Precauciones de corte', p.harvestCautions || 'Información pendiente de registro']
         ])}
       </div>

       ${(p.botanicalNotes || photoCredit) ? `
         <div class="kp-detail-section mt-3">
           <h3 class="kp-detail-heading">Información complementaria</h3>
           ${p.botanicalNotes ? `<p class="small mb-2">${e(p.botanicalNotes)}</p>` : ''}
           ${photoCredit}
         </div>` : ''}`,
      { size: 'lg', subtitle: p.family ? `Familia ${p.family}` : 'Ficha botánica', footerHtml: footerActions }
    );
  }

  function plantModal(id) {
    const p = findPlant(id);
    const editing = Boolean(p);
    const initImg = p?.imageUrl || '';
    const initThumb = p?.imageThumbUrl || initImg;

    openWizardModal({
      key: 'plant',
      icon: 'flower2',
      title: editing ? 'Editar ficha botánica' : 'Nueva planta del catálogo',
      subtitle: p?.commonName || 'Registro de especie medicinal andina',
      submitLabel: editing ? 'Guardar cambios' : 'Registrar planta',
      extraHiddenHtml: `
        <input type="hidden" name="id" value="${e(id || '')}">
        <input type="hidden" name="imageThumbUrl" id="f_plant_imageThumbUrl" value="${e(p?.imageThumbUrl || '')}">`,
      steps: [
        {
          stepId: 'taxonomy',
          title: 'Identificación botánica',
          subtitle: 'Taxonomía, nombres y cualidad térmica',
          html: `
            <div class="form-grid">
              ${field('Nombre común', 'commonName', 'text', `required value="${e(p?.commonName || '')}"`)}
              ${field('Nombre científico', 'scientific', 'text', `required value="${e(p?.scientific || '')}"`)}
              ${field('Familia botánica', 'family', 'text', `value="${e(p?.family || '')}"`)}
              ${select('Cualidad térmica', 'thermal', ['FRIA', 'CALIENTE'], p?.thermal || 'FRIA')}
              ${select('Ciclo', 'cycle', ['CORTO', 'LARGO'], p?.cycle || 'CORTO')}
              ${field('Duración estimada (meses)', 'cycleMonths', 'number', `min="1" max="36" value="${e(p?.cycleMonths ?? (p?.cycle === 'LARGO' ? 6 : 3))}"`)}
              ${field('Altitud mínima (m)', 'minAltitude', 'number', `value="${e(p?.minAltitude ?? '')}"`)}
              ${field('Altitud máxima (m)', 'maxAltitude', 'number', `value="${e(p?.maxAltitude ?? '')}"`)}
            </div>
            <div class="mt-3">
              <label class="field-label">Suelos compatibles</label>
              <div class="d-flex gap-3 flex-wrap">
                ${SOILS.map(s => `<label class="form-check-label small"><input class="form-check-input me-1" type="checkbox" name="soils" value="${s}" ${p?.soils.some(x => x.soil === s) ? 'checked' : ''}> ${e(cap(s))}</label>`).join('')}
              </div>
            </div>`
        },
        {
          stepId: 'uses-harvest',
          title: 'Usos tradicionales y cosecha',
          subtitle: 'Usos registrados y datos de cosecha',
          html: `
            <div class="form-grid mb-2">
              <div>
                <label class="field-label">Usos medicinales tradicionales</label>
                <textarea name="uses" class="form-control" rows="2" placeholder="Propiedades curativas andinas...">${e(p?.uses || '')}</textarea>
              </div>
              <div>
                <label class="field-label">Precauciones y contraindicaciones</label>
                <textarea name="cautions" class="form-control" rows="2" placeholder="Advertencias o restricciones de consumo...">${e(p?.cautions || '')}</textarea>
              </div>
            </div>
            <div class="form-grid mb-2">
              ${field('Parte recolectada', 'harvestPart', 'text', `placeholder="Ej.: Lígulas y cabezuelas florales abiertas" value="${e(p?.harvestPart || '')}"`)}
              ${field('Etapa / momento propicio', 'harvestStage', 'text', `placeholder="Ej.: Floración abierta temprana" value="${e(p?.harvestStage || '')}"`)}
            </div>
            <div>
              <label class="field-label">Notas agrícolas y botánicas</label>
              <textarea name="botanicalNotes" class="form-control" rows="2" placeholder="Observaciones de cultivo...">${e(p?.botanicalNotes || '')}</textarea>
            </div>`
        },
        {
          stepId: 'photo',
          title: 'Fotografía botánica y verificación',
          subtitle: 'Imagen real para identificación de la especie',
          html: `
            <div class="kp-dropzone mb-3" id="plantPhotoDropzone">
              <input type="file" id="plantPhotoFileInput" accept="image/png,image/jpeg,image/webp" class="visually-hidden">
              <div class="kp-dropzone-preview" id="plantPhotoPreviewBox">
                ${initThumb
                  ? `<img src="${e(initThumb)}" data-fallback-src="/assets/plants/planta-fallback.svg" alt="Vista previa">`
                  : `<span class="kp-dropzone-empty-icon">${icon('cloud-arrow-up')}</span>`}
              </div>
              <div class="kp-dropzone-body">
                <strong class="d-block small">Fotografía botánica real (JPG, PNG, WebP · máx. 6 MB)</strong>
                <span class="tiny-note d-block mb-2" id="plantPhotoMeta">${initImg ? `Imagen activa: ${e(initImg)}` : 'Arrastra aquí tu fotografía o selecciónala desde tu equipo / cámara.'}</span>
                <div class="d-flex flex-wrap gap-2 align-items-center">
                  <button type="button" class="btn btn-sm btn-success" id="plantPhotoPickBtn">${icon('upload')} ${initImg ? 'Reemplazar imagen' : 'Seleccionar fotografía'}</button>
                  <button type="button" class="btn btn-sm btn-outline-danger ${initImg ? '' : 'd-none'}" id="plantPhotoRemoveBtn">${icon('trash')} Quitar</button>
                  <label class="form-check-label tiny-note ms-1">
                    <input type="checkbox" class="form-check-input me-1" id="plantPhotoRemoveBg"> Suavizar fondo claro
                  </label>
                </div>
                <div class="progress mt-2 d-none" id="plantUploadProgressWrap" style="height:7px">
                  <div class="progress-bar bg-success" id="plantUploadProgressBar" role="progressbar" style="width:0%"></div>
                </div>
                <div class="small text-danger mt-1 d-none" id="plantUploadError"></div>
              </div>
            </div>

            <div class="form-grid mb-2">
              ${select('O elegir recorte local', 'localImagePreset', LOCAL_PLANT_ASSETS, isLocalCutout(initImg) ? initImg : '', 'localPlantAssetSelect')}
              ${field('Ruta /uploads/..., /assets/... o URL', 'imageUrl', 'text', `value="${e(initImg)}"`)}
            </div>
            <div class="form-grid mb-2">
              ${field('Autor de la fotografía', 'imageAttribution', 'text', `value="${e(p?.imageAttribution || '')}"`)}
              ${field('Licencia de la imagen', 'imageLicense', 'text', `value="${e(p?.imageLicense || '')}"`)}
            </div>
            <div class="mt-2">
              <label class="form-check-label">
                <input type="checkbox" class="form-check-input me-1" name="verified" ${p?.verified ? 'checked' : ''}> Marcar contenido editorial de la ficha como validado
              </label>
            </div>`
        }
      ],
      onInit: (modalEl, formEl) => {
        const preset = formEl.querySelector('#localPlantAssetSelect');
        const urlInput = formEl.querySelector('#f_imageUrl');
        const thumbInput = formEl.querySelector('#f_plant_imageThumbUrl');
        const dropzone = formEl.querySelector('#plantPhotoDropzone');
        const fileInput = formEl.querySelector('#plantPhotoFileInput');
        const pickBtn = formEl.querySelector('#plantPhotoPickBtn');
        const removeBtn = formEl.querySelector('#plantPhotoRemoveBtn');
        const previewBox = formEl.querySelector('#plantPhotoPreviewBox');
        const metaEl = formEl.querySelector('#plantPhotoMeta');
        const progWrap = formEl.querySelector('#plantUploadProgressWrap');
        const progBar = formEl.querySelector('#plantUploadProgressBar');
        const errEl = formEl.querySelector('#plantUploadError');
        const removeBgChk = formEl.querySelector('#plantPhotoRemoveBg');

        const setPreview = (src, labelText) => {
          if (!previewBox) return;
          previewBox.innerHTML = src
            ? `<img src="${e(src)}" data-fallback-src="/assets/plants/planta-fallback.svg" alt="Vista previa">`
            : `<span class="kp-dropzone-empty-icon">${icon('cloud-arrow-up')}</span>`;
          if (metaEl && labelText) metaEl.textContent = labelText;
          if (removeBtn) removeBtn.classList.toggle('d-none', !src);
          if (pickBtn) pickBtn.innerHTML = `${icon('upload')} ${src ? 'Reemplazar imagen' : 'Seleccionar fotografía'}`;
        };

        const uploadPlantFile = (file) => {
          if (!file) return;
          if (errEl) errEl.classList.add('d-none');
          if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
            if (errEl) {
              errEl.textContent = 'Formato no válido. Usa JPG, PNG o WebP.';
              errEl.classList.remove('d-none');
            }
            return;
          }
          if (file.size > 6 * 1024 * 1024) {
            if (errEl) {
              errEl.textContent = 'La fotografía supera el límite de 6 MB.';
              errEl.classList.remove('d-none');
            }
            return;
          }

          const localBlob = window.URL?.createObjectURL(file);
          if (localBlob) setPreview(localBlob, `Subiendo ${file.name}...`);
          if (progWrap && progBar) {
            progWrap.classList.remove('d-none');
            progBar.style.width = '8%';
          }

          const fd = new FormData();
          fd.append('image', file);
          if (removeBgChk?.checked) fd.append('removeLightBg', 'true');

          const xhr = new XMLHttpRequest();
          xhr.open('POST', '/api/plantas/imagen', true);
          xhr.withCredentials = true;
          xhr.upload.onprogress = (ev) => {
            if (ev.lengthComputable && progBar) {
              const pct = Math.max(10, Math.min(96, Math.round((ev.loaded / ev.total) * 100)));
              progBar.style.width = `${pct}%`;
            }
          };
          xhr.onload = () => {
            if (localBlob) window.URL?.revokeObjectURL(localBlob);
            if (progWrap) progWrap.classList.add('d-none');
            let json = {};
            try { json = JSON.parse(xhr.responseText); } catch {}
            if (xhr.status >= 200 && xhr.status < 300 && json.imageUrl) {
              if (urlInput) urlInput.value = json.imageUrl;
              if (thumbInput) thumbInput.value = json.imageThumbUrl || json.imageUrl;
              if (preset) preset.value = '';
              setPreview(json.imageThumbUrl || json.imageUrl, `Lista: ${json.width}×${json.height}px (${Math.round((json.size || 0) / 1024)} KB)`);
              toast('Fotografía botánica optimizada y guardada.');
            } else {
              setPreview(urlInput?.value || '', 'Error al subir fotografía.');
              if (errEl) {
                errEl.textContent = json.error || 'No se pudo procesar la fotografía en el servidor.';
                errEl.classList.remove('d-none');
              }
            }
          };
          xhr.onerror = () => {
            if (localBlob) window.URL?.revokeObjectURL(localBlob);
            if (progWrap) progWrap.classList.add('d-none');
            if (errEl) {
              errEl.textContent = 'Error de conexión al subir la fotografía.';
              errEl.classList.remove('d-none');
            }
          };
          xhr.send(fd);
        };

        pickBtn?.addEventListener('click', () => fileInput?.click());
        fileInput?.addEventListener('change', () => uploadPlantFile(fileInput.files?.[0]));
        removeBtn?.addEventListener('click', () => {
          if (urlInput) urlInput.value = '';
          if (thumbInput) thumbInput.value = '';
          if (preset) preset.value = '';
          if (fileInput) fileInput.value = '';
          setPreview('', 'Imagen retirada. Arrastra una fotografía o selecciona un archivo.');
        });

        if (dropzone) {
          ['dragenter', 'dragover'].forEach(evt => {
            dropzone.addEventListener(evt, ev => {
              ev.preventDefault();
              dropzone.classList.add('is-dragover');
            });
          });
          ['dragleave', 'drop'].forEach(evt => {
            dropzone.addEventListener(evt, ev => {
              ev.preventDefault();
              dropzone.classList.remove('is-dragover');
            });
          });
          dropzone.addEventListener('drop', ev => {
            const f = ev.dataTransfer?.files?.[0];
            if (f) uploadPlantFile(f);
          });
        }

        if (preset && urlInput) {
          preset.addEventListener('change', () => {
            if (preset.value) {
              urlInput.value = preset.value;
              if (thumbInput) thumbInput.value = '';
              setPreview(preset.value, `Recurso seleccionado: ${preset.value}`);
            }
          });
        }
        urlInput?.addEventListener('change', () => {
          if (thumbInput) thumbInput.value = '';
          setPreview(urlInput.value.trim(), urlInput.value.trim() ? `Origen: ${urlInput.value.trim()}` : 'Sin imagen asignada.');
        });
      }
    });
  }

  async function clearPlantFilters() {
    state.search = '';
    state.filter = 'TODAS';
    state.soilFilter = 'TODAS';
    state.cycleFilter = 'TODAS';
    state.verifiedFilter = 'TODAS';
    state.plantSort = 'name_asc';
    state.plantPage = 1;
    if ($('#searchPlants')) $('#searchPlants').value = '';
    if ($('#thermalFilter')) $('#thermalFilter').value = 'TODAS';
    if ($('#soilCatalogFilter')) $('#soilCatalogFilter').value = 'TODAS';
    if ($('#cycleCatalogFilter')) $('#cycleCatalogFilter').value = 'TODAS';
    if ($('#verifiedCatalogFilter')) $('#verifiedCatalogFilter').value = 'TODAS';
    if ($('#sortPlants')) $('#sortPlants').value = 'name_asc';
    stopCatalogRequest();
    await loadCatalog();
  }

  async function setPlantPage(page) {
    const targetPage = Number(page);
    if (!Number.isInteger(targetPage) || targetPage < 1 || targetPage > catalog.pages || targetPage === state.plantPage) return;
    state.plantPage = targetPage;
    await loadCatalog();
  }

  function updatePlantSearch(value) {
    state.search = String(value || '').slice(0, 80);
    state.plantPage = 1;
    stopCatalogRequest();
    catalog.status = 'loading';
    updateCatalogResults();
    searchTimer = setTimeout(() => {
      searchTimer = null;
      if (inCatalog()) loadCatalog();
    }, 300);
  }

  async function updatePlantFilters(filterElement) {
    const previous = {
      thermalFilter: state.filter,
      soilCatalogFilter: state.soilFilter,
      cycleCatalogFilter: state.cycleFilter,
      verifiedCatalogFilter: state.verifiedFilter,
      sortPlants: state.plantSort
    }[filterElement.id];
    if (previous === filterElement.value) return;
    if (filterElement.id === 'thermalFilter') state.filter = filterElement.value;
    if (filterElement.id === 'soilCatalogFilter') state.soilFilter = filterElement.value;
    if (filterElement.id === 'cycleCatalogFilter') state.cycleFilter = filterElement.value;
    if (filterElement.id === 'verifiedCatalogFilter') state.verifiedFilter = filterElement.value;
    if (filterElement.id === 'sortPlants') state.plantSort = filterElement.value;
    state.plantPage = 1;
    if (searchTimer) clearTimeout(searchTimer);
    searchTimer = null;
    await loadCatalog();
  }

  function proposePlantModal() {
    if (!state.user) {
      toast('Inicia sesión para proponer nuevas plantas medicinales al catálogo MSP.', false);
      return;
    }
    form(
      'plant-proposal',
      `<p class="modal-intro mb-3">Tu propuesta quedará en estado <strong>Pendiente</strong> hasta que un Administrador MSP valide su taxonomía y usos antes de publicarla en el catálogo general.</p>
       <div class="form-grid mb-2">
         ${field('Nombre común', 'commonName', 'text', 'required maxlength="100"')}
         ${field('Nombre científico', 'scientific', 'text', 'required maxlength="130"')}
         ${field('Familia botánica', 'family', 'text', 'maxlength="100"')}
         ${select('Cualidad térmica', 'thermal', [['FRIA', 'Fresca / fría'], ['CALIENTE', 'Cálida']], 'FRIA')}
         ${select('Tipo de ciclo', 'cycle', [['CORTO', 'Ciclo corto'], ['LARGO', 'Ciclo largo']], 'CORTO')}
         ${field('Duración estimada (meses)', 'cycleMonths', 'number', 'min="1" max="36" value="3"')}
       </div>
       <div class="mb-2">
         <label class="field-label">Suelos compatibles (Tabla 1 MSP 2017)</label>
         <div class="d-flex gap-3 flex-wrap">
           ${SOILS.map(s => `<label class="form-check-label small"><input class="form-check-input me-1" type="checkbox" name="soils" value="${s}" ${s === 'MARGOSO' ? 'checked' : ''}> ${e(cap(s))}</label>`).join('')}
         </div>
       </div>
       <div class="mb-2">
         <label class="field-label" for="f_prop_uses">Usos medicinales tradicionales</label>
         <textarea id="f_prop_uses" name="uses" class="form-control" rows="2" maxlength="800" required placeholder="Usos comunitarios y preparación tradicional..."></textarea>
       </div>
       <div>
         <label class="field-label" for="f_prop_cautions">Precauciones y contraindicaciones</label>
         <textarea id="f_prop_cautions" name="cautions" class="form-control" rows="2" maxlength="800" placeholder="Advertencias de consumo o manejo..."></textarea>
       </div>`,
      'Enviar propuesta al MSP',
      'lg',
      'Proponer nueva planta medicinal',
      'Validación técnica comunitaria'
    );
  }

  async function submitPlantProposal(formData, values) {
    const payload = { ...values, soils: formData.getAll('soils') };
    const out = await post('/api/plantas/propuestas', payload);
    closeModal();
    toast(out.message || 'Propuesta enviada al Administrador MSP para validación técnica.');
    if (state.screen === 'administracion') await render();
  }

  async function approvePlantProposal(id) {
    const out = await post(`/api/admin/plantas/${encodeURIComponent(id)}/autorizar`, { decision: 'APROBADA' }, 'PATCH');
    toast(out.message || 'Propuesta autorizada y publicada en el catálogo.');
    await render();
  }

  function openPlantProposalRejection(id) {
    reviewModal(id, 'reject-plant-proposal');
  }

  async function rejectPlantProposal(values) {
    const out = await post(`/api/admin/plantas/${encodeURIComponent(values.id)}/autorizar`, {
      decision: 'RECHAZADA',
      reviewNote: values.reason
    }, 'PATCH');
    closeModal();
    toast(out.message || 'Propuesta rechazada con observación.');
    await render();
  }

  async function submitPlant(formData, values) {
    const payload = { ...values, soils: formData.getAll('soils'), verified: formData.has('verified') };
    const editing = Boolean(values.id);
    await post(editing ? `/api/plantas/${encodeURIComponent(values.id)}` : '/api/plantas', payload, editing ? 'PUT' : 'POST');
    closeModal();
    toast(editing ? 'Ficha botánica actualizada.' : 'Planta registrada en el catálogo.');
    try {
      if (inCatalog()) {
        if (!editing) state.plantPage = 1;
        const refreshed = await loadCatalog();
        if (refreshed === false) toast('La ficha se guardó, pero no se pudo actualizar el catálogo. Pulsa Reintentar.', false);
      } else {
        await render();
      }
    } catch {
      toast('La ficha se guardó, pero no se pudo actualizar la vista. Vuelve a cargarla.', false);
    }
  }

  return { plantResults, catalogPage, loadCatalog, leaveCatalog, retryCatalog, plantDetailModal, plantModal,
    proposePlantModal, submitPlantProposal, approvePlantProposal, openPlantProposalRejection, rejectPlantProposal,
    clearPlantFilters, setPlantPage, updatePlantSearch, updatePlantFilters, submitPlant,
    filteredSortedPlants, plantCard };
}

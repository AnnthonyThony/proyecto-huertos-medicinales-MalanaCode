import { state, SOILS, LOCAL_PLANT_ASSETS } from './state.js';

// The thumbnail helper is also used by the home page and planting wizard.
export function isLocalCutout(url) {
  return typeof url === 'string' && (url.startsWith('/assets/plants/') || url.startsWith('/uploads/plants/'));
}

export function plantThumb(p) {
  return p?.imageThumbUrl || p?.imageUrl || '';
}

export function createCatalogModule({
  e, cap, icon, pageHead, empty, kvGrid, field, select,
  showModal, openWizardModal, closeModal, render, toast, post, $
}) {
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
            ${p.minAltitude != null || p.maxAltitude != null ? `<span>${icon('geo-alt')} ${p.minAltitude ?? 0}–${p.maxAltitude ?? '?'} m</span>` : ''}
          </div>
          <p class="card-copy">${e(p.uses || 'Información medicinal pendiente de validación.')}</p>
          <div class="plant-soils">${icon('layers')} ${e(p.soils?.map(s => cap(s.soil)).join(' · ') || 'Suelo por determinar')}</div>
          <div class="card-footer-line flex-wrap">
            <span class="tag ${p.verified ? 'tag-approved' : 'tag-demo'}">${p.verified ? 'Validada' : 'Pendiente de validación'}</span>
            <div class="d-flex gap-2">
              <button type="button" class="detail-btn" data-action="plant-detail" data-id="${e(p.id)}">Ver ficha ${icon('eye')}</button>
              ${state.user?.role === 'ADMINISTRADOR' ? `<button type="button" class="detail-btn" data-action="edit-plant" data-id="${e(p.id)}">Editar ${icon('pencil-square')}</button>` : ''}
            </div>
          </div>
        </div>
      </article>`;
  }

  function filteredSortedPlants() {
    const q = (state.search || '').trim().toLowerCase();
    let items = state.plants.filter(p =>
      (state.filter === 'TODAS' || p.thermal === state.filter) &&
      (state.soilFilter === 'TODAS' || p.soils?.some(s => s.soil === state.soilFilter)) &&
      (state.cycleFilter === 'TODAS' || p.cycle === state.cycleFilter) &&
      (state.verifiedFilter === 'TODAS' || (state.verifiedFilter === 'VERIFIED' ? p.verified : !p.verified)) &&
      (!q || p.commonName.toLowerCase().includes(q) || p.scientific.toLowerCase().includes(q) || (p.family || '').toLowerCase().includes(q) || (p.uses || '').toLowerCase().includes(q))
    );
    items = [...items].sort((a, b) => {
      if (state.plantSort === 'name_desc') return b.commonName.localeCompare(a.commonName, 'es');
      if (state.plantSort === 'thermal') return a.thermal.localeCompare(b.thermal) || a.commonName.localeCompare(b.commonName, 'es');
      if (state.plantSort === 'cycle') return a.cycle.localeCompare(b.cycle) || a.commonName.localeCompare(b.commonName, 'es');
      return a.commonName.localeCompare(b.commonName, 'es');
    });
    return items;
  }

  function plantResults() {
    const items = filteredSortedPlants();
    const hasFilter = Boolean((state.search || '').trim()) || state.filter !== 'TODAS' || state.soilFilter !== 'TODAS' || state.cycleFilter !== 'TODAS' || state.verifiedFilter !== 'TODAS';
    const perPage = 12;
    const totalPages = Math.max(1, Math.ceil(items.length / perPage));
    if (state.plantPage > totalPages) state.plantPage = totalPages;
    const slice = items.slice((state.plantPage - 1) * perPage, state.plantPage * perPage);
    if (!slice.length) {
      return empty(
        'search',
        'No se encontraron plantas',
        'Prueba cambiando los filtros de búsqueda, suelo, ciclo o cualidad térmica.',
        hasFilter ? `<button type="button" class="btn-outline-forest btn-sm" data-action="clear-plant-filters">${icon('arrow-counterclockwise')} Limpiar filtros</button>` : ''
      );
    }
    return `
      <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <span class="tag tag-neutral">${items.length} especie${items.length === 1 ? '' : 's'} ${hasFilter ? 'coincidente' + (items.length === 1 ? '' : 's') : 'registrada' + (items.length === 1 ? '' : 's')}</span>
        ${hasFilter ? `<button type="button" class="btn btn-sm btn-outline-secondary" data-action="clear-plant-filters">${icon('x-circle')} Limpiar filtros</button>` : ''}
      </div>
      <div class="grid-3">${slice.map(plantCard).join('')}</div>
      ${totalPages > 1 ? `
        <nav class="d-flex justify-content-center align-items-center gap-2 mt-4" aria-label="Paginación del catálogo">
          <button type="button" class="btn btn-sm btn-outline-secondary" data-action="plant-page" data-page="${state.plantPage - 1}" ${state.plantPage <= 1 ? 'disabled' : ''}>Anterior</button>
          <span class="small text-muted">Página ${state.plantPage} de ${totalPages} (${items.length} especies)</span>
          <button type="button" class="btn btn-sm btn-outline-secondary" data-action="plant-page" data-page="${state.plantPage + 1}" ${state.plantPage >= totalPages ? 'disabled' : ''}>Siguiente</button>
        </nav>
      ` : ''}`;
  }

  function catalogPage() {
    const isAdmin = state.user?.role === 'ADMINISTRADOR';
    const header = state.user
      ? pageHead('La tierra', 'Catálogo botánico medicinal', 'Fichas con fotografías reales verificadas, pisos altitudinales y compatibilidad de suelos.', isAdmin ? `<button type="button" class="btn-forest" data-action="new-plant">${icon('plus-lg')} Agregar planta</button>` : '')
      : `<section class="public-content public-section">${pageHead('La tierra', 'Catálogo botánico medicinal', 'Fichas de referencia botánica y cultural. Los datos clínicos no validados se muestran claramente como pendientes.')}`;

    return `
      ${header}
      <div class="catalog-tools">
        <div class="search-box">
          ${icon('search')}
          <input id="searchPlants" placeholder="Buscar por nombre común, científico, familia o uso..." aria-label="Buscar planta" value="${e(state.search || '')}">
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
          <option value="PENDING" ${state.verifiedFilter === 'PENDING' ? 'selected' : ''}>Pendientes de validación</option>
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

  function plantDetailModal(id) {
    const p = state.plants.find(x => x.id === id);
    if (!p) return;
    const isAdmin = state.user?.role === 'ADMINISTRADOR';
    const soilTags = p.soils?.length
      ? p.soils.map(s => `<span class="tag tag-neutral">${e(cap(s.soil))}</span>`).join('')
      : '<span class="tiny-note">Pendiente de definición agronómica.</span>';
    const footerActions = `
      <button type="button" class="btn btn-outline-secondary btn-sm px-3" data-bs-dismiss="modal">Cerrar</button>
      ${isAdmin ? `<button type="button" class="btn btn-sm btn-success px-3" data-action="edit-plant" data-id="${e(p.id)}">${icon('pencil')} Editar ficha</button>` : ''}`;

    showModal(
      p.commonName,
      `<div class="plant-detail-hero ${p.thermal === 'CALIENTE' ? 'hot' : ''}">
         <div class="plant-detail-img-wrap">
           ${p.imageUrl ? `<img src="${e(p.imageUrl)}" alt="${e(p.commonName)}">` : icon('flower2', 'fs-1')}
         </div>
         <div>
           <div class="d-flex gap-2 flex-wrap mb-2">
             <span class="tag ${p.thermal === 'CALIENTE' ? 'tag-hot' : 'tag-cold'}">${p.thermal === 'CALIENTE' ? 'Cálida' : 'Fresca / fría'}</span>
             <span class="tag tag-neutral">Ciclo ${e(cap(p.cycle))}</span>
             <span class="tag ${p.verified ? 'tag-approved' : 'tag-demo'}">${p.verified ? 'Validada' : 'Pendiente de validación'}</span>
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
           ['Piso altitudinal', `${p.minAltitude ?? 0} – ${p.maxAltitude ?? '?'} m s. n. m.`],
           ['Estado editorial', p.verified ? 'Información botánica validada' : 'En revisión científica']
         ])}
       </div>

       <div class="kp-detail-section mt-3">
         <h3 class="kp-detail-heading">Compatibilidad de suelo</h3>
         <div class="d-flex flex-wrap gap-2">${soilTags}</div>
       </div>

       <div class="kp-detail-section mt-3">
         <h3 class="kp-detail-heading">Usos y precauciones</h3>
         ${!p.verified ? '<p class="tiny-note mb-2">Los usos terapéuticos y dosis aún se encuentran en proceso de validación etnobotánica.</p>' : ''}
         <div class="kp-two-col-info">
           <div class="kp-info-box">
             <small>Usos tradicionales</small>
             <p class="mb-0">${e(p.uses || 'Información tradicional pendiente de registro.')}</p>
           </div>
           <div class="kp-info-box">
             <small>Precauciones y contraindicaciones</small>
             <p class="mb-0">${e(p.cautions || 'Consultar con especialista o maestro antes de uso terapéutico.')}</p>
           </div>
         </div>
       </div>

       <div class="kp-detail-section mt-3">
         <h3 class="kp-detail-heading">${icon('basket')} Recolección y cosecha (Norma MSP 2017)</h3>
         ${kvGrid([
           ['Parte recolectada', p.harvestPart || 'Hojas y sumidades'],
           ['Momento y etapa', p.harvestStage || 'Floración plena, en horas de la mañana'],
           ['Condiciones climáticas', p.harvestConditions || 'Día seco, sin rocío ni lluvia'],
           ['Técnica de recolección', p.harvestTechnique || 'Corte limpio sin desgarrar la planta'],
           ['Conservación postcosecha', p.harvestConservation || 'Secado a la sombra en lugar ventilado'],
           ['Precauciones de corte', p.harvestCautions || 'No recolectar en horas de alta radiación solar']
         ])}
       </div>

       ${(p.botanicalNotes || p.imageAttribution || p.imageLicense) ? `
         <div class="kp-detail-section mt-3">
           <h3 class="kp-detail-heading">Información complementaria</h3>
           ${p.botanicalNotes ? `<p class="small mb-2">${e(p.botanicalNotes)}</p>` : ''}
           ${(p.imageAttribution || p.imageLicense) ? `
             <div class="kp-credit-bar">
               <strong>Crédito fotográfico:</strong> ${e(p.imageAttribution || 'Archivo Kawsapacha')} · Licencia: ${e(p.imageLicense || 'Uso educativo')}
               ${p.imageSource ? ` · <a href="${e(p.imageSource)}" target="_blank" rel="noopener">Fuente original</a>` : ''}
             </div>` : ''}
         </div>` : ''}`,
      { size: 'lg', subtitle: p.family ? `Familia ${p.family}` : 'Ficha botánica', footerHtml: footerActions }
    );
  }

  function plantModal(id) {
    const p = state.plants.find(x => x.id === id);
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
          subtitle: 'Propiedades y Norma Técnica MSP 2017',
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
              ${field('Parte recolectada (MSP 2017)', 'harvestPart', 'text', `placeholder="Ej.: Lígulas y cabezuelas florales abiertas" value="${e(p?.harvestPart || '')}"`)}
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
                <input type="checkbox" class="form-check-input me-1" name="verified" ${p?.verified ? 'checked' : ''}> Marcar ficha como validada oficialmente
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

  function clearPlantFilters() {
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
    if ($('#plantResults')) $('#plantResults').innerHTML = plantResults();
  }

  function setPlantPage(page) {
    state.plantPage = Number(page) || 1;
    $('#plantResults').innerHTML = plantResults();
  }

  function updatePlantSearch(value) {
    state.search = value;
    state.plantPage = 1;
    const target = $('#plantResults');
    if (target) target.innerHTML = plantResults();
  }

  function updatePlantFilters(filterElement) {
    if (filterElement.id === 'thermalFilter') state.filter = filterElement.value;
    if (filterElement.id === 'soilCatalogFilter') state.soilFilter = filterElement.value;
    if (filterElement.id === 'cycleCatalogFilter') state.cycleFilter = filterElement.value;
    if (filterElement.id === 'verifiedCatalogFilter') state.verifiedFilter = filterElement.value;
    if (filterElement.id === 'sortPlants') state.plantSort = filterElement.value;
    state.plantPage = 1;
    const target = $('#plantResults');
    if (target) target.innerHTML = plantResults();
  }

  async function submitPlant(formData, values) {
    const payload = { ...values, soils: formData.getAll('soils'), verified: formData.has('verified') };
    if (values.id) {
      await post(`/api/plantas/${encodeURIComponent(values.id)}`, payload, 'PUT');
      closeModal();
      await render();
      toast('Ficha botánica actualizada.');
    } else {
      await post('/api/plantas', payload);
      closeModal();
      await render();
      toast('Planta registrada en el catálogo.');
    }
  }

  return { plantResults, catalogPage, plantDetailModal, plantModal,
    clearPlantFilters, setPlantPage, updatePlantSearch, updatePlantFilters, submitPlant,
    filteredSortedPlants, plantCard };
}

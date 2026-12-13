import { state, TASK_LABELS } from './state.js';

const ACTIVITY_PHOTO_MIME_TYPES = ['image/jpeg', 'image/png'];
const ACTIVITY_PHOTO_MAX_BYTES = 5 * 1024 * 1024;

export function validateActivityPhoto(files) {
  if (!files?.length || (files.length === 1 && !files[0]?.name)) {
    return 'Adjunta una fotografía real de la labor agrícola antes de enviar la evidencia.';
  }
  if (files.length !== 1) {
    return 'Adjunta exactamente una fotografía de la labor agrícola.';
  }
  const photo = files[0];
  if (!photo.size) {
    return 'La fotografía seleccionada está vacía. Selecciona otra imagen.';
  }
  if (!ACTIVITY_PHOTO_MIME_TYPES.includes(photo.type)) {
    return 'Selecciona una fotografía en formato JPG o PNG.';
  }
  if (photo.size > ACTIVITY_PHOTO_MAX_BYTES) {
    return 'La fotografía supera el tamaño máximo permitido de 5 MB. Reduce su tamaño o selecciona otra imagen JPG o PNG.';
  }
  return null;
}

export function createActivitiesModule({
  $, e, cap, icon, fmt, shortDate, status, kvGrid, pageHead, empty, select, form,
  openWizardModal, closeModal, reviewModal, render, toast, request, post, playAchievement
}) {
  let activePhotoCleanup = null;

  function activitiesPage() {
    const isAdmin = state.user?.role === 'ADMINISTRADOR';
    const canValidateAny = a => (isAdmin || (a.crop.garden.community.ownerId === state.user?.id && a.volunteerId !== state.user?.id)) && a.status === 'PENDIENTE';
    const pendingToReview = state.activities.filter(canValidateAny);

    let list = state.activities;
    if (state.activityTab === 'POR_VALIDAR') list = pendingToReview;
    else if (state.activityTab === 'PENDIENTE') list = state.activities.filter(a => a.status === 'PENDIENTE');
    else if (state.activityTab === 'APROBADA') list = state.activities.filter(a => a.status === 'APROBADA');
    else if (state.activityTab === 'RECHAZADA') list = state.activities.filter(a => a.status === 'RECHAZADA');

    const isValidationView = state.activityTab === 'POR_VALIDAR';

    return `
      ${pageHead('El ciclo', 'Bitácora agrícola y validaciones', 'Línea temporal de labores reales en campo con respaldo fotográfico y bandeja de revisión.')}
      <div class="dashboard-hero" style="min-height:auto;padding:20px 24px;margin-bottom:18px">
        <div>
          <p class="kicker mb-1">Orientación lunar andina</p>
          <h2 class="mb-1" style="font-size:22px">${e(state.moon?.name || 'Reloj lunar')} · ${e(state.moon?.subtitle || '')}</h2>
          <p class="mb-0">${e(state.moon?.advice || '')} · Las labores alineadas con la fase lunar reciben bonificación ×1.25.</p>
        </div>
        ${icon('moon-stars', 'fs-1 opacity-50')}
      </div>
      <div class="d-flex flex-wrap gap-2 mb-4">
        ${[
          ['TODAS', `Todas (${state.activities.length})`],
          ['POR_VALIDAR', `Bandeja de validación (${pendingToReview.length})`],
          ['PENDIENTE', 'Pendientes'],
          ['APROBADA', 'Aprobadas'],
          ['RECHAZADA', 'Rechazadas']
        ].map(([k, lbl]) => `<button type="button" class="btn btn-sm ${state.activityTab === k ? 'btn-success' : 'btn-outline-secondary'}" data-action="activity-tab" data-tab="${k}">${e(lbl)}</button>`).join('')}
      </div>
      ${list.length
        ? (isValidationView
          ? `<div class="kp-validation-list">${list.map(a => activityCard(a, true)).join('')}</div>`
          : `<div class="kp-timeline">${list.map(a => activityCard(a, false)).join('')}</div>`)
        : empty('journal-richtext', 'Sin registros en esta vista', 'Abre un huerto, selecciona un cultivo y registra una labor agrícola con fotografía.', `<button type="button" class="btn-forest" data-nav="huertos">Ir a mis huertos ${icon('arrow-right')}</button>`)}
    `;
  }

  function activityCard(a, isValidationMode = false) {
    const isGlobalAdmin = state.user?.role === 'ADMINISTRADOR';
    const isCommunityOwner = state.user?.id === a.crop.garden.community.ownerId || state.user?.id === a.crop.garden.community.leaderId;
    const isSelf = a.volunteerId === state.user?.id;
    const allowReview = (isGlobalAdmin || (isCommunityOwner && !isSelf)) && a.status === 'PENDIENTE';
    const allowEdit = isSelf && a.status === 'PENDIENTE';
    const photoSrc = `/uploads/${e(a.imageName)}`;
    const taskTitle = `${TASK_LABELS[a.task] || cap(a.task)} · ${a.crop.plant.commonName}`;

    if (isValidationMode) {
      return `
        <article class="kp-validation-tray">
          <button type="button" class="kp-validation-photo-btn" data-action="photo-zoom" data-src="${photoSrc}" data-title="${e(taskTitle)}" data-caption="${e(a.note)}" title="Ampliar fotografía">
            <img src="${photoSrc}" data-fallback-src="/assets/plants/planta-fallback.svg" alt="Evidencia de ${e(taskTitle)}" loading="lazy">
            <span>${icon('zoom-in')} Ampliar</span>
          </button>
          <div class="kp-validation-body">
            <div class="d-flex justify-content-between align-items-start flex-wrap gap-2">
              <div>
                <div class="d-flex gap-2 flex-wrap mb-1">
                  ${status(a.status)}
                  ${a.lunarOptimal ? '<span class="tag tag-approved">Fase lunar ×1,25</span>' : ''}
                  ${a.crop.cell ? `<span class="tag tag-neutral">Casilla ${e(a.crop.cell)}</span>` : ''}
                </div>
                <h3 class="card-title mb-1" style="font-size:18px">${e(taskTitle)}</h3>
              </div>
              <span class="tiny-note">${icon('calendar3')} ${shortDate(a.createdAt)}</span>
            </div>
            <p class="small mb-2">${e(a.note)}</p>
            ${kvGrid([
              ['Responsable', a.volunteer.name],
              ['Huerto', a.crop.garden.name],
              ['Comunidad', a.crop.garden.community?.name || 'Comunidad'],
              ['Fase lunar', cap(a.phase)]
            ])}
          </div>
          <div class="kp-validation-actions">
            ${allowReview ? `
              <button type="button" class="btn btn-success btn-sm" data-action="approve-activity" data-id="${e(a.id)}">${icon('check-lg')} Aprobar y acreditar</button>
              <button type="button" class="btn btn-outline-danger btn-sm" data-action="reject-activity" data-id="${e(a.id)}">${icon('x-lg')} Rechazar con nota</button>
            ` : '<span class="tiny-note">Revisión completada o bloqueada por autovalidación.</span>'}
          </div>
        </article>`;
    }

    const dotClass = a.status === 'APROBADA' ? 'approved' : a.status === 'RECHAZADA' ? 'rejected' : 'pending';
    return `
      <article class="kp-timeline-item">
        <span class="kp-timeline-dot ${dotClass}" aria-hidden="true"></span>
        <div class="kp-timeline-card">
          <button type="button" class="kp-timeline-thumb" data-action="photo-zoom" data-src="${photoSrc}" data-title="${e(taskTitle)}" data-caption="${e(a.note)}" title="Ampliar fotografía">
            <img src="${photoSrc}" data-fallback-src="/assets/plants/planta-fallback.svg" alt="Evidencia de ${e(a.task)}" loading="lazy">
          </button>
          <div class="activity-content">
            <div class="d-flex gap-2 align-items-center flex-wrap mb-1">
              ${status(a.status)}
              ${a.lunarOptimal ? '<span class="tag tag-approved">Fase lunar ×1,25</span>' : ''}
              ${a.crop.cell ? `<span class="tag tag-neutral">Casilla ${e(a.crop.cell)}</span>` : ''}
              ${a.pointsAwarded ? `<span class="tag tag-approved">${icon('stars')} +${fmt(a.pointsAwarded)} pts</span>` : ''}
            </div>
            <h3>${e(taskTitle)}</h3>
            <p>${e(a.note)}</p>
            <div class="activity-meta">
              <span>${icon('person')} ${e(a.volunteer.name)}</span>
              <span>${icon('calendar3')} ${shortDate(a.createdAt)}</span>
              <span>${icon('grid')} ${e(a.crop.garden.name)}</span>
            </div>
            ${a.reviewNote ? `<p class="mt-2 mb-0 small text-danger"><strong>Observación:</strong> ${e(a.reviewNote)}</p>` : ''}
          </div>
          <div class="activity-actions">
            ${allowReview ? `
              <button type="button" class="btn btn-sm btn-success" data-action="approve-activity" data-id="${e(a.id)}">${icon('check-lg')} Aprobar</button>
              <button type="button" class="btn btn-sm btn-outline-danger" data-action="reject-activity" data-id="${e(a.id)}">${icon('x-lg')} Rechazar</button>
            ` : ''}
            ${allowEdit ? `
              <button type="button" class="btn btn-sm btn-outline-secondary" data-action="edit-activity" data-id="${e(a.id)}" data-task="${e(a.task)}" data-note="${e(a.note)}">${icon('pencil')} Editar</button>
            ` : ''}
          </div>
        </div>
      </article>`;
  }

  function activityModal(cropId, defaultTask = null) {
    activePhotoCleanup?.();
    const c = state.gardenDetail?.garden.crops.find(x => x.id === cropId);
    const gardenIrrigation = state.gardenDetail?.garden.irrigation || 'GOTEO';
    const initTask = defaultTask || 'RIEGO';

    openWizardModal({
      key: 'activity',
      icon: 'droplet',
      title: 'Registrar labor agrícola',
      subtitle: `${c?.plant.commonName || 'Cultivo'} · Casilla ${c?.cell || ''}`,
      submitLabel: 'Enviar evidencia',
      extraHiddenHtml: `<input type="hidden" name="cropId" value="${e(cropId)}">`,
      steps: [
        {
          stepId: 'task-select',
          title: 'Labor agrícola y parámetros',
          subtitle: 'Tipo de labor y especificaciones agronómicas',
          html: `
            <div class="kp-parcel-context-bar mb-3">
              <span>${icon('flower2')} <strong>${e(c?.plant.commonName || 'Cultivo')}</strong></span>
              <span>${icon('geo-alt')} Casilla <strong>${e(c?.cell || '')}</strong></span>
            </div>
            <div class="d-grid gap-3">
              ${select('Labor agrícola', 'task', ['PREPARACION', 'SIEMBRA', 'RIEGO', 'CUIDADO', 'COSECHA'], initTask)}

              <div id="irrigationWrap" style="${initTask === 'RIEGO' ? '' : 'display:none'}">
                ${select('Tipo de riego aplicado', 'irrigationType', [
                  ['RIO', 'Río (Superficial por gravedad o bombeo)'],
                  ['CANAL', 'Canal o acequia comunitaria'],
                  ['GOTEO', 'Goteo (Localizado por mangueras)'],
                  ['AGUA_POTABLE', 'Agua potable (Red pública o doméstica)'],
                  ['MANUAL', 'Manual (Regadera)'],
                  ['ASPERSION', 'Aspersión giratoria']
                ], gardenIrrigation)}
                <div class="tiny-note text-muted mt-1">${icon('info-circle')} El riego responde a la necesidad hídrica de la planta y la disponibilidad de agua en el huerto.</div>
              </div>

              <div id="harvestWrap" style="${initTask === 'COSECHA' ? '' : 'display:none'}">
                <div class="mb-2">
                  <label class="field-label" for="f_harvestPart">Parte recolectada</label>
                  <input type="text" id="f_harvestPart" name="harvestPart" class="form-control" placeholder="Ej.: Hojas tiernas, sumidades floridas, raíz fresca" value="${e(c?.plant.harvestPart || '')}">
                </div>
                <div class="row g-2">
                  <div class="col-7">
                    <label class="field-label" for="f_harvestQuantity">Cantidad recolectada</label>
                    <input type="number" id="f_harvestQuantity" name="harvestQuantity" class="form-control" step="0.1" min="0.1" placeholder="Ej.: 250">
                  </div>
                  <div class="col-5">
                    ${select('Unidad', 'harvestUnit', [['g', 'Gramos (g)'], ['kg', 'Kilogramos (kg)'], ['lb', 'Libras (lb)'], ['atados', 'Atados'], ['unidades', 'Unidades']], 'g')}
                  </div>
                </div>
                <div class="p-2 rounded-3 bg-light border small mt-2">
                  <strong class="text-forest">${icon('moon-stars')} Consejo lunar MSP 2017:</strong>
                  <span>Partes aéreas en luna creciente/llena; raíces y semillas en luna menguante.</span>
                </div>
              </div>
            </div>`
        },
        {
          stepId: 'notes',
          title: 'Bitácora y observaciones',
          subtitle: 'Describe detalladamente la labor realizada',
          html: `
            <div class="mb-3">
              <label class="field-label" for="activityNote">Descripción de la labor (requerido)</label>
              <textarea id="activityNote" class="form-control" name="note" rows="4" required maxlength="600" placeholder="Ej.: Riego matutino por goteo o deshierbe cuidadoso de malezas alrededor de la raíz..."></textarea>
            </div>
            <div class="p-2 bg-paper border rounded-3 small text-muted">
              ${icon('info-circle')} Especifica herramientas empleadas, estado del follaje o condiciones climáticas del momento.
            </div>`
        },
        {
          stepId: 'photo',
          title: 'Evidencia fotográfica y envío',
          subtitle: 'Adjunta una fotografía real de la labor',
          html: `
            <div class="mb-3">
              <label class="field-label" for="activityPhoto">Fotografía real de evidencia (JPG/PNG, máx. 5 MB)</label>
              <input class="form-control" id="activityPhoto" name="photo" type="file" accept="${ACTIVITY_PHOTO_MIME_TYPES.join(',')}" capture="environment" required>
              <div id="activityPhotoPreview" class="mt-2 d-none text-center p-2 bg-light border rounded-3">
                <img src="" alt="Vista previa de evidencia" class="modal-photo-preview border rounded-3" style="max-height: 190px; object-fit: contain;">
              </div>
            </div>
            <div class="p-2 bg-light border rounded-3 small text-muted">
              ${icon('shield-check')} La evidencia quedará en estado <strong>Pendiente</strong> hasta la certificación técnica de un administrador o maestro.
            </div>`
        }
      ],
      onInit: (modalEl, formEl) => {
        const taskSelect = formEl.querySelector('#f_task');
        if (taskSelect) {
          taskSelect.addEventListener('change', () => {
            const t = taskSelect.value;
            const irr = formEl.querySelector('#irrigationWrap');
            const har = formEl.querySelector('#harvestWrap');
            if (irr) irr.style.display = t === 'RIEGO' ? '' : 'none';
            if (har) har.style.display = t === 'COSECHA' ? '' : 'none';
          });
        }
        const inp = formEl.querySelector('#activityPhoto');
        const wrap = formEl.querySelector('#activityPhotoPreview');
        const img = wrap?.querySelector('img');
        if (inp && wrap && img) {
          let previewUrl = null;
          let observer = null;
          let cleaned = false;

          const clearPreview = () => {
            wrap.classList.add('d-none');
            img.removeAttribute('src');
            if (previewUrl) {
              window.URL?.revokeObjectURL?.(previewUrl);
              previewUrl = null;
            }
          };

          const onPhotoChange = () => {
            clearPreview();
            const error = validateActivityPhoto(inp.files);
            if (error) {
              inp.value = '';
              toast(error, false);
              return;
            }
            previewUrl = window.URL?.createObjectURL?.(inp.files[0]);
            if (previewUrl) {
              img.src = previewUrl;
              wrap.classList.remove('d-none');
            }
          };

          const cleanup = () => {
            if (cleaned) return;
            cleaned = true;
            clearPreview();
            inp.removeEventListener('change', onPhotoChange);
            modalEl.removeEventListener('hidden.bs.modal', cleanup);
            observer?.disconnect();
            if (activePhotoCleanup === cleanup) activePhotoCleanup = null;
          };

          inp.addEventListener('change', onPhotoChange);
          modalEl.addEventListener('hidden.bs.modal', cleanup);
          // Bootstrap reutiliza el modal y puede sustituir su contenido sin cerrarlo.
          observer = new MutationObserver(() => {
            if (!modalEl.contains(formEl)) cleanup();
          });
          observer.observe(modalEl, { childList: true, subtree: true });
          activePhotoCleanup = cleanup;
        }
      }
    });
  }

  function editActivityModal(id, task, note) {
    form(
      'edit-activity',
      `<input type="hidden" name="id" value="${e(id)}">
       <p class="modal-intro mb-3">Corrige los datos de tu actividad pendiente antes de ser revisada.</p>
       <div class="d-grid gap-3">
         ${select('Labor agrícola', 'task', ['PREPARACION', 'SIEMBRA', 'RIEGO', 'CUIDADO', 'COSECHA'], task)}
         <div>
           <label class="field-label" for="editActivityNote">Descripción de la labor</label>
           <textarea id="editActivityNote" class="form-control" name="note" rows="3" required maxlength="600">${e(note)}</textarea>
         </div>
       </div>`,
      'Guardar corrección',
      'sm',
      'Editar actividad pendiente'
    );
  }

  async function setActivityTab(tab) {
    state.activityTab = tab;
    await render();
  }

  async function approveActivity(id) {
    await post(`/api/actividades/${encodeURIComponent(id)}/validar-maestro`, { status: 'APROBADA' }, 'PATCH');
    toast('Evidencia aprobada y puntos acreditados.');
    await render();
  }

  function openActivityRejection(id) {
    reviewModal(id, 'reject-activity');
  }

  async function submitActivity(formData, values) {
    const photoError = validateActivityPhoto(formData.getAll('photo'));
    if (photoError) throw new Error(photoError);
    if (formData.get('task') !== 'COSECHA') {
      formData.delete('harvestPart');
      formData.delete('harvestQuantity');
      formData.delete('harvestUnit');
    }
    if (formData.get('task') !== 'RIEGO') {
      formData.delete('irrigationType');
    }
    await request(`/api/cultivos/${encodeURIComponent(values.cropId)}/actividades`, { method: 'POST', body: formData });
    closeModal();
    await render();
    toast('Evidencia fotográfica enviada para validación.');
    playAchievement(formData.get('task') === 'RIEGO' ? 'activity-watering' : 'activity-photo');
  }

  async function editActivity(values) {
    await post(`/api/actividades/${encodeURIComponent(values.id)}`, { task: values.task, note: values.note }, 'PATCH');
    toast('Actividad pendiente actualizada.');
  }

  async function rejectActivity(values) {
    await post(`/api/actividades/${encodeURIComponent(values.id)}/validar-maestro`, { status: 'RECHAZADA', reviewNote: values.reason }, 'PATCH');
    toast('Evidencia rechazada con observación técnica.');
  }

  function updateTaskVisibility(task) {
    const section = $('#harvestWrap');
    if (section) section.style.display = task === 'COSECHA' ? 'block' : 'none';
  }

  return { activitiesPage, activityCard, activityModal, editActivityModal,
    setActivityTab, approveActivity, openActivityRejection, submitActivity,
    editActivity, rejectActivity, updateTaskVisibility };
}

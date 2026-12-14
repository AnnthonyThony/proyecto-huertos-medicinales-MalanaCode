import { state, LEVELS, COMMUNITY_TYPE_LABELS, TALENT_CATEGORIES, TALENT_STATUS_LABELS } from './state.js';

export function calculateLevelProgress({ points, level } = {}) {
  if (typeof points !== 'number' || !Number.isFinite(points) || points < 0 || !Object.hasOwn(LEVELS, level)) {
    return null;
  }
  const expectedLevel = points >= 300 ? 'MAESTRO' : points >= 100 ? 'OFICIAL' : 'APRENDIZ';
  if (level !== expectedLevel) return null;

  if (level === 'MAESTRO') {
    return { percent: 100, remaining: 0, nextLevel: null };
  }
  const start = level === 'OFICIAL' ? 100 : 0;
  const next = level === 'OFICIAL' ? 300 : 100;
  return {
    percent: Math.max(0, Math.min(99.9, Math.round(((points - start) / (next - start)) * 1000) / 10)),
    remaining: next - points,
    nextLevel: level === 'OFICIAL' ? LEVELS.MAESTRO : LEVELS.OFICIAL
  };
}

export function calculateChallengeProgress({ progress, targetCount } = {}) {
  if (typeof targetCount !== 'number' || !Number.isFinite(targetCount) || targetCount <= 0 ||
      typeof progress !== 'number' || !Number.isFinite(progress) || progress < 0) return null;
  return Math.max(0, Math.min(progress < targetCount ? 99 : 100, Math.round((progress / targetCount) * 100)));
}

export function createGamificationModule({
  $, e, cap, icon, fmt, initial, empty, pageHead, field, select, form,
  showModal, closeModal, reviewModal, render, toast, request, post, playAchievement
}) {
  const claimsInFlight = new Set();
  function rankingRows(items, maxScoreOverride = null) {
    if (!items.length) {
      return empty('trophy', 'El ranking comenzará pronto', 'Los huertos aparecen aquí cuando están activos y tienen cultivos registrados con evidencias aprobadas.');
    }
    const topScore = maxScoreOverride || Math.max(...items.map(r => Number(r.score) || 0), 1);
    return items.map(r => {
      const pct = Math.max(6, Math.min(100, Math.round(((Number(r.score) || 0) / topScore) * 100)));
      return `
        <article class="rank-row ${r.position === 1 ? 'first' : ''}">
          <span class="rank-position">${r.position}</span>
          <span class="card-signet mb-0" style="height:40px;width:40px">${icon(r.position === 1 ? 'award' : 'flower2')}</span>
          <div class="kp-rank-main">
            <div class="d-flex align-items-center gap-2 flex-wrap">
              <h3 class="mb-0">${e(r.community)}</h3>
              <span class="tag tag-neutral">${e(COMMUNITY_TYPE_LABELS[r.type] || cap(r.type))}</span>
            </div>
            <p class="mb-1">${e(r.name)} · ${r.activeCrops} cultivos activos · ${fmt(r.approvedPoints)} pts acreditados</p>
            <div class="kp-rank-bar-track" aria-hidden="true"><span class="kp-rank-bar-fill" style="width:${pct}%"></span></div>
          </div>
          <div class="rank-points">
            <strong>${fmt(r.score)}</strong>
            <small>Índice PRJ</small>
          </div>
          <button class="btn-soft btn-sm-soft" type="button" data-action="open-garden" data-id="${e(r.id)}" title="Ver huerto" aria-label="Abrir huerto ${e(r.name)}">
            ${icon('arrow-up-right')}
          </button>
        </article>`;
    }).join('');
  }

  function rankingResultsHtml() {
    const all = state.rank || [];
    const topScore = Math.max(...all.map(r => Number(r.score) || 0), 1);
    const rq = (state.rankSearch || '').trim().toLowerCase();
    const filtered = all.filter(r =>
      (state.rankTypeFilter === 'TODAS' || r.type === state.rankTypeFilter) &&
      (!rq || r.community.toLowerCase().includes(rq) || r.name.toLowerCase().includes(rq))
    );
    return rankingRows(filtered, topScore);
  }

  function rankingPage() {
    return `
      ${state.user
        ? pageHead('La motivación', 'Ranking comunitario justo', 'Indicador proporcional que normaliza el puntaje real según los cultivos activos.')
        : `<section class="public-content public-section">${pageHead('La motivación', 'Ranking comunitario justo', 'Clasificación pública basada exclusivamente en huertos activos y evidencias aprobadas.')}`
      }
      <div class="panel">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3 pb-3 border-bottom">
          <div>
            <h2 class="mb-1" style="font-family:Georgia,serif;font-size:22px;color:var(--forest)">Clasificación de huertos activos</h2>
            <p class="small text-muted mb-0">Fórmula: Puntos validados acumulados (bono lunar ×1.25 incluido) ÷ cultivos activos.</p>
          </div>
          <div class="d-flex flex-wrap gap-2 align-items-center">
            <input type="search" id="rankSearchInput" class="form-control form-control-sm" placeholder="Buscar comunidad o huerto..." value="${e(state.rankSearch || '')}" style="width:210px">
            <select id="rankTypeFilter" class="form-select form-select-sm" style="width:auto">
              <option value="TODAS">Todos los tipos</option>
              ${Object.entries(COMMUNITY_TYPE_LABELS).map(([k, lbl]) => `<option value="${k}" ${state.rankTypeFilter === k ? 'selected' : ''}>${e(lbl)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div id="rankingResults">${rankingResultsHtml()}</div>
      </div>
      ${!state.user ? '</section>' : ''}`;
  }

  function challengesPage() {
    const challenges = state.challenges || [];
    const isAdmin = state.user?.role === 'ADMINISTRADOR';

    return `
      <section class="section-heading">
        <div>
          <p class="kicker">Misiones comunitarias</p>
          <h1>${icon('trophy')} Misiones y Retos Agroecológicos</h1>
          <p class="mb-0">Cumple objetivos de siembra, cuidado y cosecha oportuna para avanzar de Aprendiz a Oficial y Maestro.</p>
        </div>
        ${isAdmin ? `<button type="button" class="btn btn-forest btn-sm" data-action="new-challenge">${icon('plus-lg')} Crear nuevo reto</button>` : ''}
      </section>

      <div class="row g-3 mt-2">
        ${challenges.length ? challenges.map(c => {
          const pct = calculateChallengeProgress(c);
          const progressText = pct === null ? 'Progreso no disponible' : `${pct}%`;
          const current = typeof c.progress === 'number' && Number.isFinite(c.progress) && c.progress >= 0 ? c.progress : '—';
          const target = typeof c.targetCount === 'number' && Number.isFinite(c.targetCount) ? c.targetCount : '—';
          return `
            <div class="col-md-6 col-lg-4">
              <div class="card h-100 p-3 kp-challenge-card kp-mission-card border rounded-3 shadow-sm d-flex flex-column justify-content-between">
                <div>
                  <div class="d-flex justify-content-between align-items-center mb-2">
                    <span class="badge text-bg-success">${e(c.category)}</span>
                    <span class="badge bg-success-subtle text-success fw-bold">+${fmt(c.pointsReward)} pts</span>
                  </div>
                  <h3 class="card-title mb-1" style="font-size:16px">${e(c.title)}</h3>
                  <p class="small text-muted mb-3">${e(c.description)}</p>
                </div>
                <div>
                  <div class="d-flex justify-content-between align-items-center small mb-1 text-dark">
                    <span>Progreso: <strong>${e(String(current))} / ${e(String(target))}</strong></span>
                    <span class="fw-bold">${progressText}</span>
                  </div>
                  ${pct === null ? '' : `<div class="progress mb-3" style="height:8px">
                    <div class="progress-bar bg-success" role="progressbar" aria-label="Progreso del reto ${e(c.title)}" style="width: ${pct}%" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"></div>
                  </div>`}
                  ${c.rewardClaimed ? `
                    <div class="p-2 text-center rounded bg-success-subtle text-success small fw-medium">
                      ${icon('check-circle-fill')} Recompensa acreditada
                    </div>
                  ` : c.completed ? `
                    <p class="small text-dark fw-semibold mb-2">Completado, pendiente de reclamar</p>
                    <button type="button" class="btn btn-success btn-sm w-100 fw-bold" data-action="claim-challenge" data-id="${e(c.id)}">
                      ${icon('gift')} Reclamar ${fmt(c.pointsReward)} puntos
                    </button>
                  ` : `
                    <div class="p-2 text-center rounded bg-light border text-muted small">
                      ${icon('hourglass-split')} En curso
                    </div>
                  `}
                </div>
              </div>
            </div>`;
        }).join('') : '<div class="col-12"><div class="p-5 text-center text-muted bg-paper border rounded-3">No hay retos activos en este momento.</div></div>'}
      </div>
    `;
  }

  // --- FORO COMUNITARIO / LA ASAMBLEA (V2) ---
  async function talentsModal() {
    const data = await request('/api/talentos/mis-talentos');
    const talents = data.talents || [];

    const listHtml = talents.length ? talents.map(t => `
      <div class="card p-3 mb-2 kp-talent-card border rounded-3 bg-paper">
        <div class="d-flex justify-content-between align-items-start gap-2 flex-wrap">
          <div>
            <span class="badge bg-forest mb-1">${e(TALENT_CATEGORIES[t.category] || t.category)}</span>
            <h4 class="mb-1" style="font-size:15px">${e(t.name)}</h4>
          </div>
          <div class="d-flex align-items-center gap-2">
            <span class="tag ${t.status === 'VALIDADO' ? 'tag-approved' : t.status === 'RECHAZADO' ? 'tag-hot' : 'tag-neutral'}">${e(TALENT_STATUS_LABELS[t.status] || t.status)}</span>
            ${t.status === 'PENDIENTE' ? `<button type="button" class="btn btn-sm btn-outline-danger py-0 px-2" data-action="delete-talent" data-id="${e(t.id)}" title="Eliminar">${icon('trash')}</button>` : ''}
          </div>
        </div>
        <p class="small text-muted mb-1">${e(t.description)}</p>
        <div class="tiny-note text-muted"><strong>Trayectoria:</strong> ${e(t.experience)}</div>
        ${t.evidenceUrl ? `<div class="tiny-note mt-1"><a href="${e(t.evidenceUrl)}" target="_blank" rel="noopener">${icon('link-45deg')} Enlace de evidencia / respaldo</a></div>` : ''}
        ${t.reviewNote ? `<div class="p-2 rounded bg-light border mt-2 small"><strong>Observación de revisión:</strong> ${e(t.reviewNote)}</div>` : ''}
      </div>
    `).join('') : '<p class="text-muted small p-3 text-center bg-paper border rounded-3">Aún no has registrado saberes ancestrales.</p>';

    const declareFormHtml = `
      <form id="talentDeclareForm" class="mt-4 pt-3 border-top" data-form="declare-talent">
        <h4 class="mb-2" style="font-size:16px">${icon('award')} Declarar nuevo saber o talento</h4>
        <div class="mb-2">
          ${field('Nombre del saber o talento', 'name', 'text', 'required maxlength="120" placeholder="Ej.: Propagación de plantas medicinales por esquejes"')}
        </div>
        <div class="mb-2">
          ${select('Categoría del saber', 'category', Object.entries(TALENT_CATEGORIES))}
        </div>
        <div class="mb-2">
          <label class="field-label" for="f_talent_desc">Descripción del saber y aplicación práctica</label>
          <textarea id="f_talent_desc" name="description" class="form-control" rows="2" required maxlength="800" placeholder="Describe cómo aplicas este conocimiento tradicional..."></textarea>
        </div>
        <div class="mb-2">
          ${field('Años de práctica o trayectoria', 'experience', 'text', 'required maxlength="500" placeholder="Ej.: 8 años cultivando plantas en huertos comunitarios"')}
        </div>
        <div class="mb-2">
          ${field('Enlace de evidencia (opcional: fotos, certificados, videos)', 'evidenceUrl', 'url', 'maxlength="300" placeholder="https://..."')}
        </div>
        <div class="text-end mt-3">
          <button type="submit" class="btn btn-sm btn-success px-3">${icon('check-circle')} Declarar saber para certificación</button>
        </div>
      </form>
    `;

    showModal(
      'Mis saberes y talentos ancestrales',
      `<div class="mb-3">
         <p class="small text-muted mb-3">Registra tus conocimientos agroecológicos andinos. Los usuarios con nivel Maestro o Administradores evaluarán y certificarán tus saberes (+25 pts de sabiduría).</p>
         ${listHtml}
         ${declareFormHtml}
       </div>`,
      { size: 'lg', subtitle: 'Reconocimiento de sabiduría', footerHtml: '<button type="button" class="btn btn-outline-secondary btn-sm px-3" data-bs-dismiss="modal">Cerrar</button>' }
    );
  }

  async function talentsReviewModal() {
    const data = await request('/api/talentos/pendientes');
    const talents = data.talents || [];

    const listHtml = talents.length ? talents.map(t => `
      <div class="card p-3 mb-3 kp-talent-card border rounded-3 bg-paper">
        <div class="d-flex justify-content-between align-items-start gap-2 flex-wrap">
          <div>
            <div class="d-flex align-items-center gap-2 mb-1">
              <span class="avatar-circle" style="width:28px;height:28px;font-size:11px">${e(initial(t.user.name))}</span>
              <strong>${e(t.user.name)}</strong>
              <span class="tag tag-neutral">${e(LEVELS[t.user.level] || t.user.level)} (${fmt(t.user.points)} pts)</span>
            </div>
            <span class="badge bg-forest mb-1">${e(TALENT_CATEGORIES[t.category] || t.category)}</span>
            <h4 class="mb-1" style="font-size:15px">${e(t.name)}</h4>
          </div>
          <span class="tag tag-neutral">En revisión</span>
        </div>
        <p class="small text-muted mb-1">${e(t.description)}</p>
        <div class="tiny-note text-muted mb-2"><strong>Experiencia:</strong> ${e(t.experience)}</div>
        ${t.evidenceUrl ? `<div class="tiny-note mb-2"><a href="${e(t.evidenceUrl)}" target="_blank" rel="noopener">${icon('link-45deg')} Ver respaldo</a></div>` : ''}
        <div class="d-flex justify-content-end gap-2 pt-2 border-top">
          <button type="button" class="btn btn-sm btn-outline-danger" data-action="reject-talent" data-id="${e(t.id)}">${icon('x-circle')} Rechazar</button>
          <button type="button" class="btn btn-sm btn-success" data-action="certify-talent" data-id="${e(t.id)}">${icon('check-circle')} Certificar (+25 pts)</button>
        </div>
      </div>
    `).join('') : '<p class="text-muted small p-4 text-center bg-paper border rounded-3">No hay talentos pendientes de certificación en este momento.</p>';

    showModal(
      'Bandeja de certificación de talentos',
      `<p class="small text-muted mb-3">Como Administrador o Maestro, puedes certificar la trayectoria tradicional de los miembros de la comunidad.</p>
       ${listHtml}`,
      { size: 'lg', subtitle: 'Evaluación comunitaria', footerHtml: '<button type="button" class="btn btn-outline-secondary btn-sm px-3" data-bs-dismiss="modal">Cerrar</button>' }
    );
  }

  function newChallengeModal() {
    form(
      'new-challenge',
      `<div class="mb-3">
         ${field('Título del reto', 'title', 'text', 'required maxlength="120" placeholder="Ej.: Maestro del Riego"')}
       </div>
       <div class="mb-3">
         <label class="field-label" for="f_ch_desc">Descripción del objetivo</label>
         <textarea id="f_ch_desc" name="description" class="form-control" rows="2" required maxlength="500" placeholder="Explica qué debe cumplir el participante..."></textarea>
       </div>
       <div class="row g-2 mb-3">
         <div class="col-6">
           ${select('Categoría', 'category', ['ACTIVIDADES', 'RIEGO', 'COSECHA', 'CUIDADO', 'COMUNIDAD'])}
         </div>
         <div class="col-6">
           ${select('Tipo de meta', 'targetType', [
             ['ACTIVITIES_APPROVED', 'Labores aprobadas'],
             ['CROPS_PLANTED', 'Cultivos sembrados'],
             ['IRRIGATION_LOGGED', 'Riegos registrados'],
             ['HARVEST_LOGGED', 'Cosechas registradas']
           ])}
         </div>
       </div>
       <div class="row g-2 mb-3">
         <div class="col-6">
           ${field('Meta (cantidad)', 'targetCount', 'number', 'min="1" max="1000" value="3" required')}
         </div>
         <div class="col-6">
           ${field('Recompensa (puntos)', 'pointsReward', 'number', 'min="1" max="500" value="15" required')}
         </div>
       </div>`,
      'Crear reto comunitario',
      'md',
      'Nuevo reto agroecológico'
    );
  }

  function renderLevelProgress(d) {
    const progress = calculateLevelProgress(d);
    if (!progress) {
      return `<p class="tiny-note mt-2 mb-3">Progreso de nivel no disponible. Los puntos y el nivel serán verificados con el servidor.</p>`;
    }
    const levelName = LEVELS[d.level];
    const destination = progress.nextLevel || levelName;
    return `<p class="tiny-note mb-2">Puntos acumulados: ${fmt(d.points)} pts</p>
            <div class="progress kp-xp-bar" style="height:9px;background:var(--surface-soft)">
              <div class="progress-bar bg-success" role="progressbar" aria-label="Progreso de ${levelName} hacia ${destination}" aria-valuenow="${progress.percent}" aria-valuemin="0" aria-valuemax="100" style="width:${progress.percent}%"></div>
            </div>
            <p class="tiny-note mt-2 mb-1">${String(progress.percent).replace('.', ',')}% del nivel ${levelName}.</p>
            <p class="tiny-note mb-3">${progress.nextLevel ? `Faltan ${fmt(progress.remaining)} pts para ${progress.nextLevel}.` : 'Nivel máximo alcanzado.'}</p>`;
  }

  function updateRankSearch(value) {
    state.rankSearch = value;
    const target = $('#rankingResults');
    if (target) target.innerHTML = rankingResultsHtml();
  }

  function updateRankTypeFilter(value) {
    state.rankTypeFilter = value;
    const target = $('#rankingResults');
    if (target) target.innerHTML = rankingResultsHtml();
  }

  async function deleteTalent(id) {
    await request(`/api/talentos/${encodeURIComponent(id)}`, { method: 'DELETE' });
    toast('Talento eliminado.');
    await talentsModal();
  }

  async function certifyTalent(id) {
    await post(`/api/talentos/${encodeURIComponent(id)}/validar`, { status: 'VALIDADO' }, 'PATCH');
    toast('Saber certificado exitosamente (+25 pts).');
    await talentsReviewModal();
  }

  function openTalentRejection(id) {
    reviewModal(id, 'reject-talent');
  }

  async function claimChallenge(id, button) {
    if (claimsInFlight.has(id)) return;
    claimsInFlight.add(id);
    if (button) button.disabled = true;
    let claimed = false;
    try {
      const out = await post(`/api/retos/${encodeURIComponent(id)}/reclamar`);
      claimed = true;
      const awarded = out.pointsAwarded;
      toast(typeof awarded === 'number' && Number.isFinite(awarded)
        ? `¡Recompensa acreditada! +${awarded} pts.`
        : '¡Recompensa acreditada!');

      let refreshFailed = false;
      try {
        const me = await request('/api/me');
        if (me.user) state.user = me.user;
        else refreshFailed = true;
      } catch {
        refreshFailed = true;
      }
      try {
        await render();
      } catch {
        refreshFailed = true;
      }
      if (refreshFailed) toast('La recompensa se acreditó, pero no se pudo actualizar toda la vista. Recarga la página para ver los datos actuales.', false);
      playAchievement('challenge-claimed');
    } finally {
      claimsInFlight.delete(id);
      if (!claimed && button) button.disabled = false;
    }
  }

  async function declareTalent(values) {
    await post('/api/talentos', values);
    toast('Saber tradicional registrado para certificación.');
    await talentsModal();
  }

  async function rejectTalent(values) {
    await post(`/api/talentos/${encodeURIComponent(values.id)}/validar`, { status: 'RECHAZADO', reviewNote: values.reason }, 'PATCH');
    toast('Talento marcado como no certificado.');
    closeModal();
    await talentsReviewModal();
  }

  async function createChallenge(values) {
    await post('/api/admin/retos', values);
    closeModal();
    toast('Reto agroecológico creado.');
    await render();
  }

  return { rankingRows, rankingResultsHtml, rankingPage, challengesPage,
    talentsModal, talentsReviewModal, newChallengeModal, renderLevelProgress,
    updateRankSearch, updateRankTypeFilter, deleteTalent, certifyTalent,
    openTalentRejection, claimChallenge, declareTalent, rejectTalent, createChallenge };
}

import { state, LEVELS } from './state.js';

export function createForumModule({
  e, icon, initial, shortDate, field, select, form, showModal, closeModal,
  toast, request, post
}) {
  const filters = { categoryId: null, search: '' };
  const pendingComments = new Set();
  const pendingCommentDeletes = new Set();
  const pendingPostDeletes = new Set();
  let pendingPost = false;
  let postsStatus = 'ready';
  let postsError = '';
  let postsRequestId = 0;
  let forumLoadId = 0;
  let postsController = null;
  let searchTimer = null;
  let detailRequestId = 0;
  let activePost = null;
  let forumTab = 'posts';

  const onForumRoute = () => (globalThis.location?.hash.replace(/^#/, '').split('/')[0] || state.screen) === 'asamblea';
  const inForum = () => state.screen === 'asamblea' && onForumRoute() && Boolean(document.getElementById('forumPage'));
  const normalizedSearch = () => filters.search.replace(/\s+/g, ' ').trim().slice(0, 100);
  const hasFilters = () => Boolean(filters.categoryId || normalizedSearch());

  function postsUrl() {
    const params = new URLSearchParams();
    if (filters.categoryId) params.set('categoryId', filters.categoryId);
    if (normalizedSearch()) params.set('search', normalizedSearch());
    const query = params.toString();
    return `/api/foro/publicaciones${query ? '?' + query : ''}`;
  }

  function stopPendingPosts() {
    postsRequestId++;
    postsController?.abort();
    postsController = null;
    if (searchTimer) clearTimeout(searchTimer);
    searchTimer = null;
  }

  function invalidateForumDetail() {
    detailRequestId++;
    activePost = null;
  }

  function leaveForum() {
    forumLoadId++;
    stopPendingPosts();
    invalidateForumDetail();
  }

  function categoryButtonsHtml() {
    const cats = state.forumCategories || [];
    const active = filters.categoryId || 'TODAS';
    return `
      <button type="button" class="btn btn-sm ${active === 'TODAS' ? 'btn-forest' : 'btn-outline-forest'}" data-action="filter-forum-cat" data-cat="TODAS" aria-pressed="${active === 'TODAS'}">Todas</button>
      ${cats.map(c => {
        const iconName = /^[a-z0-9-]+$/.test(c.icon || '') ? c.icon : null;
        return `
        <button type="button" class="btn btn-sm ${active === c.id ? 'btn-forest' : 'btn-outline-forest'}" data-action="filter-forum-cat" data-cat="${e(c.id)}" aria-pressed="${active === c.id}">
          ${iconName ? icon(iconName) + ' ' : ''}${e(c.name)} (${Number(c._count?.posts) || 0})
        </button>
      `;
      }).join('')}`;
  }

  function postCardHtml(p) {
    const author = p.author?.name || 'Autor';
    const comments = Number(p._count?.comments) || 0;
    return `
      <article class="card p-3 border rounded-3 kp-forum-card" style="cursor:pointer" data-action="view-forum-post" data-id="${e(p.id)}">
        <div class="d-flex justify-content-between align-items-start gap-2 flex-wrap mb-2">
          <div class="d-flex align-items-center gap-2">
            <span class="avatar-circle" style="width:32px;height:32px;font-size:12px">${e(initial(author))}</span>
            <div>
              <strong class="d-block text-dark" style="font-size:13.5px">${e(author)}</strong>
              <span class="tiny-note text-muted">${e(LEVELS[p.author?.level] || p.author?.level || '')} · ${e(shortDate(p.createdAt))}</span>
            </div>
          </div>
          <span class="badge text-bg-success">${e(p.category?.name || 'Categoría')}</span>
        </div>
        <div class="d-flex align-items-center gap-2 flex-wrap mb-1">
          ${p.pinned ? '<span class="badge text-bg-warning">Publicación fijada</span>' : ''}
          ${p.closed ? '<span class="badge text-bg-secondary">Conversación cerrada</span>' : ''}
        </div>
        <h3 class="card-title mb-1" style="font-size:16px">
          <button type="button" class="btn btn-link p-0 text-start text-dark text-decoration-none fw-semibold" data-action="view-forum-post" data-id="${e(p.id)}" aria-label="Abrir publicación: ${e(p.title)}">${e(p.title)}</button>
        </h3>
        <p class="small text-muted mb-2 text-break" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${e(p.content)}</p>
        <div class="d-flex justify-content-between align-items-center tiny-note text-muted pt-2 border-top">
          <span>${icon('chat-left-text')} <span data-forum-comments-for="${e(p.id)}">${comments} ${comments === 1 ? 'comentario' : 'comentarios'}</span></span>
          <span>${icon('eye')} ${Number(p.views) || 0} vistas</span>
        </div>
      </article>`;
  }

  function forumResultsHtml() {
    if (postsStatus === 'loading') {
      return '<div class="p-4 text-center text-muted" role="status"><span class="spinner-border spinner-border-sm text-success" aria-hidden="true"></span> Cargando publicaciones...</div>';
    }
    if (postsStatus === 'error') {
      return `<div class="p-4 bg-paper border rounded-3" role="alert"><p class="mb-2">${e(postsError)}</p><button type="button" class="btn btn-sm btn-outline-forest" data-action="retry-forum-load">Reintentar</button></div>`;
    }
    const posts = state.forumPosts || [];
    if (!posts.length) {
      return `<div class="p-5 text-center text-muted bg-paper border rounded-3" role="status">0 publicaciones en esta consulta. ${hasFilters()
        ? 'No se encontraron publicaciones para esta búsqueda o categoría.'
        : 'La Asamblea aún no tiene publicaciones. Sé el primero en iniciar la conversación.'}</div>`;
    }
    return `
      <p class="small text-muted mb-2" role="status">Mostrando ${posts.length} ${posts.length === 1 ? 'publicación' : 'publicaciones'} de esta consulta.${posts.length === 50 ? ' Se muestran como máximo 50 resultados; ajusta la búsqueda o categoría para encontrar otros.' : ''}</p>
      <div class="d-grid gap-3">${posts.map(postCardHtml).join('')}</div>`;
  }

  function updateForumView(updateCategories = false) {
    if (!inForum()) return;
    const categories = document.getElementById('forumCategories');
    if (updateCategories && categories) categories.innerHTML = categoryButtonsHtml();
    else categories?.querySelectorAll('[data-action="filter-forum-cat"]').forEach(button => {
      const active = button.dataset.cat === (filters.categoryId || 'TODAS');
      button.classList.toggle('btn-forest', active);
      button.classList.toggle('btn-outline-forest', !active);
      button.setAttribute('aria-pressed', String(active));
    });
    const results = document.getElementById('forumResults');
    if (results) results.innerHTML = forumResultsHtml();
  }

  async function loadForumPosts(showLoading = true) {
    postsRequestId++;
    const requestId = postsRequestId;
    postsController?.abort();
    postsController = new AbortController();
    postsStatus = 'loading';
    postsError = '';
    if (showLoading) updateForumView();
    try {
      const data = await request(postsUrl(), { signal: postsController.signal });
      if (requestId !== postsRequestId || state.screen !== 'asamblea' || !onForumRoute()) return false;
      state.forumPosts = data.posts || [];
      postsStatus = 'ready';
      updateForumView();
      return true;
    } catch (error) {
      if (requestId !== postsRequestId || state.screen !== 'asamblea' || !onForumRoute()) return false;
      postsStatus = 'error';
      postsError = error.message;
      updateForumView();
      return false;
    } finally {
      if (requestId === postsRequestId) postsController = null;
    }
  }

  async function loadForum() {
    const loadId = ++forumLoadId;
    const categoriesPromise = request('/api/foro/categorias');
    const postsPromise = loadForumPosts(false);
    const reportsPromise = state.user?.role === 'ADMINISTRADOR'
      ? request('/api/admin/foro/reportes').catch(() => ({ reports: [] }))
      : Promise.resolve({ reports: [] });
    const postRequestId = postsRequestId;
    const [categoriesResult, postsResult, reportsResult] = await Promise.allSettled([categoriesPromise, postsPromise, reportsPromise]);
    if (loadId !== forumLoadId || postRequestId !== postsRequestId || state.screen !== 'asamblea' || !onForumRoute()) return null;
    if (reportsResult.status === 'fulfilled') state.adminForumReports = reportsResult.value.reports || [];
    if (categoriesResult.status === 'fulfilled') state.forumCategories = categoriesResult.value.categories || [];
    else {
      state.forumCategories = [];
      postsStatus = 'error';
      postsError = categoriesResult.reason?.message || 'No se pudieron cargar las categorías.';
    }
    updateForumView(true);
    return categoriesResult.status === 'fulfilled' && postsResult.status === 'fulfilled' && postsResult.value;
  }

  function moderationReportsHtml() {
    const reports = state.adminForumReports || [];
    if (!reports.length) {
      return '<div class="p-4 text-center text-muted bg-paper border rounded-3">No existen reportes ciudadanos pendientes ni históricos en La Asamblea.</div>';
    }
    return `
      <div class="d-grid gap-3">
        ${reports.map(r => {
          const isPost = Boolean(r.postId);
          const snippet = isPost ? (r.post?.title || 'Publicación eliminada') : (r.comment?.content || 'Comentario eliminado');
          const pending = r.status === 'PENDIENTE';
          return `
            <article class="panel border rounded-3 p-3">
              <div class="d-flex justify-content-between align-items-start gap-2 flex-wrap mb-2">
                <div>
                  <span class="badge ${pending ? 'text-bg-warning' : r.status === 'RESUELTO' ? 'text-bg-success' : 'text-bg-secondary'}">${e(r.status)}</span>
                  <span class="badge text-bg-light border ms-1">${isPost ? 'Publicación' : 'Comentario'}</span>
                </div>
                <span class="tiny-note text-muted">${e(shortDate(r.createdAt))} · Reportado por <strong>${e(r.reporter?.name || 'Usuario')}</strong></span>
              </div>
              <p class="small fw-semibold mb-1 text-break">${e(snippet)}</p>
              <p class="small text-muted mb-2"><strong>Motivo del reporte:</strong> ${e(r.reason)}</p>
              ${r.reviewNote ? `<p class="tiny-note text-forest mb-2"><strong>Resolución MSP:</strong> ${e(r.reviewNote)}</p>` : ''}
              ${pending ? `
                <div class="d-flex flex-wrap gap-2 pt-2 border-top">
                  <button type="button" class="btn btn-sm btn-outline-warning" data-action="moderate-forum-report" data-id="${e(r.id)}" data-mod-action="OCULTAR">${icon('eye-slash')} Ocultar</button>
                  ${isPost ? `<button type="button" class="btn btn-sm btn-outline-secondary" data-action="moderate-forum-report" data-id="${e(r.id)}" data-mod-action="CERRAR_HILO">${icon('lock')} Cerrar hilo</button>` : ''}
                  <button type="button" class="btn btn-sm btn-outline-danger" data-action="moderate-forum-report" data-id="${e(r.id)}" data-mod-action="ELIMINAR">${icon('trash')} Eliminar</button>
                  <button type="button" class="btn btn-sm btn-outline-success" data-action="moderate-forum-report" data-id="${e(r.id)}" data-mod-action="DESCARTAR">${icon('check2')} Descartar</button>
                </div>
              ` : ''}
            </article>`;
        }).join('')}
      </div>`;
  }

  function forumPage() {
    const isAdmin = state.user?.role === 'ADMINISTRADOR';
    const pendingCount = (state.adminForumReports || []).filter(r => r.status === 'PENDIENTE').length;
    if (!isAdmin && forumTab === 'moderation') forumTab = 'posts';

    return `
      <section id="forumPage">
        <div class="section-heading">
          <div>
            <p class="kicker">Espacio comunitario de consulta</p>
            <h1>${icon('chat-dots')} La Asamblea Comunitaria</h1>
            <p class="mb-0">Comparte conocimientos, plantea dudas sobre cultivos andinos y dialoga con la comunidad.</p>
          </div>
          <button type="button" class="btn btn-forest btn-sm" data-action="new-forum-post">${icon('pencil-square')} Nueva publicación</button>
        </div>

        <div class="alert alert-success bg-paper border d-flex justify-content-between align-items-center flex-wrap gap-2 py-2 px-3 mt-3 mb-3 small" role="note">
          <span>${icon('shield-check')} <strong>Convivencia intercultural:</strong> respeta las reglas de participación, no prescribas tratamientos clínicos y reporta cualquier contenido inapropiado.</span>
          <button type="button" class="btn btn-sm btn-outline-forest" data-action="open-legal-doc" data-doc="forum">${icon('file-text')} Reglas del foro</button>
        </div>

        ${isAdmin ? `
          <div class="d-flex gap-2 mb-3">
            <button type="button" class="btn btn-sm ${forumTab === 'posts' ? 'btn-forest' : 'btn-outline-forest'}" data-action="forum-tab" data-tab="posts">${icon('chat-left-text')} Publicaciones</button>
            <button type="button" class="btn btn-sm ${forumTab === 'moderation' ? 'btn-forest' : 'btn-outline-forest'}" data-action="forum-tab" data-tab="moderation">${icon('flag')} Moderación del Foro ${pendingCount ? `<span class="badge text-bg-warning ms-1">${pendingCount}</span>` : ''}</button>
          </div>
        ` : ''}

        ${forumTab === 'moderation' && isAdmin ? `
          <div id="forumModerationMount">${moderationReportsHtml()}</div>
        ` : `
          <div class="d-flex gap-2 flex-wrap mt-2 mb-3">
            <label class="visually-hidden" for="forumSearchInput">Buscar publicaciones por título o contenido</label>
            <input id="forumSearchInput" type="search" class="form-control" style="max-width:400px" maxlength="100" value="${e(filters.search)}" placeholder="Buscar por título o contenido">
            <button type="button" class="btn btn-sm btn-outline-forest" data-action="clear-forum-filters">Limpiar filtros</button>
          </div>
          <div id="forumCategories" class="d-flex gap-2 flex-wrap mb-3 pb-2 border-bottom" role="group" aria-label="Filtrar por categoría">
            ${categoryButtonsHtml()}
          </div>
          <div id="forumResults">${forumResultsHtml()}</div>
        `}
      </section>`;
  }

  async function setForumTab(tab) {
    if (!['posts', 'moderation'].includes(tab)) return;
    forumTab = tab;
    if (tab === 'moderation' && state.user?.role === 'ADMINISTRADOR') {
      const data = await request('/api/admin/foro/reportes');
      state.adminForumReports = data.reports || [];
    }
    const pageEl = document.getElementById('forumPage');
    if (pageEl) pageEl.outerHTML = forumPage();
  }

  function reportForumModal({ postId = '', commentId = '', targetLabel = '' }) {
    if (!state.user) {
      toast('Inicia sesión para reportar contenido inapropiado.', false);
      return;
    }
    form(
      'forum-report',
      `<input type="hidden" name="postId" value="${e(postId)}">
       <input type="hidden" name="commentId" value="${e(commentId)}">
       <p class="modal-intro mb-3">Tu reporte sobre <strong>${e(targetLabel || 'este contenido')}</strong> es confidencial y será revisado por el Administrador MSP.</p>
       <div>
         <label class="field-label" for="f_report_reason">Motivo del reporte (mínimo 8 caracteres)</label>
         <textarea id="f_report_reason" name="reason" class="form-control" rows="3" required minlength="8" maxlength="1000" placeholder="Describe qué regla del foro incumple este contenido..."></textarea>
       </div>`,
      'Enviar reporte confidencial',
      'sm',
      'Reportar contenido del foro'
    );
  }

  async function submitForumReport(values) {
    const reason = String(values.reason || '').trim();
    if (reason.length < 8) {
      throw new Error('Motivo: ingresa al menos 8 caracteres para detallar el reporte.');
    }
    const payload = { reason };
    if (values.postId) payload.postId = values.postId;
    else if (values.commentId) payload.commentId = values.commentId;
    await post('/api/foro/reportes', payload);
    closeModal();
    toast('Reporte enviado al Administrador MSP para revisión.');
  }

  function moderateForumReportModal(reportId, modAction) {
    const actionLabels = {
      OCULTAR: 'Ocultar contenido',
      CERRAR_HILO: 'Cerrar hilo',
      ELIMINAR: 'Eliminar definitivamente',
      DESCARTAR: 'Descartar reporte'
    };
    form(
      'forum-moderate',
      `<input type="hidden" name="reportId" value="${e(reportId)}">
       <input type="hidden" name="action" value="${e(modAction)}">
       <p class="modal-intro mb-3">Acción seleccionada: <strong>${e(actionLabels[modAction] || modAction)}</strong>. Quedará registrada en la bitácora de auditoría.</p>
       <div>
         <label class="field-label" for="f_mod_note">Nota de moderación</label>
         <textarea id="f_mod_note" name="reviewNote" class="form-control" rows="3" required maxlength="500" placeholder="Justificación de la decisión tomada..."></textarea>
       </div>`,
      actionLabels[modAction] || 'Aplicar decisión',
      'sm',
      'Moderación MSP — La Asamblea'
    );
  }

  async function submitForumModeration(values) {
    await post(`/api/admin/foro/reportes/${encodeURIComponent(values.reportId)}`, {
      action: values.action,
      reviewNote: values.reviewNote
    }, 'PATCH');
    closeModal();
    toast('Decisión de moderación aplicada y auditada.');
    if (state.user?.role === 'ADMINISTRADOR') {
      const data = await request('/api/admin/foro/reportes').catch(() => ({ reports: [] }));
      state.adminForumReports = data.reports || [];
    }
    if (inForum()) {
      await loadForum();
      const pageEl = document.getElementById('forumPage');
      if (pageEl) pageEl.outerHTML = forumPage();
    }
  }

  async function setForumCategory(categoryId) {
    if (categoryId !== 'TODAS' && !(state.forumCategories || []).some(c => c.id === categoryId)) return;
    filters.categoryId = categoryId === 'TODAS' ? null : categoryId;
    if (searchTimer) clearTimeout(searchTimer);
    searchTimer = null;
    await loadForumPosts();
  }

  function setForumSearch(value) {
    filters.search = String(value || '').slice(0, 100);
    if (searchTimer) clearTimeout(searchTimer);
    postsRequestId++;
    postsController?.abort();
    postsController = null;
    postsStatus = 'loading';
    updateForumView();
    searchTimer = setTimeout(() => {
      searchTimer = null;
      if (inForum()) loadForumPosts();
    }, 300);
  }

  async function clearForumFilters() {
    filters.categoryId = null;
    filters.search = '';
    if (searchTimer) clearTimeout(searchTimer);
    searchTimer = null;
    const input = document.getElementById('forumSearchInput');
    if (input) input.value = '';
    await loadForumPosts();
  }

  async function retryForumLoad() {
    await loadForum();
  }

  function forumPostModal() {
    const cats = state.forumCategories || [];
    if (!cats.length) {
      showModal('Nueva publicación comunitaria', '<p class="mb-0">Las categorías de La Asamblea no están disponibles. Inténtalo nuevamente más tarde.</p>');
      return;
    }
    form(
      'forum-post',
      `<div class="mb-3">
         ${field('Título de la publicación', 'title', 'text', 'required maxlength="150" placeholder="Ej.: Experiencia controlando pulgones con infusión de ruda"')}
       </div>
       <div class="mb-3">
         ${select('Categoría de diálogo', 'categoryId', cats.map(c => [c.id, c.name]))}
       </div>
       <div class="mb-3">
         <label class="field-label" for="f_post_content">Contenido</label>
         <textarea id="f_post_content" name="content" class="form-control" rows="5" required maxlength="3000" placeholder="Comparte tu experiencia, observación o pregunta detallada..."></textarea>
       </div>`,
      'Publicar en la Asamblea',
      'md',
      'Nueva publicación comunitaria'
    );
  }

  function commentsHtml(p) {
    if (!p.comments?.length) return '<p class="small text-muted text-center p-3">Aún no hay comentarios. Inicia el diálogo abajo.</p>';
    const isAdmin = state.user?.role === 'ADMINISTRADOR';
    return p.comments.map(c => `
      <div class="p-2 mb-2 rounded border bg-paper kp-comment-item">
        <div class="d-flex justify-content-between align-items-center mb-1">
          <div class="d-flex align-items-center gap-2">
            <span class="avatar-circle" style="width:24px;height:24px;font-size:10px">${e(initial(c.author?.name || 'Autor'))}</span>
            <strong class="text-dark" style="font-size:12px">${e(c.author?.name || 'Autor')}</strong>
            <span class="tiny-note text-muted">(${e(LEVELS[c.author?.level] || c.author?.level || '')})</span>
          </div>
          <div class="d-flex align-items-center gap-2">
            <span class="tiny-note text-muted">${e(shortDate(c.createdAt))}</span>
            ${state.user ? `<button type="button" class="btn btn-sm btn-link text-warning-emphasis p-0" data-action="report-forum-comment" data-id="${e(c.id)}" data-label="comentario de ${e(c.author?.name || 'Autor')}" title="Reportar comentario" aria-label="Reportar comentario de ${e(c.author?.name || 'Autor')}">${icon('flag')}</button>` : ''}
            ${(c.authorId === state.user?.id || isAdmin) ? `<button type="button" class="btn btn-sm btn-link text-danger p-0" data-action="delete-forum-comment" data-id="${e(c.id)}" data-pid="${e(p.id)}" title="Eliminar comentario" aria-label="Eliminar comentario de ${e(c.author?.name || 'Autor')}">${icon('trash')}</button>` : ''}
          </div>
        </div>
        <p class="small mb-0 text-break">${e(c.content)}</p>
      </div>`).join('');
  }

  function detailHtml(p) {
    const isAuthor = p.authorId === state.user?.id;
    const isAdmin = state.user?.role === 'ADMINISTRADOR';
    const commentForm = p.closed && !isAdmin
      ? '<p class="small text-muted border-top pt-3">Conversación cerrada: no se admiten nuevos comentarios.</p>'
      : `<form id="forumCommentForm" data-form="forum-comment" class="pt-2 border-top">
          <input type="hidden" name="postId" value="${e(p.id)}">
          <label class="field-label" for="f_comment_content">Tu aporte o respuesta</label>
          <textarea id="f_comment_content" name="content" class="form-control mb-2" rows="2" required maxlength="1500" placeholder="Escribe un comentario constructivo..."></textarea>
          <div class="text-end"><button type="submit" class="btn btn-sm btn-forest">${icon('send')} Enviar comentario</button></div>
        </form>`;
    const html = `
      <div class="mb-3">
        <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
          <div class="d-flex flex-wrap gap-2">
            <span class="badge text-bg-success">${e(p.category?.name || 'Categoría')}</span>
            ${p.pinned ? '<span class="badge text-bg-warning">Publicación fijada</span>' : ''}
            ${p.closed ? '<span class="badge text-bg-secondary">Conversación cerrada</span>' : ''}
          </div>
          <span class="tiny-note text-muted">${e(shortDate(p.createdAt))}</span>
        </div>
        <h3 class="mb-2" style="font-size:18px">${e(p.title)}</h3>
        <div class="d-flex align-items-center gap-2 mb-3">
          <span class="avatar-circle" style="width:28px;height:28px;font-size:11px">${e(initial(p.author?.name || 'Autor'))}</span>
          <span class="small text-dark">Por <strong>${e(p.author?.name || 'Autor')}</strong> · ${e(LEVELS[p.author?.level] || p.author?.level || '')}</span>
        </div>
        <div class="p-3 rounded bg-paper border mb-4 text-break" style="font-size:14px;white-space:pre-wrap">${e(p.content)}</div>
        <h4 class="mb-2" style="font-size:15px">${icon('chat-left-dots')} Respuestas y aportes (<span id="forumCommentsCount">${p.comments?.length || 0}</span>)</h4>
        <div id="forumCommentsList" class="mb-3">${commentsHtml(p)}</div>
        ${commentForm}
      </div>`;
    const footerHtml = `
      <div class="d-flex justify-content-between w-100 align-items-center flex-wrap gap-2">
        <div class="d-flex gap-2 flex-wrap">
          ${state.user ? `<button type="button" class="btn btn-sm btn-outline-warning" data-action="report-forum-post" data-id="${e(p.id)}" data-label="${e(p.title)}">${icon('flag')} Reportar</button>` : ''}
          ${(isAuthor || isAdmin) ? `<button type="button" class="btn btn-sm btn-outline-danger" data-action="delete-forum-post" data-id="${e(p.id)}" aria-label="Eliminar publicación ${e(p.title)}">${icon('trash')} Eliminar publicación</button>` : ''}
        </div>
        <button type="button" class="btn btn-sm btn-outline-secondary px-3" data-bs-dismiss="modal">Cerrar</button>
      </div>`;
    return { html, footerHtml };
  }

  async function forumPostDetailModal(postId) {
    const requestId = ++detailRequestId;
    showModal('La Asamblea Comunitaria', '<div class="p-4 text-center text-muted" role="status">Cargando publicación...</div>');
    let data;
    try {
      data = await request(`/api/foro/publicaciones/${encodeURIComponent(postId)}`);
    } catch (error) {
      if (requestId === detailRequestId && inForum()) closeModal();
      throw error;
    }
    if (requestId !== detailRequestId || !inForum()) return;
    activePost = data.post;
    activePost.comments ||= [];
    const { html, footerHtml } = detailHtml(activePost);
    showModal(activePost.title, html, { size: 'lg', subtitle: 'La Asamblea Comunitaria', footerHtml });
  }

  function updateCommentView() {
    if (!activePost || !inForum()) return false;
    const list = document.getElementById('forumCommentsList');
    const count = document.getElementById('forumCommentsCount');
    if (!list || !count) return false;
    list.innerHTML = commentsHtml(activePost);
    count.textContent = String(activePost.comments.length);
    const card = (state.forumPosts || []).find(p => p.id === activePost.id);
    if (card) {
      card._count ||= {};
      card._count.comments = activePost.comments.length;
    }
    document.querySelectorAll('[data-forum-comments-for]').forEach(el => {
      if (el.dataset.forumCommentsFor === activePost.id) {
        const total = activePost.comments.length;
        el.textContent = `${total} ${total === 1 ? 'comentario' : 'comentarios'}`;
      }
    });
    return true;
  }

  async function refreshForumAfterWrite(warning) {
    if (state.screen !== 'asamblea' || !onForumRoute()) return;
    try {
      const loaded = await loadForum();
      if (loaded === false && onForumRoute()) toast(warning, false);
    } catch {
      if (onForumRoute()) toast(warning, false);
    }
  }

  async function createForumPost(values) {
    if (pendingPost) return;
    if (!(state.forumCategories || []).some(c => c.id === values.categoryId)) {
      throw new Error('Selecciona una categoría válida antes de publicar.');
    }
    pendingPost = true;
    try {
      await post('/api/foro/publicaciones', values);
      closeModal();
      toast('Publicación compartida en la Asamblea.');
      await refreshForumAfterWrite('La publicación se registró, pero no se pudo actualizar la lista. Pulsa Reintentar.');
    } finally {
      pendingPost = false;
    }
  }

  async function deleteForumPost(id) {
    if (pendingPostDeletes.has(id)) return;
    pendingPostDeletes.add(id);
    try {
      await request(`/api/foro/publicaciones/${encodeURIComponent(id)}`, { method: 'DELETE' });
      invalidateForumDetail();
      closeModal();
      toast('Publicación eliminada.');
      await refreshForumAfterWrite('La publicación se eliminó, pero no se pudo actualizar la lista. Pulsa Reintentar.');
    } finally {
      pendingPostDeletes.delete(id);
    }
  }

  async function createForumComment(values) {
    const postId = values.postId;
    if (pendingComments.has(postId)) return;
    if (activePost?.id === postId && activePost.closed && state.user?.role !== 'ADMINISTRADOR') {
      throw new Error('Esta conversación está cerrada para nuevos comentarios.');
    }
    pendingComments.add(postId);
    try {
      const data = await post(`/api/foro/publicaciones/${encodeURIComponent(postId)}/comentarios`, { content: values.content });
      toast('Comentario agregado.');
      if (!inForum()) return;
      if (activePost?.id !== postId || !data.comment) {
        toast('El comentario se registró, pero no se pudo actualizar el detalle. Ábrelo nuevamente para verlo.', false);
        return;
      }
      try {
        activePost.comments.push(data.comment);
        const input = document.getElementById('f_comment_content');
        if (input) input.value = '';
        if (!updateCommentView()) throw new Error('No se pudo actualizar el detalle.');
      } catch {
        toast('El comentario se registró, pero no se pudo actualizar el detalle. Ábrelo nuevamente para verlo.', false);
      }
    } finally {
      pendingComments.delete(postId);
    }
  }

  async function deleteForumComment(id, postId) {
    if (pendingCommentDeletes.has(id)) return;
    pendingCommentDeletes.add(id);
    try {
      await request(`/api/foro/comentarios/${encodeURIComponent(id)}`, { method: 'DELETE' });
      toast('Comentario eliminado.');
      if (!inForum()) return;
      if (activePost?.id !== postId) {
        toast('El comentario se eliminó, pero no se pudo actualizar el detalle. Ábrelo nuevamente para verlo.', false);
        return;
      }
      try {
        activePost.comments = activePost.comments.filter(c => c.id !== id);
        if (!updateCommentView()) throw new Error('No se pudo actualizar el detalle.');
      } catch {
        toast('El comentario se eliminó, pero no se pudo actualizar el detalle. Ábrelo nuevamente para verlo.', false);
      }
    } finally {
      pendingCommentDeletes.delete(id);
    }
  }

  return { forumPage, loadForum, leaveForum, invalidateForumDetail, forumPostModal,
    forumPostDetailModal, setForumCategory, setForumSearch, clearForumFilters,
    retryForumLoad, setForumTab, reportForumModal, submitForumReport,
    moderateForumReportModal, submitForumModeration, moderationReportsHtml,
    deleteForumPost, deleteForumComment, createForumPost, createForumComment };
}

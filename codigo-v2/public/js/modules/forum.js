import { state, LEVELS } from './state.js';

export function createForumModule({
  e, icon, initial, shortDate, field, select, form, showModal, closeModal,
  render, toast, request, post
}) {
  function forumPage() {
    const cats = state.forumCategories || [];
    const posts = state.forumPosts || [];
    const activeCat = state.forumCategoryFilter || 'TODAS';

    const filtered = activeCat === 'TODAS' ? posts : posts.filter(p => p.categoryId === activeCat || p.category?.slug === activeCat);

    return `
      <section class="section-heading">
        <div>
          <p class="kicker">Espacio comunitario de consulta</p>
          <h1>${icon('chat-dots')} La Asamblea Comunitaria</h1>
          <p class="mb-0">Comparte conocimientos, plantea dudas sobre cultivos andinos y dialoga con la comunidad.</p>
        </div>
        <button type="button" class="btn btn-forest btn-sm" data-action="new-forum-post">${icon('pencil-square')} Nueva publicación</button>
      </section>

      <!-- Barra de categorías -->
      <div class="d-flex gap-2 flex-wrap mt-3 mb-3 pb-2 border-bottom">
        <button type="button" class="btn btn-sm ${activeCat === 'TODAS' ? 'btn-forest' : 'btn-outline-forest'}" data-action="filter-forum-cat" data-cat="TODAS">Todas</button>
        ${cats.map(c => `
          <button type="button" class="btn btn-sm ${activeCat === c.id || activeCat === c.slug ? 'btn-forest' : 'btn-outline-forest'}" data-action="filter-forum-cat" data-cat="${e(c.id)}">
            ${c.icon ? icon(c.icon) + ' ' : ''}${e(c.name)} (${c._count?.posts || 0})
          </button>
        `).join('')}
      </div>

      <!-- Listado de publicaciones -->
      <div class="d-grid gap-3">
        ${filtered.length ? filtered.map(p => `
          <div class="card p-3 border rounded-3 kp-forum-card" style="cursor:pointer" data-action="view-forum-post" data-id="${e(p.id)}">
            <div class="d-flex justify-content-between align-items-start gap-2 flex-wrap mb-2">
              <div class="d-flex align-items-center gap-2">
                <span class="avatar-circle" style="width:32px;height:32px;font-size:12px">${e(initial(p.author.name))}</span>
                <div>
                  <strong class="d-block" style="font-size:13.5px">${e(p.author.name)}</strong>
                  <span class="tiny-note text-muted">${e(LEVELS[p.author.level] || p.author.level)} · ${shortDate(p.createdAt)}</span>
                </div>
              </div>
              <span class="badge bg-forest">${e(p.category.name)}</span>
            </div>
            <h3 class="card-title mb-1" style="font-size:16px">${e(p.title)}</h3>
            <p class="small text-muted mb-2 text-break" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${e(p.content)}</p>
            <div class="d-flex justify-content-between align-items-center tiny-note text-muted pt-2 border-top">
              <span>${icon('chat-left-text')} ${p._count?.comments || 0} comentarios</span>
              <span>${icon('eye')} ${p.views || 0} vistas</span>
            </div>
          </div>
        `).join('') : '<div class="p-5 text-center text-muted bg-paper border rounded-3">No hay publicaciones en esta categoría aún. Sé el primero en iniciar la conversación.</div>'}
      </div>
    `;
  }

  function forumPostModal() {
    const cats = state.forumCategories || [];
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

  async function forumPostDetailModal(postId) {
    const data = await request(`/api/foro/publicaciones/${encodeURIComponent(postId)}`);
    const p = data.post;
    const isAuthor = p.authorId === state.user?.id;
    const isAdmin = state.user?.role === 'ADMINISTRADOR';

    const commentsHtml = p.comments?.length ? p.comments.map(c => `
      <div class="p-2 mb-2 rounded border bg-paper kp-comment-item">
        <div class="d-flex justify-content-between align-items-center mb-1">
          <div class="d-flex align-items-center gap-2">
            <span class="avatar-circle" style="width:24px;height:24px;font-size:10px">${e(initial(c.author.name))}</span>
            <strong style="font-size:12px">${e(c.author.name)}</strong>
            <span class="tiny-note text-muted">(${e(LEVELS[c.author.level] || c.author.level)})</span>
          </div>
          <div class="d-flex align-items-center gap-2">
            <span class="tiny-note text-muted">${shortDate(c.createdAt)}</span>
            ${(c.authorId === state.user?.id || isAdmin) ? `<button type="button" class="btn btn-sm btn-link text-danger p-0" data-action="delete-forum-comment" data-id="${e(c.id)}" data-pid="${e(p.id)}" title="Eliminar">${icon('trash')}</button>` : ''}
          </div>
        </div>
        <p class="small mb-0 text-break">${e(c.content)}</p>
      </div>
    `).join('') : '<p class="small text-muted text-center p-3">Aún no hay comentarios. Inicia el diálogo abajo.</p>';

    const html = `
      <div class="mb-3">
        <div class="d-flex justify-content-between align-items-center gap-2 mb-2">
          <span class="badge bg-forest">${e(p.category.name)}</span>
          <span class="tiny-note text-muted">${shortDate(p.createdAt)}</span>
        </div>
        <h3 class="mb-2" style="font-size:18px">${e(p.title)}</h3>
        <div class="d-flex align-items-center gap-2 mb-3">
          <span class="avatar-circle" style="width:28px;height:28px;font-size:11px">${e(initial(p.author.name))}</span>
          <span class="small">Por <strong>${e(p.author.name)}</strong> · ${e(LEVELS[p.author.level] || p.author.level)}</span>
        </div>
        <div class="p-3 rounded bg-light border mb-4 text-break" style="font-size:14px;white-space:pre-wrap">${e(p.content)}</div>

        <h4 class="mb-2" style="font-size:15px">${icon('chat-left-dots')} Respuestas y aportes (${p.comments?.length || 0})</h4>
        <div class="mb-3">${commentsHtml}</div>

        <form id="forumCommentForm" data-form="forum-comment" class="pt-2 border-top">
          <input type="hidden" name="postId" value="${e(p.id)}">
          <label class="field-label" for="f_comment_content">Tu aporte o respuesta</label>
          <textarea id="f_comment_content" name="content" class="form-control mb-2" rows="2" required maxlength="1500" placeholder="Escribe un comentario constructivo..."></textarea>
          <div class="text-end">
            <button type="submit" class="btn btn-sm btn-forest">${icon('send')} Enviar comentario</button>
          </div>
        </form>
      </div>
    `;

    const footerHtml = `
      <div class="d-flex justify-content-between w-100 align-items-center">
        <div>
          ${(isAuthor || isAdmin) ? `<button type="button" class="btn btn-sm btn-outline-danger" data-action="delete-forum-post" data-id="${e(p.id)}">${icon('trash')} Eliminar publicación</button>` : ''}
        </div>
        <button type="button" class="btn btn-sm btn-outline-secondary px-3" data-bs-dismiss="modal">Cerrar</button>
      </div>
    `;

    showModal(p.title, html, { size: 'lg', subtitle: 'La Asamblea Comunitaria', footerHtml });
  }

  async function setForumCategory(category) {
    state.forumCategoryFilter = category;
    await render();
  }

  async function deleteForumPost(id) {
    await request(`/api/foro/publicaciones/${encodeURIComponent(id)}`, { method: 'DELETE' });
    closeModal();
    toast('Publicación eliminada.');
    await render();
  }

  async function deleteForumComment(id, postId) {
    await request(`/api/foro/comentarios/${encodeURIComponent(id)}`, { method: 'DELETE' });
    forumPostDetailModal(postId);
    toast('Comentario eliminado.');
  }

  async function createForumPost(values) {
    await post('/api/foro/publicaciones', values);
    closeModal();
    toast('Publicación compartida en la Asamblea.');
    await render();
  }

  async function createForumComment(values) {
    await post(`/api/foro/publicaciones/${encodeURIComponent(values.postId)}/comentarios`, { content: values.content });
    forumPostDetailModal(values.postId);
    toast('Comentario agregado.');
  }

  return { forumPage, forumPostModal, forumPostDetailModal, setForumCategory,
    deleteForumPost, deleteForumComment, createForumPost, createForumComment };
}

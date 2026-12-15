import { state, ROLES, LEVELS } from './state.js';

export function createAuthModule({
  field, select, showModal, modalFooterBtns, form,
  closeModal, go, render, toast, e, initial, fmt, icon, post
}) {
  function authModal(mode) {
    const reg = mode === 'register';
    const formId = reg ? 'modalForm_register' : 'modalForm_login';
    const content = `
      <div class="d-flex gap-2 mb-3">
        <button type="button" class="btn-auth-toggle ${reg ? '' : 'active'}" data-action="auth-login">Iniciar sesión</button>
        <button type="button" class="btn-auth-toggle ${reg ? 'active' : ''}" data-action="auth-register">Crear cuenta</button>
      </div>
      <p class="modal-intro mb-3">${reg ? 'Toda cuenta inicia con rol Usuario y nivel Aprendiz.' : 'Accede al espacio de tu comunidad.'}</p>
      <form id="${formId}" data-form="${reg ? 'register' : 'login'}">
        <div class="d-grid gap-2">
          ${reg ? `${field('Nombre completo', 'name', 'text', 'required autocomplete="name"')}` : ''}
          ${field('Correo electrónico', 'email', 'email', 'required autocomplete="email"')}
          ${field('Contraseña', 'password', 'password', `required minlength="${reg ? 8 : 1}" autocomplete="${reg ? 'new-password' : 'current-password'}"`)}
          ${reg ? `
            <div class="form-grid">
              ${field('Fecha de nacimiento', 'birthDate', 'date', 'required')}
              ${select('Género', 'gender', [['', 'Seleccionar'], ['FEMENINO', 'Femenino'], ['MASCULINO', 'Masculino'], ['OTRO', 'Otro'], ['PREFIERO_NO_DECIR', 'Prefiero no indicar']])}
            </div>
            ${field('Talentos o conocimientos ancestrales', 'talents', 'text', '')}
          ` : ''}
        </div>
      </form>`;
    showModal(
      reg ? 'Crear una cuenta' : 'Bienvenido de nuevo',
      content,
      { size: reg ? 'md' : 'sm', footerHtml: modalFooterBtns(formId, reg ? 'Crear cuenta' : 'Ingresar') }
    );
  }

  function profileModal() {
    const u = state.user;
    if (!u) return;
    const birthStr = u.birthDate ? String(u.birthDate).slice(0, 10) : '';
    form(
      'profile',
      `<div class="d-flex align-items-center gap-3 mb-4 p-3 rounded-3 bg-light">
         <span class="avatar-circle" style="width:48px;height:48px;font-size:16px">${e(initial(u.name))}</span>
         <div>
           <strong>${e(u.name)}</strong>
           <div class="small text-muted">${e(u.email)} · ${e(ROLES[u.role] || u.role)} · ${e(LEVELS[u.level] || u.level)} (${fmt(u.points)} pts)</div>
         </div>
       </div>
       <div class="form-grid">
         ${field('Nombre completo', 'name', 'text', `required value="${e(u.name)}"`)}
         ${field('Fecha de nacimiento', 'birthDate', 'date', `value="${e(birthStr)}"`)}
         ${select('Género', 'gender', [['', 'Seleccionar'], ['FEMENINO', 'Femenino'], ['MASCULINO', 'Masculino'], ['OTRO', 'Otro'], ['PREFIERO_NO_DECIR', 'Prefiero no indicar']], u.gender || '')}
         ${field('Talentos o conocimientos', 'talents', 'text', `value="${e(u.talents || '')}"`)}
       </div>
       <div class="mt-3 p-3 rounded-3 bg-light border">
         <h4 class="mb-1" style="font-size:14px">${icon('award')} Saberes tradicionales y certificación</h4>
         <p class="tiny-note text-muted mb-2">Declara tus habilidades en cultivo, suelo y plantas medicinales para obtener acreditación comunitaria (+25 pts).</p>
         <div class="d-flex gap-2 flex-wrap">
           <button type="button" class="btn btn-outline-forest btn-sm" data-action="open-talents">${icon('award')} Mis saberes ancestrales</button>
           ${(u.role === 'ADMINISTRADOR' || u.level === 'MAESTRO') ? `<button type="button" class="btn btn-outline-primary btn-sm" data-action="open-talents-review">${icon('check-circle')} Certificar talentos pendientes</button>` : ''}
         </div>
       </div>
       <section class="form-section">
         <h3>Cambiar contraseña (opcional)</h3>
         <div class="form-grid">
           ${field('Contraseña actual', 'currentPassword', 'password', 'autocomplete="current-password"')}
           ${field('Nueva contraseña (mín. 8)', 'newPassword', 'password', 'minlength="8" autocomplete="new-password"')}
         </div>
       </section>`,
      'Actualizar perfil',
      true,
      'Mi perfil'
    );
  }

  async function registerUser(values) {
    const out = await post('/api/auth/register', values);
    state.user = out.user;
    state.moon = null;
    closeModal();
    go('resumen');
    toast('Tu cuenta está lista. Bienvenido como Aprendiz.');
  }

  async function loginUser(values) {
    const out = await post('/api/auth/login', values);
    state.user = out.user;
    state.moon = null;
    closeModal();
    go('resumen');
    toast('Bienvenido de nuevo a Kawsapacha.');
  }

  async function logoutUser() {
    await post('/api/auth/logout', {});
    state.user = null;
    state.moon = null;
    go('inicio');
    toast('Sesión cerrada.');
  }

  async function updateProfile(values) {
    if (!values.newPassword) {
      delete values.newPassword;
      delete values.currentPassword;
    }
    const out = await post('/api/me', values, 'PATCH');
    state.user = out.user;
    closeModal();
    await render();
    toast('Perfil actualizado.');
  }

  return { authModal, profileModal, registerUser, loginUser, logoutUser, updateProfile };
}

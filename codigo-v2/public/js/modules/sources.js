import { state } from './state.js';

const LEGAL_DOCUMENTS = {
  terms: {
    title: 'Términos y Condiciones de Uso de Kawsapacha',
    subtitle: 'Versión 2.0 · Vigente desde el 17 de diciembre de 2026',
    html: `
      <div class="alert alert-warning small mb-3">
        <strong>Aviso importante:</strong> La información sobre plantas medicinales tiene un fin educativo y cultural. <strong>No sustituye el diagnóstico, la prescripción ni el tratamiento de un profesional de la salud.</strong>
      </div>
      <div class="d-grid gap-3 small">
        <section>
          <h3 class="h6 fw-bold mb-1">1. Aceptación y propósito</h3>
          <p class="mb-0">Al crear una cuenta en <strong>Kawsapacha — Huertos Medicinales Comunitarios</strong> declaras que leíste y aceptas estos términos. La plataforma es educativa, comunitaria y gamificada, orientada a apoyar huertos medicinales siguiendo los <em>Lineamientos MSP 2017</em>.</p>
        </section>
        <section>
          <h3 class="h6 fw-bold mb-1">2. Cuentas, roles y propiedad</h3>
          <ul class="mb-0 ps-3">
            <li>Todo registro nuevo inicia con rol <strong>Usuario</strong> y nivel <strong>Aprendiz</strong>. Los niveles de gamificación no otorgan permisos administrativos.</li>
            <li>Las comunidades y huertos pertenecen a las comunidades que los registran; su propietaria define los permisos de colaboradores.</li>
            <li>Los saberes ancestrales pertenecen a los pueblos y nacionalidades que los custodian y se difunden únicamente con fines educativos.</li>
          </ul>
        </section>
        <section>
          <h3 class="h6 fw-bold mb-1">3. Uso responsable y evidencias fotográficas</h3>
          <ul class="mb-0 ps-3">
            <li>Registra solo labores reales con fotografías propias y auténticas, sin rostros de terceros sin consentimiento ni menores identificables.</li>
            <li>No está permitido autovalidar evidencias propias, alterar puntos ni promover agroquímicos sintéticos.</li>
            <li>El Administrador MSP puede validar, observar o rechazar huertos, evidencias y propuestas de plantas, así como suspender cuentas que incumplan las normas (todo registrado en auditoría).</li>
          </ul>
        </section>
      </div>`
  },
  privacy: {
    title: 'Política de Uso y Protección de Datos Personales',
    subtitle: 'Versión 2.0 · Conforme a la LOPDP Ecuador · Vigente desde el 17 de diciembre de 2026',
    html: `
      <div class="d-grid gap-3 small">
        <p class="mb-0">Conforme a la <strong>Ley Orgánica de Protección de Datos Personales del Ecuador (LOPDP, R.O. 459, 2021)</strong> y su Reglamento General (Decreto Ejecutivo 904, 2023), informamos el tratamiento de tus datos:</p>
        <section>
          <h3 class="h6 fw-bold mb-1">1. Datos que recogemos y finalidad exclusiva</h3>
          <ul class="mb-0 ps-3">
            <li><strong>Nombre, talentos y nivel:</strong> identificarte en tu comunidad, rankings y organización de labores.</li>
            <li><strong>Correo electrónico y contraseña:</strong> autenticación e invitaciones. La contraseña se almacena cifrada con <code>bcrypt</code> y nadie puede leerla.</li>
            <li><strong>Fecha de nacimiento y género (opcional):</strong> estadísticas comunitarias generales; nunca se muestran públicamente.</li>
            <li><strong>Fotografías de labores y ubicación del huerto:</strong> trazabilidad agrícola y visualización del huerto en el Mapa del Ecuador (nunca tu domicilio personal).</li>
            <li><strong>Registros técnicos de auditoría:</strong> seguridad y prevención de fraudes.</li>
          </ul>
        </section>
        <section>
          <h3 class="h6 fw-bold mb-1">2. Confidencialidad y seguridad</h3>
          <p class="mb-0">Tus datos se utilizan <strong>exclusivamente para fines educativos y comunitarios</strong>. No se venden, alquilan ni ceden a terceros. Se protegen con HTTPS, sesiones en cookie <code>HttpOnly</code>, control de acceso por roles/permisos, validación de archivos y auditoría.</p>
        </section>
        <section>
          <h3 class="h6 fw-bold mb-1">3. Tus derechos (LOPDP)</h3>
          <p class="mb-0">Puedes ejercer en cualquier momento tus derechos de <strong>acceso, rectificación, actualización, eliminación, oposición, portabilidad y suspensión del tratamiento</strong> desde «Mi perfil» o contactando al Administrador MSP.</p>
        </section>
      </div>`
  },
  forum: {
    title: 'Reglas de Participación en el Foro «La Asamblea»',
    subtitle: 'Versión 2.0 · Vigente desde el 17 de diciembre de 2026',
    html: `
      <div class="d-grid gap-3 small">
        <p class="mb-0">«La Asamblea» es el espacio comunitario para compartir saberes, resolver dudas sobre huertos medicinales y coordinar actividades de forma segura e intercultural.</p>
        <section>
          <h3 class="h6 fw-bold mb-1">1. Respeto intercultural y salud responsable</h3>
          <ul class="mb-0 ps-3">
            <li>Trata a todas las personas con respeto, valorando por igual los saberes ancestrales y el conocimiento técnico.</li>
            <li><strong>Prohibido</strong> prescribir dosis clínicas, recomendar abandonar tratamientos médicos o promocionar productos «milagrosos».</li>
            <li>Aclara siempre que los usos tradicionales no sustituyen la atención médica profesional.</li>
          </ul>
        </section>
        <section>
          <h3 class="h6 fw-bold mb-1">2. Contenido no permitido</h3>
          <p class="mb-0">No se permiten insultos, acoso, discriminación, spam, enlaces sospechosos, información falsa, datos personales de terceros sin permiso ni promoción de agroquímicos sintéticos.</p>
        </section>
        <section>
          <h3 class="h6 fw-bold mb-1">3. Reporte ciudadano y moderación MSP</h3>
          <p class="mb-0">Cualquier persona autenticada puede usar el botón <strong>«Reportar»</strong> (motivo mínimo 8 caracteres). El Administrador MSP revisa cada reporte confidencialmente y puede <strong>ocultar</strong>, <strong>cerrar el hilo</strong>, <strong>eliminar</strong> contenido o <strong>descartar</strong> el reporte, dejando constancia en la bitácora de auditoría.</p>
        </section>
      </div>`
  }
};

export function createSourcesModule({ e, cap, icon, pageHead, showModal }) {
  function openLegalDocModal(docKey = 'terms') {
    const doc = LEGAL_DOCUMENTS[docKey] || LEGAL_DOCUMENTS.terms;
    const secondaryEl = document.getElementById('legalDocModal');
    const secondaryInner = document.getElementById('legalDocModalInner');
    const appModalEl = document.getElementById('appModal');
    const appModalOpen = appModalEl?.classList.contains('show');

    // Si hay otro modal abierto (ej. Registro), abrir en el modal secundario para NO perder los campos ingresados.
    if (appModalOpen && secondaryEl && secondaryInner) {
      secondaryInner.innerHTML = `
        <div class="modal-header">
          <div class="modal-title-group">
            <h2 class="modal-title">${e(doc.title)}</h2>
            <span class="modal-subtitle-pill">${e(doc.subtitle)}</span>
          </div>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
        </div>
        <div class="modal-body">${doc.html}</div>
        <div class="modal-footer">
          <button type="button" class="btn btn-forest btn-sm px-3" data-bs-dismiss="modal">Entendido, volver</button>
        </div>`;
      bootstrap.Modal.getOrCreateInstance(secondaryEl).show();
      return;
    }

    showModal(doc.title, doc.html, {
      size: 'lg',
      subtitle: doc.subtitle,
      footerHtml: '<button type="button" class="btn btn-forest btn-sm px-3" data-bs-dismiss="modal">Cerrar</button>'
    });
  }

  async function creditsModal() {
    if (!state.attributions) {
      state.attributions = await fetch('/assets/ATTRIBUTION.json').then(r => r.json()).catch(() => ({}));
    }
    const items = Object.entries(state.attributions || {});
    showModal(
      'Créditos y licencias de imágenes',
      `<p class="modal-intro">Las fotografías botánicas de especies reales provienen de Wikimedia Commons bajo licencias libres (CC0, CC BY, CC BY-SA). Las imágenes de terreno y paisaje marcadas como generadas son representaciones visuales del sistema y nunca se usan como evidencia agrícola de usuarios.</p>
       <div class="list-group">
         ${items.map(([k, v]) => `
           <div class="list-group-item d-flex justify-content-between align-items-center flex-wrap gap-2">
             <div>
               <strong>${e(cap(k))}</strong> · <small class="text-muted">${e(v.wikimediaTitle)}</small>
               <div class="small">Autor: <strong>${e(v.artist)}</strong> · Licencia: <span class="badge bg-success-subtle text-success">${e(v.license)}</span></div>
             </div>
             ${v.sourceUrl ? `<a class="btn btn-sm btn-outline-secondary" href="${e(v.sourceUrl)}" target="_blank" rel="noopener noreferrer">Fuente</a>` : ''}
           </div>
         `).join('')}
       </div>`,
      true
    );
  }

  function sourcesPage() {
    const header = state.user
      ? pageHead('Saberes y respaldo técnico', 'Saberes Ancestrales y Fuentes Oficiales', 'Guía educativa intercultural sobre medicina tradicional ecuatoriana, calendario lunar agrícola y referencias normativas del proyecto.')
      : `<section class="public-content public-section">${pageHead('Saberes y respaldo técnico', 'Saberes Ancestrales y Fuentes Oficiales', 'Guía educativa intercultural sobre medicina tradicional ecuatoriana, calendario lunar agrícola y referencias normativas del proyecto.')}`;

    return `
      ${header}
      <div class="alert alert-warning d-flex align-items-start gap-2 rounded-3 mb-4" role="note">
        ${icon('exclamation-triangle-fill', 'fs-5 mt-1 flex-shrink-0')}
        <div class="small">
          <strong>Advertencia sanitaria permanente:</strong> La información de Kawsapacha es educativa y cultural. No sustituye la consulta, el diagnóstico ni el tratamiento de un profesional de la salud.
        </div>
      </div>

      <div class="row g-3 mb-4">
        <div class="col-md-6">
          <article class="panel h-100">
            <p class="kicker">Marco intercultural</p>
            <h2 class="h5 mb-2">${icon('globe-americas')} Medicina ancestral-tradicional del Ecuador</h2>
            <p class="small mb-2">La <strong>Constitución de 2008</strong> reconoce el derecho de los pueblos y nacionalidades a mantener, proteger y desarrollar la medicina ancestral-tradicional. El Ministerio de Salud Pública promueve mediante el modelo <strong>MAIS-FCI</strong> el diálogo de saberes en los huertos medicinales (<em>hampi chakra</em>).</p>
            <p class="small mb-0 text-muted">En estos espacios comunitarios no se utilizan agroquímicos sintéticos; el cuidado se basa en plantas protectoras, compost, humus, ceniza y biopreparados naturales.</p>
          </article>
        </div>
        <div class="col-md-6">
          <article class="panel h-100">
            <p class="kicker">Clasificación térmica andina</p>
            <h2 class="h5 mb-2">${icon('thermometer-half')} Plantas cálidas y plantas frías</h2>
            <div class="d-grid gap-2 small">
              <div class="p-2 rounded-3 border bg-paper">
                <span class="tag tag-hot me-2">Señalética roja</span>
                <strong>Plantas cálidas:</strong> producen efectos de calor en el cuerpo según la cosmovisión andina (ej. romero, ruda, orégano, hierbaluisa, cedrón).
              </div>
              <div class="p-2 rounded-3 border bg-paper">
                <span class="tag tag-cold me-2">Señalética verde / blanca</span>
                <strong>Plantas frías o frescas:</strong> producen efectos de frescura (ej. manzanilla, llantén, sábila, menta, toronjil, caléndula).
              </div>
            </div>
          </article>
        </div>
        <div class="col-md-6">
          <article class="panel h-100">
            <p class="kicker">Cosmovisión agrícola</p>
            <h2 class="h5 mb-2">${icon('moon-stars')} Calendario lunar andino (Killa)</h2>
            <ul class="small mb-0 ps-3 d-grid gap-1">
              <li><strong>Yana Killa (luna oscura):</strong> preparar y abonar la tierra, elaborar compost y deshierbar.</li>
              <li><strong>Wiñak Killa (cuarto creciente):</strong> sembrar plantas medicinales, trasplantar, regar y cuidar follaje.</li>
              <li><strong>Pura Killa (luna llena):</strong> cosechar hojas y flores, baño de las plantas y labores rituales.</li>
              <li><strong>Wañuk Killa (cuarto menguante):</strong> cosechar raíces y semillas, limpieza, secado y empaquetado.</li>
            </ul>
          </article>
        </div>
        <div class="col-md-6">
          <article class="panel h-100">
            <p class="kicker">Buenas prácticas MSP 2017</p>
            <h2 class="h5 mb-2">${icon('droplet-half')} Baño de plantas, cosecha y secado</h2>
            <ul class="small mb-0 ps-3 d-grid gap-1">
              <li><strong>Baño de las plantas:</strong> 1–2 días antes de la cosecha se riegan con regadera para limpiarlas; las plantas destinadas a secado no se lavan después del corte.</li>
              <li><strong>Recolección ética:</strong> al amanecer tras secarse el rocío, cosechando solo la parte necesaria para permitir su recuperación.</li>
              <li><strong>Secado y empaquetado:</strong> secado a la sombra con ventilación durante 10–15 días; empaquetado en fundas herméticas de <strong>100 g</strong> (caducidad 6 meses en Costa/Amazonía, 12 meses en Sierra).</li>
            </ul>
          </article>
        </div>
      </div>

      <section class="panel mb-4">
        <div class="section-heading mt-0 mb-3">
          <div>
            <p class="kicker">Trazabilidad documental (Formato IEEE)</p>
            <h2>${icon('book')} Fuentes de Información Oficiales</h2>
          </div>
          <div class="d-flex gap-2 flex-wrap">
            <button type="button" class="btn btn-sm btn-outline-forest" data-action="open-credits">${icon('images')} Créditos fotográficos</button>
            <button type="button" class="btn btn-sm btn-outline-secondary" data-action="open-legal-doc" data-doc="terms">Términos</button>
            <button type="button" class="btn btn-sm btn-outline-secondary" data-action="open-legal-doc" data-doc="privacy">Privacidad LOPDP</button>
            <button type="button" class="btn btn-sm btn-outline-secondary" data-action="open-legal-doc" data-doc="forum">Reglas del Foro</button>
          </div>
        </div>
        <div class="row g-3 small">
          <div class="col-lg-6">
            <h3 class="h6 fw-bold text-forest mb-2">Normativa e institucionales (Ecuador)</h3>
            <ol class="ps-3 d-grid gap-1 mb-0">
              <li>Ministerio de Salud Pública del Ecuador, <em>Implementación de huertos medicinales en los establecimientos de salud del primer nivel de atención. Lineamientos</em>, 1.ª ed. Quito: Dirección Nacional de Salud Intercultural – MSP, 2017.</li>
              <li>Ministerio de Salud Pública del Ecuador, <em>Manual del Modelo de Atención Integral de Salud — MAIS (Familiar, Comunitario e Intercultural)</em>. Quito: MSP, 2012.</li>
              <li>Ministerio de Salud Pública del Ecuador, <em>Acuerdo Ministerial 244: Reglamento para el registro y control de productos naturales de uso medicinal</em>, citado en [1].</li>
              <li>Asamblea Constituyente, <em>Constitución de la República del Ecuador</em>, R.O. 449, 20 oct. 2008, Art. 57, num. 12.</li>
              <li>Congreso Nacional, <em>Ley Orgánica de Salud</em>, R.O. Supl. 423, 22 dic. 2006, Arts. 189–190.</li>
              <li>Asamblea Nacional del Ecuador, <em>Ley Orgánica de Protección de Datos Personales (LOPDP)</em>, R.O. Quinto Supl. 459, 26 may. 2021, y Reglamento General (Decreto Ejecutivo 904, 2023).</li>
            </ol>
          </div>
          <div class="col-lg-6">
            <h3 class="h6 fw-bold text-forest mb-2">Calidad de software, botánica y academia</h3>
            <ol start="7" class="ps-3 d-grid gap-1 mb-0">
              <li><em>Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Product quality model</em>, ISO/IEC 25010:2023, ISO, Ginebra, 2023.</li>
              <li>J. C. Donoso, <em>Módulo Agronomía Andina</em>. Colta, Chimborazo: Instituto Jatun Yachay Wasi, 2016 (fuente de la Tabla 1 de suelos citada en [1]).</li>
              <li>L. E. Cachiguango, citado en [1], Anexo 5: <em>Clasificación general de plantas medicinales (plantas calientes y frías)</em>.</li>
              <li>Wikimedia Commons, fotografías botánicas bajo licencias libres Creative Commons con atribución verificable en <code>ATTRIBUTION.json</code>.</li>
              <li>Escuela Politécnica Nacional (EPN), <em>ISWD652 Calidad de Software — Proyecto «Huertos Medicinales Comunitarios»</em>, Facultad de Ingeniería de Sistemas, Quito, 2026B.</li>
            </ol>
          </div>
        </div>
      </section>
      ${!state.user ? '</section>' : ''}`;
  }

  return { creditsModal, openLegalDocModal, sourcesPage };
}

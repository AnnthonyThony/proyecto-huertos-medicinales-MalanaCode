import { state } from './state.js';

export function createSourcesModule({ e, cap, showModal }) {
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
             ${v.sourceUrl ? `<a class="btn btn-sm btn-outline-secondary" href="${e(v.sourceUrl)}" target="_blank" rel="noopener">Fuente</a>` : ''}
           </div>
         `).join('')}
       </div>`,
      true
    );
  }

  return { creditsModal };
}

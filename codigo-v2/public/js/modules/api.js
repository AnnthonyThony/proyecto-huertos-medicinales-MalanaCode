const HTTP_ERROR_MESSAGES = {
  400: 'La solicitud contiene datos inválidos. Revisa los campos e inténtalo nuevamente.',
  401: 'Tu sesión ha expirado o no has iniciado sesión. Ingresa nuevamente.',
  403: 'No tienes permisos suficientes para realizar esta acción.',
  404: 'El recurso solicitado no existe o fue retirado.',
  409: 'Ya existe un registro duplicado o la casilla seleccionada ya está ocupada.',
  413: 'La solicitud supera el tamaño máximo permitido por el servidor. Reduce el tamaño de los datos o archivos enviados e inténtalo nuevamente.',
  429: 'Has realizado demasiadas solicitudes. Espera un momento e inténtalo nuevamente.',
  500: 'Ocurrió un error interno al procesar tu solicitud. Intenta nuevamente en unos momentos.'
};

export function createApiClient({ onUnauthorized } = {}) {
  async function request(url, opts = {}) {
    const isForm = opts.body instanceof FormData;
    const headers = new Headers(opts.headers);
    // El navegador añade el boundary multipart cuando el cuerpo es FormData.
    if (!isForm && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');

    let response;
    try {
      response = await fetch(url, {
        credentials: 'same-origin',
        ...opts,
        headers
      });
    } catch {
      throw new Error('No se pudo conectar con el servidor. Comprueba tu conexión e inténtalo nuevamente.');
    }

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      if (response.status === 401) onUnauthorized?.();
      const serverError = typeof data?.error === 'string' && data.error.trim() ? data.error : null;
      throw new Error(serverError || HTTP_ERROR_MESSAGES[response.status] || 'No se pudo completar la solicitud. Inténtalo nuevamente en unos momentos.');
    }
    return data;
  }

  const post = (url, data, method = 'POST') => request(url, { method, body: JSON.stringify(data) });
  return { request, post };
}

/**
 * Suite automatizada de verificacion de calidad ISO/IEC 25010:2023 - Kawsapacha V2
 * Responsable QA: Maria Alquinga (rama qa/pruebas-v2)
 *
 * Uso:
 *   node tests/quality/test_iso25010_v2.mjs
 *
 * Variables de entorno opcionales:
 *   TEST_URL=http://localhost:3000        (o https://kawsapacha.ejedigital.io)
 *   ADMIN_EMAIL=admin@...                 (opcional: habilita validaciones de Administrador MSP)
 *   ADMIN_PASSWORD=...                    (opcional: habilita validaciones de Administrador MSP)
 */

const BASE_URL = (process.env.TEST_URL || 'http://localhost:3000').replace(/\/+$/, '');
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || '';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';

class QaApiClient {
  constructor(label) {
    this.label = label;
    this.cookie = null;
    this.lastSetCookies = [];
    this.user = null;
  }

  async req(endpoint, options = {}) {
    const headers = { ...(options.headers || {}) };
    if (this.cookie) {
      headers.Cookie = this.cookie;
    }

    const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;
    let body = options.body;
    if (!isFormData && body && typeof body === 'object') {
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify(body);
    }
    headers.Origin = BASE_URL;

    const startedAt = Date.now();
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers,
      body
    });
    const elapsedMs = Date.now() - startedAt;

    const setCookies = typeof res.headers.getSetCookie === 'function'
      ? res.headers.getSetCookie()
      : [res.headers.get('set-cookie')].filter(Boolean);
    this.lastSetCookies = setCookies;

    for (const sc of setCookies) {
      const match = sc.match(/((?:kawsapacha_session|kawsapacha_token)=[^;]+)/);
      if (match) this.cookie = match[1];
    }

    const rawText = await res.text();
    let data = null;
    try {
      data = JSON.parse(rawText);
    } catch {
      data = rawText;
    }

    return {
      status: res.status,
      ok: res.ok,
      headers: res.headers,
      setCookies,
      data,
      elapsedMs
    };
  }

  async login(email, password) {
    const res = await this.req('/api/auth/login', {
      method: 'POST',
      body: { email, password }
    });
    if (res.ok && res.data?.user) {
      this.user = res.data.user;
    }
    return res;
  }
}

function isReadableSpanishError(payload) {
  if (!payload || typeof payload !== 'object' || typeof payload.error !== 'string') return false;
  const msg = payload.error.trim();
  if (msg.length < 15) return false;
  if (/^Error\s+\d{3}$/i.test(msg)) return false;
  if (/TypeError|ReferenceError|PrismaClient|stack/i.test(msg)) return false;
  return true;
}

function hasNoSensitiveFields(obj) {
  if (!obj || typeof obj !== 'object') return true;
  const serialized = JSON.stringify(obj);
  return !/"(password|passwordHash|salt)"\s*:/i.test(serialized);
}

async function runQualitySuite() {
  console.log('======================================================================');
  console.log(' KAWSAPACHA V2 — SUITE DE CALIDAD ISO/IEC 25010:2023 (QA MARIA)');
  console.log(` Objetivo: ${BASE_URL}`);
  console.log('======================================================================\n');

  const results = [];
  const record = (id, name, status, detail = '') => {
    results.push({ id, name, status, detail });
    const icon = status === 'PASS' ? '[PASS]' : status === 'SKIP' ? '[SKIP]' : '[FAIL]';
    console.log(`${icon} ${id} - ${name}${detail ? ` | ${detail}` : ''}`);
  };

  const anon = new QaApiClient('Publico');
  const user = new QaApiClient('UsuarioQA');
  const admin = new QaApiClient('AdminMSP');
  const runSuffix = `${Date.now()}_${Math.floor(Math.random() * 1000)}`;

  // -------------------------------------------------------------------------
  // 1. Fiabilidad (Disponibilidad) y Cabeceras de Seguridad - PC-006 / PC-007
  // -------------------------------------------------------------------------
  let healthOk = false;
  try {
    const health = await anon.req('/api/health');
    healthOk = health.status === 200 && health.data?.ok === true;
    record(
      'PC-006',
      'Disponibilidad GET /api/health (ok: true)',
      healthOk ? 'PASS' : 'FAIL',
      `HTTP ${health.status}, ${health.elapsedMs} ms`
    );

    const noPoweredBy = !health.headers.get('x-powered-by');
    const hasCsp = Boolean(health.headers.get('content-security-policy'));
    record(
      'PC-007-H',
      'Cabeceras Helmet (sin X-Powered-By y CSP presente)',
      noPoweredBy && hasCsp ? 'PASS' : 'FAIL',
      `x-powered-by=${health.headers.get('x-powered-by') || 'oculto'}, csp=${hasCsp ? 'si' : 'no'}`
    );
  } catch (err) {
    record('PC-006', 'Disponibilidad GET /api/health', 'FAIL', `No fue posible conectar: ${err.message}`);
    printSummary(results);
    process.exit(1);
  }

  // -------------------------------------------------------------------------
  // 2. Registro: rechazo sin los 3 consentimientos + alta valida - P-023 / P-001
  // -------------------------------------------------------------------------
  const qaEmail = `qa.maria.${runSuffix}@epn.edu.ec`;
  const qaPassword = 'ClaveQaSegura2026*';
  const baseUserPayload = {
    name: 'Maria Prueba ISO25010',
    email: qaEmail,
    password: qaPassword,
    birthDate: '1999-05-14',
    gender: 'FEMENINO',
    talents: 'Saberes ancestrales y siembra'
  };

  const missingConsentCases = [
    { label: 'sin acceptedTerms', body: { ...baseUserPayload, acceptedTerms: false, acceptedPrivacy: true, acceptedForumRules: true } },
    { label: 'sin acceptedPrivacy', body: { ...baseUserPayload, acceptedTerms: true, acceptedPrivacy: false, acceptedForumRules: true } },
    { label: 'sin acceptedForumRules', body: { ...baseUserPayload, acceptedTerms: true, acceptedPrivacy: true, acceptedForumRules: false } }
  ];

  let allConsentsBlocked = true;
  const consentDetails = [];
  for (const tc of missingConsentCases) {
    const res = await anon.req('/api/auth/register', { method: 'POST', body: tc.body });
    const okBlocked = res.status === 400 && isReadableSpanishError(res.data);
    if (!okBlocked) allConsentsBlocked = false;
    consentDetails.push(`${tc.label}: HTTP ${res.status}`);
  }
  record(
    'P-023',
    'Rechazo de registro al omitir cualquiera de los 3 consentimientos',
    allConsentsBlocked ? 'PASS' : 'FAIL',
    consentDetails.join(', ')
  );

  // Registro completo valido con los 3 consentimientos
  const regOk = await user.req('/api/auth/register', {
    method: 'POST',
    body: {
      ...baseUserPayload,
      acceptedTerms: true,
      acceptedPrivacy: true,
      acceptedForumRules: true
    }
  });
  if (regOk.ok && regOk.data?.user) {
    user.user = regOk.data.user;
  }

  const hasHttpOnlyCookie = regOk.setCookies.some((c) => /HttpOnly/i.test(c));
  const cleanJson = hasNoSensitiveFields(regOk.data);
  record(
    'P-001',
    'Registro exitoso con 3 consentimientos, rol USUARIO y cookie HttpOnly',
    regOk.status === 201 && user.user?.role === 'USUARIO' && hasHttpOnlyCookie && cleanJson ? 'PASS' : 'FAIL',
    `HTTP ${regOk.status}, role=${user.user?.role}, HttpOnly=${hasHttpOnlyCookie}, sinPassword=${cleanJson}`
  );

  // -------------------------------------------------------------------------
  // 3. Seguridad RBAC (401/403) y mensajes legibles - PC-009 / PC-002
  // -------------------------------------------------------------------------
  const unauthRes = await anon.req('/api/comunidades', {
    method: 'POST',
    body: { name: 'Comunidad Sin Sesion', type: 'BARRIAL' }
  });
  record(
    'PC-009-401',
    'Rechazo HTTP 401 con mensaje legible sin sesion activa',
    unauthRes.status === 401 && isReadableSpanishError(unauthRes.data) ? 'PASS' : 'FAIL',
    `HTTP ${unauthRes.status}, msg="${unauthRes.data?.error || ''}"`
  );

  if (user.cookie) {
    const adminRouteAsUser = await user.req('/api/admin/plantas/propuestas');
    record(
      'PC-009-403',
      'Rechazo HTTP 403 cuando USUARIO invoca ruta exclusiva de ADMINISTRADOR',
      adminRouteAsUser.status === 403 && isReadableSpanishError(adminRouteAsUser.data) ? 'PASS' : 'FAIL',
      `HTTP ${adminRouteAsUser.status}, msg="${adminRouteAsUser.data?.error || ''}"`
    );
  } else {
    record('PC-009-403', 'Rechazo HTTP 403 para USUARIO en ruta Admin', 'SKIP', 'No se obtuvo sesion de usuario');
  }

  // -------------------------------------------------------------------------
  // 4. Mapa publico del Ecuador - P-022
  // -------------------------------------------------------------------------
  const mapRes = await anon.req('/api/huertos/mapa');
  const mapValid = mapRes.status === 200 && Array.isArray(mapRes.data?.gardens);
  record(
    'P-022',
    'Mapa del Ecuador publico GET /api/huertos/mapa',
    mapValid ? 'PASS' : 'FAIL',
    `HTTP ${mapRes.status}, huertos=${mapRes.data?.gardens?.length ?? 'N/A'}, ${mapRes.elapsedMs} ms`
  );

  const mapFilterRes = await anon.req('/api/huertos/mapa?province=Pichincha');
  record(
    'P-022-F',
    'Filtro de mapa por provincia (?province=Pichincha)',
    mapFilterRes.status === 200 && Array.isArray(mapFilterRes.data?.gardens) ? 'PASS' : 'FAIL',
    `HTTP ${mapFilterRes.status}, huertosPichincha=${mapFilterRes.data?.gardens?.length ?? 'N/A'}`
  );

  // -------------------------------------------------------------------------
  // 5. Propuesta comunitaria de planta + autorizacion MSP - P-030
  // -------------------------------------------------------------------------
  let proposedPlantId = null;
  const proposedScientific = `Borrago qa-${runSuffix}`;
  if (user.cookie) {
    const propRes = await user.req('/api/plantas/propuestas', {
      method: 'POST',
      body: {
        commonName: `Borraja QA ${runSuffix}`,
        scientific: proposedScientific,
        family: 'Boraginaceae',
        thermal: 'FRIA',
        cycle: 'CORTO',
        minAltitude: 1200,
        maxAltitude: 3200,
        soils: ['MARGOSO'],
        uses: 'Uso tradicional comunitario de prueba QA.',
        cautions: 'Validacion pendiente por el MSP.'
      }
    });
    const createdPlant = propRes.data?.plant;
    proposedPlantId = createdPlant?.id || null;
    const propOk = propRes.status === 201 && createdPlant?.status === 'PENDIENTE' && createdPlant?.verified === false;
    record(
      'P-030-A',
      'Propuesta comunitaria de planta creada como PENDIENTE',
      propOk ? 'PASS' : 'FAIL',
      `HTTP ${propRes.status}, status=${createdPlant?.status}, verified=${createdPlant?.verified}`
    );

    if (proposedPlantId) {
      const publicCatalog = await anon.req('/api/plantas?limit=200');
      const publicPlants = publicCatalog.data?.plants || [];
      const hiddenFromPublic = !publicPlants.some((p) => p.id === proposedPlantId);
      record(
        'P-030-B',
        'Propuesta PENDIENTE no visible en catalogo publico GET /api/plantas',
        publicCatalog.status === 200 && hiddenFromPublic ? 'PASS' : 'FAIL',
        `ocultoEnPublico=${hiddenFromPublic}`
      );
    }
  } else {
    record('P-030-A', 'Propuesta comunitaria de planta', 'SKIP', 'Sin sesion de usuario');
  }

  // Autorizacion por Administrador MSP (si se proveyeron credenciales)
  if (ADMIN_EMAIL && ADMIN_PASSWORD) {
    const adminLogin = await admin.login(ADMIN_EMAIL, ADMIN_PASSWORD);
    if (adminLogin.ok && proposedPlantId) {
      const pendingList = await admin.req('/api/admin/plantas/propuestas');
      const foundPending = Array.isArray(pendingList.data?.plants || pendingList.data)
        && (pendingList.data?.plants || pendingList.data).some((p) => p.id === proposedPlantId);

      const authRes = await admin.req(`/api/admin/plantas/${proposedPlantId}/autorizar`, {
        method: 'PATCH',
        body: {
          decision: 'APROBADA',
          reviewNote: 'Autorizada en suite automatizada ISO/IEC 25010'
        }
      });

      const publicAfter = await anon.req('/api/plantas?limit=200');
      const visibleAfter = (publicAfter.data?.plants || []).some((p) => p.id === proposedPlantId);

      record(
        'P-030-C',
        'Autorizacion de propuesta por Admin MSP y publicacion en catalogo',
        foundPending && authRes.ok && visibleAfter ? 'PASS' : 'FAIL',
        `enBandeja=${foundPending}, patchHTTP=${authRes.status}, visiblePublico=${visibleAfter}`
      );
    } else {
      record(
        'P-030-C',
        'Autorizacion de propuesta por Admin MSP',
        'SKIP',
        `adminLoginHTTP=${adminLogin.status}, proposedPlantId=${proposedPlantId || 'null'}`
      );
    }
  } else {
    record(
      'P-030-C',
      'Autorizacion de propuesta por Admin MSP',
      'SKIP',
      'Define ADMIN_EMAIL y ADMIN_PASSWORD para validar el flujo de Administrador'
    );
  }

  // -------------------------------------------------------------------------
  // 6. Rotacion de ciclos, colision 409 e historial - P-015 / P-031 / P-018
  // -------------------------------------------------------------------------
  if (user.cookie) {
    const plantsRes = await anon.req('/api/plantas?limit=50');
    const approvedPlants = plantsRes.data?.plants || [];

    const commRes = await user.req('/api/comunidades', {
      method: 'POST',
      body: {
        name: `Comunidad QA ISO ${runSuffix}`,
        type: 'FAMILIAR',
        phone: '0987654321',
        description: 'Comunidad temporal de pruebas de calidad V2'
      }
    });
    const communityId = commRes.data?.community?.id;

    let gardenId = null;
    if (communityId) {
      const gardenRes = await user.req('/api/huertos', {
        method: 'POST',
        body: {
          communityId,
          name: `Huerto QA ISO ${runSuffix}`,
          province: 'Pichincha',
          parish: 'Tumbaco',
          latitude: -0.2102,
          longitude: -78.4011,
          area: 24,
          architecture: 'TIERRA',
          orientation: 'NORTE',
          fence: 'CERCA_VIVA',
          soil: 'MARGOSO',
          irrigation: 'GOTEO',
          fertilizer: 'COMPOST',
          rows: 3,
          cols: 4
        }
      });
      gardenId = gardenRes.data?.garden?.id;
    }

    if (gardenId && approvedPlants.length >= 2) {
      const plantA = approvedPlants[0];
      const plantB = approvedPlants[1];

      const cropRes = await user.req(`/api/huertos/${gardenId}/cultivos`, {
        method: 'POST',
        body: {
          plantId: plantA.id,
          cell: 'A1',
          technique: 'SURCOS',
          propagation: 'SEMILLAS',
          notes: 'Siembra inicial QA'
        }
      });
      const cropId = cropRes.data?.crop?.id;

      // Colision en casilla ocupada A1 (P-015)
      const collisionRes = await user.req(`/api/huertos/${gardenId}/cultivos`, {
        method: 'POST',
        body: {
          plantId: plantB.id,
          cell: 'A1',
          technique: 'SURCOS',
          propagation: 'SEMILLAS'
        }
      });
      record(
        'P-015',
        'Rechazo HTTP 409 con mensaje legible al sembrar en casilla ocupada A1',
        collisionRes.status === 409 && isReadableSpanishError(collisionRes.data) ? 'PASS' : 'FAIL',
        `HTTP ${collisionRes.status}, msg="${collisionRes.data?.error || ''}"`
      );

      // Archivo falso PDF renombrado a .jpg (P-018 / PC-008)
      if (cropId && typeof FormData !== 'undefined') {
        const fakeForm = new FormData();
        fakeForm.append('task', 'RIEGO');
        fakeForm.append('notes', 'Prueba archivo PDF renombrado');
        fakeForm.append('hoursWorked', '1.5');
        fakeForm.append('photo', new Blob(['%PDF-1.4\n%Fake PDF payload\n'], { type: 'image/jpeg' }), 'falso.jpg');

        const fakeUploadRes = await user.req(`/api/cultivos/${cropId}/actividades`, {
          method: 'POST',
          body: fakeForm
        });
        record(
          'P-018-PDF',
          'Rechazo de PDF renombrado a .jpg con mensaje legible en espanol',
          fakeUploadRes.status === 400 && isReadableSpanishError(fakeUploadRes.data) ? 'PASS' : 'FAIL',
          `HTTP ${fakeUploadRes.status}, msg="${fakeUploadRes.data?.error || ''}"`
        );
      }

      // Rotacion de ciclo con reemplazo en A1 e historial (P-031)
      if (cropId) {
        const rotateRes = await user.req(`/api/huertos/${gardenId}/cultivos/${cropId}/rotar`, {
          method: 'POST',
          body: {
            rotationNote: 'Cosecha finalizada satisfactoriamente (QA V2)',
            replacement: {
              plantId: plantB.id,
              technique: 'SURCOS',
              propagation: 'SEMILLAS',
              notes: 'Segundo ciclo tras rotacion'
            }
          }
        });
        const rotatedOk = rotateRes.status === 200
          && rotateRes.data?.archivedCrop?.active === false
          && Boolean(rotateRes.data?.newCrop?.id);
        record(
          'P-031-A',
          'Rotacion de ciclo POST /api/huertos/:id/cultivos/:cropId/rotar',
          rotatedOk ? 'PASS' : 'FAIL',
          `HTTP ${rotateRes.status}, archivedActive=${rotateRes.data?.archivedCrop?.active}, newCropId=${rotateRes.data?.newCrop?.id || 'null'}`
        );

        const histRes = await user.req(`/api/huertos/${gardenId}/cultivos/historial`);
        const histList = histRes.data?.history || histRes.data?.crops || (Array.isArray(histRes.data) ? histRes.data : []);
        const foundInHistory = histRes.status === 200 && histList.some((c) => c.id === cropId);
        record(
          'P-031-B',
          'Consulta de historial GET /api/huertos/:id/cultivos/historial',
          foundInHistory ? 'PASS' : 'FAIL',
          `HTTP ${histRes.status}, registrosHistorial=${histList.length}, cultivoEncontrado=${foundInHistory}`
        );
      } else {
        record('P-031-A', 'Rotacion de ciclo', 'FAIL', `No se pudo crear cultivo inicial (HTTP ${cropRes.status})`);
      }
    } else {
      record('P-031-A', 'Rotacion de ciclo y colision', 'SKIP', 'No se pudo preparar huerto o faltan >=2 plantas aprobadas');
    }
  } else {
    record('P-031-A', 'Rotacion de ciclo y colision', 'SKIP', 'Sin sesion de usuario');
  }

  // -------------------------------------------------------------------------
  // 7. Mensajes de error legibles para recurso inexistente (404) - PC-002
  // -------------------------------------------------------------------------
  const notFoundRes = await anon.req('/api/huertos/id-inexistente-qa-99999/virtual-grid');
  record(
    'PC-002-404',
    'Mensaje de error claro y en espanol para recurso inexistente (404/401)',
    (notFoundRes.status === 404 || notFoundRes.status === 401) && isReadableSpanishError(notFoundRes.data) ? 'PASS' : 'FAIL',
    `HTTP ${notFoundRes.status}, msg="${notFoundRes.data?.error || ''}"`
  );

  const failedCount = printSummary(results);
  process.exit(failedCount > 0 ? 1 : 0);
}

function printSummary(results) {
  const passed = results.filter((r) => r.status === 'PASS').length;
  const failed = results.filter((r) => r.status === 'FAIL').length;
  const skipped = results.filter((r) => r.status === 'SKIP').length;
  console.log('\n======================================================================');
  console.log(` RESUMEN ISO/IEC 25010: PASS=${passed} | FAIL=${failed} | SKIP=${skipped} | TOTAL=${results.length}`);
  console.log('======================================================================');
  return failed;
}

runQualitySuite().catch((err) => {
  console.error('Error fatal ejecutando la suite de calidad ISO/IEC 25010:', err);
  process.exit(1);
});

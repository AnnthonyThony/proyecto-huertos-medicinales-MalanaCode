const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const express = require('express');
const multer = require('multer');
const sharp = require('sharp');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { errorHandler } = require('./middlewares/errorHandler');
const env = require('./config/env');
const prisma = require('./config/prisma');
const { securityHeaders, cookieParser, authRateLimit } = require('./config/security');
const auth = require('./middlewares/auth');
const { logAudit: auditService } = require('./services/audit.service');
const { incrementChallengeProgress: challengeService } = require('./services/challenge.service');
const imageService = require('./services/image.service');
const {
  SOILS,
  TASKS,
  MAX_GARDEN_ROWS,
  MAX_GARDEN_COLS,
  MAX_GARDEN_CELLS,
  IRRIGATION_TYPES,
  VALID_IRRIGATION,
  TALENT_CATEGORIES,
  TALENT_STATUSES,
  CHALLENGE_CATEGORIES,
  CHALLENGE_TARGET_TYPES,
  INVENTORY_CATEGORIES,
  FENCE_TYPES,
  INVENTORY_MOVEMENT_TYPES,
  DRYING_STATUSES,
  MOON,
  ALL_PERMISSIONS,
  PRESET_PROFILES,
  moonPhase,
  moonUpcoming,
  evaluateLunar,
  calcularBonoHoras,
  levelForPoints,
  rankingScore
} = require('./domain');

const app = express();
if (env.trustProxy) app.set('trust proxy', 1);

const uploadDir = path.resolve(__dirname, '../uploads');
const plantUploadDir = path.join(uploadDir, 'plants');
fs.mkdirSync(plantUploadDir, { recursive: true });

app.disable('x-powered-by');
/* security headers are configured in src/config/security.js */
app.use(securityHeaders);
app.use(express.json({ limit: '90kb' }));
app.use(cookieParser());

app.use('/vendor/bootstrap', express.static(path.resolve(__dirname, '../node_modules/bootstrap/dist'), { maxAge: '7d' }));
app.use('/vendor/icons', express.static(path.resolve(__dirname, '../node_modules/bootstrap-icons/font'), { maxAge: '7d' }));
app.use('/vendor/gsap', express.static(path.resolve(__dirname, '../node_modules/gsap/dist'), { maxAge: '7d' }));
app.use('/uploads', express.static(uploadDir, { maxAge: '1d', immutable: false, dotfiles: 'deny', index: false }));

app.get(['/docs', '/documentacion'], (req, res) => res.sendFile(path.resolve(__dirname, '../public/documentacion.html')));
app.get('/DOCUMENTACION.md', (req, res, next) => {
  if (req.accepts('html') && !req.query.raw) return res.redirect(302, '/documentacion');
  next();
});

app.use(express.static(path.resolve(__dirname, '../public'), { index: 'index.html', maxAge: 0 }));

class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const lanzarError = (estado, mensaje) => { throw new ApiError(estado, mensaje); };
const fail = lanzarError;

const envolverControlador = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const wrap = envolverControlador;

const NOMBRE_COOKIE = 'kawsapacha_session';
const cookieName = NOMBRE_COOKIE;

const opcionesCookie = {
  httpOnly: true,
  secure: process.env.COOKIE_SECURE === 'true' || process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
  maxAge: 7 * 24 * 3600 * 1000
};
const cookieOptions = opcionesCookie;

const usuarioPublico = ({ password, ...u }) => u;
const publicUser = usuarioPublico;

function validarCadena(valor, etiqueta, max = 160, opcional = false) {
  if ((valor === undefined || valor === null || valor === '') && opcional) return '';
  if (typeof valor !== 'string' || !valor.trim() || valor.trim().length > max) {
    lanzarError(400, `${etiqueta}: ingresa un valor válido (máx. ${max} caracteres).`);
  }
  return valor.trim();
}
const str = validarCadena;

function validarOpcion(valor, opciones, etiqueta) {
  if (!opciones.includes(valor)) lanzarError(400, `${etiqueta}: selecciona una opción válida.`);
  return valor;
}
const option = validarOpcion;

function validarNumero(valor, min, max, etiqueta) {
  const n = Number(valor);
  if (valor == null || valor === '' || !Number.isFinite(n) || n < min || n > max) {
    lanzarError(400, `${etiqueta}: debe estar entre ${min} y ${max}.`);
  }
  return n;
}
const number = validarNumero;

function validarEntero(valor, min, max, etiqueta) {
  const n = validarNumero(valor, min, max, etiqueta);
  if (!Number.isInteger(n)) lanzarError(400, `${etiqueta}: utiliza un número entero.`);
  return n;
}
const integer = validarEntero;

function validarUrlOArchivo(v) {
  if (!v) return null;
  if (typeof v === 'string' && !v.includes('..')) {
    if (v.startsWith('/assets/') && /^\/assets\/[a-zA-Z0-9_\/.-]+$/.test(v)) return v;
    if (v.startsWith('/uploads/plants/') && /^\/uploads\/plants\/[a-zA-Z0-9_.-]+$/.test(v)) return v;
  }
  try {
    const u = new URL(v);
    if (u.protocol !== 'https:') throw Error();
    return u.href;
  } catch {
    lanzarError(400, 'La imagen debe ser un archivo subido (/uploads/plants/...), un recurso local (/assets/...) o una URL HTTPS válida.');
  }
}
const urlOrEmpty = validarUrlOArchivo;

const normalizarCorreo = e => validarCadena(e, 'Correo', 200).toLowerCase();
const emailNormalize = normalizarCorreo;

const generarTokenUsuario = usuario => jwt.sign({ sub: usuario.id }, process.env.JWT_SECRET, { expiresIn: '7d', issuer: 'kawsapacha-mvp' });
const tokenFor = generarTokenUsuario;

async function identificarUsuario(req) {
  const token = req.cookies[NOMBRE_COOKIE];
  if (!token) return null;
  try {
    const cargaUtil = jwt.verify(token, process.env.JWT_SECRET, { issuer: 'kawsapacha-mvp' });
    const usuario = await prisma.user.findUnique({ where: { id: cargaUtil.sub } });
    if (!usuario) return null;
    return usuario;
  } catch {
    return null;
  }
}
const identify = identificarUsuario;

const autenticacionOpcional = envolverControlador(async (req, res, next) => {
  req.user = await identificarUsuario(req);
  if (req.user && req.user.suspended) {
    lanzarError(403, 'Tu cuenta ha sido suspendida. Comunícate con el administrador.');
  }
  next();
});
const optionalAuth = autenticacionOpcional;

const requerirAutenticacion = envolverControlador(async (req, res, next) => {
  req.user = await identificarUsuario(req);
  if (!req.user) lanzarError(401, 'Tu sesión ha expirado o no has iniciado sesión. Ingresa nuevamente.');
  if (req.user.suspended) lanzarError(403, 'Tu cuenta ha sido suspendida. Comunícate con el administrador.');
  next();
});
const requireAuth = requerirAutenticacion;

const requerirAdministrador = (req, res, next) => {
  if (!req.user || req.user.role !== 'ADMINISTRADOR') {
    const err = new ApiError(403, 'No tienes permisos suficientes para realizar esta acción.');
    if (typeof next === 'function') return next(err);
    throw err;
  }
  if (typeof next === 'function') return next();
};
const requireAdmin = requerirAdministrador;

async function registrarAuditoria({ userId, communityId, action, entityType, entityId, details, req }) {
  try {
    const ipAddress = req ? (req.headers['x-forwarded-for'] || req.socket?.remoteAddress || null) : null;
    await prisma.auditLog.create({
      data: {
        userId: userId || req?.user?.id || null,
        communityId: communityId || null,
        action,
        entityType,
        entityId: entityId ? String(entityId) : null,
        details: typeof details === 'object' ? JSON.stringify(details) : (details || null),
        ipAddress: typeof ipAddress === 'string' ? ipAddress.split(',')[0].trim() : null
      }
    });
  } catch (e) {
    console.error('[AUDIT_ERROR]', e.message);
  }
}
const logAudit = auditService;

async function resolverAccesoComunidad(communityId, user, requiredPermission = null) {
  if (!user) lanzarError(401, 'Inicia sesión para continuar.');
  if (user.suspended) lanzarError(403, 'Tu cuenta ha sido suspendida.');

  const community = await prisma.community.findUnique({
    where: { id: communityId },
    include: {
      owner: { select: { id: true, name: true, email: true } },
      members: {
        where: { status: 'ACTIVO' },
        include: { user: { select: { id: true, name: true, email: true, level: true } } }
      }
    }
  });
  if (!community) lanzarError(404, 'Comunidad no encontrada.');

  const isGlobalAdmin = user.role === 'ADMINISTRADOR';
  const isCommunityOwner = community.ownerId === user.id;

  if (isGlobalAdmin || isCommunityOwner) {
    return {
      community,
      isOwner: isCommunityOwner,
      isAdmin: isGlobalAdmin,
      isMember: true,
      permissions: ALL_PERMISSIONS,
      canManageMembers: true,
      canInvite: true
    };
  }

  const membership = community.members.find(m => m.userId === user.id);
  if (!membership) {
    lanzarError(403, 'No tienes acceso a esta comunidad ni formas parte de sus integrantes.');
  }

  const userPerms = membership.permissions || [];
  if (requiredPermission && !userPerms.includes(requiredPermission)) {
    lanzarError(403, `Permiso denegado: se requiere ${requiredPermission} en esta comunidad.`);
  }

  return {
    community,
    isOwner: false,
    isAdmin: false,
    isMember: true,
    permissions: userPerms,
    canManageMembers: false,
    canInvite: false
  };
}
const resolveCommunityAccess = resolverAccesoComunidad;

// Control same-origin
app.use((req, res, next) => {
  if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method) && req.get('origin')) {
    const origin = req.get('origin');
    const host = req.get('x-forwarded-host') || req.get('host');
    if (origin !== `http://${host}` && origin !== `https://${host}`) {
      return next(new ApiError(403, 'Origen no permitido.'));
    }
  }
  next();
});

const authLimit = authRateLimit; /* rate-limit options retained below for reference
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Demasiados intentos. Intenta nuevamente más tarde.' }
}); */








const plantFields = body => {
  const minAlt = body.minAltitude !== '' && body.minAltitude != null ? number(body.minAltitude, -500, 6000, 'Altitud mínima') : null;
  const maxAlt = body.maxAltitude !== '' && body.maxAltitude != null ? number(body.maxAltitude, -500, 6000, 'Altitud máxima') : null;
  if (minAlt !== null && maxAlt !== null && minAlt > maxAlt) fail(400, 'La altitud mínima no puede superar a la máxima.');
  const soils = Array.isArray(body.soils) ? [...new Set(body.soils.map(s => option(s, SOILS, 'Suelo')))] : [];
  return {
    data: {
      commonName: str(body.commonName, 'Nombre común', 100),
      scientific: str(body.scientific, 'Nombre científico', 130),
      family: str(body.family, 'Familia', 100, true),
      uses: str(body.uses, 'Usos', 800, true),
      cautions: str(body.cautions, 'Precauciones', 800, true),
      botanicalNotes: str(body.botanicalNotes, 'Información agrícola', 1000, true) || null,
      minAltitude: minAlt,
      maxAltitude: maxAlt,
      cycle: option(body.cycle, ['CORTO', 'LARGO'], 'Ciclo'),
      cycleMonths: body.cycleMonths !== '' && body.cycleMonths != null
        ? integer(body.cycleMonths, 1, 36, 'Duración del ciclo (meses)')
        : (body.cycle === 'LARGO' ? 6 : 3),
      thermal: option(body.thermal, ['CALIENTE', 'FRIA'], 'Cualidad térmica'),
      imageUrl: urlOrEmpty(body.imageUrl),
      imageThumbUrl: urlOrEmpty(body.imageThumbUrl),
      imageAttribution: str(body.imageAttribution, 'Autoría de imagen', 200, true) || null,
      imageLicense: str(body.imageLicense, 'Licencia de imagen', 100, true) || null,
      imageSource: str(body.imageSource, 'Fuente de imagen', 400, true) || null,
      verified: body.verified === true
    },
    soils
  };
};



function checkImageBufferSignature(bytes, mimetype) {
  if (!Buffer.isBuffer(bytes) || bytes.length < 12) return false;
  const png = bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  const jpg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const webp = bytes.subarray(0, 4).toString('ascii') === 'RIFF' && bytes.subarray(8, 12).toString('ascii') === 'WEBP';
  if (mimetype === 'image/png') return png;
  if (mimetype === 'image/jpeg') return jpg;
  if (mimetype === 'image/webp') return webp;
  return false;
}

async function softRemoveLightBackground(inputBuffer) {
  // Remoción opcional no destructiva solo desde bordes conectados de fondo muy claro, sin alterar píxeles internos
  const { data, info } = await sharp(inputBuffer)
    .rotate()
    .resize({ width: 900, height: 900, fit: 'inside', withoutEnlargement: true })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const total = width * height;
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isNearWhiteBg = (idx) => {
    const off = idx * channels;
    const r = data[off];
    const g = data[off + 1];
    const b = data[off + 2];
    const a = data[off + 3];
    if (a < 20) return true;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    return min >= 224 && (max - min) <= 26;
  };

  const pushIfBg = (x, y) => {
    const idx = y * width + x;
    if (!visited[idx] && isNearWhiteBg(idx)) {
      visited[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < width; x++) {
    pushIfBg(x, 0);
    pushIfBg(x, height - 1);
  }
  for (let y = 1; y < height - 1; y++) {
    pushIfBg(0, y);
    pushIfBg(width - 1, y);
  }

  while (head < tail) {
    const cur = queue[head++];
    const cx = cur % width;
    const cy = Math.floor(cur / width);
    data[cur * channels + 3] = 0;
    if (cx > 0) pushIfBg(cx - 1, cy);
    if (cx + 1 < width) pushIfBg(cx + 1, cy);
    if (cy > 0) pushIfBg(cx, cy - 1);
    if (cy + 1 < height) pushIfBg(cx, cy + 1);
  }

  return sharp(data, { raw: { width, height, channels } }).webp({ quality: 86 }).toBuffer();
}

const uploadPlant = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 6 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => {
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.mimetype)) {
      return cb(new ApiError(400, 'Solo se admiten fotografías en formato JPG, PNG o WebP.'));
    }
    cb(null, true);
  }
});


async function incrementChallengeProgressLegacy(client, userId, targetType, amount = 1) {
  try {
    const now = new Date();
    const activeChallenges = await client.challenge.findMany({
      where: {
        active: true,
        targetType,
        startDate: { lte: now },
        endDate: { gte: now }
      }
    });

    for (const challenge of activeChallenges) {
      const existing = await client.userChallenge.findUnique({
        where: { userId_challengeId: { userId, challengeId: challenge.id } }
      });

      const currentProgress = existing ? existing.progress : 0;
      const newProgress = currentProgress + amount;
      const isCompleted = newProgress >= challenge.targetCount;

      if (existing) {
        await client.userChallenge.update({
          where: { id: existing.id },
          data: {
            progress: newProgress,
            completed: existing.completed || isCompleted,
            completedAt: (isCompleted && !existing.completed) ? now : existing.completedAt
          }
        });
      } else {
        await client.userChallenge.create({
          data: {
            userId,
            challengeId: challenge.id,
            progress: newProgress,
            completed: isCompleted,
            completedAt: isCompleted ? now : null
          }
        });
      }
    }
  } catch (err) {
    console.error('[CHALLENGE_PROGRESS_ERROR]', err);
  }
}

// All new gamification flows use the shared service; the legacy helper remains
// available only for backward-compatible routes that still pass a transaction.
const incrementChallengeProgress = challengeService;

const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (req, file, cb) => {
    const ext = file.mimetype === 'image/png' ? '.png' : file.mimetype === 'image/webp' ? '.webp' : '.jpg';
    cb(null, crypto.randomUUID() + ext);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => {
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.mimetype)) {
      return cb(new ApiError(400, 'Solo se admiten fotos en formato JPG, PNG o WEBP.'));
    }
    cb(null, true);
  }
});

function checkImageSignature(file) {
  const fd = fs.openSync(file.path, 'r');
  let bytes = Buffer.alloc(12);
  try {
    fs.readSync(fd, bytes, 0, 12, 0);
  } finally {
    fs.closeSync(fd);
  }
  const png = bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  const jpg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const webp = bytes.subarray(0, 4).toString('ascii') === 'RIFF' && bytes.subarray(8, 12).toString('ascii') === 'WEBP';
  if (file.mimetype === 'image/png') return png;
  if (file.mimetype === 'image/jpeg') return jpg;
  if (file.mimetype === 'image/webp') return webp;
  return false;
}


const routeContext = { path, fs, crypto, express, multer, sharp, bcrypt, jwt, errorHandler, env, prisma, securityHeaders, cookieParser, auth, auditService, challengeService, imageService, app, uploadDir, plantUploadDir, ApiError, lanzarError, fail, envolverControlador, wrap, NOMBRE_COOKIE, cookieName, opcionesCookie, cookieOptions, usuarioPublico, publicUser, validarCadena, str, validarOpcion, option, validarNumero, number, validarEntero, integer, validarUrlOArchivo, urlOrEmpty, normalizarCorreo, emailNormalize, generarTokenUsuario, tokenFor, identificarUsuario, identify, autenticacionOpcional, optionalAuth, requerirAutenticacion, requireAuth, requerirAdministrador, requireAdmin, registrarAuditoria, logAudit, resolverAccesoComunidad, resolveCommunityAccess, authLimit, upload, uploadPlant, checkImageSignature, plantFields, incrementChallengeProgressLegacy, incrementChallengeProgress, SOILS, TASKS, MAX_GARDEN_ROWS, MAX_GARDEN_COLS, MAX_GARDEN_CELLS, IRRIGATION_TYPES, VALID_IRRIGATION, TALENT_CATEGORIES, TALENT_STATUSES, CHALLENGE_CATEGORIES, CHALLENGE_TARGET_TYPES, INVENTORY_CATEGORIES, FENCE_TYPES, INVENTORY_MOVEMENT_TYPES, DRYING_STATUSES, MOON, ALL_PERMISSIONS, PRESET_PROFILES, moonPhase, moonUpcoming, evaluateLunar, calcularBonoHoras, levelForPoints, rankingScore };

const { registerAuthRoutes } = require('./routes/auth.routes');
const { registerCommunityRoutes } = require('./routes/communities.routes');
const { registerPlantRoutes } = require('./routes/plants.routes');
const { registerGardenRoutes } = require('./routes/gardens.routes');
const { registerCropRoutes } = require('./routes/crops.routes');
const { registerActivityRoutes } = require('./routes/activities.routes');
const { registerGamificationRoutes } = require('./routes/gamification.routes');
const { registerForumRoutes } = require('./routes/forum.routes');
const { registerWarehouseRoutes } = require('./routes/warehouse.routes');
const { registerAdminRoutes } = require('./routes/admin.routes');
const { registerSystemRoutes } = require('./routes/system.routes');
registerAuthRoutes(app, routeContext);
registerCommunityRoutes(app, routeContext);
registerPlantRoutes(app, routeContext);
registerGardenRoutes(app, routeContext);
registerCropRoutes(app, routeContext);
registerActivityRoutes(app, routeContext);
registerGamificationRoutes(app, routeContext);
registerForumRoutes(app, routeContext);
registerWarehouseRoutes(app, routeContext);
registerAdminRoutes(app, routeContext);
registerSystemRoutes(app, routeContext);
app.use('/api', (req, res) => res.status(404).json({ error: 'Ruta no encontrada.' }));
app.use(errorHandler);

const PORT = Number(process.env.PORT || 3000);
if (require.main === module) {
  app.listen(PORT, '0.0.0.0', () => console.log(`Kawsapacha MVP disponible en puerto ${PORT}`));
}

module.exports = { app, prisma };

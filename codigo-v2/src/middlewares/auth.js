const jwt = require('jsonwebtoken');
const prisma = require('../config/prisma');
const env = require('../config/env');

const COOKIE_NAME = 'kawsapacha_session';
const cookieOptions = {
  httpOnly: true,
  secure: env.cookieSecure,
  sameSite: 'lax',
  path: '/',
  maxAge: 7 * 24 * 3600 * 1000
};

const publicUser = ({ password, ...user }) => user;
const tokenFor = user => jwt.sign({ sub: user.id }, env.jwtSecret, { expiresIn: '7d', issuer: 'kawsapacha-mvp' });

async function identify(req) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) return null;
  try {
    const payload = jwt.verify(token, env.jwtSecret, { issuer: 'kawsapacha-mvp' });
    return prisma.user.findUnique({ where: { id: payload.sub } });
  } catch { return null; }
}

const optionalAuth = async (req, res, next) => {
  req.user = await identify(req);
  if (req.user?.suspended) return next(Object.assign(new Error('Tu cuenta ha sido suspendida. Comunícate con el administrador.'), { status: 403 }));
  next();
};

const requireAuth = async (req, res, next) => {
  req.user = await identify(req);
  if (!req.user) return next(Object.assign(new Error('Tu sesión ha expirado o no has iniciado sesión. Ingresa nuevamente.'), { status: 401 }));
  if (req.user.suspended) return next(Object.assign(new Error('Tu cuenta ha sido suspendida. Comunícate con el administrador.'), { status: 403 }));
  next();
};

const requireAdmin = (req, res, next) => {
  if (req.user?.role !== 'ADMINISTRADOR') return next(Object.assign(new Error('No tienes permisos suficientes para realizar esta acción.'), { status: 403 }));
  next();
};

module.exports = { COOKIE_NAME, cookieOptions, publicUser, tokenFor, identify, optionalAuth, requireAuth, requireAdmin };

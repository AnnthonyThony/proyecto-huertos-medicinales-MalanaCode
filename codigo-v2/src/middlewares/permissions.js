const prisma = require('../config/prisma');
const { ALL_PERMISSIONS } = require('../domain');

function requirePermission(permission) {
  return async (req, res, next) => {
    if (!req.user) return next(Object.assign(new Error('Tu sesión ha expirado o no has iniciado sesión. Ingresa nuevamente.'), { status: 401 }));
    if (req.user.role === 'ADMINISTRADOR') return next();
    const communityId = req.params.cid || req.params.communityId || req.body?.communityId;
    if (!communityId) return next();
    const member = await prisma.communityMember.findUnique({ where: { userId_communityId: { userId: req.user.id, communityId } } });
    if (!member?.permissions?.includes(permission)) return next(Object.assign(new Error('No tienes permisos suficientes para realizar esta acción.'), { status: 403 }));
    next();
  };
}

module.exports = { ALL_PERMISSIONS, requirePermission };

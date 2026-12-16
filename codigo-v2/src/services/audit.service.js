const prisma = require('../config/prisma');

async function logAudit({ userId, communityId, action, entityType, entityId, details, req }) {
  try {
    const rawIp = req?.headers?.['x-forwarded-for'] || req?.socket?.remoteAddress || null;
    await prisma.auditLog.create({ data: {
      userId: userId || req?.user?.id || null,
      communityId: communityId || null,
      action, entityType, entityId: entityId ? String(entityId) : null,
      details: typeof details === 'object' ? JSON.stringify(details) : (details || null),
      ipAddress: typeof rawIp === 'string' ? rawIp.split(',')[0].trim() : null
    } });
  } catch (error) { console.error('[AUDIT_ERROR]', error.message); }
}

module.exports = { logAudit };

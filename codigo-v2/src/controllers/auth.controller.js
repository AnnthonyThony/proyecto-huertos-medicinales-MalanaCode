const bcrypt = require('bcryptjs');

function createRegisterHandler({ prisma, fail, str, emailNormalize, auth, logAudit }) {
  return async (req, res) => {
    const name = str(req.body.name, 'Nombre', 120);
    const email = emailNormalize(req.body.email);
    const password = str(req.body.password, 'Contraseña', 128);
    if (password.length < 8) fail(400, 'La contraseña debe tener al menos 8 caracteres.');
    if (req.body.acceptedTerms !== true || req.body.acceptedPrivacy !== true || req.body.acceptedForumRules !== true) fail(400, 'Debes aceptar los términos y condiciones, la política de uso de datos personales y las reglas de participación del foro para registrarte.');
    if (!/^\S+@\S+\.\S+$/.test(email)) fail(400, 'Introduce un correo válido.');
    let birthDate = null;
    if (req.body.birthDate) { birthDate = new Date(`${req.body.birthDate}T12:00:00.000Z`); if (!Number.isFinite(birthDate.getTime()) || birthDate > new Date()) fail(400, 'Fecha de nacimiento inválida.'); }
    const now = new Date();
    const user = await prisma.user.create({ data: { name, email, password: await bcrypt.hash(password, 12), birthDate, gender: str(req.body.gender, 'Género', 35, true), talents: str(req.body.talents, 'Talentos', 200, true), role: 'USUARIO', level: 'APRENDIZ', points: 0, suspended: false, acceptedTermsAt: now, acceptedPrivacyAt: now, acceptedForumRulesAt: now } });
    await prisma.communityInvitation.updateMany({ where: { invitedEmail: email, invitedUserId: null }, data: { invitedUserId: user.id } });
    await logAudit({ userId: user.id, action: 'USER_REGISTERED', entityType: 'USER', entityId: user.id, details: { email }, req });
    res.cookie(auth.COOKIE_NAME, auth.tokenFor(user), auth.cookieOptions);
    res.status(201).json({ user: auth.publicUser(user) });
  };
}

module.exports = { createRegisterHandler };

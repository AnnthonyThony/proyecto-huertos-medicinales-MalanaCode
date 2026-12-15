function registerAuthRoutes(app, ctx) {
  with (ctx) {
  app.get('/api/me', auth.optionalAuth, wrap(async (req, res) => {
    if (!req.user) return res.json({ user: null });
    const pendingInvitationsCount = await prisma.communityInvitation.count({ where: { status: 'PENDIENTE', OR: [{ invitedUserId: req.user.id }, { invitedEmail: req.user.email.toLowerCase() }] } });
    res.json({ user: auth.publicUser(req.user), pendingInvitationsCount });
  }));

  app.post('/api/auth/register', authLimit, wrap(async (req, res) => {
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
  }));

  app.post('/api/auth/login', authLimit, wrap(async (req, res) => {
    const email = emailNormalize(req.body.email);
    const password = str(req.body.password, 'Contraseña', 128);
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !await bcrypt.compare(password, user.password)) fail(401, 'Correo o contraseña incorrectos.');
    if (user.suspended) fail(403, 'Tu cuenta ha sido suspendida. Comunícate con el administrador.');
    res.cookie(auth.COOKIE_NAME, auth.tokenFor(user), auth.cookieOptions);
    res.json({ user: auth.publicUser(user) });
  }));

  app.post('/api/auth/logout', (req, res) => { res.clearCookie(auth.COOKIE_NAME, { ...auth.cookieOptions, maxAge: undefined }); res.json({ ok: true }); });

  app.patch('/api/me', auth.requireAuth, wrap(async (req, res) => {
    const data = {};
    if (req.body.name !== undefined) data.name = str(req.body.name, 'Nombre', 120);
    if (req.body.gender !== undefined) data.gender = str(req.body.gender, 'Género', 35, true);
    if (req.body.talents !== undefined) data.talents = str(req.body.talents, 'Talentos', 200, true);
    if (req.body.birthDate !== undefined) { if (!req.body.birthDate) data.birthDate = null; else { const bd = new Date(`${req.body.birthDate}T12:00:00.000Z`); if (!Number.isFinite(bd.getTime()) || bd > new Date()) fail(400, 'Fecha de nacimiento inválida.'); data.birthDate = bd; } }
    if (req.body.newPassword) { const cur = str(req.body.currentPassword, 'Contraseña actual', 128); if (!await bcrypt.compare(cur, req.user.password)) fail(400, 'La contraseña actual no coincide.'); const nextPass = str(req.body.newPassword, 'Nueva contraseña', 128); if (nextPass.length < 8) fail(400, 'La nueva contraseña debe tener al menos 8 caracteres.'); data.password = await bcrypt.hash(nextPass, 12); }
    const updated = await prisma.user.update({ where: { id: req.user.id }, data });
    await logAudit({ userId: req.user.id, action: 'USER_PROFILE_UPDATED', entityType: 'USER', entityId: req.user.id, details: { fields: Object.keys(data).filter(k => k !== 'password') }, req });
    res.json({ user: auth.publicUser(updated) });
  }));
    app.get('/__legacy/api/me', optionalAuth, wrap(async (req, res) => {
      if (!req.user) return res.json({ user: null });
      const pendingInvitationsCount = await prisma.communityInvitation.count({
        where: {
          status: 'PENDIENTE',
          OR: [
            { invitedUserId: req.user.id },
            { invitedEmail: req.user.email.toLowerCase() }
          ]
        }
      });
      res.json({
        user: publicUser(req.user),
        pendingInvitationsCount
      });
    }));


    app.post('/__legacy/api/auth/register', authLimit, wrap(async (req, res) => {
      const name = str(req.body.name, 'Nombre', 120);
      const email = emailNormalize(req.body.email);
      const password = str(req.body.password, 'Contraseña', 128);
      if (password.length < 8) fail(400, 'La contraseña debe tener al menos 8 caracteres.');
      if (req.body.acceptedTerms !== true || req.body.acceptedPrivacy !== true || req.body.acceptedForumRules !== true) {
        fail(400, 'Debes aceptar los términos y condiciones, la política de uso de datos personales y las reglas de participación del foro para registrarte.');
      }
      if (!/^\S+@\S+\.\S+$/.test(email)) fail(400, 'Introduce un correo válido.');

      let birthDate = null;
      if (req.body.birthDate) {
        birthDate = new Date(req.body.birthDate + 'T12:00:00.000Z');
        if (!Number.isFinite(birthDate.getTime()) || birthDate > new Date()) {
          fail(400, 'Fecha de nacimiento inválida.');
        }
      }

      // Todo usuario registrado recibe rol USUARIO y nivel APRENDIZ
      const user = await prisma.user.create({
        data: {
          name,
          email,
          password: await bcrypt.hash(password, 12),
          birthDate,
          gender: str(req.body.gender, 'Género', 35, true),
          talents: str(req.body.talents, 'Talentos', 200, true),
          role: 'USUARIO',
          level: 'APRENDIZ',
          points: 0,
          suspended: false,
          acceptedTermsAt: new Date(),
          acceptedPrivacyAt: new Date(),
          acceptedForumRulesAt: new Date()
        }
      });

      // Vincular invitaciones pendientes dirigidas a este correo
      await prisma.communityInvitation.updateMany({
        where: { invitedEmail: email, invitedUserId: null },
        data: { invitedUserId: user.id }
      });

      await logAudit({
        userId: user.id,
        action: 'USER_REGISTERED',
        entityType: 'USER',
        entityId: user.id,
        details: { email },
        req
      });

      res.cookie(cookieName, tokenFor(user), cookieOptions);
      res.status(201).json({ user: publicUser(user) });
    }));


    app.post('/__legacy/api/auth/login', authLimit, wrap(async (req, res) => {
      const email = emailNormalize(req.body.email);
      const password = str(req.body.password, 'Contraseña', 128);
      const user = await prisma.user.findUnique({ where: { email } });
      if (!user || !await bcrypt.compare(password, user.password)) {
        fail(401, 'Correo o contraseña incorrectos.');
      }
      if (user.suspended) {
        fail(403, 'Tu cuenta ha sido suspendida. Comunícate con el administrador.');
      }

      res.cookie(cookieName, tokenFor(user), cookieOptions);
      res.json({ user: publicUser(user) });
    }));


    app.post('/__legacy/api/auth/logout', (req, res) => {
      res.clearCookie(cookieName, { ...cookieOptions, maxAge: undefined });
      res.json({ ok: true });
    });


    app.patch('/__legacy/api/me', requireAuth, wrap(async (req, res) => {
      const data = {};
      if (req.body.name !== undefined) data.name = str(req.body.name, 'Nombre', 120);
      if (req.body.gender !== undefined) data.gender = str(req.body.gender, 'Género', 35, true);
      if (req.body.talents !== undefined) data.talents = str(req.body.talents, 'Talentos', 200, true);
      if (req.body.birthDate !== undefined) {
        if (!req.body.birthDate) {
          data.birthDate = null;
        } else {
          const bd = new Date(req.body.birthDate + 'T12:00:00.000Z');
          if (!Number.isFinite(bd.getTime()) || bd > new Date()) fail(400, 'Fecha de nacimiento inválida.');
          data.birthDate = bd;
        }
      }
      if (req.body.newPassword) {
        const cur = str(req.body.currentPassword, 'Contraseña actual', 128);
        if (!await bcrypt.compare(cur, req.user.password)) {
          fail(400, 'La contraseña actual no coincide.');
        }
        const nextPass = str(req.body.newPassword, 'Nueva contraseña', 128);
        if (nextPass.length < 8) fail(400, 'La nueva contraseña debe tener al menos 8 caracteres.');
        data.password = await bcrypt.hash(nextPass, 12);
      }

      const updated = await prisma.user.update({ where: { id: req.user.id }, data });
      await logAudit({
        userId: req.user.id,
        action: 'USER_PROFILE_UPDATED',
        entityType: 'USER',
        entityId: req.user.id,
        details: { fields: Object.keys(data).filter(k => k !== 'password') },
        req
      });
      res.json({ user: publicUser(updated) });
    }));

    // Comunidades: Mis comunidades y Compartidas conmigo
  }
}

module.exports = { registerAuthRoutes };

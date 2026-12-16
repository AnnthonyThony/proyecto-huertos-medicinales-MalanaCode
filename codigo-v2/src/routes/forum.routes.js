function registerForumRoutes(app, ctx) {
  with (ctx) {
  app.get('/api/foro/moderacion/estado', requireAuth, wrap(async (req, res) => {
    if (req.user.role !== 'ADMINISTRADOR') return res.status(403).json({ error: 'No tienes permisos suficientes para realizar esta acción.' });
    const pending = await prisma.forumReport.count({ where: { status: 'PENDIENTE' } });
    res.json({ pendingReports: pending });
  }));
    app.get('/api/foro/categorias', optionalAuth, wrap(async (req, res) => {
      const categories = await prisma.forumCategory.findMany({
        orderBy: { sortOrder: 'asc' },
        include: { _count: { select: { posts: true } } }
      });
      res.json({ categories });
    }));


    app.get('/api/foro/publicaciones', optionalAuth, wrap(async (req, res) => {
      const where = req.user?.role === 'ADMINISTRADOR' ? {} : { hidden: false };
      if (req.query.categoryId) where.categoryId = str(req.query.categoryId, 'Categoría', 50);
      if (req.query.search) {
        const s = str(req.query.search, 'Búsqueda', 100);
        where.OR = [
          { title: { contains: s, mode: 'insensitive' } },
          { content: { contains: s, mode: 'insensitive' } }
        ];
      }

      const posts = await prisma.forumPost.findMany({
        where,
        include: {
          author: { select: { id: true, name: true, level: true } },
          category: { select: { id: true, name: true, slug: true, icon: true } },
          _count: { select: { comments: true } }
        },
        orderBy: [{ pinned: 'desc' }, { createdAt: 'desc' }],
        take: 50
      });

      res.json({ posts });
    }));


    app.get('/api/foro/publicaciones/:id', optionalAuth, wrap(async (req, res) => {
      const post = await prisma.forumPost.findUnique({
        where: { id: req.params.id },
        include: {
          author: { select: { id: true, name: true, level: true, email: true } },
          category: true,
          comments: {
            where: req.user?.role === 'ADMINISTRADOR' ? {} : { hidden: false },
            include: { author: { select: { id: true, name: true, level: true } } },
            orderBy: { createdAt: 'asc' }
          }
        }
      });
      if (!post) fail(404, 'Publicación no encontrada.');
      if (post.hidden && req.user?.role !== 'ADMINISTRADOR') fail(404, 'El recurso solicitado no existe o fue retirado.');

      prisma.forumPost.update({ where: { id: post.id }, data: { views: { increment: 1 } } }).catch(() => {});

      res.json({ post });
    }));


    app.post('/api/foro/publicaciones', requireAuth, wrap(async (req, res) => {
      const title = str(req.body.title, 'Título', 150);
      const categoryId = str(req.body.categoryId, 'Categoría', 50);
      const content = str(req.body.content, 'Contenido', 3000);

      const category = await prisma.forumCategory.findUnique({ where: { id: categoryId } });
      if (!category) fail(404, 'Categoría de foro no válida.');

      const post = await prisma.forumPost.create({
        data: {
          authorId: req.user.id,
          categoryId: category.id,
          communityId: req.body.communityId ? str(req.body.communityId, 'Comunidad', 50) : null,
          title,
          content
        },
        include: {
          author: { select: { id: true, name: true, level: true } },
          category: true
        }
      });

      await logAudit({
        userId: req.user.id,
        action: 'FORUM_POST_CREATED',
        entityType: 'FORUM_POST',
        entityId: post.id,
        details: { title, categoryId: category.id },
        req
      });

      res.status(201).json({ post });
    }));


    app.put('/api/foro/publicaciones/:id', requireAuth, wrap(async (req, res) => {
      const post = await prisma.forumPost.findUnique({ where: { id: req.params.id } });
      if (!post) fail(404, 'Publicación no encontrada.');
      if (post.authorId !== req.user.id && req.user.role !== 'ADMINISTRADOR') {
        fail(403, 'No tienes permiso para editar esta publicación.');
      }

      const data = {};
      if (req.body.title) data.title = str(req.body.title, 'Título', 150);
      if (req.body.content) data.content = str(req.body.content, 'Contenido', 3000);
      if (req.user.role === 'ADMINISTRADOR') {
        if (req.body.pinned !== undefined) data.pinned = Boolean(req.body.pinned);
        if (req.body.closed !== undefined) data.closed = Boolean(req.body.closed);
      }

      const updated = await prisma.forumPost.update({
        where: { id: post.id },
        data,
        include: { author: { select: { id: true, name: true } }, category: true }
      });
      res.json({ post: updated });
    }));


    app.delete('/api/foro/publicaciones/:id', requireAuth, wrap(async (req, res) => {
      const post = await prisma.forumPost.findUnique({ where: { id: req.params.id } });
      if (!post) fail(404, 'Publicación no encontrada.');
      if (post.authorId !== req.user.id && req.user.role !== 'ADMINISTRADOR') {
        fail(403, 'No tienes permiso para eliminar esta publicación.');
      }

      await prisma.forumPost.delete({ where: { id: post.id } });
      res.json({ message: 'Publicación eliminada correctamente.' });
    }));


    app.post('/api/foro/publicaciones/:id/comentarios', requireAuth, wrap(async (req, res) => {
      const post = await prisma.forumPost.findUnique({ where: { id: req.params.id } });
      if (!post) fail(404, 'Publicación no encontrada.');
      if (post.closed && req.user.role !== 'ADMINISTRADOR') {
        fail(400, 'Esta conversación está cerrada para nuevos comentarios.');
      }

      const content = str(req.body.content, 'Comentario', 1500);
      const comment = await prisma.forumComment.create({
        data: {
          postId: post.id,
          authorId: req.user.id,
          content
        },
        include: {
          author: { select: { id: true, name: true, level: true } }
        }
      });

      res.status(201).json({ comment });
    }));


    app.delete('/api/foro/comentarios/:id', requireAuth, wrap(async (req, res) => {
      const comment = await prisma.forumComment.findUnique({ where: { id: req.params.id } });
      if (!comment) fail(404, 'Comentario no encontrado.');
      if (comment.authorId !== req.user.id && req.user.role !== 'ADMINISTRADOR') {
        fail(403, 'No tienes permiso para eliminar este comentario.');
      }

      await prisma.forumComment.delete({ where: { id: comment.id } });
      res.json({ message: 'Comentario eliminado.' });
    }));


    app.post('/api/foro/reportes', requireAuth, wrap(async (req, res) => {
      const postId = req.body.postId ? str(req.body.postId, 'Publicación', 60) : null;
      const commentId = req.body.commentId ? str(req.body.commentId, 'Comentario', 60) : null;
      if ((postId && commentId) || (!postId && !commentId)) fail(400, 'Indica una publicación o un comentario para reportar.');
      const reason = str(req.body.reason, 'Motivo', 1000);
      if (reason.length < 8) fail(400, 'Motivo: ingresa al menos 8 caracteres.');
      const report = await prisma.forumReport.create({ data: { reporterId: req.user.id, postId, commentId, reason } });
      await logAudit({ userId: req.user.id, action: 'FORUM_REPORT_CREATED', entityType: 'FORUM_REPORT', entityId: report.id, req });
      res.status(201).json({ report });
    }));


    app.get('/api/admin/foro/reportes', requireAuth, wrap(async (req, res) => {
      requireAdmin(req);
      const reports = await prisma.forumReport.findMany({
        include: {
          reporter: { select: { id: true, name: true, email: true } },
          reviewedBy: { select: { id: true, name: true } },
          post: { select: { id: true, title: true, hidden: true, closed: true, author: { select: { id: true, name: true } } } },
          comment: { select: { id: true, content: true, hidden: true, postId: true, author: { select: { id: true, name: true } } } }
        },
        orderBy: { createdAt: 'desc' }
      });
      res.json({ reports });
    }));


    app.patch('/api/admin/foro/reportes/:id', requireAuth, wrap(async (req, res) => {
      requireAdmin(req);
      const action = option(req.body.action, ['OCULTAR', 'ELIMINAR', 'CERRAR_HILO', 'DESCARTAR'], 'Acción');
      const reviewNote = str(req.body.reviewNote, 'Nota de revisión', 500, true) || null;
      const report = await prisma.forumReport.findUnique({ where: { id: req.params.id } });
      if (!report || report.status !== 'PENDIENTE') fail(404, 'Reporte pendiente no encontrado.');
      const reviewedAt = new Date();
      const targetStatus = action === 'DESCARTAR' ? 'DESCARTADO' : 'RESUELTO';

      const updated = await prisma.$transaction(async tx => {
        if (action === 'ELIMINAR') {
          if (report.postId) await tx.forumPost.delete({ where: { id: report.postId } });
          if (report.commentId) await tx.forumComment.delete({ where: { id: report.commentId } });
          // El borrado del post o comentario elimina el reporte por onDelete: Cascade.
          return { ...report, status: targetStatus, reviewedById: req.user.id, reviewNote, reviewedAt };
        }
        if (report.postId && action === 'OCULTAR') await tx.forumPost.update({ where: { id: report.postId }, data: { hidden: true, hiddenReason: reviewNote } });
        if (report.commentId && action === 'OCULTAR') await tx.forumComment.update({ where: { id: report.commentId }, data: { hidden: true, hiddenReason: reviewNote } });
        if (report.postId && action === 'CERRAR_HILO') await tx.forumPost.update({ where: { id: report.postId }, data: { closed: true } });
        return tx.forumReport.update({
          where: { id: report.id },
          data: { status: targetStatus, reviewedById: req.user.id, reviewNote, reviewedAt }
        });
      });

      await logAudit({ userId: req.user.id, action: 'FORUM_REPORT_REVIEWED', entityType: 'FORUM_REPORT', entityId: report.id, details: { action, reviewNote, postId: report.postId, commentId: report.commentId }, req });
      res.json({ report: updated, deletedTarget: action === 'ELIMINAR' });
    }));

    // --- BODEGA COMUNITARIA E INVENTARIO: EL RESGUARDO ---
  }
}

module.exports = { registerForumRoutes };

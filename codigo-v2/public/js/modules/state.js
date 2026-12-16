export const state = {
  user: null,
  moon: null,
  moonPhases: [],
  moonUpcoming: [],
  communities: [],
  ownedCommunities: [],
  sharedCommunities: [],
  allCommunities: [],
  pendingInvitations: [],
  plants: [],
  gardens: [],
  activities: [],
  rank: [],
  dashboard: null,
  gardenDetail: null,
  gardenStats: null,
  gardenActivities: [],
  gardenHistory: [],
  mapGardens: [],
  adminPlantProposals: [],
  adminForumReports: [],
  screen: 'inicio',
  gardenId: null,
  filter: 'TODAS',
  soilFilter: 'TODAS',
  cycleFilter: 'TODAS',
  verifiedFilter: 'TODAS',
  plantSort: 'name_asc',
  plantPage: 1,
  search: '',
  communityView: 'cards',
  gardenStatusFilter: 'TODAS',
  gardenSoilFilter: 'TODAS',
  gardenSearch: '',
  rankTypeFilter: 'TODAS',
  rankSearch: '',
  activityTab: 'TODAS',
  adminUsers: [],
  auditLogs: [],
  attributions: null,
  gridFilter: {
    row: 'TODAS',
    col: 'TODAS',
    q: '',
    plant: 'TODAS',
    stage: 'TODAS',
    thermal: 'TODAS',
    occupancy: 'TODAS',
    view: 'grid',
    zoom: 'normal'
  }
};

export const FENCE_TYPES = ['CERCA_VIVA', 'MADERA', 'MALLA', 'PIEDRA', 'NINGUNA'];
export const TASKS = ['PREPARACION', 'SIEMBRA', 'RIEGO', 'CUIDADO', 'BANO_PLANTAS', 'COSECHA', 'LIMPIEZA', 'SECADO', 'EMPAQUETADO'];

export const ROLES = { ADMINISTRADOR: 'Administrador', USUARIO: 'Usuario' };
export const LEVELS = { APRENDIZ: 'Aprendiz', OFICIAL: 'Oficial', MAESTRO: 'Maestro' };
export const SOILS = ['ARCILLOSO', 'LIMOSO', 'ARENOSO', 'MARGOSO', 'GREDOSO', 'PANTANOSO'];
export const ARCH_LABELS = { TIERRA: 'En tierra / parcelas', VERTICAL: 'Huerto vertical', COLGANTE: 'Huerto colgante', PISO: 'En recipientes / piso' };
export const STATUS_LABELS = {
  ACTIVO: 'Activo',
  PENDIENTE: 'Pendiente',
  OBSERVADO: 'Observado',
  APROBADA: 'Aprobada',
  RECHAZADA: 'Rechazada'
};
export const STAGE_LABELS = {
  PREPARACION: 'Preparación del suelo',
  SIEMBRA: 'Siembra / brote inicial',
  CRECIMIENTO: 'Crecimiento vegetal',
  COSECHA: 'Listo para cosecha'
};
export const TASK_LABELS = {
  PREPARACION: 'Preparación del terreno',
  SIEMBRA: 'Siembra',
  RIEGO: 'Riego',
  CUIDADO: 'Cuidado y manejo',
  BANO_PLANTAS: 'Baño de plantas',
  COSECHA: 'Cosecha',
  LIMPIEZA: 'Limpieza',
  SECADO: 'Secado',
  EMPAQUETADO: 'Empaquetado'
};
export const COMMUNITY_TYPE_LABELS = {
  INDIVIDUAL: 'Individual',
  FAMILIAR: 'Familiar',
  CONDOMINIO: 'Condominio',
  BARRIAL: 'Barrial'
};
export const IRRIGATION_LABELS = {
  RIO: 'Río (Superficial)',
  CANAL: 'Canal o acequia',
  GOTEO: 'Goteo localizado',
  AGUA_POTABLE: 'Agua potable',
  MANUAL: 'Manual (Regadera)',
  ASPERSION: 'Aspersión giratoria'
};
export const TALENT_CATEGORIES = {
  SIEMBRA: 'Siembra y propagación vegetal',
  PREPARACION_SUELO: 'Preparación de suelo y compostaje',
  PLANTAS_MEDICINALES: 'Manejo e identificación de plantas medicinales',
  RECOLECCION: 'Recolección, cosecha y secado',
  COMPOSTAJE: 'Abonos orgánicos y biopreparados',
  SABERES_ANCESTRALES: 'Saberes tradicionales y cosmovisión andina'
};
export const TALENT_STATUS_LABELS = {
  DECLARADO: 'Declarado',
  PENDIENTE: 'En revisión',
  VALIDADO: 'Certificado',
  RECHAZADO: 'No certificado'
};
export const INVENTORY_CATEGORIES = {
  HERRAMIENTAS: 'Herramientas y Equipamiento',
  IMPLEMENTOS: 'Implementos y Equipos Auxiliares',
  SEMILLAS: 'Semillas y Material Genético',
  ABONOS: 'Abonos y Biopreparados'
};
// Mantiene compatibilidad con referencias existentes usando las 4 categorías oficiales V2.
export const INVENTORY_CATEGORIES_V1 = INVENTORY_CATEGORIES;

export const AUDIT_ACTION_LABELS = {
  USER_REGISTERED: 'Cuenta registrada',
  USER_LOGIN: 'Inicio de sesión',
  PROFILE_UPDATED: 'Perfil actualizado',
  USER_PROFILE_UPDATED: 'Perfil actualizado',
  USER_SUSPENDED: 'Usuario suspendido',
  USER_REACTIVATED: 'Usuario reactivado',
  COMMUNITY_CREATED: 'Comunidad creada',
  COMMUNITY_UPDATED: 'Comunidad actualizada',
  COMMUNITY_DELETED: 'Comunidad eliminada',
  INVITATION_SENT: 'Invitación enviada',
  INVITATION_ACCEPTED: 'Invitación aceptada',
  INVITATION_REJECTED: 'Invitación rechazada',
  INVITATION_CANCELLED: 'Invitación cancelada',
  MEMBER_PERMISSIONS_UPDATED: 'Permisos actualizados',
  MEMBER_REMOVED: 'Integrante retirado',
  GARDEN_CREATED: 'Huerto registrado',
  GARDEN_UPDATED: 'Huerto actualizado',
  GARDEN_DELETED: 'Huerto eliminado',
  GARDEN_VALIDATED_MSP: 'Validación de huerto',
  CROP_CREATED: 'Cultivo asignado',
  CROP_UPDATED: 'Cultivo actualizado',
  CROP_DELETED: 'Casilla liberada',
  CROP_ROTATED: 'Ciclo rotado y archivado',
  ACTIVITY_REGISTERED: 'Actividad registrada',
  ACTIVITY_UPDATED: 'Actividad editada',
  ACTIVITY_REVIEWED: 'Evidencia revisada',
  ACTIVITY_VALIDATED: 'Evidencia validada',
  PLANT_CREATED: 'Planta registrada',
  PLANT_UPDATED: 'Planta actualizada',
  PLANT_DELETED: 'Planta eliminada',
  PLANT_PROPOSAL_CREATED: 'Propuesta de planta enviada',
  PLANT_PROPOSAL_REVIEWED: 'Propuesta de planta revisada (MSP)',
  PLANT_IMAGE_UPLOADED: 'Fotografía botánica subida',
  FORUM_POST_CREATED: 'Publicación creada en foro',
  FORUM_REPORT_CREATED: 'Reporte de foro creado',
  FORUM_REPORT_REVIEWED: 'Moderación de foro aplicada'
};

export const ARCH_IMAGES = {
  TIERRA: '/assets/gardens/garden-urban.webp',
  VERTICAL: '/assets/gardens/garden-vertical.webp',
  COLGANTE: '/assets/gardens/garden-hanging.webp',
  PISO: '/assets/gardens/garden-containers.webp'
};
export const LOCAL_PLANT_ASSETS = [
  ['', 'Sin imagen / Usar enlace HTTPS'],
  ['/assets/plants/manzanilla.webp', 'Manzanilla (recorte botánico)'],
  ['/assets/plants/hierbaluisa.webp', 'Hierbaluisa (recorte botánico)'],
  ['/assets/plants/menta.webp', 'Menta (recorte botánico)'],
  ['/assets/plants/romero.webp', 'Romero (recorte botánico)'],
  ['/assets/plants/calendula.webp', 'Caléndula (recorte botánico)'],
  ['/assets/plants/toronjil.webp', 'Toronjil (recorte botánico)'],
  ['/assets/plants/ruda.webp', 'Ruda (recorte botánico)'],
  ['/assets/plants/oregano.webp', 'Orégano (recorte botánico)'],
  ['/assets/plants/llanten.webp', 'Llantén (recorte botánico)'],
  ['/assets/plants/sabila.webp', 'Sábila (recorte botánico)'],
  ['/assets/plants/matico.webp', 'Matico (recorte botánico)'],
  ['/assets/plants/cedron.webp', 'Cedrón (recorte botánico)']
];

export const PERM_METADATA = {
  VIEW_COMMUNITY: { id: 'VIEW_COMMUNITY', name: 'Ver comunidad', category: 'General', desc: 'Información general y estado' },
  VIEW_GARDENS: { id: 'VIEW_GARDENS', name: 'Ver huertos', category: 'Huertos', desc: 'Acceso visual a parcelas' },
  CREATE_GARDENS: { id: 'CREATE_GARDENS', name: 'Crear huertos', category: 'Huertos', desc: 'Registrar nuevos huertos' },
  EDIT_GARDENS: { id: 'EDIT_GARDENS', name: 'Editar huertos', category: 'Huertos', desc: 'Modificar configuración física y agronómica' },
  MANAGE_CROPS: { id: 'MANAGE_CROPS', name: 'Gestionar cultivos', category: 'Cultivos', desc: 'Asignar, rotar y asociar plantas en casillas 2D' },
  REGISTER_ACTIVITIES: { id: 'REGISTER_ACTIVITIES', name: 'Registrar actividades', category: 'Bitácora', desc: 'Anotar labores en la bitácora del cultivo' },
  UPLOAD_EVIDENCE: { id: 'UPLOAD_EVIDENCE', name: 'Subir evidencias', category: 'Bitácora', desc: 'Adjuntar fotografías de respaldo' },
  VIEW_LOGS: { id: 'VIEW_LOGS', name: 'Ver bitácora', category: 'Bitácora', desc: 'Consultar historial y evidencias' },
  EDIT_OWN_ACTIVITIES: { id: 'EDIT_OWN_ACTIVITIES', name: 'Editar actividades propias', category: 'Bitácora', desc: 'Corregir labores no validadas' },
  VIEW_MEMBERS: { id: 'VIEW_MEMBERS', name: 'Ver integrantes', category: 'Comunidad', desc: 'Consultar lista de participantes' },
  VIEW_STATS: { id: 'VIEW_STATS', name: 'Ver estadísticas', category: 'Métricas', desc: 'Consultar métricas y avance del huerto' }
};

export const PRESET_PROFILES = {
  READ_ONLY: {
    id: 'READ_ONLY',
    name: 'Solo lectura',
    desc: 'Consulta general de huertos, bitácora y estadísticas sin realizar modificaciones.',
    permissions: ['VIEW_COMMUNITY', 'VIEW_GARDENS', 'VIEW_LOGS', 'VIEW_MEMBERS', 'VIEW_STATS']
  },
  AGRICULTURAL_COLLABORATOR: {
    id: 'AGRICULTURAL_COLLABORATOR',
    name: 'Colaborador agrícola',
    desc: 'Registra labores diarias, sube fotografías y edita sus propias actividades pendientes.',
    permissions: ['VIEW_COMMUNITY', 'VIEW_GARDENS', 'VIEW_LOGS', 'VIEW_MEMBERS', 'VIEW_STATS', 'REGISTER_ACTIVITIES', 'UPLOAD_EVIDENCE', 'EDIT_OWN_ACTIVITIES']
  },
  ADVANCED_COLLABORATOR: {
    id: 'ADVANCED_COLLABORATOR',
    name: 'Colaborador avanzado',
    desc: 'Crea y configura huertos, organiza casillas en el tablero y gestiona labores agrícolas.',
    permissions: ['VIEW_COMMUNITY', 'VIEW_GARDENS', 'VIEW_LOGS', 'VIEW_MEMBERS', 'VIEW_STATS', 'CREATE_GARDENS', 'EDIT_GARDENS', 'MANAGE_CROPS', 'REGISTER_ACTIVITIES', 'UPLOAD_EVIDENCE', 'EDIT_OWN_ACTIVITIES']
  },
  CUSTOM: {
    id: 'CUSTOM',
    name: 'Personalizado',
    desc: 'Configuración manual de cualquier combinación de los 11 permisos.',
    permissions: []
  }
};

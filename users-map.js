/**
 * Mapeo de correos electrónicos a roles.
 * Añade aquí los usuarios con su rol: 'admin' | 'ventas' | 'clientes'
 * 
 * Roles y destinos:
 * - admin    → looker-embed
 * - ventas   → looker-embed-ventas
 * - clientes → looker-embed-clientes
 */
const USERS_MAP = {
  'admin@ejemplo.com': 'admin',
  'ventas@ejemplo.com': 'ventas',
  'cliente@ejemplo.com': 'clientes',
  // Añade más usuarios aquí:
  // 'usuario@empresa.com': 'admin',
};

const ROLE_URLS = {
  admin: 'https://laura-diaz-dvt.github.io/looker-embed/',
  ventas: 'https://laura-diaz-dvt.github.io/looker-embed-ventas/',
  clientes: 'https://laura-diaz-dvt.github.io/looker-embed-clientes/',
};

/**
 * Usuarios públicos de demostración de saucedemo.com (figuran en la propia
 * página de login). No son credenciales reales.
 */
export const PASSWORD = process.env.SAUCE_PASSWORD ?? 'secret_sauce';

export const USERS = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
  problem: 'problem_user',
  performanceGlitch: 'performance_glitch_user',
} as const;

export const STORAGE_STATE = '.auth/standard_user.json';

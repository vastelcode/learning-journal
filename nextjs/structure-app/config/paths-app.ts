

export const APP_PATHS = {
  MAIN: '/',
  BLOG: '/blog',
  CONTACTS: '/contacts',
  PROFILE: '/profile',
  LOGIN: '/login',
  LOGUP: '/logup'
} as const;

export type TAppPaths = typeof APP_PATHS[keyof typeof APP_PATHS];
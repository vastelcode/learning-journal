import { TAppPaths, APP_PATHS } from "./paths-app";

interface MenuItemI {
  label: string;
  href: TAppPaths;
};

export const MENU_CONFIG: MenuItemI[] = [
  {
    label: 'Главная',
    href: APP_PATHS.MAIN
  },
  {
    label: 'Блог',
    href: APP_PATHS.BLOG
  },
  {
    label: 'Контакты',
    href: APP_PATHS.CONTACTS
  }
]

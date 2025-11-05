// обязательно, если используем хуки !!
'use client';

import Link from "next/link";

import { MENU_CONFIG } from "../config/menu-config";

import { APP_PATHS } from "../config/paths-app";

// импорт хуков !!
import { usePathname } from "next/navigation";

import styles from './styles.module.scss';

import clsx from "clsx";

import { Button } from "./Button";


export const NavMenu = () => {

  // получили часть пути после слеша
  const pathname = usePathname();

  return (
    <div className="w-screen h-10 border-b-2 border-gray-600 flex gap-4 items-center pl-3">
      {MENU_CONFIG.map((item, index) => {
        return (
          <div 
          key={index} 
          className={clsx({
            'text-blue-300': true,
            [styles.link]: true,
            [styles['link_active']]: pathname === item.href
          })}
          >
            <Link href={item.href}>
              {item.label}
            </Link>
          </div>
        );
      })}
      <Button>
        <Link href={APP_PATHS.LOGIN}>
          Вход
        </Link>
      </Button>
      <Button>
        <Link href={APP_PATHS.LOGUP}>
          Регистрация
        </Link>
      </Button>
    </div>
  );
}
import { Metadata } from "next";

export const metadata : Metadata = {
  title: 'Страница входа/выхода',
  description: 'Тестировка разных шаблонов'
}

import Link from "next/link";
import { APP_PATHS } from "../../config/paths-app";

export default function LogLayout({ children } : Readonly<{ children: React.ReactNode }>) {
  return (
    <html
    lang="en"
    >
      <body>
        {children}
        <br />
        <Link href={APP_PATHS.MAIN}>
        На главную
        </Link>
      </body>
    </html>
  );
}
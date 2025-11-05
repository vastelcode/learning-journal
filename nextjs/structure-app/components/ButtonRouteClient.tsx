'use client';

import { useRouter } from "next/navigation";


export const ButtonRoute = () => {
  const router = useRouter();

  return (
    <button 
    className="bg-red-300 text-white py-3 px-3 rounded-2xl font-bold"
    onClick={() => router.push('/blog')}
    >
    Вы можете программно менять путь через хуки
  </button>
  );
}
'use client';

import { useState } from "react";

export default function Contacts() {

  const [ isError, setIsError ] = useState<boolean>(false);

  if( isError ) {
    throw new Error('Искусственная ошибка для теста error.tsx');
  }
  return (
    <div className="flex flex-col gap-5 items-center">
    контакты
    <button 
    className="bg-gray-300 px-5 py-5 rounded"
    onClick={() => setIsError(true)}
    >
      Вызвать ошибку
    </button>
    </div>
  );
}
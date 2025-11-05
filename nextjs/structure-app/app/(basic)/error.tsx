'use client'; // компонент Error должны быть клиентскими

import { useEffect } from "react";

export default function Error({error, reset} : { error: Error, reset: () => void }) {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-red-400 font-bold text-2xl">Произошла ошибка: {error.message}</h2>
      <button onClick={reset}>
        Попробовать снова
      </button>
    </div>
  );
}
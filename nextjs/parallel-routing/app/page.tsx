'use client';

import { redirect } from "next/navigation";

export default function Home() {
  return (
    <div className="flex items-center flex-col">
      <h1 className="text-3xl font-bold mb-4">Home</h1>
      <button 
      className="bg-blue-700 py-2 px-2 rounded font-bold ease-in-out duration-500 cursor-pointer hover:shadow-blue-700 shadow-2xl"
      onClick={() => redirect('/dashboard')}
      >
        Go to Dashboard
      </button>
    </div>
  );
}

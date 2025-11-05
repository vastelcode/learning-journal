

export const Button = ({ children } : { children: React.ReactNode }) => {
  return (
    <button className="px-2 text-white flex justify-center items-center bg-blue-400 transition-all hover:bg-blue-700 rounded-lg">
      { children }
    </button>
  );
}
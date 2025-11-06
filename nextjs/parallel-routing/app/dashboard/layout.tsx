let userRole: 'user' | 'admin' = 'user';


export default function DashboardLayout({ user, admin, children } : Record<string, React.ReactNode>) {
  return (
    <div className="flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <div className="mb-5">
        {children}
      </div>
      {userRole === 'admin' ? admin : user}
    </div>
  );
}
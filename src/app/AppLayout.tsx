import { NavLink, Outlet } from 'react-router-dom';
import { Home, Library, PlusSquare } from 'lucide-react';

const appNavItems = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'Library', path: '/library', icon: Library },
  { name: 'New Novel', path: '/new', icon: PlusSquare },
];

export function AppLayout() {
  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden font-sans">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-slate-200 bg-white">
        <div className="p-6">
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">Novel AI Studio</h1>
        </div>
        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          {appNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-100 text-slate-900'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </NavLink>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 relative flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden h-14 border-b border-slate-200 bg-white flex items-center px-4 shrink-0">
          <h1 className="text-lg font-semibold tracking-tight text-slate-900">Novel AI Studio</h1>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-4xl mx-auto w-full">
            <Outlet />
          </div>
        </div>

        {/* Mobile Bottom Navigation */}
        <nav className="md:hidden border-t border-slate-200 bg-white shrink-0 pb-safe">
          <div className="flex items-center justify-around h-16 px-2">
            {appNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex flex-col items-center justify-center w-full h-full space-y-1 ${
                      isActive ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'
                    }`
                  }
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[10px] font-medium">{item.name}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>
      </main>
    </div>
  );
}

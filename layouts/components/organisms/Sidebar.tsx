
import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Home, Settings, LogOut } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { label: 'Rooms', path: '/rooms', icon: <Home size={20} /> },
  ];

  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-slate-900 text-slate-400 flex flex-col z-50">
      <div className="p-8">
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          RentFlow <span className="text-blue-500">Pro</span>
        </h1>
      </div>

      <nav className="flex-1 px-4 py-4 flex flex-col gap-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium
              ${isActive 
                ? 'bg-slate-800 text-white shadow-inner' 
                : 'hover:bg-slate-800/50 hover:text-slate-200'}
            `}
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 mt-auto border-t border-slate-800">
        <button className="flex items-center gap-3 px-4 py-3 w-full hover:bg-slate-800 hover:text-white rounded-xl transition-all font-medium">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
};

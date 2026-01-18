
import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '@/layouts/components/organisms/Sidebar';

export const DashboardLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar - Desktop */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto p-6 md:p-10">
          <Outlet />
        </div>
      </main>

      {/* Mobile Nav Placeholder - could be added if needed */}
    </div>
  );
};

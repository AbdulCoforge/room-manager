
import React from 'react';

export const RoomsPage: React.FC = () => {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-3xl font-bold text-slate-900">Room Management</h1>
        <p className="text-slate-500 mt-1">Detailed view of all inventory and availability.</p>
      </header>
      
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 flex flex-col items-center justify-center text-center">
        <div className="bg-slate-50 p-6 rounded-full mb-4">
          <svg className="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-800">Room Details View</h3>
        <p className="text-slate-500 max-w-md mx-auto mt-2">
          This page will show a full grid or table of rooms with their specific tenant history and maintenance status.
        </p>
      </div>
    </div>
  );
};

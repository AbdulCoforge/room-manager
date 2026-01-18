
import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  trend?: string;
  color?: string;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, trend, color = 'text-slate-900' }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
      <div className="flex items-baseline gap-2">
        <h3 className={`text-3xl font-bold ${color}`}>{value}</h3>
        {trend && <span className="text-xs font-semibold text-emerald-500">{trend}</span>}
      </div>
    </div>
  );
};

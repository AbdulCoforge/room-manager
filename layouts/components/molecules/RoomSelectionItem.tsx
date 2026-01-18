
import React from 'react';
import { RoomStatus } from '@/types';

interface RoomSelectionItemProps {
  number: string;
  status: RoomStatus;
  isSelected?: boolean;
  onClick?: () => void;
}

export const RoomSelectionItem: React.FC<RoomSelectionItemProps> = ({ 
  number, 
  status, 
  isSelected, 
  onClick 
}) => {
  const isActive = isSelected;
  const isOccupied = status === RoomStatus.OCCUPIED;

  return (
    <button 
      onClick={onClick}
      className={`
        flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all min-w-[100px]
        ${isActive 
          ? 'bg-blue-600 border-blue-600 shadow-lg shadow-blue-500/20' 
          : 'bg-white border-slate-100 hover:border-slate-300'}
      `}
    >
      <span className={`text-xl font-bold ${isActive ? 'text-white' : 'text-slate-800'}`}>
        {number}
      </span>
      <span className={`text-[10px] uppercase font-bold mt-1 ${isActive ? 'text-blue-100' : 'text-slate-400'}`}>
        {status}
      </span>
    </button>
  );
};

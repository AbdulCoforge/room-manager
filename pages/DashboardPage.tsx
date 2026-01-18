
import React, { useState } from 'react';
import { StatCard } from '@/layouts/components/molecules/StatCard';
import { RoomSelectionItem } from '@/layouts//components/molecules/RoomSelectionItem';
import { BillingFormSection } from '@/layouts//components/organisms/BillingFormSection';
import { BillCalculationCard } from '@/layouts//components/organisms/BillCalculationCard';
import { RoomStatus } from '@/types';

export const DashboardPage: React.FC = () => {
  const [selectedRoomId, setSelectedRoomId] = useState('101');

  const stats = [
    { label: 'Total Revenue', value: '$42,500', trend: '+12.5%' },
    { label: 'Occupancy Rate', value: '94%', trend: '+2%' },
    { label: 'Pending Requests', value: '12', color: 'text-rose-500' }
  ];

  const rooms = [
    { id: '101', number: '101', status: RoomStatus.OCCUPIED },
    { id: '102', number: '102', status: RoomStatus.VACANT },
    { id: '103', number: '103', status: RoomStatus.OCCUPIED },
    { id: '104', number: '104', status: RoomStatus.VACANT },
  ];

  return (
    <div className="flex flex-col gap-10">
      {/* Header Section */}
      <header className="text-center md:text-left">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Admin Overview</h1>
        <p className="text-slate-500 mt-2 text-lg">Manage your properties and tenant billing seamlessly.</p>
      </header>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      {/* Room Selection */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-800">Select a Room</h2>
        <div className="flex flex-wrap gap-4">
          {rooms.map((room) => (
            <RoomSelectionItem
              key={room.id}
              number={room.number}
              status={room.status}
              isSelected={selectedRoomId === room.id}
              onClick={() => setSelectedRoomId(room.id)}
            />
          ))}
        </div>
      </section>

      {/* Billing Area */}
      <section className="flex flex-col lg:flex-row gap-8">
        <BillingFormSection roomNumber={selectedRoomId} />
        <BillCalculationCard />
      </section>
    </div>
  );
};

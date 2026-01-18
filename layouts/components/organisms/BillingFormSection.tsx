
import React from 'react';
import { Input } from '../atoms/Input';

interface BillingFormSectionProps {
  roomNumber: string;
}

export const BillingFormSection: React.FC<BillingFormSectionProps> = ({ roomNumber }) => {
  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm flex-1">
      <h2 className="text-xl font-bold text-slate-800 mb-8 tracking-tight">
        Monthly Billing - Room {roomNumber}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
        <Input 
          label="Billing Month" 
          defaultValue="October 2023" 
          className="border-blue-200 ring-2 ring-blue-500/5"
        />
        <Input 
          label="Tenant Move-in Date" 
          defaultValue="01 Jan 2023" 
        />
        <Input 
          label="Monthly Rent ($)" 
          type="number" 
          defaultValue="1200.00" 
        />
        <Input 
          label="Advance Paid ($)" 
          type="number" 
          defaultValue="2400.00" 
        />
        <Input 
          label="Meter Units (Current)" 
          type="number" 
          defaultValue="450" 
        />
        <Input 
          label="Rate per Unit ($)" 
          type="number" 
          defaultValue="0.15" 
        />
      </div>
    </div>
  );
};


import React from 'react';
import { Button } from '../atoms/Button';

export const BillCalculationCard: React.FC = () => {
  return (
    <div className="bg-slate-900 text-slate-400 p-8 rounded-2xl shadow-xl w-full lg:w-96 flex flex-col gap-6">
      <h3 className="text-white text-lg font-bold">Bill Calculation</h3>
      
      <div className="space-y-4">
        <div className="flex justify-between items-center text-sm">
          <span>Base Rent</span>
          <span className="text-white font-semibold">$1,200.00</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span>Electricity (450u)</span>
          <span className="text-white font-semibold">$67.50</span>
        </div>
      </div>

      <div className="border-t border-slate-800 pt-6">
        <div className="flex justify-between items-end mb-8">
          <span className="text-white font-bold text-lg">Total to Pay</span>
          <span className="text-blue-500 font-bold text-2xl tracking-tight">$1,267.50</span>
        </div>

        <Button fullWidth>
          Generate Invoice
        </Button>
      </div>
    </div>
  );
};

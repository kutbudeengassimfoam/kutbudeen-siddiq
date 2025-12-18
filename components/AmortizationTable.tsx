
import React, { useState } from 'react';
import { AmortizationRow } from '../types';
import { formatCurrency } from '../utils/finance';

interface AmortizationTableProps {
  schedule: AmortizationRow[];
}

export const AmortizationTable: React.FC<AmortizationTableProps> = ({ schedule }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!schedule.length) return null;

  const displayData = isExpanded ? schedule : schedule.slice(0, 6);

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden mt-8">
      <div className="p-6 border-b border-slate-100">
        <h3 className="font-bold text-slate-800 text-lg">Amortization Schedule</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-widest">
            <tr>
              <th className="px-6 py-4">Month</th>
              <th className="px-6 py-4">Principal</th>
              <th className="px-6 py-4">Interest</th>
              <th className="px-6 py-4">Balance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {displayData.map((row) => (
              <tr key={row.month} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-700">{row.month}</td>
                <td className="px-6 py-4 text-slate-600">{formatCurrency(row.principal)}</td>
                <td className="px-6 py-4 text-slate-600">{formatCurrency(row.interest)}</td>
                <td className="px-6 py-4 font-semibold text-indigo-600">{formatCurrency(row.remainingBalance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 text-center bg-slate-50 border-t border-slate-100">
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-indigo-600 font-bold text-sm hover:text-indigo-800 transition-colors"
        >
          {isExpanded ? 'Show Less' : `View Full Schedule (${schedule.length} months)`}
        </button>
      </div>
    </div>
  );
};

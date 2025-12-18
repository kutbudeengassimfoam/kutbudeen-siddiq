
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { EMIResult, ChartData } from '../types';
import { formatCurrency } from '../utils/finance';

interface ResultCardProps {
  result: EMIResult;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  const data: ChartData[] = [
    { name: 'Principal Amount', value: result.principalAmount, color: '#4f46e5' },
    { name: 'Total Interest', value: result.totalInterest, color: '#f97316' },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100 h-full">
      <div className="text-center mb-8">
        <h3 className="text-slate-500 text-sm font-medium uppercase tracking-widest mb-1">Monthly EMI</h3>
        <p className="text-5xl font-black text-indigo-600">{formatCurrency(result.monthlyEmi)}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
          <p className="text-xs text-slate-500 font-medium mb-1">Total Interest Payable</p>
          <p className="text-xl font-bold text-slate-800">{formatCurrency(result.totalInterest)}</p>
        </div>
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
          <p className="text-xs text-slate-500 font-medium mb-1">Total Amount</p>
          <p className="text-xl font-bold text-slate-800">{formatCurrency(result.totalPayment)}</p>
        </div>
      </div>

      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value: number) => formatCurrency(value)}
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
            />
            <Legend verticalAlign="bottom" height={36}/>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};


import React, { useState, useMemo } from 'react';
import { LoanDetails } from './types';
import { calculateEMI } from './utils/finance';
import { InputSection } from './components/InputSection';
import { ResultCard } from './components/ResultCard';
import { AmortizationTable } from './components/AmortizationTable';
import { AIAssistant } from './components/AIAssistant';

const App: React.FC = () => {
  const [details, setDetails] = useState<LoanDetails>({
    carPrice: 45000,
    downPayment: 9000,
    interestRate: 6.5,
    tenureMonths: 60
  });

  const result = useMemo(() => calculateEMI(details), [details]);

  const updateDetail = (key: keyof LoanDetails, value: number) => {
    setDetails(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-6 mb-8 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m.5-1H11m0-5h1m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            </div>
            <h1 className="text-xl font-black text-slate-800 tracking-tight">AutoFinance Pro</h1>
          </div>
          <nav className="hidden md:flex space-x-8 text-sm font-semibold text-slate-500">
            <a href="#" className="text-indigo-600">Calculator</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Car Comparison</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Loan Tips</a>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Inputs Column */}
          <div className="lg:col-span-4 bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
            <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
              Loan Configuration
            </h2>
            
            <InputSection
              label="Vehicle Price"
              value={details.carPrice}
              min={1000}
              max={500000}
              step={500}
              prefix="$"
              onChange={(val) => updateDetail('carPrice', val)}
            />

            <InputSection
              label="Down Payment"
              value={details.downPayment}
              min={0}
              max={details.carPrice}
              step={500}
              prefix="$"
              onChange={(val) => updateDetail('downPayment', val)}
            />

            <InputSection
              label="Interest Rate"
              value={details.interestRate}
              min={0.1}
              max={25}
              step={0.1}
              suffix="%"
              onChange={(val) => updateDetail('interestRate', val)}
            />

            <InputSection
              label="Tenure (Months)"
              value={details.tenureMonths}
              min={6}
              max={96}
              step={6}
              suffix=" mo"
              onChange={(val) => updateDetail('tenureMonths', val)}
            />

            <div className="mt-8 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
              <p className="text-xs text-indigo-700 font-medium leading-relaxed">
                Tip: Higher down payment and shorter tenure significantly reduce your total interest paid.
              </p>
            </div>
          </div>

          {/* Visualization Column */}
          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ResultCard result={result} />
              <AIAssistant details={details} result={result} />
            </div>

            <AmortizationTable schedule={result.amortizationSchedule} />
          </div>

        </div>
      </main>

      <footer className="mt-20 py-10 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm">
            © 2024 AutoFinance Pro. For illustrative purposes only. Consult a financial expert before making decisions.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;

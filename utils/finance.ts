
import { LoanDetails, EMIResult, AmortizationRow } from '../types';

export const calculateEMI = (details: LoanDetails): EMIResult => {
  const principal = details.carPrice - details.downPayment;
  const monthlyRate = details.interestRate / 12 / 100;
  const n = details.tenureMonths;

  if (monthlyRate === 0) {
    const emi = principal / n;
    return {
      monthlyEmi: emi,
      totalInterest: 0,
      totalPayment: principal,
      principalAmount: principal,
      amortizationSchedule: []
    };
  }

  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
  const totalPayment = emi * n;
  const totalInterest = totalPayment - principal;

  const schedule: AmortizationRow[] = [];
  let remainingBalance = principal;

  for (let i = 1; i <= n; i++) {
    const interest = remainingBalance * monthlyRate;
    const principalPaid = emi - interest;
    remainingBalance -= principalPaid;

    schedule.push({
      month: i,
      emi,
      principal: principalPaid,
      interest,
      remainingBalance: Math.max(0, remainingBalance)
    });
  }

  return {
    monthlyEmi: emi,
    totalInterest,
    totalPayment,
    principalAmount: principal,
    amortizationSchedule: schedule
  };
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(amount);
};

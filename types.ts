
export interface LoanDetails {
  carPrice: number;
  downPayment: number;
  interestRate: number;
  tenureMonths: number;
}

export interface EMIResult {
  monthlyEmi: number;
  totalInterest: number;
  totalPayment: number;
  principalAmount: number;
  amortizationSchedule: AmortizationRow[];
}

export interface AmortizationRow {
  month: number;
  emi: number;
  principal: number;
  interest: number;
  remainingBalance: number;
}

export interface ChartData {
  name: string;
  value: number;
  color: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

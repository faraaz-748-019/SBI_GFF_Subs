import { CustomerData } from './types';

export function signalAgent(customer: CustomerData): string | null {
  // Simple rule-based detection
  const salaryCredits = customer.transactions
    .filter(t => t.type === 'salary_credit')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (salaryCredits.length >= 2) {
    const recent = salaryCredits[0].amount;
    const previous = salaryCredits[1].amount;
    if (recent > previous * 1.2) {
      return 'salary_hike_>20%';
    }
  }

  const hasHomePurchase = customer.transactions.some(t => t.merchant === 'Real Estate Builder');
  if (hasHomePurchase) {
    return 'home_purchase';
  }

  const hasMaternityHospital = customer.transactions.some(t => t.merchant === 'Maternity Hospital');
  if (hasMaternityHospital) {
    return 'childbirth';
  }

  return null;
}

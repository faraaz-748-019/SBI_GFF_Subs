import { CustomerData, Playbook } from './types';

export function guardrailAgent(customer: CustomerData, playbook: Playbook): { status: 'approved' | 'blocked'; reason: string } {
  // Check 1: DPDP Consent
  if (!customer.consentGiven) {
    return {
      status: 'blocked',
      reason: 'DPDP Check Failed: Customer has not provided explicit consent for proactive marketing communication.'
    };
  }

  // Check 2: RBI Suitability Norms (e.g., Risk profile matching)
  if (playbook.targetProduct.includes('Wealth Management') || playbook.targetProduct.includes('Mutual Fund')) {
    if (customer.riskProfile === 'low') {
      return {
        status: 'blocked',
        reason: 'RBI Suitability Check Failed: Product risk profile (High) exceeds customer declared risk appetite (Low).'
      };
    }
  }

  return {
    status: 'approved',
    reason: 'Passed DPDP consent check and RBI product suitability norms.'
  };
}

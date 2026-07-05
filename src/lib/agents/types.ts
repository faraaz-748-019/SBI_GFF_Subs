export interface CustomerData {
  id: string;
  name: string;
  age: number;
  income: number;
  riskProfile: 'low' | 'medium' | 'high';
  consentGiven: boolean;
  transactions: { type: string; amount: number; merchant?: string; date: string }[];
}

export interface Playbook {
  id: number;
  triggerCondition: string;
  targetProduct: string;
  channel: string;
  messageTemplate: string;
  isActive: boolean;
}

export interface AgentContext {
  eventId: number;
  customer: CustomerData;
  detectedSignal?: string;
  selectedPlaybook?: Playbook;
  proposedMessage?: string;
  guardrailDecision?: { status: 'approved' | 'blocked'; reason: string };
}

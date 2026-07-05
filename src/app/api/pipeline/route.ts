import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { 
  CustomerData, 
  signalAgent, 
  orchestratorAgent, 
  conversationalAgent, 
  guardrailAgent 
} from '@/lib/agents';

// Helper to delay for realistic simulation
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function POST(req: Request) {
  try {
    const { scenario } = await req.json();

    // 1. Create Mock Customer based on scenario
    let customer: CustomerData;
    
    if (scenario === 'hike_approved') {
      customer = {
        id: 'CUST_101',
        name: 'Rahul Sharma',
        age: 28,
        income: 1200000,
        riskProfile: 'medium',
        consentGiven: true,
        transactions: [
          { type: 'salary_credit', amount: 80000, date: '2026-05-01' },
          { type: 'salary_credit', amount: 105000, date: '2026-06-01' }, // >20% hike
        ]
      };
    } else if (scenario === 'hike_blocked_consent') {
      customer = {
        id: 'CUST_102',
        name: 'Priya Patel',
        age: 32,
        income: 1500000,
        riskProfile: 'medium',
        consentGiven: false, // Will fail DPDP check
        transactions: [
          { type: 'salary_credit', amount: 90000, date: '2026-05-01' },
          { type: 'salary_credit', amount: 120000, date: '2026-06-01' },
        ]
      };
    } else if (scenario === 'custom_childbirth') {
      customer = {
        id: 'CUST_103',
        name: 'Anita Desai',
        age: 29,
        income: 800000,
        riskProfile: 'medium',
        consentGiven: true,
        transactions: [
          { type: 'payment', amount: 45000, merchant: 'Maternity Hospital', date: '2026-07-01' }
        ]
      };
    } else {
      return NextResponse.json({ error: 'Unknown scenario' }, { status: 400 });
    }

    // Insert an Event Record
    const insertEvent = db.prepare(`INSERT INTO events (customerId, eventType, description) VALUES (?, ?, ?)`);
    const eventResult = insertEvent.run(customer.id, 'Data Ingestion', 'New batch of transaction data ingested');
    const eventId = eventResult.lastInsertRowid as number;

    const traces = [];

    // --- AGENT 1: SIGNAL AGENT ---
    const signal = signalAgent(customer);
    const signalDecision = signal ? `Detected: ${signal}` : 'No signal detected';
    db.prepare(`INSERT INTO agent_traces (eventId, agentName, decision, reason) VALUES (?, ?, ?, ?)`).run(eventId, 'Signal Agent', signalDecision, 'Analyzed recent transaction patterns');
    traces.push({ agent: 'Signal Agent', decision: signalDecision, status: signal ? 'success' : 'skipped' });

    if (!signal) return NextResponse.json({ traces, customer, finalResult: null });

    // --- AGENT 2: ORCHESTRATOR AGENT ---
    const playbook = orchestratorAgent(signal);
    const orchDecision = playbook ? `Selected Playbook #${playbook.id}` : 'No active playbook found';
    db.prepare(`INSERT INTO agent_traces (eventId, agentName, decision, reason) VALUES (?, ?, ?, ?)`).run(eventId, 'Orchestrator Agent', orchDecision, playbook ? `Matched signal '${signal}' to target product: ${playbook.targetProduct}` : '');
    traces.push({ agent: 'Orchestrator Agent', decision: orchDecision, status: playbook ? 'success' : 'failed' });

    if (!playbook) return NextResponse.json({ traces, customer, finalResult: null });

    // --- AGENT 3: CONVERSATIONAL AGENT ---
    const message = await conversationalAgent(customer, playbook, 'English');
    db.prepare(`INSERT INTO agent_traces (eventId, agentName, decision, reason) VALUES (?, ?, ?, ?)`).run(eventId, 'Conversational Agent', 'Generated Nudge', 'Drafted proactive message using template and customer context');
    traces.push({ agent: 'Conversational Agent', decision: 'Generated Nudge', status: 'success', data: message });

    // --- AGENT 4: GUARDRAIL AGENT ---
    const guardrail = guardrailAgent(customer, playbook);
    db.prepare(`INSERT INTO agent_traces (eventId, agentName, decision, reason) VALUES (?, ?, ?, ?)`).run(eventId, 'Guardrail Agent', guardrail.status === 'approved' ? 'Approved' : 'Blocked', guardrail.reason);
    traces.push({ agent: 'Guardrail Agent', decision: guardrail.status === 'approved' ? 'Approved' : 'Blocked', reason: guardrail.reason, status: guardrail.status === 'approved' ? 'success' : 'blocked' });

    // Final Delivery
    let finalResult = null;
    if (guardrail.status === 'approved') {
      finalResult = {
        message,
        channel: playbook.channel,
        product: playbook.targetProduct,
        eventId
      };
      db.prepare(`UPDATE events SET status = 'delivered' WHERE id = ?`).run(eventId);
    } else {
      db.prepare(`UPDATE events SET status = 'blocked' WHERE id = ?`).run(eventId);
    }

    return NextResponse.json({ traces, customer, finalResult, eventId });

  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

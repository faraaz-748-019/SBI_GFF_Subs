import db from '../db';
import { Playbook } from './types';

export function orchestratorAgent(signal: string): Playbook | null {
  try {
    const stmt = db.prepare('SELECT * FROM playbooks WHERE triggerCondition = ? AND isActive = 1');
    const playbook = stmt.get(signal) as Playbook | undefined;
    return playbook || null;
  } catch (err) {
    console.error('Orchestrator error:', err);
    return null;
  }
}

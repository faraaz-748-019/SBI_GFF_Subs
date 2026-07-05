import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
  try {
    const traces = db.prepare('SELECT * FROM agent_traces ORDER BY eventId DESC, id ASC LIMIT 50').all();
    return NextResponse.json(traces);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

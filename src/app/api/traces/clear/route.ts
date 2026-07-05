import { NextResponse } from 'next/server';
import db from '../../../../lib/db';

export async function DELETE() {
  try {
    db.prepare('DELETE FROM agent_traces').run();
    db.prepare('DELETE FROM events').run();
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

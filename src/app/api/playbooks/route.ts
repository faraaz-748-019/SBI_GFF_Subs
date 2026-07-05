import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
  try {
    const playbooks = db.prepare('SELECT * FROM playbooks').all();
    return NextResponse.json(playbooks);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { triggerCondition, targetProduct, channel, messageTemplate } = await req.json();
    const insert = db.prepare('INSERT INTO playbooks (triggerCondition, targetProduct, channel, messageTemplate) VALUES (?, ?, ?, ?)');
    const info = insert.run(triggerCondition, targetProduct, channel, messageTemplate);
    return NextResponse.json({ id: info.lastInsertRowid });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

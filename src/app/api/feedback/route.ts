import { NextResponse } from 'next/server';
import { feedbackAgent } from '@/lib/agents';

export async function POST(req: Request) {
  try {
    const { eventId, action } = await req.json();
    const newScore = feedbackAgent(eventId, action);
    return NextResponse.json({ success: true, newScore });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

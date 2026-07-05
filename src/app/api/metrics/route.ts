import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
  try {
    const metrics = db.prepare('SELECT * FROM metrics ORDER BY timestamp ASC').all();
    
    // Group by type
    const grouped = metrics.reduce((acc: any, curr: any) => {
      if (!acc[curr.type]) acc[curr.type] = [];
      acc[curr.type].push(curr);
      return acc;
    }, {});

    return NextResponse.json(grouped);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

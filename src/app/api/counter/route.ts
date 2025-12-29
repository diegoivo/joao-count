import { sql } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const result = await sql`SELECT count FROM counter WHERE id = 1`;
    return NextResponse.json({ count: result[0]?.count ?? 0 });
  } catch (error) {
    console.error('Error fetching counter:', error);
    return NextResponse.json({ error: 'Failed to fetch counter' }, { status: 500 });
  }
}

export async function POST() {
  try {
    const result = await sql`
      UPDATE counter
      SET count = count + 1
      WHERE id = 1
      RETURNING count
    `;
    return NextResponse.json({ count: result[0].count });
  } catch (error) {
    console.error('Error incrementing counter:', error);
    return NextResponse.json({ error: 'Failed to increment counter' }, { status: 500 });
  }
}

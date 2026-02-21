import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    success: true,
    status: 'operational',
    timestamp: new Date().toISOString(),
    message: 'FieldToFork API is running',
  });
}

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import Event from '@/models/Event';
import { dummyEvents } from '@/lib/dummyData';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const events = await Event.find().sort({ date: -1 }).lean();
    return NextResponse.json({ events }, { status: 200 });
  } catch (error: any) {
    console.error('Events GET fallback:', error);
    return NextResponse.json({ events: dummyEvents, warning: 'Database unavailable, returning dummy events.' }, { status: 200 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const body = await request.json();
    const event = await Event.create(body);

    return NextResponse.json({ success: true, event }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


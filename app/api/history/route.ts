import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import History from '@/models/History';
import { dummyHistory } from '@/lib/dummyData';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const history = await History.find().sort({ year: 1 }).lean();
    return NextResponse.json({ history }, { status: 200 });
  } catch (error: any) {
    console.error('History GET fallback:', error);
    return NextResponse.json({ history: dummyHistory, warning: 'Database unavailable, returning dummy timeline.' }, { status: 200 });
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
    const history = await History.create(body);

    return NextResponse.json({ success: true, history }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


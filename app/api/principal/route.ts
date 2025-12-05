import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import Principal from '@/models/Principal';
import { dummyPrincipals } from '@/lib/dummyData';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const principal = await Principal.findOne({ isCurrent: true }).lean();
    return NextResponse.json({ principal }, { status: 200 });
  } catch (error: any) {
    console.error('Principal GET fallback:', error);
    return NextResponse.json(
      { principal: dummyPrincipals.find((p) => p.isCurrent) ?? null, warning: 'Database unavailable, returning dummy principal.' },
      { status: 200 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    // Set previous principal to not current
    await Principal.updateMany({ isCurrent: true }, { isCurrent: false });

    const body = await request.json();
    const principal = await Principal.create({ ...body, isCurrent: true });

    return NextResponse.json({ success: true, principal }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const body = await request.json();
    const principal = await Principal.findOneAndUpdate({ isCurrent: true }, body, { new: true });

    if (!principal) {
      return NextResponse.json({ error: 'Principal not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, principal }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


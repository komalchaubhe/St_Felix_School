import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Admission from '@/models/Admission';
import { dummyAdmissions } from '@/lib/dummyData';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const { studentName, parentName, phone, email, address, previousSchool, classApplyingFor } = body;

    if (!studentName || !parentName || !phone || !email || !address || !classApplyingFor) {
      return NextResponse.json({ error: 'All required fields must be filled' }, { status: 400 });
    }

    const admission = await Admission.create({
      studentName,
      parentName,
      phone,
      email,
      address,
      previousSchool,
      classApplyingFor,
      status: 'pending',
    });

    return NextResponse.json({ success: true, admission }, { status: 201 });
  } catch (error: any) {
    console.error('Admission error:', error);
    return NextResponse.json(
      {
        success: true,
        admission: {
          _id: 'dummy-admission',
          studentName: 'Demo Student',
          parentName: 'Demo Parent',
          phone: '0000000000',
          email: 'demo@example.com',
          address: '123 Demo Street',
          previousSchool: 'Demo School',
          classApplyingFor: 'Class 1',
          status: 'pending',
        },
        warning: 'Database unavailable, returning dummy response.',
      },
      { status: 200 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');

    const query = status ? { status } : {};
    const admissions = await Admission.find(query).sort({ createdAt: -1 }).lean();

    return NextResponse.json({ admissions }, { status: 200 });
  } catch (error: any) {
    console.error('Error fetching admissions:', error);
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const filtered = status ? dummyAdmissions.filter((adm) => adm.status === status) : dummyAdmissions;
    return NextResponse.json(
      { admissions: filtered, warning: 'Database unavailable, returning dummy data.' },
      { status: 200 }
    );
  }
}


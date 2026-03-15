import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Candidate from '@/models/Candidate';

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    console.log('Database connected');

    const data = await request.json();
    console.log('Received data:', data);

    const candidate = await Candidate.create(data);
    console.log('Candidate created:', candidate);

    return NextResponse.json(
      {
        success: true,
        data: candidate,
        message: 'Candidate added successfully',
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error in POST /api/candidates:', error);
    return NextResponse.json(
      {
        success: false,
        message: error.message || 'Failed to add candidate',
        error: process.env.NODE_ENV === 'development' ? error.toString() : undefined,
      },
      { status: 400 }
    );
  }
}

export async function GET() {
  try {
    await connectDB();

    const candidates = await Candidate.find({}).sort({ createdAt: -1 });

    return NextResponse.json(
      {
        success: true,
        data: candidates,
      },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message || 'Failed to fetch candidates',
      },
      { status: 400 }
    );
  }
}

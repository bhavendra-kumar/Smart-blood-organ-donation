import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import { getUserFromToken } from '@/lib/auth';
import User from '@/models/User';

export async function PUT(req: Request) {
  try {
    const decoded = await getUserFromToken();
    if (!decoded) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { isAvailableForEmergency, isOnVacation } = body;

    await connectToDatabase();

    const user = await User.findById(decoded.id);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    if (typeof isAvailableForEmergency === 'boolean') {
      user.isAvailableForEmergency = isAvailableForEmergency;
    }
    if (typeof isOnVacation === 'boolean') {
      user.isOnVacation = isOnVacation;
    }

    await user.save();

    return NextResponse.json({
      message: 'Availability updated',
      isAvailableForEmergency: user.isAvailableForEmergency,
      isOnVacation: user.isOnVacation
    });

  } catch (error) {
    console.error('Availability Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

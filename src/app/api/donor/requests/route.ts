import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import { getUserFromToken } from '@/lib/auth';
import EmergencyRequest from '@/models/EmergencyRequest';
import User from '@/models/User';

export async function GET() {
  try {
    const decoded = await getUserFromToken();
    if (!decoded) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectToDatabase();

    const user = await User.findById(decoded.id);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const query: Record<string, string> = { status: 'open' };
    if (user.bloodGroup) {
        query.bloodGroup = user.bloodGroup;
    }

    const requests = await EmergencyRequest.find(query).sort({ createdAt: -1 });

    return NextResponse.json({
      requests
    });

  } catch (error: unknown) {
    console.error('Requests Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

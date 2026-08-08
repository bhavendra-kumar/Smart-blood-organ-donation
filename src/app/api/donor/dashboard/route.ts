import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import { getUserFromToken } from '@/lib/auth';
import User from '@/models/User';
import DonationRecord from '@/models/DonationRecord';
import Activity from '@/models/Activity';
import EmergencyRequest from '@/models/EmergencyRequest';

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

    // 1. Stats
    const donations = await DonationRecord.find({ donorId: user._id, status: 'completed' });
    const totalBloodDonations = donations.filter(d => d.type === 'blood').length;
    const registeredOrgans = donations.filter(d => d.type === 'organ').length;
    // Mock logic for lives impacted (e.g. 1 blood donation = 3 lives)
    const livesImpacted = totalBloodDonations * 3;
    // Mock logic for emergency matches
    const emergencyMatches = await EmergencyRequest.countDocuments({ status: 'fulfilled', hospitalId: { $exists: true } }); // simplistic

    // 2. Recent Activity
    const recentActivity = await Activity.find({ userId: user._id })
      .sort({ createdAt: -1 })
      .limit(5);

    // 3. Nearby Requests
    // Assuming user has coordinates, otherwise just fetch open requests for their blood group
    const query: Record<string, string> = { status: 'open' };
    
    // Filter by blood group if specified
    if (user.bloodGroup) {
        query.bloodGroup = user.bloodGroup;
    }

    const nearbyRequests = await EmergencyRequest.find(query)
      .sort({ createdAt: -1 })
      .limit(2);

    return NextResponse.json({
      user: {
        name: user.name,
        bloodGroup: user.bloodGroup || 'Not Specified',
        donationInterest: user.donationInterest,
        isAvailableForEmergency: user.isAvailableForEmergency,
        isOnVacation: user.isOnVacation,
      },
      stats: {
        totalBloodDonations,
        livesImpacted,
        emergencyMatches,
        registeredOrgans
      },
      recentActivity,
      nearbyRequests
    });

  } catch (error: unknown) {
    console.error('Dashboard Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

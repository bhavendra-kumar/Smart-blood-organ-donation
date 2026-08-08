'use client';

import { motion } from 'framer-motion';
import { Droplet, Heart, ShieldPlus, Users, Activity, Loader2, User } from 'lucide-react';
import { StatCard } from '@/components/donor-panel/dashboard/StatCard';
import { AvailabilityCard } from '@/components/donor-panel/dashboard/AvailabilityCard';
import { EmergencyRequestCard } from '@/components/donor-panel/dashboard/EmergencyRequestCard';
import { useQuery } from '@tanstack/react-query';

interface ActivityItem {
  type: string;
  title: string;
  description: string;
  createdAt: string;
}

interface RequestItem {
  _id: string;
  hospitalName: string;
  patientType: string;
  bloodGroup: string;
  unitsNeeded: number;
  urgency: 'critical' | 'high' | 'medium';
}

export default function DonorDashboardHome() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['donorDashboard'],
    queryFn: async () => {
      const res = await fetch('/api/donor/dashboard');
      if (!res.ok) throw new Error('Failed to fetch dashboard data');
      return res.json();
    },
    refetchInterval: 10000, // Poll every 10 seconds for real-time requests
  });

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-red-600" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="text-center text-red-500 py-10">
        Failed to load dashboard. Please try again.
      </div>
    );
  }

  const { user, stats, recentActivity, nearbyRequests } = data;

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl p-8 border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] relative overflow-hidden"
      >
        <div className="absolute right-0 top-0 w-1/2 h-full bg-linear-to-l from-red-50 to-transparent pointer-events-none" />
        <div className="absolute right-10 top-10 opacity-10">
          <Activity className="w-48 h-48 text-red-500" />
        </div>
        
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
            Good Evening, {user.name.split(' ')[0]} <span className="inline-block origin-[70%_70%] animate-[wave_2s_infinite]">👋</span>
          </h1>
          <p className="text-lg text-gray-500 mb-8 font-medium">Thank you for helping save lives.</p>
          
          <div className="flex flex-wrap gap-4">
            <div className="bg-red-50 border border-red-100 rounded-2xl p-4 pr-12">
              <p className="text-xs font-semibold text-red-600 uppercase tracking-wider mb-1">Blood Group</p>
              <p className="text-2xl font-black text-gray-900">{user.bloodGroup}</p>
            </div>
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 pr-12">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Donor Type</p>
              <p className="text-lg font-bold text-gray-900 flex items-center capitalize">
                {user.donationInterest === 'both' ? 'Blood & Organ' : user.donationInterest}
              </p>
            </div>
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 pr-12">
              <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wider mb-1">Status</p>
              <p className="text-lg font-bold text-gray-900">
                {user.isOnVacation ? 'On Vacation' : (user.isAvailableForEmergency ? 'Available' : 'Unavailable')}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (Stats & Timeline) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <StatCard 
              title="Total Blood Donations" 
              value={stats.totalBloodDonations.toString()} 
              icon={Droplet} 
              trend="" 
              colorClass="text-red-600"
              bgClass="bg-red-50"
              delay={0.1}
            />
            <StatCard 
              title="Lives Impacted" 
              value={stats.livesImpacted.toString()} 
              icon={Users} 
              trend="" 
              colorClass="text-blue-600"
              bgClass="bg-blue-50"
              delay={0.2}
            />
            <StatCard 
              title="Emergency Matches" 
              value={stats.emergencyMatches.toString()} 
              icon={Activity}
              colorClass="text-emerald-600"
              bgClass="bg-emerald-50"
              delay={0.3}
            />
            <StatCard 
              title="Registered Organs" 
              value={stats.registeredOrgans.toString()} 
              icon={Heart} 
              colorClass="text-purple-600"
              bgClass="bg-purple-50"
              delay={0.4}
            />
          </div>

          {/* Activity Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-xl text-gray-900">Recent Activity</h3>
              <button className="text-sm font-semibold text-red-600 hover:text-red-700">View All</button>
            </div>
            <div className="space-y-6">
              {recentActivity.length > 0 ? (
                recentActivity.map((item: ActivityItem, i: number) => {
                  const iconMap: Record<string, React.ElementType> = {
                    donation: Droplet,
                    profile: User,
                    award: ShieldPlus,
                    system: Activity
                  };
                  const colorMap: Record<string, string> = {
                    donation: 'text-red-600',
                    profile: 'text-blue-600',
                    award: 'text-purple-600',
                    system: 'text-gray-600'
                  };
                  const bgMap: Record<string, string> = {
                    donation: 'bg-red-50',
                    profile: 'bg-blue-50',
                    award: 'bg-purple-50',
                    system: 'bg-gray-50'
                  };
                  
                  const Icon = iconMap[item.type] || Activity;
                  return (
                    <div key={i} className="flex items-start space-x-4">
                      <div className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${bgMap[item.type]}`}>
                        <Icon className={`h-5 w-5 ${colorMap[item.type]}`} />
                      </div>
                      <div className="flex-1 border-b border-gray-50 pb-4">
                        <p className="font-semibold text-gray-900">{item.title}</p>
                        <p className="text-sm text-gray-500 mt-0.5">{item.description}</p>
                      </div>
                      <span className="text-xs font-medium text-gray-400">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  );
                })
              ) : (
                <p className="text-gray-500 text-sm">No recent activity found.</p>
              )}
            </div>
          </motion.div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <AvailabilityCard 
              initialAvailable={user.isAvailableForEmergency}
              initialVacation={user.isOnVacation}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-xl text-gray-900">Nearby Requests</h3>
              {nearbyRequests.length > 0 && (
                <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-0.5 rounded-full">
                  {nearbyRequests.length} New
                </span>
              )}
            </div>
            
            <div className="space-y-4">
              {nearbyRequests.length > 0 ? (
                nearbyRequests.map((req: RequestItem) => (
                  <EmergencyRequestCard 
                    key={req._id}
                    id={req._id}
                    hospitalName={req.hospitalName}
                    patientType={req.patientType}
                    bloodGroup={req.bloodGroup}
                    unitsNeeded={req.unitsNeeded}
                    distance="2.4 km" // Mocked until geospatial calc is added to API
                    urgency={req.urgency}
                    travelTime="10 min" // Mocked
                  />
                ))
              ) : (
                <p className="text-gray-500 text-sm">No emergency requests in your area.</p>
              )}
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}

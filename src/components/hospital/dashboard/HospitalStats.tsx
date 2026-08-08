'use client';

import { motion } from 'framer-motion';
import { 
  AlertTriangle, Users, CheckCircle2, 
  Droplet, Clock, Calendar
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useHospital } from '@/providers/HospitalProvider';

interface StatProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  trend?: string;
  trendUp?: boolean;
  colorClass: string;
  delay: number;
}

function StatCard({ title, value, icon: Icon, trend, trendUp, colorClass, delay }: StatProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <Card className="border-gray-100 shadow-sm hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-500">{title}</p>
              <p className="text-3xl font-bold text-gray-900">{value}</p>
            </div>
            <div className={`p-3 rounded-xl ${colorClass}`}>
              <Icon className="h-5 w-5" />
            </div>
          </div>
          {trend && (
            <div className="mt-4 flex items-center text-sm">
              <span className={`font-medium ${trendUp ? 'text-emerald-600' : 'text-red-600'}`}>
                {trend}
              </span>
              <span className="text-gray-500 ml-2">vs last week</span>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function HospitalStats() {
  const { requests, appointments } = useHospital();
  
  const activeRequestsCount = requests.filter(r => r.status === 'Active').length;
  const pendingAppointmentsCount = appointments.filter(a => a.status === 'Scheduled').length;

  const stats = [
    {
      title: 'Active Requests',
      value: activeRequestsCount,
      icon: AlertTriangle,
      trend: '+2',
      trendUp: false,
      colorClass: 'bg-amber-50 text-amber-600',
      delay: 0.1
    },
    {
      title: 'Donors Matched',
      value: 148,
      icon: Users,
      trend: '+12%',
      trendUp: true,
      colorClass: 'bg-blue-50 text-blue-600',
      delay: 0.2
    },
    {
      title: 'Successful Donations',
      value: 45,
      icon: CheckCircle2,
      trend: '+5%',
      trendUp: true,
      colorClass: 'bg-emerald-50 text-emerald-600',
      delay: 0.3
    },
    {
      title: 'Blood Units Received',
      value: 86,
      icon: Droplet,
      trend: '+18%',
      trendUp: true,
      colorClass: 'bg-red-50 text-red-600',
      delay: 0.4
    },
    {
      title: 'Avg. Response Time',
      value: '14m',
      icon: Clock,
      trend: '-2m',
      trendUp: true,
      colorClass: 'bg-purple-50 text-purple-600',
      delay: 0.5
    },
    {
      title: 'Pending Appointments',
      value: pendingAppointmentsCount,
      icon: Calendar,
      colorClass: 'bg-cyan-50 text-cyan-600',
      delay: 0.6
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {stats.map((stat, i) => (
        <StatCard key={i} {...stat} />
      ))}
    </div>
  );
}

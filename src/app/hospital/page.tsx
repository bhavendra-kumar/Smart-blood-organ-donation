import { HospitalStats } from '@/components/hospital/dashboard/HospitalStats';
import { CriticalRequests } from '@/components/hospital/dashboard/CriticalRequests';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { currentHospital } from '@/lib/mock-data';

export default function HospitalDashboardHome() {
  return (
    <div className="space-y-8 pb-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Good Morning, {currentHospital.name} 👋
          </h1>
          <p className="text-gray-500 mt-2 font-medium">
            Here&apos;s what&apos;s happening in your emergency network today.
          </p>
        </div>
        <Link href="/hospital/requests/create">
          <Button className="bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl shadow-sm shadow-red-200 h-11 px-6">
            <Plus className="w-5 h-5 mr-2" />
            Create Emergency Request
          </Button>
        </Link>
      </div>

      {/* Critical Alerts */}
      <CriticalRequests />

      {/* Stats Grid */}
      <HospitalStats />

      {/* Below stats - a placeholder for now, maybe add Recent Responses later */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* We can place Recent Responses and Activity Timeline here */}
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Clock, 
  Search, SlidersHorizontal, Activity, Star
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useHospital } from '@/providers/HospitalProvider';

export default function DonorMatchingPage() {
  const [isSimulating, setIsSimulating] = useState(false);
  const { donors } = useHospital();

  const handleSimulateMatching = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
    }, 2000);
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center">
            AI Donor Matching
            <span className="ml-3 bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              Beta
            </span>
          </h1>
          <p className="text-gray-500 mt-2 font-medium max-w-2xl">
            Donors ranked using compatibility, availability, location, and request priority. 
            <span className="text-amber-600 ml-1">Not a medical guarantee.</span>
          </p>
        </div>
        <Button 
          onClick={handleSimulateMatching}
          disabled={isSimulating}
          className="bg-gray-900 hover:bg-black text-white rounded-xl shadow-sm h-11 px-6"
        >
          {isSimulating ? (
            <span className="flex items-center">
              <Activity className="w-5 h-5 mr-2 animate-spin" />
              Scanning Area...
            </span>
          ) : (
            <span className="flex items-center">
              <Search className="w-5 h-5 mr-2" />
              Find New Matches
            </span>
          )}
        </Button>
      </div>

      {/* Filters */}
      <Card className="border-gray-100 shadow-sm bg-white">
        <CardContent className="p-4 flex flex-col md:flex-row items-center gap-4">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input 
              placeholder="Search specific donors..." 
              className="pl-9 h-11 bg-gray-50 border-gray-200 rounded-xl w-full"
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto custom-scrollbar pb-2 md:pb-0">
            <select className="h-11 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm font-semibold text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 min-w-30">
              <option>Any Blood</option>
              <option>O+ Only</option>
              <option>O- Only</option>
            </select>
            <select className="h-11 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm font-semibold text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 min-w-30">
              <option>&lt; 5 km</option>
              <option>&lt; 10 km</option>
              <option>&lt; 20 km</option>
            </select>
            <Button variant="outline" className="h-11 rounded-xl border-gray-200 shrink-0">
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {donors.map((donor, i) => (
          <motion.div
            key={donor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.1 }}
          >
            <Card className="border-gray-100 shadow-sm hover:shadow-md transition-all h-full flex flex-col overflow-hidden relative">
              {/* Score Badge */}
              <div className="absolute top-4 right-4 z-10 flex flex-col items-end">
                <div className={`flex items-center justify-center w-12 h-12 rounded-full font-black text-lg border-4 ${
                  donor.matchScore >= 95 ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                  donor.matchScore >= 85 ? 'bg-blue-50 text-blue-600 border-blue-100' :
                  'bg-amber-50 text-amber-600 border-amber-100'
                }`}>
                  {donor.matchScore}
                </div>
                <span className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Match</span>
              </div>

              <CardContent className="p-6 flex flex-col h-full">
                {/* Header */}
                <div className="flex items-start mb-6">
                  <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-bold text-lg mr-3 shrink-0">
                    {donor.name.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg leading-tight">{donor.name}</h3>
                    <div className="flex items-center mt-1">
                      <span className="bg-red-50 text-red-600 font-bold text-xs px-2 py-0.5 rounded mr-2">
                        {donor.bloodGroup}
                      </span>
                      {donor.isAvailable ? (
                        <span className="flex items-center text-xs font-semibold text-emerald-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5"></span> Available
                        </span>
                      ) : (
                        <span className="flex items-center text-xs font-semibold text-gray-500">
                          <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mr-1.5"></span> Unavailable
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Metrics */}
                <div className="space-y-3 mb-6 flex-1">
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1 text-gray-500">
                      <span>Compatibility</span>
                      <span className="text-gray-900">{donor.compatibilityScore}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${donor.compatibilityScore}%` }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1 text-gray-500">
                      <span>Distance ({donor.distanceKm} km)</span>
                      <span className="text-gray-900">{donor.distanceScore}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${donor.distanceScore}%` }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1 text-gray-500">
                      <span>Availability</span>
                      <span className="text-gray-900">{donor.availabilityScore}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: `${donor.availabilityScore}%` }}></div>
                    </div>
                  </div>
                </div>

                {/* Footer Info & Actions */}
                <div className="pt-4 border-t border-gray-50 mt-auto">
                  <div className="flex justify-between text-xs text-gray-500 mb-4">
                    <span className="flex items-center"><Clock className="w-3.5 h-3.5 mr-1" /> Last: {donor.lastDonationDaysAgo}d ago</span>
                    <span className="flex items-center"><Star className="w-3.5 h-3.5 mr-1 text-amber-400 fill-amber-400" /> {donor.responseRatePercent}% Resp</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1 border-gray-200 text-gray-700 bg-white">
                      Profile
                    </Button>
                    <Button className="flex-1 bg-red-600 hover:bg-red-700 text-white shadow-sm shadow-red-200">
                      Notify
                    </Button>
                  </div>
                </div>

              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

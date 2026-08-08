'use client';

import { motion } from 'framer-motion';
import { 
  ShieldCheck, MapPin, Clock, Star, 
  Calendar, Search
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useHospital } from '@/providers/HospitalProvider';
import Link from 'next/link';

export default function AcceptedDonorsPage() {
  const { donors } = useHospital();
  const acceptedDonors = donors.filter(d => d.status === 'Accepted');

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center">
            Accepted Donors
          </h1>
          <p className="text-gray-500 mt-2 font-medium">
            Donors who have agreed to respond to your emergency requests.
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input 
            placeholder="Search accepted donors..." 
            className="pl-9 h-11 bg-white border-gray-200 rounded-xl w-full"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {acceptedDonors.map((donor, i) => (
          <motion.div
            key={donor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.1 }}
          >
            <Card className="border-emerald-100 shadow-sm hover:shadow-md transition-all h-full bg-linear-to-br from-white to-emerald-50/20">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-lg mr-3">
                      {donor.name.split(' ').map((n: string) => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{donor.name}</h3>
                      <span className="bg-red-50 text-red-600 font-bold text-xs px-2 py-0.5 rounded">
                        {donor.bloodGroup}
                      </span>
                    </div>
                  </div>
                  <ShieldCheck className="w-6 h-6 text-emerald-500" />
                </div>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{donor.distanceKm} km away</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="w-4 h-4 mr-2 text-gray-400" />
                    <span>Responded in ~3 mins</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Star className="w-4 h-4 mr-2 text-amber-400 fill-amber-400" />
                    <span>{donor.matchScore}% Match Score</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="border-gray-200 text-gray-700 bg-white">
                    Contact
                  </Button>
                  <Link href="/hospital/appointments">
                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-200">
                      <Calendar className="w-4 h-4 mr-1.5" /> Schedule
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
        {acceptedDonors.length === 0 && (
          <div className="col-span-full text-center py-20 bg-gray-50 rounded-2xl border border-gray-100 border-dashed">
            <ShieldCheck className="w-8 h-8 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-1">No accepted donors</h3>
            <p className="text-gray-500">There are currently no donors who have accepted requests.</p>
          </div>
        )}
      </div>
    </div>
  );
}

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { AlertTriangle, Clock, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useHospital } from '@/providers/HospitalProvider';

export function CriticalRequests() {
  const { requests } = useHospital();
  const criticalRequests = requests.filter(r => r.priority === 'Critical' && r.status === 'Active');

  if (criticalRequests.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="border-red-100 shadow-sm overflow-hidden bg-linear-to-r from-red-50 to-white">
        <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
        <CardHeader className="pb-3 flex flex-row items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-red-100 rounded-full animate-pulse">
              <AlertTriangle className="h-5 w-5 text-red-600" />
            </div>
            <CardTitle className="text-lg text-red-900 flex items-center">
              Critical Emergencies
            </CardTitle>
          </div>
          <Link href="/hospital/requests">
            <Button variant="ghost" className="text-red-700 hover:text-red-800 hover:bg-red-100 text-sm h-8">
              View All
            </Button>
          </Link>
        </CardHeader>
        <CardContent className="grid gap-4">
          {criticalRequests.map((request) => (
            <div key={request.id} className="bg-white border border-red-100 rounded-xl p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center space-x-3 mb-1">
                  <span className="font-mono text-xs font-semibold text-gray-500">{request.id}</span>
                  <span className="bg-red-100 text-red-800 text-xs font-bold px-2 py-0.5 rounded-full flex items-center">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-1.5 animate-pulse"></span>
                    Critical
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 text-lg">
                  {request.bloodGroup} Blood Required ({request.unitsRequired} Units)
                </h3>
                <p className="text-gray-600 text-sm mt-1">Patient: {request.patientName} • {request.department}</p>
                <div className="flex items-center space-x-4 mt-3 text-sm">
                  <div className="flex items-center text-amber-700 font-medium">
                    <Clock className="w-4 h-4 mr-1.5" />
                    Needed by {request.requiredByTime} today
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col space-y-2 md:min-w-50">
                <div className="bg-gray-50 rounded-lg p-3 border border-gray-100 flex justify-between items-center">
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-600">{request.compatibleDonorsFound}</div>
                    <div className="text-xs text-gray-500 font-medium">Matches</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-amber-600">{request.donorsNotified}</div>
                    <div className="text-xs text-gray-500 font-medium">Notified</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-emerald-600">{request.donorsAccepted}</div>
                    <div className="text-xs text-gray-500 font-medium">Accepted</div>
                  </div>
                </div>
                <Link href={`/hospital/requests/${request.id}`} className="w-full">
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white shadow-sm shadow-red-200">
                    Manage Request <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
}

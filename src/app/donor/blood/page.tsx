'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Droplet, Calendar, HeartPulse, Activity } from 'lucide-react';

export default function BloodDonationPage() {
  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Blood Donation</h1>
        <p className="text-gray-500 mt-1">Manage your blood donations and eligibility</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-red-600 text-white rounded-3xl border-transparent shadow-lg relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-48 h-48 bg-red-500 rounded-full blur-[60px] opacity-50 -mr-10 -mt-10" />
          <div className="relative z-10 flex items-center justify-between mb-8">
            <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center">
              <Droplet className="h-6 w-6 fill-white text-white" />
            </div>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm">
              Eligible
            </span>
          </div>
          <div className="relative z-10">
            <p className="text-red-100 text-sm font-medium mb-1">Blood Group</p>
            <p className="text-5xl font-black">O+</p>
          </div>
        </Card>

        <Card className="p-6 bg-white border-gray-100 rounded-3xl shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="h-10 w-10 rounded-full bg-emerald-50 flex items-center justify-center">
              <HeartPulse className="h-5 w-5 text-emerald-600" />
            </div>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium mb-1">Health Score</p>
            <div className="flex items-end space-x-2">
              <p className="text-4xl font-black text-gray-900">98<span className="text-2xl text-gray-400">/100</span></p>
            </div>
            <p className="text-xs text-emerald-600 font-medium mt-2">Excellent vitals recorded last donation.</p>
          </div>
        </Card>

        <Card className="p-6 bg-white border-gray-100 rounded-3xl shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center">
              <Calendar className="h-5 w-5 text-blue-600" />
            </div>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium mb-1">Next Eligibility Date</p>
            <p className="text-2xl font-bold text-gray-900">Ready Now</p>
            <Button className="w-full mt-4 bg-gray-900 hover:bg-gray-800 text-white rounded-xl">
              Schedule Appointment
            </Button>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <h3 className="font-bold text-xl text-gray-900 mb-4">Medical Conditions</h3>
          <Card className="p-6 bg-white border border-gray-100 rounded-3xl shadow-sm">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <span className="text-sm font-medium text-gray-700">Hemoglobin Level</span>
                <span className="text-sm font-bold text-emerald-600">14.5 g/dL (Normal)</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <span className="text-sm font-medium text-gray-700">Blood Pressure</span>
                <span className="text-sm font-bold text-emerald-600">120/80 mmHg (Normal)</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <span className="text-sm font-medium text-gray-700">Recent Illness</span>
                <span className="text-sm font-bold text-gray-500">None reported</span>
              </div>
              <Button variant="outline" className="w-full rounded-xl mt-2 border-gray-200">
                Update Medical Form
              </Button>
            </div>
          </Card>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h3 className="font-bold text-xl text-gray-900 mb-4">Donation Frequency</h3>
          <Card className="p-6 bg-white border border-gray-100 rounded-3xl shadow-sm flex flex-col items-center justify-center min-h-75">
            <Activity className="w-16 h-16 text-gray-200 mb-4" />
            <p className="text-gray-500 font-medium">Chart Visualization Coming Soon</p>
            <p className="text-sm text-gray-400 mt-1">Track your donations over time.</p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

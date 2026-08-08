'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, Clock, MapPin, User, FileText } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useHospital } from '@/providers/HospitalProvider';

export default function AppointmentsPage() {
  const { appointments, updateAppointmentStatus } = useHospital();
  const [activeTab, setActiveTab] = useState('Upcoming');

  const filteredAppointments = appointments.filter((apt) => {
    if (activeTab === 'Upcoming') return apt.status === 'Scheduled';
    if (activeTab === 'Completed') return apt.status === 'Completed';
    return apt.status === 'Cancelled';
  });
  
  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Appointments
          </h1>
          <p className="text-gray-500 mt-2 font-medium">
            Manage scheduled donor visits and donation progress.
          </p>
        </div>
        
        <div className="flex bg-gray-100 p-1 rounded-xl">
          {['Upcoming', 'Completed', 'Cancelled'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === tab 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAppointments.map((apt, i) => (
          <motion.div
            key={apt.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.1 }}
          >
            <Card className="border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-0">
                <div className={`p-4 border-b ${
                  apt.status === 'Completed' ? 'bg-emerald-50 border-emerald-100' :
                  apt.status === 'Scheduled' ? 'bg-blue-50 border-blue-100' :
                  'bg-gray-50 border-gray-100'
                }`}>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-2">
                      <CalendarIcon className={`w-4 h-4 ${
                        apt.status === 'Completed' ? 'text-emerald-600' :
                        apt.status === 'Scheduled' ? 'text-blue-600' : 'text-gray-500'
                      }`} />
                      <span className="font-bold text-gray-900">{apt.date}</span>
                    </div>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      apt.status === 'Completed' ? 'bg-emerald-200 text-emerald-800' :
                      apt.status === 'Scheduled' ? 'bg-blue-200 text-blue-800' :
                      'bg-gray-200 text-gray-700'
                    }`}>
                      {apt.status}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 mt-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600 font-medium">{apt.time}</span>
                  </div>
                </div>
                
                <div className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg flex items-center">
                        <User className="w-4 h-4 mr-2 text-gray-400" />
                        {apt.donorName}
                      </h3>
                      <p className="text-sm font-medium text-gray-500 ml-6 flex items-center mt-1">
                        <span className="bg-red-50 text-red-600 px-1.5 py-0.5 rounded text-xs mr-2 font-bold">{apt.bloodGroup}</span>
                        {apt.type}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600 bg-gray-50 p-2.5 rounded-lg border border-gray-100 mb-5">
                    <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                    {apt.room}
                  </div>
                  
                  {apt.status !== 'Completed' ? (
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1 bg-white border-gray-200 text-gray-700">
                        Reschedule
                      </Button>
                      <Button 
                        size="sm" 
                        className="bg-gray-900 text-white shadow-sm shrink-0"
                        onClick={() => updateAppointmentStatus(apt.id, 'Completed')}
                      >
                        Mark as Arrived
                      </Button>
                    </div>
                  ) : (
                    <Button variant="outline" className="w-full bg-white border-gray-200 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50">
                      <FileText className="w-4 h-4 mr-2" /> View Record
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

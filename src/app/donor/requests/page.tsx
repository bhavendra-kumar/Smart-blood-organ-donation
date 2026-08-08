'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Search, Filter, AlertCircle } from 'lucide-react';
import { EmergencyRequestCard } from '@/components/donor-panel/dashboard/EmergencyRequestCard';

export default function EmergencyRequestsPage() {
  const [activeTab, setActiveTab] = useState<'nearby' | 'accepted' | 'completed'>('nearby');

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Emergency Requests</h1>
          <p className="text-gray-500 mt-1">Live requests matching your donor profile</p>
        </div>
        
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search hospitals..." 
              className="pl-9 h-11 bg-white border-gray-200 rounded-xl"
            />
          </div>
          <button className="h-11 px-4 bg-white border border-gray-200 text-gray-700 rounded-xl flex items-center shadow-sm hover:bg-gray-50 transition-colors">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </button>
        </div>
      </div>

      <div className="flex space-x-1 bg-gray-100/50 p-1 rounded-2xl w-fit">
        {['nearby', 'accepted', 'completed'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as 'nearby' | 'accepted' | 'completed')}
            className={`relative px-6 py-2.5 text-sm font-medium rounded-xl transition-colors capitalize ${
              activeTab === tab ? 'text-gray-900' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50'
            }`}
          >
            {activeTab === tab && (
              <motion.div
                layoutId="active-tab"
                className="absolute inset-0 bg-white shadow-sm rounded-xl"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center space-x-2">
              {tab === 'nearby' && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />}
              <span>{tab}</span>
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'nearby' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <EmergencyRequestCard 
                id="REQ-1"
                hospitalName="City General Hospital"
                patientType="Accident Trauma"
                bloodGroup="O+"
                unitsNeeded={2}
                distance="2.4 km"
                urgency="critical"
                travelTime="10 min"
              />
              <EmergencyRequestCard 
                id="REQ-2"
                hospitalName="Metro Heart Institute"
                patientType="Surgical Patient"
                bloodGroup="O+"
                unitsNeeded={1}
                distance="5.1 km"
                urgency="medium"
                travelTime="22 min"
              />
              <EmergencyRequestCard 
                id="REQ-3"
                hospitalName="St. Jude Medical Center"
                patientType="Leukemia Patient"
                bloodGroup="O+"
                unitsNeeded={3}
                distance="8.7 km"
                urgency="high"
                travelTime="35 min"
              />
            </div>
          )}

          {activeTab === 'accepted' && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="h-16 w-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                <AlertCircle className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No active accepted requests</h3>
              <p className="text-gray-500 max-w-sm">When you accept an emergency request, it will appear here so you can track your journey to the hospital.</p>
            </div>
          )}

          {activeTab === 'completed' && (
             <div className="flex flex-col items-center justify-center py-24 text-center">
             <div className="h-16 w-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
               <AlertCircle className="h-8 w-8 text-gray-400" />
             </div>
             <h3 className="text-xl font-bold text-gray-900 mb-2">No completed requests yet</h3>
             <p className="text-gray-500 max-w-sm">Requests you have fulfilled will show up in your history.</p>
           </div>
          )}
        </motion.div>
      </AnimatePresence>

    </div>
  );
}

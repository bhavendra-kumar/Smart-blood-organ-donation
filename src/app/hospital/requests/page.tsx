'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Clock, Plus, 
  Search, Filter, ChevronRight, CheckCircle2
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useHospital } from '@/providers/HospitalProvider';

export default function EmergencyRequestsPage() {
  const [activeTab, setActiveTab] = useState('All');
  
  const tabs = ['All', 'Critical', 'Urgent', 'Normal', 'Completed', 'Expired'];

  const { requests } = useHospital();

  const filteredRequests = requests.filter(req => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Completed' || activeTab === 'Expired') return req.status === activeTab;
    return req.priority === activeTab && req.status === 'Active';
  });

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Emergency Requests
          </h1>
          <p className="text-gray-500 mt-2 font-medium">
            Manage your active blood requirements and track donor responses.
          </p>
        </div>
        <Link href="/hospital/requests/create">
          <Button className="bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl shadow-sm shadow-red-200 h-11 px-6">
            <Plus className="w-5 h-5 mr-2" />
            Create Request
          </Button>
        </Link>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="flex bg-gray-100 p-1 rounded-xl overflow-x-auto custom-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === tab 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input 
              placeholder="Search by ID or blood..." 
              className="pl-9 h-10 bg-white border-gray-200 rounded-xl w-full sm:w-64"
            />
          </div>
          <Button variant="outline" className="h-10 rounded-xl px-3 border-gray-200 bg-white">
            <Filter className="w-4 h-4 text-gray-500" />
          </Button>
        </div>
      </div>

      {/* List */}
      <div className="grid gap-4">
        {filteredRequests.map((request, i) => (
          <motion.div
            key={request.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          >
            <Card className="hover:shadow-md transition-all border-gray-100 overflow-hidden group">
              <div className="flex flex-col md:flex-row md:items-center">
                {/* Left Status Bar */}
                <div className={`w-full md:w-2 h-2 md:h-auto md:self-stretch ${
                  request.priority === 'Critical' ? 'bg-red-500' : 
                  request.priority === 'Urgent' ? 'bg-amber-500' : 
                  request.status === 'Completed' ? 'bg-emerald-500' : 'bg-blue-500'
                }`} />
                
                <CardContent className="p-5 md:p-6 flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  
                  {/* Basic Info */}
                  <div className="col-span-1 md:col-span-4">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="font-mono text-xs font-semibold text-gray-500">{request.id}</span>
                      {request.priority === 'Critical' && request.status === 'Active' && (
                        <span className="bg-red-100 text-red-800 text-xs font-bold px-2 py-0.5 rounded-full flex items-center">
                          <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-1.5 animate-pulse"></span>
                          Critical
                        </span>
                      )}
                      {request.status === 'Completed' && (
                        <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-0.5 rounded-full flex items-center">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Completed
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg flex items-center">
                      <span className="text-red-600 bg-red-50 px-2 py-1 rounded-lg mr-2 text-xl">{request.bloodGroup}</span>
                      {request.unitsRequired} Units required
                    </h3>
                  </div>

                  {/* Stats */}
                  <div className="col-span-1 md:col-span-5 grid grid-cols-3 gap-4">
                    <div className="flex flex-col">
                      <span className="text-2xl font-bold text-gray-900">{request.compatibleDonorsFound}</span>
                      <span className="text-xs text-gray-500 font-medium">Matches</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-2xl font-bold text-gray-900">{request.donorsNotified}</span>
                      <span className="text-xs text-gray-500 font-medium">Notified</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-2xl font-bold text-emerald-600">{request.donorsAccepted}</span>
                      <span className="text-xs text-gray-500 font-medium">Accepted</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="col-span-1 md:col-span-3 flex flex-col items-start md:items-end justify-center space-y-2">
                    {request.status === 'Active' && (
                      <div className="flex items-center text-xs font-medium text-amber-600 mb-2">
                        <Clock className="w-3.5 h-3.5 mr-1" />
                        Expires {request.requiredByTime}
                      </div>
                    )}
                    <Link href={`/hospital/requests/${request.id}`} className="w-full md:w-auto">
                      <Button className="w-full md:w-auto bg-gray-50 hover:bg-gray-100 text-gray-900 border border-gray-200">
                        View Details <ChevronRight className="w-4 h-4 ml-1 opacity-50 group-hover:opacity-100 transition-opacity" />
                      </Button>
                    </Link>
                  </div>

                </CardContent>
              </div>
            </Card>
          </motion.div>
        ))}
        {filteredRequests.length === 0 && (
          <div className="text-center py-20 bg-gray-50 rounded-2xl border border-gray-100 border-dashed">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">No requests found</h3>
            <p className="text-gray-500">There are no {activeTab.toLowerCase()} requests matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}

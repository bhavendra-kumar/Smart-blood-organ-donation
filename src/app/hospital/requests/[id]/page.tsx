'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { 
  ArrowLeft, Clock, CheckCircle2, 
  MapPin, Calendar as CalendarIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useHospital } from '@/providers/HospitalProvider';

export default function RequestDetailsPage() {
  const params = useParams();
  const requestId = params.id as string;
  const { requests, updateRequestStatus } = useHospital();
  const request = requests.find(r => r.id === requestId) || requests[0];
  
  // Timeline states
  const stages = [
    { name: 'Request Created', completed: true, active: false, time: '10:00 AM' },
    { name: 'Donors Matched', completed: true, active: false, time: '10:02 AM' },
    { name: 'Donors Notified', completed: true, active: false, time: '10:05 AM' },
    { name: 'Donor Accepted', completed: true, active: true, time: '10:14 AM' },
    { name: 'Appointment', completed: false, active: false },
    { name: 'Donation Completed', completed: false, active: false }
  ];

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <Link href="/hospital/requests">
            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-white border border-gray-200 shadow-sm">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </Button>
          </Link>
          <div>
            <div className="flex items-center space-x-3">
              <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
                Emergency Request {request.id}
              </h1>
              {request.priority === 'Critical' && (
                <span className="bg-red-100 text-red-800 text-xs font-bold px-2 py-0.5 rounded-full flex items-center">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-1.5 animate-pulse"></span>
                  Critical
                </span>
              )}
            </div>
            <p className="text-gray-500 text-sm font-medium mt-1 flex items-center">
              <Clock className="w-3.5 h-3.5 mr-1" />
              Created {request.createdAt ? '14 minutes ago' : 'Unknown'}
            </p>
          </div>
        </div>
        
        {request.status === 'Active' && (
          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              className="border-gray-200 text-gray-700"
              onClick={() => updateRequestStatus(request.id, 'Cancelled')}
            >
              Cancel Request
            </Button>
            <Link href="/hospital/donors">
              <Button className="bg-red-600 hover:bg-red-700 text-white shadow-sm shadow-red-200">
                Find More Donors
              </Button>
            </Link>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Details */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Main Info Card */}
          <Card className="border-gray-100 shadow-sm overflow-hidden">
            <div className="h-2 bg-linear-to-r from-red-500 to-amber-500"></div>
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
                <div className="flex items-center">
                  <div className="w-16 h-16 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center text-2xl font-bold border border-red-100 mr-4">
                    {request.bloodGroup}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{request.unitsRequired} Units Required</h2>
                    <p className="text-gray-500 font-medium">{request.component}</p>
                  </div>
                </div>
                
                <div className="text-left sm:text-right">
                  <p className="text-sm text-gray-500 font-medium mb-1">Required By</p>
                  <p className="text-lg font-bold text-gray-900 flex items-center sm:justify-end">
                    <CalendarIcon className="w-4 h-4 mr-1.5 text-gray-400" />
                    Today, {request.requiredByTime}
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-gray-100">
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-2">Patient Details</h3>
                  <div className="space-y-1">
                    <p className="font-medium text-gray-900">{request.patientName}</p>
                    <p className="text-sm text-gray-600">ID: {request.patientId}</p>
                    <p className="text-sm text-gray-600">{request.department}</p>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-2">Emergency Reason</h3>
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-100">
                    {request.reason}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Donor Responses */}
          <Card className="border-gray-100 shadow-sm">
            <CardHeader className="border-b border-gray-50 pb-4">
              <CardTitle className="text-lg font-bold text-gray-900">Donor Responses</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {request.matches && request.matches.length > 0 ? (
                <div className="divide-y divide-gray-50">
                  {request.matches.map((donor) => (
                    <div key={donor.id} className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50/50 transition-colors">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold mr-4 shrink-0">
                          {donor.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{donor.name}</h4>
                          <div className="flex items-center text-sm text-gray-500 space-x-3 mt-0.5">
                            <span className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1" /> {donor.distanceKm} km</span>
                            <span className="flex items-center"><CheckCircle2 className="w-3.5 h-3.5 mr-1 text-blue-500" /> {donor.matchScore}% Match</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between sm:justify-end sm:space-x-4 w-full sm:w-auto">
                        <span className={`text-sm font-bold px-3 py-1 rounded-full ${
                          donor.status === 'Accepted' ? 'bg-emerald-50 text-emerald-700' :
                          donor.status === 'Declined' ? 'bg-red-50 text-red-700' :
                          'bg-amber-50 text-amber-700'
                        }`}>
                          {donor.status === 'Waiting' ? '⏳ Waiting' : donor.status === 'Accepted' ? '✓ Accepted' : '✕ Declined'}
                        </span>
                        
                        {donor.status === 'Accepted' && (
                          <Button size="sm" className="bg-gray-900 text-white shadow-sm shrink-0">
                            Schedule
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-10 text-center text-gray-500">
                  No donors matched yet.
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Status & Timeline */}
        <div className="space-y-6">
          <Card className="border-gray-100 shadow-sm bg-gray-900 text-white">
            <CardContent className="p-6">
              <h3 className="text-sm font-medium text-gray-400 mb-4">Current Status</h3>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-bold text-white mb-1">
                    {request.donorsAccepted} / {request.unitsRequired}
                  </p>
                  <p className="text-sm text-gray-400 font-medium">Units Secured</p>
                </div>
                <div className="w-16 h-16 relative">
                  {/* Simple CSS donut chart */}
                  <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                    <path
                      className="text-gray-700"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="text-emerald-500"
                      strokeDasharray={`${Math.min(100, (request.donorsAccepted / request.unitsRequired) * 100)}, 100`}
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-100 shadow-sm">
            <CardHeader className="border-b border-gray-50 pb-4">
              <CardTitle className="text-lg font-bold text-gray-900">Timeline</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="relative space-y-6 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-linear-to-b before:from-transparent before:via-gray-200 before:to-transparent">
                {stages.map((stage, index) => (
                  <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    
                    {/* Icon */}
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10 ${
                      stage.active ? 'bg-blue-500' :
                      stage.completed ? 'bg-emerald-500' : 'bg-gray-200'
                    }`}>
                      {stage.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-white" />
                      ) : stage.active ? (
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      ) : null}
                    </div>
                    
                    {/* Content */}
                    <div className={`w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border ${
                      stage.active ? 'bg-blue-50 border-blue-100' : 
                      stage.completed ? 'bg-white border-gray-100' : 'bg-gray-50 border-transparent text-gray-400'
                    }`}>
                      <div className="flex items-center justify-between mb-1">
                        <h4 className={`font-bold text-sm ${stage.active ? 'text-blue-900' : stage.completed ? 'text-gray-900' : ''}`}>
                          {stage.name}
                        </h4>
                        {stage.time && (
                          <span className="text-xs font-medium text-gray-500">{stage.time}</span>
                        )}
                      </div>
                    </div>
                    
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

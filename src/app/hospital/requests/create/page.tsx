'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Info, Calendar, Clock, 
  MapPin, AlertCircle, Building2, UserCircle
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { currentHospital, BloodRequest } from '@/lib/mock-data';
import { useHospital } from '@/providers/HospitalProvider';

export default function CreateRequestPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { addRequest } = useHospital();

  const handleNext = () => setStep(s => Math.min(4, s + 1));
  const handleBack = () => setStep(s => Math.max(1, s - 1));

  const handleSubmit = () => {
    setIsSubmitting(true);
    
    const newRequest: BloodRequest = {
      id: `BR-${Math.floor(1000 + Math.random() * 9000)}`,
      patientName: 'Anonymized Patient',
      patientId: 'PT-NEW',
      department: 'Emergency ER',
      bloodGroup: 'O+',
      unitsRequired: 4,
      priority: 'Critical',
      status: 'Active',
      requiredByDate: 'Today',
      requiredByTime: '6:00 PM',
      compatibleDonorsFound: 24,
      donorsNotified: 18,
      donorsAccepted: 0,
      createdAt: new Date().toISOString(),
      component: 'Whole Blood',
      reason: 'Accident trauma',
      matches: []
    };
    
    addRequest(newRequest);

    // Simulate API call
    setTimeout(() => {
      router.push(`/hospital/donors?success=true&reqId=${newRequest.id}`);
    }, 1500);
  };

  const steps = [
    { num: 1, title: 'Patient Info' },
    { num: 2, title: 'Blood Req' },
    { num: 3, title: 'Emergency Info' },
    { num: 4, title: 'Review' }
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-10">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Link href="/hospital/requests">
          <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-white border border-gray-200">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
            Create Emergency Request
          </h1>
          <p className="text-gray-500 text-sm font-medium mt-1">
            Broadcast a new blood requirement to matched donors.
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-100 rounded-full z-0"></div>
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-red-500 rounded-full z-0 transition-all duration-300"
            style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
          ></div>
          
          {steps.map((s) => (
            <div key={s.num} className="relative z-10 flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors bg-white
                ${step >= s.num ? 'border-red-500 text-red-600' : 'border-gray-200 text-gray-400'}
                ${step === s.num ? 'ring-4 ring-red-50' : ''}
              `}>
                {step > s.num ? '✓' : s.num}
              </div>
              <span className={`text-xs font-semibold mt-2 ${step >= s.num ? 'text-gray-900' : 'text-gray-400'}`}>
                {s.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Form Area */}
      <Card className="border-gray-100 shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="p-8"
          >
            {step === 1 && (
              <div className="space-y-6">
                <div className="flex items-center space-x-2 text-blue-600 bg-blue-50 p-3 rounded-lg text-sm font-medium">
                  <Info className="w-5 h-5 shrink-0" />
                  <p>Do not expose unnecessary sensitive medical information in donor-facing interfaces.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Patient Identifier (Anonymized)</label>
                    <Input placeholder="e.g., PT-8821" className="bg-gray-50 border-gray-200 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Age</label>
                    <Input type="number" placeholder="e.g., 45" className="bg-gray-50 border-gray-200 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Gender</label>
                    <select className="flex h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Department</label>
                    <Input placeholder="e.g., Emergency ER" className="bg-gray-50 border-gray-200 rounded-xl" />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Blood Group</label>
                    <select className="flex h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm font-bold text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500">
                      <option value="">Select Group</option>
                      {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                        <option key={bg} value={bg}>{bg}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Units Required</label>
                    <Input type="number" min="1" placeholder="e.g., 4" className="bg-gray-50 border-gray-200 rounded-xl" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-bold text-gray-700">Blood Component</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {['Whole Blood', 'Red Blood Cells', 'Platelets', 'Plasma'].map(comp => (
                        <div key={comp} className="flex items-center justify-center p-3 border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors text-sm font-medium">
                          {comp}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Required By Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input type="date" className="pl-9 bg-gray-50 border-gray-200 rounded-xl" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Required By Time</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input type="time" className="pl-9 bg-gray-50 border-gray-200 rounded-xl" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Emergency Priority</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="border-2 border-red-500 bg-red-50 p-4 rounded-xl flex items-center cursor-pointer">
                      <div className="w-3 h-3 rounded-full bg-red-500 mr-3 animate-pulse"></div>
                      <span className="font-bold text-red-900">Critical</span>
                    </div>
                    <div className="border border-gray-200 hover:border-amber-500 hover:bg-amber-50 p-4 rounded-xl flex items-center cursor-pointer transition-colors">
                      <div className="w-3 h-3 rounded-full bg-amber-500 mr-3"></div>
                      <span className="font-bold text-gray-700">Urgent</span>
                    </div>
                    <div className="border border-gray-200 hover:border-blue-500 hover:bg-blue-50 p-4 rounded-xl flex items-center cursor-pointer transition-colors">
                      <div className="w-3 h-3 rounded-full bg-blue-500 mr-3"></div>
                      <span className="font-bold text-gray-700">Normal</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Reason</label>
                  <textarea 
                    className="w-full h-24 bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500" 
                    placeholder="Brief description (e.g., Accident trauma)"
                  ></textarea>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Additional Instructions for Donor</label>
                  <textarea 
                    className="w-full h-20 bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500" 
                    placeholder="e.g., Please enter through the emergency wing."
                  ></textarea>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div className="bg-red-50 border border-red-100 rounded-xl p-6">
                  <h3 className="text-xl font-extrabold text-red-900 mb-6 flex items-center">
                    <AlertCircle className="w-6 h-6 mr-2 text-red-600" />
                    Review Emergency Request
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-red-400">Blood Requirement</p>
                      <p className="text-2xl font-bold text-red-700">O+ <span className="text-lg">Whole Blood</span></p>
                      <p className="text-red-800 font-medium">4 Units Needed</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-red-400">Timing</p>
                      <p className="text-lg font-bold text-red-900">Today, 6:00 PM</p>
                      <p className="text-red-800 font-medium">Priority: Critical</p>
                    </div>
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-red-200/50">
                    <h4 className="font-bold text-red-900 mb-3 text-sm">Hospital Information (Visible to matched donors)</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div className="flex items-start">
                        <Building2 className="w-4 h-4 mr-2 text-red-500 mt-0.5 shrink-0" />
                        <span className="text-red-800">{currentHospital.name} • ER Dept</span>
                      </div>
                      <div className="flex items-start">
                        <MapPin className="w-4 h-4 mr-2 text-red-500 mt-0.5 shrink-0" />
                        <span className="text-red-800">{currentHospital.location}</span>
                      </div>
                      <div className="flex items-start">
                        <UserCircle className="w-4 h-4 mr-2 text-red-500 mt-0.5 shrink-0" />
                        <span className="text-red-800">{currentHospital.contactPerson}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </CardContent>
        
        {/* Footer Actions */}
        <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
          <Button 
            variant="ghost" 
            onClick={handleBack} 
            disabled={step === 1 || isSubmitting}
            className="text-gray-500"
          >
            Back
          </Button>
          
          {step < 4 ? (
            <Button onClick={handleNext} className="bg-gray-900 text-white px-8 rounded-xl shadow-sm">
              Next Step
            </Button>
          ) : (
            <Button 
              onClick={handleSubmit} 
              disabled={isSubmitting}
              className="bg-red-600 hover:bg-red-700 text-white px-8 rounded-xl shadow-sm shadow-red-200 font-bold"
            >
              {isSubmitting ? (
                <span className="flex items-center">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                  Broadcasting...
                </span>
              ) : (
                'Broadcast Emergency Request'
              )}
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}

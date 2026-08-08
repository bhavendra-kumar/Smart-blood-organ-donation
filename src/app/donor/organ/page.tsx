'use client';


import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, FileCheck2, UserCheck, CheckCircle2, FileText, Info } from 'lucide-react';

export default function OrganDonationPage() {
  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Organ Donation</h1>
        <p className="text-gray-500 mt-1">Manage your pledged organs and legal consent</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="p-6 md:p-8 bg-white border border-gray-100 rounded-3xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-50 rounded-full blur-[80px] -mr-20 -mt-20 pointer-events-none" />
            
            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-6">
                <div className="h-12 w-12 rounded-xl bg-purple-100 flex items-center justify-center">
                  <Heart className="h-6 w-6 text-purple-600 fill-purple-100" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Registered Organs</h2>
                  <p className="text-sm text-gray-500">You have pledged to donate the following organs.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['Kidneys', 'Liver', 'Heart', 'Corneas'].map((organ) => (
                  <div key={organ} className="bg-gray-50 border border-gray-100 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                    <CheckCircle2 className="h-6 w-6 text-emerald-500 mb-2" />
                    <span className="font-semibold text-gray-900">{organ}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 pt-6 border-t border-gray-100">
                <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl px-6 shadow-md shadow-purple-200">
                  Update Organ Pledge
                </Button>
              </div>
            </div>
          </Card>

          <Card className="p-6 md:p-8 bg-white border border-gray-100 rounded-3xl shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <UserCheck className="h-5 w-5 mr-2 text-blue-500" />
              Nominee Details
            </h3>
            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase">Full Name</p>
                  <p className="font-medium text-gray-900 mt-1">Jane Doe (Spouse)</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase">Contact Number</p>
                  <p className="font-medium text-gray-900 mt-1">+1 (555) 987-6543</p>
                </div>
              </div>
              <p className="text-sm text-gray-500 bg-blue-50/50 p-3 rounded-xl border border-blue-100">
                <Info className="h-4 w-4 inline mr-1 text-blue-500" />
                Your nominee will be contacted to provide final consent at the time of donation as per medical protocols.
              </p>
            </div>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          <Card className="p-6 bg-emerald-50 border border-emerald-100 rounded-3xl text-center">
            <div className="mx-auto w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm">
              <FileCheck2 className="h-8 w-8 text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Digital Consent Confirmed</h3>
            <p className="text-sm text-emerald-700 mb-4">Your organ donation pledge is legally registered and verified.</p>
            <Button variant="outline" className="w-full bg-white border-emerald-200 text-emerald-700 hover:bg-emerald-100 rounded-xl">
              View Legal Document
            </Button>
          </Card>

          <Card className="p-6 bg-white border border-gray-100 rounded-3xl shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Certificates & Forms</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-100 text-left">
                <div className="flex items-center space-x-3">
                  <div className="bg-red-50 p-2 rounded-lg"><FileText className="h-4 w-4 text-red-600" /></div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Donor Registration Card</p>
                    <p className="text-xs text-gray-500">PDF Document</p>
                  </div>
                </div>
              </button>
              <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-100 text-left">
                <div className="flex items-center space-x-3">
                  <div className="bg-purple-50 p-2 rounded-lg"><FileText className="h-4 w-4 text-purple-600" /></div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Digital Certificate</p>
                    <p className="text-xs text-gray-500">High-Res Image</p>
                  </div>
                </div>
              </button>
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}

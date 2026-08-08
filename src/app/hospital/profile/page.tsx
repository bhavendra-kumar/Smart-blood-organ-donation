'use client';

import { 
  Building2, MapPin, Phone, Mail, 
  ShieldCheck, Upload, Stethoscope
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { currentHospital } from '@/lib/mock-data';

export default function ProfilePage() {
  return (
    <div className="space-y-8 pb-10 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Hospital Profile
          </h1>
          <p className="text-gray-500 mt-2 font-medium">
            Manage your hospital&apos;s public information and verification status.
          </p>
        </div>
        <Button className="bg-gray-900 hover:bg-black text-white rounded-xl shadow-sm px-6">
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column - Avatar & Verification */}
        <div className="space-y-6">
          <Card className="border-gray-100 shadow-sm text-center">
            <CardContent className="p-8">
              <div className="relative inline-block mb-4">
                <div className="w-32 h-32 bg-blue-50 border-2 border-dashed border-blue-200 rounded-full flex flex-col items-center justify-center text-blue-600 mx-auto">
                  <Building2 className="w-8 h-8 mb-2" />
                  <span className="text-xs font-bold">Logo</span>
                </div>
                <button className="absolute bottom-0 right-0 p-2 bg-gray-900 text-white rounded-full shadow-md hover:bg-black transition-colors">
                  <Upload className="w-4 h-4" />
                </button>
              </div>
              <h2 className="text-xl font-bold text-gray-900">{currentHospital.name}</h2>
              <p className="text-gray-500 font-medium text-sm mt-1">{currentHospital.location}</p>
            </CardContent>
          </Card>

          <Card className="border-emerald-200 shadow-sm bg-emerald-50/50">
            <CardContent className="p-6">
              <div className="flex items-start">
                <ShieldCheck className="w-6 h-6 text-emerald-600 mr-3 shrink-0" />
                <div>
                  <h3 className="font-bold text-emerald-900">Verified Hospital</h3>
                  <p className="text-sm text-emerald-700 mt-1">
                    Your institution has been verified by the national health registry.
                  </p>
                  <div className="mt-3 bg-white px-3 py-2 rounded-lg border border-emerald-100 text-xs font-mono text-emerald-800 font-bold inline-block">
                    {currentHospital.registrationNumber}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Form */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-gray-100 shadow-sm">
            <CardHeader className="border-b border-gray-50">
              <CardTitle className="text-lg font-bold text-gray-900">General Information</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Hospital Name</label>
                  <Input defaultValue={currentHospital.name} className="bg-gray-50 border-gray-200 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Registration Number</label>
                  <Input defaultValue={currentHospital.registrationNumber} disabled className="bg-gray-100 border-gray-200 rounded-xl text-gray-500" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Full Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input defaultValue={currentHospital.address} className="pl-9 bg-gray-50 border-gray-200 rounded-xl" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input defaultValue={currentHospital.phone} className="pl-9 bg-gray-50 border-gray-200 rounded-xl" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input defaultValue={currentHospital.email} className="pl-9 bg-gray-50 border-gray-200 rounded-xl" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-100 shadow-sm">
            <CardHeader className="border-b border-gray-50">
              <CardTitle className="text-lg font-bold text-gray-900">Emergency Contact</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Primary Contact Person</label>
                  <Input defaultValue={currentHospital.contactPerson} className="bg-gray-50 border-gray-200 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Department</label>
                  <div className="relative">
                    <Stethoscope className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input defaultValue="Emergency ER" className="pl-9 bg-gray-50 border-gray-200 rounded-xl" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}

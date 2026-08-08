'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { User, Phone, MapPin } from 'lucide-react';
import { Save, ShieldCheck } from 'lucide-react';

const profileSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number is too short'),
  bloodGroup: z.string().min(1, 'Blood group is required'),
  address: z.string().min(5, 'Address is too short'),
  emergencyContactName: z.string().min(2, 'Name required'),
  emergencyContactPhone: z.string().min(10, 'Phone required'),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: 'John Doe',
      email: 'john.doe@example.com',
      phone: '+1 (555) 123-4567',
      bloodGroup: 'O+',
      address: '123 Health Ave, Medical District, NY 10001',
      emergencyContactName: 'Jane Doe',
      emergencyContactPhone: '+1 (555) 987-6543',
    },
  });

  function onSubmit(data: ProfileFormValues) {
    console.log(data);
    setIsEditing(false);
  }

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">My Profile</h1>
          <p className="text-gray-500 mt-1">Manage your personal and medical information</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center text-sm text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full font-medium border border-emerald-100">
            <ShieldCheck className="w-4 h-4 mr-1.5" />
            Verified Donor
          </div>
          <Button 
            onClick={() => setIsEditing(!isEditing)}
            variant={isEditing ? "outline" : "default"}
            className={!isEditing ? "bg-gray-900 hover:bg-gray-800 text-white rounded-xl" : "rounded-xl"}
          >
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card className="p-6 text-center rounded-3xl border-gray-100 shadow-sm">
            <div className="relative inline-block mb-4">
              <div className="h-10 w-10 rounded-xl bg-linear-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white mb-4 shadow-sm shadow-emerald-200">
                JD
              </div>
              <button className="absolute bottom-0 right-0 bg-white border border-gray-200 rounded-full p-2 shadow-sm text-gray-500 hover:text-red-600 transition-colors">
                <User className="w-4 h-4" />
              </button>
            </div>
            <h2 className="text-xl font-bold text-gray-900">John Doe</h2>
            <p className="text-gray-500">O+ Blood & Organ Donor</p>
            
            <div className="mt-6 pt-6 border-t border-gray-100">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-500 font-medium">Profile Completion</span>
                <span className="text-emerald-600 font-bold">100%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="p-6 md:p-8 rounded-3xl border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] relative overflow-hidden">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 relative z-10">
              
              {/* Personal Info */}
              <section>
                <h3 className="text-lg font-bold text-gray-900 flex items-center mb-4">
                  <User className="w-5 h-5 mr-2 text-red-500" />
                  Personal Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Full Name</label>
                    <Input {...form.register('fullName')} disabled={!isEditing} className="h-11 rounded-xl bg-gray-50 border-transparent disabled:opacity-75 disabled:cursor-not-allowed focus-visible:bg-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Email Address</label>
                    <Input {...form.register('email')} disabled={!isEditing} className="h-11 rounded-xl bg-gray-50 border-transparent disabled:opacity-75 disabled:cursor-not-allowed focus-visible:bg-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Phone Number</label>
                    <Input {...form.register('phone')} disabled={!isEditing} className="h-11 rounded-xl bg-gray-50 border-transparent disabled:opacity-75 disabled:cursor-not-allowed focus-visible:bg-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Blood Group</label>
                    <Input {...form.register('bloodGroup')} disabled={!isEditing} className="h-11 rounded-xl bg-gray-50 border-transparent disabled:opacity-75 disabled:cursor-not-allowed focus-visible:bg-white" />
                  </div>
                </div>
              </section>

              {/* Address */}
              <section>
                <h3 className="text-lg font-bold text-gray-900 flex items-center mb-4">
                  <MapPin className="w-5 h-5 mr-2 text-blue-500" />
                  Address
                </h3>
                <div className="space-y-2">
                  <Input {...form.register('address')} disabled={!isEditing} className="h-11 rounded-xl bg-gray-50 border-transparent disabled:opacity-75 disabled:cursor-not-allowed focus-visible:bg-white" />
                </div>
              </section>

              {/* Emergency Contact */}
              <section>
                <h3 className="text-lg font-bold text-gray-900 flex items-center mb-4">
                  <Phone className="w-5 h-5 mr-2 text-amber-500" />
                  Emergency Contact
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Contact Name</label>
                    <Input {...form.register('emergencyContactName')} disabled={!isEditing} className="h-11 rounded-xl bg-gray-50 border-transparent disabled:opacity-75 disabled:cursor-not-allowed focus-visible:bg-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Contact Phone</label>
                    <Input {...form.register('emergencyContactPhone')} disabled={!isEditing} className="h-11 rounded-xl bg-gray-50 border-transparent disabled:opacity-75 disabled:cursor-not-allowed focus-visible:bg-white" />
                  </div>
                </div>
              </section>

              {isEditing && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="pt-4 border-t border-gray-100 flex justify-end"
                >
                  <Button type="submit" className="bg-red-600 hover:bg-red-700 text-white rounded-xl h-11 px-8 shadow-lg shadow-red-200">
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                </motion.div>
              )}
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}

'use client';

import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Bell, Shield, Key, MonitorSmartphone, Trash2 } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-8 pb-12 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Settings</h1>
        <p className="text-gray-500 mt-1">Manage your account preferences and security</p>
      </div>

      <div className="space-y-6">
        
        {/* Notifications */}
        <Card className="p-6 md:p-8 bg-white border border-gray-100 rounded-3xl shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
          <div className="flex items-center space-x-3 mb-6">
            <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <Bell className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Notifications</h2>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Emergency Alerts</p>
                <p className="text-sm text-gray-500">Receive SMS and push notifications for urgent nearby requests.</p>
              </div>
              <Switch checked={true} className="data-[state=checked]:bg-blue-500" />
            </div>
            <div className="h-px bg-gray-100 w-full" />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Donation Reminders</p>
                <p className="text-sm text-gray-500">Get notified when you are eligible to donate again.</p>
              </div>
              <Switch checked={true} className="data-[state=checked]:bg-blue-500" />
            </div>
            <div className="h-px bg-gray-100 w-full" />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Marketing Emails</p>
                <p className="text-sm text-gray-500">Receive updates about network milestones and news.</p>
              </div>
              <Switch checked={false} className="data-[state=checked]:bg-blue-500" />
            </div>
          </div>
        </Card>

        {/* Security */}
        <Card className="p-6 md:p-8 bg-white border border-gray-100 rounded-3xl shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
          <div className="flex items-center space-x-3 mb-6">
            <div className="h-10 w-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
              <Shield className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Security</h2>
          </div>
          
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start space-x-3">
                <Key className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Password</p>
                  <p className="text-sm text-gray-500">Last changed 3 months ago</p>
                </div>
              </div>
              <Button variant="outline" className="rounded-xl">Change Password</Button>
            </div>
            <div className="h-px bg-gray-100 w-full" />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start space-x-3">
                <MonitorSmartphone className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                  <p className="text-sm text-gray-500">Add an extra layer of security to your account.</p>
                </div>
              </div>
              <Button className="rounded-xl bg-gray-900 text-white hover:bg-gray-800">Enable 2FA</Button>
            </div>
          </div>
        </Card>

        {/* Danger Zone */}
        <Card className="p-6 md:p-8 border border-red-100 bg-red-50/30 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-red-700 mb-2">Danger Zone</h2>
          <p className="text-sm text-gray-600 mb-6 max-w-2xl">
            Deleting your account is permanent. This will remove your donor profile, medical records, and organ pledges from our database.
          </p>
          <Button variant="destructive" className="rounded-xl bg-red-600 hover:bg-red-700 h-11 px-6">
            <Trash2 className="w-4 h-4 mr-2" />
            Delete Account
          </Button>
        </Card>

      </div>
    </div>
  );
}

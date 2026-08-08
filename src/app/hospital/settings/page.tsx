'use client';

import { 
  Bell, Lock, Eye, Save
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';

export default function SettingsPage() {
  return (
    <div className="space-y-8 pb-10 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Settings
          </h1>
          <p className="text-gray-500 mt-2 font-medium">
            Configure your dashboard preferences, security, and notifications.
          </p>
        </div>
        <Button className="bg-gray-900 hover:bg-black text-white rounded-xl shadow-sm px-6">
          <Save className="w-4 h-4 mr-2" /> Save Settings
        </Button>
      </div>

      <div className="space-y-6">
        {/* Security Settings */}
        <Card className="border-gray-100 shadow-sm">
          <CardHeader className="border-b border-gray-50 pb-4">
            <CardTitle className="text-lg font-bold text-gray-900 flex items-center">
              <Lock className="w-5 h-5 mr-2 text-gray-400" /> Security
            </CardTitle>
            <CardDescription>Manage password and authentication methods.</CardDescription>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-gray-50 pb-6">
              <div>
                <h4 className="font-bold text-gray-900">Two-Factor Authentication (2FA)</h4>
                <p className="text-sm text-gray-500 mt-1">Add an extra layer of security to your hospital account.</p>
              </div>
              <Switch checked={true} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-gray-900">Change Password</h4>
                <p className="text-sm text-gray-500 mt-1">Last changed 3 months ago.</p>
              </div>
              <Button variant="outline" className="border-gray-200">Update</Button>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="border-gray-100 shadow-sm">
          <CardHeader className="border-b border-gray-50 pb-4">
            <CardTitle className="text-lg font-bold text-gray-900 flex items-center">
              <Bell className="w-5 h-5 mr-2 text-gray-400" /> Notification Preferences
            </CardTitle>
            <CardDescription>Control how and when you receive alerts.</CardDescription>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-gray-50 pb-6">
              <div>
                <h4 className="font-bold text-gray-900">Emergency Alerts</h4>
                <p className="text-sm text-gray-500 mt-1">Receive SMS and email when a donor accepts a critical request.</p>
              </div>
              <Switch checked={true} />
            </div>
            <div className="flex items-center justify-between border-b border-gray-50 pb-6">
              <div>
                <h4 className="font-bold text-gray-900">Inventory Warnings</h4>
                <p className="text-sm text-gray-500 mt-1">Alert when any blood group drops below &apos;Low&apos; threshold.</p>
              </div>
              <Switch checked={true} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-gray-900">Appointment Reminders</h4>
                <p className="text-sm text-gray-500 mt-1">Daily digest of upcoming donor appointments.</p>
              </div>
              <Switch checked={false} />
            </div>
          </CardContent>
        </Card>

        {/* Privacy */}
        <Card className="border-gray-100 shadow-sm">
          <CardHeader className="border-b border-gray-50 pb-4">
            <CardTitle className="text-lg font-bold text-gray-900 flex items-center">
              <Eye className="w-5 h-5 mr-2 text-gray-400" /> Privacy & Visibility
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-gray-900">Public Directory</h4>
                <p className="text-sm text-gray-500 mt-1">Show hospital in the public donor search directory.</p>
              </div>
              <Switch checked={true} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

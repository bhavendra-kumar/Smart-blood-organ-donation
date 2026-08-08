'use client';

import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowUpRight } from 'lucide-react';

const monthlyData = [
  { name: 'Jan', requests: 45, success: 38 },
  { name: 'Feb', requests: 52, success: 42 },
  { name: 'Mar', requests: 38, success: 35 },
  { name: 'Apr', requests: 65, success: 50 },
  { name: 'May', requests: 48, success: 45 },
  { name: 'Jun', requests: 70, success: 62 },
  { name: 'Jul', requests: 61, success: 58 },
  { name: 'Aug', requests: 85, success: 75 },
];

const bloodGroupData = [
  { name: 'O+', value: 45 },
  { name: 'A+', value: 30 },
  { name: 'B+', value: 25 },
  { name: 'O-', value: 15 },
  { name: 'A-', value: 10 },
  { name: 'AB+', value: 12 },
  { name: 'B-', value: 5 },
  { name: 'AB-', value: 2 },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Hospital Analytics
        </h1>
        <p className="text-gray-500 mt-2 font-medium">
          Insights into emergency requests and donor response performance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-gray-100 shadow-sm">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-gray-500 mb-2">Request Success Rate</p>
            <div className="flex items-end space-x-3">
              <span className="text-4xl font-black text-gray-900">88.2%</span>
              <span className="flex items-center text-emerald-600 font-medium text-sm mb-1">
                <ArrowUpRight className="w-4 h-4 mr-0.5" /> +2.4%
              </span>
            </div>
          </CardContent>
        </Card>
        <Card className="border-gray-100 shadow-sm">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-gray-500 mb-2">Avg Match Time</p>
            <div className="flex items-end space-x-3">
              <span className="text-4xl font-black text-gray-900">4m 12s</span>
              <span className="flex items-center text-emerald-600 font-medium text-sm mb-1">
                <ArrowUpRight className="w-4 h-4 mr-0.5" /> Improved
              </span>
            </div>
          </CardContent>
        </Card>
        <Card className="border-gray-100 shadow-sm">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-gray-500 mb-2">Total Donors Matched (YTD)</p>
            <div className="flex items-end space-x-3">
              <span className="text-4xl font-black text-gray-900">1,248</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-gray-100 shadow-sm">
          <CardHeader className="border-b border-gray-50">
            <CardTitle className="text-lg font-bold text-gray-900">Request & Fulfillment Trends</CardTitle>
          </CardHeader>
          <CardContent className="p-6 h-87.5">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <Line type="monotone" dataKey="requests" stroke="#f87171" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Total Requests" />
                <Line type="monotone" dataKey="success" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Fulfilled" />
                <CartesianGrid stroke="#f3f4f6" strokeDasharray="5 5" vertical={false} />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: '1px solid #f3f4f6', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-gray-100 shadow-sm">
          <CardHeader className="border-b border-gray-50">
            <CardTitle className="text-lg font-bold text-gray-900">Demand by Blood Group</CardTitle>
          </CardHeader>
          <CardContent className="p-6 h-87.5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bloodGroupData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid stroke="#f3f4f6" strokeDasharray="5 5" vertical={false} />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: '#f9fafb' }}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #f3f4f6', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" fill="#3b82f6" radius={[6, 6, 0, 0]} name="Units Required" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

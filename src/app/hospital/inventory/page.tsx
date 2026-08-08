'use client';

import { motion } from 'framer-motion';
import { 
  Droplet, AlertTriangle, ArrowUpRight, ArrowDownRight, 
  History, Plus, RefreshCcw
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useHospital } from '@/providers/HospitalProvider';

export default function InventoryPage() {
  const { inventory } = useHospital();

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Blood Inventory
          </h1>
          <p className="text-gray-500 mt-2 font-medium">
            Monitor current stock levels and track component expiration.
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" className="bg-white border-gray-200 text-gray-700 h-11 px-4">
            <History className="w-4 h-4 mr-2" />
            Logs
          </Button>
          <Button className="bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl shadow-sm shadow-red-200 h-11 px-6">
            <Plus className="w-5 h-5 mr-2" />
            Add Stock
          </Button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-gray-100 shadow-sm">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Units</p>
              <p className="text-3xl font-bold text-gray-900">
                {inventory.reduce((acc, curr) => acc + curr.units, 0)}
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl text-gray-600">
              <Droplet className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-gray-100 shadow-sm border-l-4 border-l-red-500">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-red-600">Critical Shortages</p>
              <p className="text-3xl font-bold text-gray-900">
                {inventory.filter(i => i.status === 'Critical').length} Types
              </p>
            </div>
            <div className="p-4 bg-red-50 rounded-2xl text-red-600">
              <AlertTriangle className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-100 shadow-sm border-l-4 border-l-amber-500">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-amber-600">Expiring Soon (48h)</p>
              <p className="text-3xl font-bold text-gray-900">
                {inventory.reduce((acc, curr) => acc + curr.expiringSoonUnits, 0)} Units
              </p>
            </div>
            <div className="p-4 bg-amber-50 rounded-2xl text-amber-600">
              <ClockIcon className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Grid of Blood Types */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {inventory.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          >
            <Card className={`border overflow-hidden shadow-sm h-full ${
              item.status === 'Critical' ? 'border-red-200 bg-red-50/30' :
              item.status === 'Low' ? 'border-amber-200 bg-amber-50/30' :
              'border-gray-100 bg-white'
            }`}>
              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold border ${
                    item.status === 'Critical' ? 'bg-red-100 text-red-700 border-red-200' :
                    item.status === 'Low' ? 'bg-amber-100 text-amber-700 border-amber-200' :
                    'bg-emerald-50 text-emerald-700 border-emerald-100'
                  }`}>
                    {item.bloodGroup}
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                    item.status === 'Critical' ? 'bg-red-100 text-red-800 animate-pulse' :
                    item.status === 'Low' ? 'bg-amber-100 text-amber-800' :
                    'bg-emerald-100 text-emerald-800'
                  }`}>
                    {item.status}
                  </span>
                </div>
                
                <div>
                  <div className="flex items-baseline space-x-1">
                    <span className="text-3xl font-extrabold text-gray-900">{item.units}</span>
                    <span className="text-sm font-medium text-gray-500">units</span>
                  </div>
                  
                  {item.expiringSoonUnits > 0 && (
                    <div className="mt-3 flex items-center text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1.5 rounded-md border border-amber-100">
                      <AlertTriangle className="w-3.5 h-3.5 mr-1.5" />
                      {item.expiringSoonUnits} expiring soon
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      
      {/* Detailed Table */}
      <Card className="border-gray-100 shadow-sm overflow-hidden">
        <CardHeader className="border-b border-gray-50 bg-gray-50/50">
          <CardTitle className="text-lg font-bold text-gray-900">Recent Inventory Activity</CardTitle>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-500 bg-gray-50 uppercase border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 font-bold">Blood Group</th>
                <th className="px-6 py-4 font-bold">Action</th>
                <th className="px-6 py-4 font-bold">Units</th>
                <th className="px-6 py-4 font-bold">Date & Time</th>
                <th className="px-6 py-4 font-bold">Source/Destination</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <span className="bg-red-50 text-red-600 font-bold px-2 py-1 rounded">O+</span>
                </td>
                <td className="px-6 py-4 font-medium text-emerald-600 flex items-center">
                  <ArrowDownRight className="w-4 h-4 mr-1" /> Added
                </td>
                <td className="px-6 py-4 font-bold text-gray-900">2</td>
                <td className="px-6 py-4 text-gray-500">Today, 10:45 AM</td>
                <td className="px-6 py-4 font-medium text-gray-700">Donation #DN-2048</td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <span className="bg-red-50 text-red-600 font-bold px-2 py-1 rounded">A-</span>
                </td>
                <td className="px-6 py-4 font-medium text-blue-600 flex items-center">
                  <ArrowUpRight className="w-4 h-4 mr-1" /> Dispatched
                </td>
                <td className="px-6 py-4 font-bold text-gray-900">1</td>
                <td className="px-6 py-4 text-gray-500">Today, 09:12 AM</td>
                <td className="px-6 py-4 font-medium text-gray-700">Surgery Dept</td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <span className="bg-red-50 text-red-600 font-bold px-2 py-1 rounded">AB+</span>
                </td>
                <td className="px-6 py-4 font-medium text-amber-600 flex items-center">
                  <RefreshCcw className="w-4 h-4 mr-1" /> Expired
                </td>
                <td className="px-6 py-4 font-bold text-gray-900">1</td>
                <td className="px-6 py-4 text-gray-500">Yesterday, 11:59 PM</td>
                <td className="px-6 py-4 font-medium text-gray-700">Storage Unit B</td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}

// Icon helper since lucide-react might not export it directly as ClockIcon
function ClockIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

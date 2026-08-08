'use client';

import { motion } from 'framer-motion';
import { 
  Search, Download, Filter
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockDonationRecords } from '@/lib/mock-data';

export default function DonationRecordsPage() {
  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Donation Records
          </h1>
          <p className="text-gray-500 mt-2 font-medium">
            Complete history of successful donations at your hospital.
          </p>
        </div>
        <Button className="bg-gray-900 hover:bg-black text-white rounded-xl shadow-sm h-11 px-6">
          <Download className="w-5 h-5 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input 
            placeholder="Search by ID or donor name..." 
            className="pl-9 h-11 bg-white border-gray-200 rounded-xl w-full"
          />
        </div>
        <Button variant="outline" className="h-11 rounded-xl px-4 border-gray-200 bg-white">
          <Filter className="w-4 h-4 mr-2 text-gray-500" /> Filter
        </Button>
      </div>

      {/* List */}
      <Card className="border-gray-100 shadow-sm overflow-hidden">
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-500 bg-gray-50 uppercase border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 font-bold">Record ID</th>
                <th className="px-6 py-4 font-bold">Donor</th>
                <th className="px-6 py-4 font-bold">Blood Group</th>
                <th className="px-6 py-4 font-bold">Units</th>
                <th className="px-6 py-4 font-bold">Date</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {mockDonationRecords.map((record, i) => (
                <motion.tr 
                  key={record.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: i * 0.05 }}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-6 py-4 font-mono font-medium text-gray-600">
                    {record.id}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold mr-3 shrink-0">
                        {record.donorName[0]}
                      </div>
                      <span className="font-bold text-gray-900">{record.donorName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-red-50 text-red-600 font-bold px-2.5 py-1 rounded">
                      {record.bloodGroup}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold text-gray-900">
                    {record.units}
                  </td>
                  <td className="px-6 py-4 text-gray-600 font-medium">
                    {record.date}
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-full">
                      ✓ Completed
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 font-semibold">
                      View details
                    </Button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}

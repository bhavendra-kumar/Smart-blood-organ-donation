'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, Download, Filter, Droplet } from 'lucide-react';

const historyData = [
  { id: 'DON-001', date: '2023-11-15', hospital: 'City General Hospital', type: 'Blood (O+)', units: 1, status: 'Completed' },
  { id: 'DON-002', date: '2023-05-22', hospital: 'Metro Heart Institute', type: 'Blood (O+)', units: 2, status: 'Completed' },
  { id: 'DON-003', date: '2022-10-10', hospital: 'St. Jude Medical Center', type: 'Blood (O+)', units: 1, status: 'Completed' },
  { id: 'DON-004', date: '2022-03-05', hospital: 'City General Hospital', type: 'Blood (O+)', units: 1, status: 'Completed' },
];

export default function DonationHistoryPage() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Donation History</h1>
          <p className="text-gray-500 mt-1">A complete record of your life-saving contributions.</p>
        </div>
      </div>

      <Card className="bg-white border border-gray-100 rounded-3xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gray-50/50">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search by hospital or ID..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 h-11 bg-white border-gray-200 rounded-xl w-full"
            />
          </div>
          <div className="flex items-center space-x-3">
            <button className="h-11 px-4 bg-white border border-gray-200 text-gray-700 rounded-xl flex items-center shadow-sm hover:bg-gray-50 transition-colors">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </button>
            <button className="h-11 px-4 bg-gray-900 text-white rounded-xl flex items-center shadow-sm hover:bg-gray-800 transition-colors">
              <Download className="h-4 w-4 mr-2" />
              Export
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white text-xs uppercase tracking-wider text-gray-500 border-b border-gray-100">
                <th className="px-6 py-4 font-semibold">Donation ID</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Hospital</th>
                <th className="px-6 py-4 font-semibold">Type & Units</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Certificate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {historyData.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(row.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{row.hospital}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <Droplet className="h-4 w-4 text-red-500" />
                      <span className="text-sm text-gray-900">{row.type}</span>
                      <span className="text-xs text-gray-500">({row.units} Unit{row.units > 1 ? 's' : ''})</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">
                      {row.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-red-600 hover:text-red-900 font-semibold hover:underline">
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-gray-100 bg-gray-50/50 flex items-center justify-between text-sm text-gray-500">
          Showing 1 to 4 of 4 entries
        </div>
      </Card>
    </div>
  );
}

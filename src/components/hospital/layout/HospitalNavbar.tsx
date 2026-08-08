'use client';

import { Search, Bell, AlertTriangle, Sun } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useHospital } from '@/providers/HospitalProvider';

export function HospitalNavbar() {
  const { requests, notifications, hospital } = useHospital();
  
  const criticalRequests = requests.filter(r => r.priority === 'Critical' && r.status === 'Active').length;
  const unreadNotifications = notifications.filter(n => !n.isRead).length;

  return (
    <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-30">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
          </div>
          <Input 
            placeholder="Search donors, requests, or blood stock..." 
            className="pl-10 h-11 bg-gray-50 border-transparent focus-visible:ring-blue-500 focus-visible:bg-white rounded-xl transition-all"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4 ml-4">
        {criticalRequests > 0 && (
          <div className="hidden md:flex items-center bg-red-50 text-red-600 px-3 py-1.5 rounded-full text-sm font-semibold border border-red-100">
            <AlertTriangle className="h-4 w-4 mr-1.5" />
            {criticalRequests} Critical Request{criticalRequests > 1 ? 's' : ''}
          </div>
        )}
        
        <Button variant="ghost" size="icon" className="text-gray-500 hover:text-gray-900 rounded-full h-10 w-10 hover:bg-gray-50">
          <Sun className="h-5 w-5" />
        </Button>

        <Button variant="ghost" size="icon" className="relative text-gray-500 hover:text-gray-900 rounded-full h-10 w-10 hover:bg-gray-50">
          <Bell className="h-5 w-5" />
          {unreadNotifications > 0 && (
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-blue-500 border-2 border-white animate-pulse"></span>
          )}
        </Button>
        
        <div className="h-8 w-px bg-gray-200 mx-2"></div>
        
        <button className="flex items-center space-x-3 p-1 rounded-full hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
          <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-sm font-bold border border-blue-200">
            AH
          </div>
          <div className="hidden md:flex flex-col items-start pr-2">
            <span className="text-sm font-semibold text-gray-900 leading-none">{hospital.name}</span>
            <span className="text-xs text-emerald-600 font-medium flex items-center mt-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-1.5"></span>
              Verified
            </span>
          </div>
        </button>
      </div>
    </header>
  );
}

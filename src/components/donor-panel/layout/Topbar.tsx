'use client';

import { Bell, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function Topbar() {
  return (
    <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-30">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400 group-focus-within:text-red-500 transition-colors" />
          </div>
          <Input 
            placeholder="Search donors, hospitals, or requests..." 
            className="pl-10 h-11 bg-gray-50 border-transparent focus-visible:ring-red-500 focus-visible:bg-white rounded-xl transition-all"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4 ml-4">
        <Button variant="ghost" size="icon" className="relative text-gray-500 hover:text-gray-900 rounded-full h-10 w-10 hover:bg-gray-50">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 border-2 border-white animate-pulse"></span>
        </Button>
        
        <div className="h-8 w-px bg-gray-200 mx-2"></div>
        
        <button className="flex items-center space-x-3 p-1 rounded-full hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
          <div className="h-8 w-8 rounded-full bg-linear-to-tr from-red-500 to-amber-500 flex items-center justify-center text-white text-sm font-bold shadow-sm">
            JD
          </div>
          <div className="hidden md:flex flex-col items-start pr-2">
            <span className="text-sm font-semibold text-gray-900 leading-none">John Doe</span>
            <span className="text-xs text-emerald-600 font-medium flex items-center mt-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-1.5"></span>
              Available
            </span>
          </div>
        </button>
      </div>
    </header>
  );
}

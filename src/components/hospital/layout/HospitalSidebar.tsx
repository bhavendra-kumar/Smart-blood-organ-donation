'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  Building2, Activity, Users, Calendar, 
  Droplet, FileText, Bell, BarChart3, 
  Settings, HelpCircle, ChevronLeft, ChevronRight,
  ShieldCheck, AlertTriangle
} from 'lucide-react';
import { currentHospital } from '@/lib/mock-data';

const navItems = [
  { name: 'Dashboard', href: '/hospital', icon: Activity },
  { name: 'Hospital Profile', href: '/hospital/profile', icon: Building2 },
  { name: 'Emergency Requests', href: '/hospital/requests', icon: AlertTriangle },
  { name: 'Donor Matching', href: '/hospital/donors', icon: Users },
  { name: 'Accepted Donors', href: '/hospital/donors/accepted', icon: ShieldCheck },
  { name: 'Appointments', href: '/hospital/appointments', icon: Calendar },
  { name: 'Blood Inventory', href: '/hospital/inventory', icon: Droplet },
  { name: 'Donation Records', href: '/hospital/donations', icon: FileText },
  { name: 'Notifications', href: '/hospital/notifications', icon: Bell },
  { name: 'Analytics', href: '/hospital/analytics', icon: BarChart3 },
  { name: 'Settings', href: '/hospital/settings', icon: Settings },
  { name: 'Help & Support', href: '/hospital/help', icon: HelpCircle },
];

export function HospitalSidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <motion.aside 
      initial={false}
      animate={{ width: isCollapsed ? 80 : 280 }}
      className="h-screen bg-white border-r border-gray-100 flex flex-col sticky top-0 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-40 transition-all duration-300"
    >
      <div className="p-6 flex items-center justify-between border-b border-gray-50 h-20 shrink-0">
        <Link href="/hospital" className="flex items-center space-x-3 overflow-hidden">
          <div className="shrink-0 h-10 w-10 bg-blue-50 rounded-xl flex items-center justify-center border border-blue-100">
            <Building2 className="h-5 w-5 text-blue-600" />
          </div>
          {!isCollapsed && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-extrabold text-xl tracking-tight text-gray-900 whitespace-nowrap"
            >
              Hospital Portal
            </motion.span>
          )}
        </Link>
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="shrink-0 hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-gray-50 text-gray-500 hover:bg-gray-100 transition-colors border border-gray-100"
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1 custom-scrollbar">
        {navItems.map((item) => {
          // Exact match for dashboard, startsWith for others to keep active state on child pages
          const isActive = item.href === '/hospital' 
            ? pathname === '/hospital' 
            : pathname.startsWith(item.href);
          
          return (
            <Link key={item.name} href={item.href}>
              <div 
                className={`flex items-center px-3 py-3 rounded-xl transition-all group relative overflow-hidden font-bold ${
                  isActive 
                    ? 'bg-blue-50 text-blue-700' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                }`}
                title={isCollapsed ? item.name : undefined}
              >
                {isActive && (
                  <motion.div 
                    layoutId="hospital-active-nav"
                    className="absolute inset-0 bg-blue-50 border border-blue-100/50 z-0 rounded-xl"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                
                <div className="relative z-10 flex items-center">
                  <item.icon className={`shrink-0 h-5 w-5 ${isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
                  {!isCollapsed && (
                    <span className="ml-3 text-sm">{item.name}</span>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
      
      {!isCollapsed && (
        <div className="p-4 border-t border-gray-50 shrink-0">
          <div className="bg-gray-50 rounded-xl p-4 flex flex-col space-y-2 border border-gray-100">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span className="text-xs font-semibold text-emerald-700">Verified Hospital</span>
            </div>
            <div className="text-xs text-gray-500 truncate">
              ID: {currentHospital.id}
            </div>
          </div>
        </div>
      )}
    </motion.aside>
  );
}

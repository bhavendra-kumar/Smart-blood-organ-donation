'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  Home, User, Droplet, Heart, AlertCircle, History, 
  Award, Bell, Trophy, Settings, HelpCircle, 
  ChevronLeft, ChevronRight, Activity 
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', href: '/donor', icon: Home },
  { name: 'My Profile', href: '/donor/profile', icon: User },
  { name: 'Blood Donation', href: '/donor/blood', icon: Droplet },
  { name: 'Organ Donation', href: '/donor/organ', icon: Heart },
  { name: 'Emergency Requests', href: '/donor/requests', icon: AlertCircle },
  { name: 'Donation History', href: '/donor/history', icon: History },
  { name: 'Certificates', href: '/donor/certificates', icon: Award },
  { name: 'Notifications', href: '/donor/notifications', icon: Bell },
  { name: 'Achievements', href: '/donor/achievements', icon: Trophy },
  { name: 'Settings', href: '/donor/settings', icon: Settings },
  { name: 'Help & Support', href: '/donor/help', icon: HelpCircle },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <motion.aside 
      initial={false}
      animate={{ width: isCollapsed ? 80 : 280 }}
      className="h-screen bg-white border-r border-gray-100 flex flex-col sticky top-0 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-40 transition-all duration-300"
    >
      <div className="p-6 flex items-center justify-between border-b border-gray-50 h-20 shrink-0">
        <Link href="/donor" className="flex items-center space-x-3 overflow-hidden">
          <div className="shrink-0 h-10 w-10 bg-red-50 rounded-xl flex items-center justify-center">
            <Activity className="h-6 w-6 text-red-600" />
          </div>
          {!isCollapsed && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-extrabold text-xl tracking-tight text-gray-900 whitespace-nowrap"
            >
              SmartDonor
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
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          
          return (
            <Link key={item.name} href={item.href}>
              <div 
                className={`flex items-center px-3 py-3 rounded-xl transition-all group relative overflow-hidden font-bold ${
                  isActive 
                    ? 'bg-red-50 text-red-600' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                }`}
                title={isCollapsed ? item.name : undefined}
              >
                {isActive && (
                  <motion.div 
                    layoutId="active-nav-bg"
                    className="absolute inset-0 bg-red-50 border border-red-100/50 z-0 rounded-xl"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                
                <div className="relative z-10 flex items-center">
                  <item.icon className={`shrink-0 h-5 w-5 ${isActive ? 'text-red-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
                  {!isCollapsed && (
                    <span className="ml-3 text-sm">{item.name}</span>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </motion.aside>
  );
}

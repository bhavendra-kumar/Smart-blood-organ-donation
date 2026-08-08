'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  colorClass?: string;
  bgClass?: string;
  delay?: number;
}

export function StatCard({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  trendUp = true, 
  colorClass = 'text-gray-900',
  bgClass = 'bg-gray-50',
  delay = 0 
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <Card className="p-6 bg-white border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300 rounded-2xl group cursor-default h-full flex flex-col justify-between relative overflow-hidden">
        {/* Subtle gradient blob behind icon */}
        <div className={`absolute top-0 right-0 w-32 h-32 opacity-20 blur-2xl rounded-full translate-x-10 -translate-y-10 ${bgClass.replace('50', '200')}`} />
        
        <div className="flex items-center justify-between mb-4 relative z-10">
          <div className={`h-12 w-12 rounded-xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 ${bgClass}`}>
            <Icon className={`h-6 w-6 ${colorClass}`} />
          </div>
          {trend && (
            <div className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center ${trendUp ? 'text-emerald-700 bg-emerald-50 border border-emerald-100' : 'text-gray-600 bg-gray-50 border border-gray-200'}`}>
              {trendUp ? '↑' : ''} {trend}
            </div>
          )}
        </div>
        
        <div className="relative z-10 mt-auto">
          <h4 className="text-sm font-medium text-gray-500 mb-1">{title}</h4>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            {value}
          </h2>
        </div>
      </Card>
    </motion.div>
  );
}

'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, Droplet } from 'lucide-react';

interface EmergencyRequestProps {
  id: string;
  hospitalName: string;
  patientType: string;
  bloodGroup: string;
  unitsNeeded: number;
  distance: string;
  urgency: 'critical' | 'high' | 'medium';
  travelTime: string;
}

export function EmergencyRequestCard({
  hospitalName,
  patientType,
  bloodGroup,
  unitsNeeded,
  distance,
  urgency,
  travelTime,
}: EmergencyRequestProps) {
  
  const urgencyConfig = {
    critical: { color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', label: 'Critical Match' },
    high: { color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200', label: 'High Priority' },
    medium: { color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200', label: 'Standard Match' },
  };

  const config = urgencyConfig[urgency];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <Card className={`p-5 bg-white border ${config.border} shadow-sm rounded-2xl relative overflow-hidden flex flex-col justify-between`}>
        {/* Urgency Ribbon */}
        <div className={`absolute top-0 right-0 px-4 py-1 rounded-bl-xl font-bold text-xs ${config.bg} ${config.color}`}>
          {config.label}
        </div>

        <div className="flex items-start justify-between mt-2">
          <div className="flex items-center space-x-4">
            <div className={`h-12 w-12 rounded-full ${config.bg} flex items-center justify-center shrink-0`}>
              <Droplet className={`h-6 w-6 ${config.color} fill-current`} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg leading-tight">{hospitalName}</h3>
              <p className="text-sm text-gray-500 mt-0.5">{patientType}</p>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-2xl font-black text-gray-900">{bloodGroup}</div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{unitsNeeded} Unit{unitsNeeded > 1 ? 's' : ''}</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-6 mb-6">
          <div className="flex items-center space-x-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg">
            <MapPin className="h-4 w-4 text-gray-400" />
            <span>{distance} away</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg">
            <Clock className="h-4 w-4 text-gray-400" />
            <span>{travelTime} travel</span>
          </div>
        </div>

        <div className="flex items-center space-x-3 mt-auto">
          <Button className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-xl shadow-md shadow-red-200">
            Accept Request
          </Button>
          <Button variant="outline" className="flex-1 rounded-xl border-gray-200 text-gray-600 hover:bg-gray-50">
            Decline
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}

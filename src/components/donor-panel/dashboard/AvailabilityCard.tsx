'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { MapPin, Plane } from 'lucide-react';

interface Props {
  initialAvailable: boolean;
  initialVacation: boolean;
}

export function AvailabilityCard({ initialAvailable, initialVacation }: Props) {
  const [isAvailable, setIsAvailable] = useState(initialAvailable);
  const [vacationMode, setVacationMode] = useState(initialVacation);

  const updateAvailability = async (available: boolean, vacation: boolean) => {
    setIsAvailable(available);
    setVacationMode(vacation);
    
    try {
      await fetch('/api/donor/availability', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          isAvailableForEmergency: available,
          isOnVacation: vacation
        })
      });
    } catch (e) {
      console.error('Failed to update availability', e);
    }
  };

  return (
    <Card className="p-6 bg-white border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] rounded-2xl relative overflow-hidden flex flex-col h-full">
      {/* Dynamic Background subtle indicator */}
      <div 
        className={`absolute inset-0 opacity-10 transition-colors duration-700 ${
          vacationMode ? 'bg-amber-100' : isAvailable ? 'bg-emerald-100' : 'bg-gray-100'
        }`}
      />
      
      <div className="relative z-10 flex-1">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-lg text-gray-900">Live Status</h3>
          <div className="flex items-center space-x-2">
            <span className={`text-xs font-semibold ${isAvailable && !vacationMode ? 'text-emerald-600' : 'text-gray-500'}`}>
              {vacationMode ? 'On Vacation' : isAvailable ? 'Available' : 'Unavailable'}
            </span>
            <span className="relative flex h-3 w-3">
              {isAvailable && !vacationMode && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              )}
              <span className={`relative inline-flex rounded-full h-3 w-3 ${vacationMode ? 'bg-amber-500' : isAvailable ? 'bg-emerald-500' : 'bg-gray-300'}`}></span>
            </span>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
            <div>
              <p className="font-medium text-sm text-gray-900">Emergency Availability</p>
              <p className="text-xs text-gray-500 mt-1">Accept emergency blood requests</p>
            </div>
            <Switch 
              checked={isAvailable && !vacationMode} 
              onCheckedChange={(checked) => updateAvailability(checked, checked ? false : vacationMode)}
              className="data-[state=checked]:bg-emerald-500"
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 rounded-full bg-amber-50 flex items-center justify-center">
                <Plane className="h-4 w-4 text-amber-600" />
              </div>
              <div>
                <p className="font-medium text-sm text-gray-900">Vacation Mode</p>
                <p className="text-xs text-gray-500 mt-1">Pause all notifications</p>
              </div>
            </div>
            <Switch 
              checked={vacationMode} 
              onCheckedChange={(checked) => updateAvailability(checked ? false : isAvailable, checked)}
              className="data-[state=checked]:bg-amber-500"
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 rounded-full bg-blue-50 flex items-center justify-center">
                <MapPin className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <p className="font-medium text-sm text-gray-900">Share Live Location</p>
                <p className="text-xs text-gray-500 mt-1">For precise emergency matching</p>
              </div>
            </div>
            <Switch 
              checked={true}
              className="data-[state=checked]:bg-blue-500"
            />
          </div>
        </div>
      </div>
    </Card>
  );
}

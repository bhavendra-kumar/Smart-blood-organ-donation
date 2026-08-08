'use client';

import { motion } from 'framer-motion';
import { 
  Info, AlertTriangle, CheckCircle2, XCircle, Check
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useHospital } from '@/providers/HospitalProvider';

export default function NotificationsPage() {
  const { notifications, markAllNotificationsRead } = useHospital();

  const getIcon = (type: string) => {
    switch(type) {
      case 'success': return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
      case 'error': return <XCircle className="w-5 h-5 text-red-500" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      default: return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getBg = (type: string) => {
    switch(type) {
      case 'success': return 'bg-emerald-50 border-emerald-100';
      case 'error': return 'bg-red-50 border-red-100';
      case 'warning': return 'bg-amber-50 border-amber-100';
      default: return 'bg-blue-50 border-blue-100';
    }
  };

  return (
    <div className="space-y-8 pb-10 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Notifications
          </h1>
          <p className="text-gray-500 mt-2 font-medium">
            Alerts, updates, and reminders from the donation network.
          </p>
        </div>
        <Button 
          variant="outline" 
          className="border-gray-200 text-gray-700 bg-white"
          onClick={markAllNotificationsRead}
        >
          <Check className="w-4 h-4 mr-2" /> Mark all as read
        </Button>
      </div>

      <div className="space-y-3">
        {notifications.map((notif, i) => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2, delay: i * 0.05 }}
          >
            <Card className={`border overflow-hidden transition-all ${
              !notif.isRead ? 'shadow-md ring-1 ring-black/5 bg-white' : 'shadow-none bg-gray-50/50 border-gray-100'
            }`}>
              <CardContent className="p-4 sm:p-5 flex gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border shrink-0 mt-0.5 ${getBg(notif.type)}`}>
                  {getIcon(notif.type)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <p className={`text-base ${!notif.isRead ? 'font-bold text-gray-900' : 'font-medium text-gray-700'}`}>
                      {notif.message}
                    </p>
                    {!notif.isRead && (
                      <span className="w-2.5 h-2.5 bg-blue-500 rounded-full shrink-0 ml-4 mt-1.5"></span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-gray-500">
                    {new Date(notif.timestamp).toLocaleString()}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

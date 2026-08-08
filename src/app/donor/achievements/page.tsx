'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Trophy, Star, Shield, Droplet, Heart, Zap, Lock } from 'lucide-react';

const achievements = [
  { id: 1, title: 'First Drop', desc: 'Completed your first blood donation.', icon: Droplet, color: 'text-red-500', bg: 'bg-red-50', unlocked: true, progress: 100 },
  { id: 2, title: 'Life Saver', desc: 'Donated blood 5 times.', icon: Heart, color: 'text-pink-500', bg: 'bg-pink-50', unlocked: false, progress: 40 },
  { id: 3, title: 'Emergency Hero', desc: 'Responded to an emergency request within 1 hour.', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50', unlocked: true, progress: 100 },
  { id: 4, title: 'Golden Donor', desc: 'Reached 10 total donations.', icon: Star, color: 'text-yellow-500', bg: 'bg-yellow-50', unlocked: false, progress: 20 },
  { id: 5, title: 'Organ Pledge', desc: 'Legally pledged an organ for donation.', icon: Shield, color: 'text-purple-500', bg: 'bg-purple-50', unlocked: true, progress: 100 },
];

export default function AchievementsPage() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Achievements</h1>
          <p className="text-gray-500 mt-1">Unlock badges by saving lives and participating in the network</p>
        </div>
        
        <div className="flex items-center space-x-3 bg-white border border-gray-100 rounded-2xl p-2 px-4 shadow-sm">
          <Trophy className="h-5 w-5 text-amber-500" />
          <div className="text-sm">
            <span className="font-bold text-gray-900">3</span>
            <span className="text-gray-500"> / 5 Unlocked</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((achievement, index) => (
          <motion.div
            key={achievement.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className={`p-6 border rounded-3xl h-full flex flex-col relative overflow-hidden transition-all ${
              achievement.unlocked 
                ? 'bg-white border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)]' 
                : 'bg-gray-50 border-gray-200/50 shadow-none grayscale-[0.5] opacity-80'
            }`}>
              
              {!achievement.unlocked && (
                <div className="absolute top-4 right-4 text-gray-400">
                  <Lock className="h-4 w-4" />
                </div>
              )}

              <div className={`h-16 w-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm ${achievement.unlocked ? achievement.bg : 'bg-gray-200'}`}>
                <achievement.icon className={`h-8 w-8 ${achievement.unlocked ? achievement.color : 'text-gray-400'}`} />
              </div>
              
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-900 mb-1">{achievement.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{achievement.desc}</p>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100/60">
                <div className="flex justify-between text-xs font-semibold mb-2">
                  <span className={achievement.unlocked ? 'text-gray-900' : 'text-gray-500'}>Progress</span>
                  <span className={achievement.unlocked ? 'text-emerald-600' : 'text-gray-500'}>{achievement.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${achievement.progress}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className={`h-full rounded-full ${achievement.unlocked ? 'bg-emerald-500' : 'bg-gray-400'}`}
                  />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

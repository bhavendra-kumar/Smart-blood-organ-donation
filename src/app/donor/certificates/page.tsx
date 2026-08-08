'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Award, Download, Share2, Printer } from 'lucide-react';

const certificates = [
  { id: 'CERT-001', title: 'Official Blood Donor', date: 'Nov 15, 2023', type: 'blood', color: 'red' },
  { id: 'CERT-002', title: 'Organ Donor Pledge', date: 'Dec 01, 2023', type: 'organ', color: 'purple' },
  { id: 'CERT-003', title: 'Emergency Hero', date: 'Jan 10, 2024', type: 'achievement', color: 'amber' },
];

export default function CertificatesPage() {
  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Certificates</h1>
        <p className="text-gray-500 mt-1">Download and share your official donor certificates</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {certificates.map((cert, index) => {
          const colorConfig = {
            red: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', icon: 'text-red-500', button: 'bg-red-600 hover:bg-red-700' },
            purple: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200', icon: 'text-purple-500', button: 'bg-purple-600 hover:bg-purple-700' },
            amber: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', icon: 'text-amber-500', button: 'bg-amber-500 hover:bg-amber-600' },
          }[cert.color as 'red' | 'purple' | 'amber'] || { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200', icon: 'text-gray-500', button: 'bg-gray-600 hover:bg-gray-700' };

          return (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden border border-gray-100 rounded-3xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] group hover:shadow-lg transition-shadow bg-white flex flex-col h-full">
                
                {/* Certificate Preview Top */}
                <div className={`h-40 ${colorConfig.bg} relative flex items-center justify-center border-b ${colorConfig.border}`}>
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
                  <div className="text-center relative z-10">
                    <Award className={`h-12 w-12 mx-auto mb-2 ${colorConfig.icon}`} />
                    <h3 className={`font-serif text-lg font-bold ${colorConfig.text} uppercase tracking-widest`}>
                      Certificate
                    </h3>
                  </div>
                </div>

                {/* Info Bottom */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-gray-400 uppercase">{cert.id}</span>
                      <span className="text-xs font-semibold text-gray-500">{cert.date}</span>
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 leading-tight mb-2">{cert.title}</h4>
                    <p className="text-sm text-gray-500 line-clamp-2">
                      Awarded for outstanding contribution to the Smart Blood & Organ Donation Network.
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-6">
                    <Button className={`col-span-2 text-white rounded-xl shadow-sm ${colorConfig.button}`}>
                      <Download className="w-4 h-4 mr-2" />
                      Download PDF
                    </Button>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="icon" className="rounded-xl border-gray-200 text-gray-600 hover:bg-gray-50">
                        <Share2 className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="icon" className="rounded-xl border-gray-200 text-gray-600 hover:bg-gray-50">
                        <Printer className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

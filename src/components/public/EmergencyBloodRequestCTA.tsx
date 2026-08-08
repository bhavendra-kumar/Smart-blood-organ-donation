'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { HeartPulse, ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { H2, P } from '@/components/ui/typography';

export default function EmergencyBloodRequestCTA() {
  return (
    <section id="emergency" className="py-24 relative overflow-hidden">
      {/* Deep red background with gradient */}
      <div className="absolute inset-0 bg-red-600 bg-linear-to-br from-red-600 via-red-700 to-red-900 z-0" />
      
      {/* Abstract circles */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-100 h-100 bg-red-500/20 rounded-full blur-3xl z-0" />
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-75 h-75 bg-red-800/30 rounded-full blur-2xl z-0" />
      
      <div className="container px-4 md:px-8 max-w-5xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-between bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl"
        >
          <div className="flex-1 text-center md:text-left mb-8 md:mb-0 md:pr-12">
            <div className="inline-flex items-center rounded-full bg-red-500/30 px-3 py-1 mb-6 text-red-50 text-sm font-medium border border-red-400/30">
              <span className="flex h-2 w-2 rounded-full bg-red-300 mr-2 animate-pulse"></span>
              Emergency Services
            </div>
            <H2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
              Need Blood or Organ Urgently?
            </H2>
            <P className="text-lg text-red-100 max-w-xl mx-auto md:mx-0">
              Create an emergency request now. We&apos;ll instantly notify all compatible and available donors in your city.
            </P>
          </div>
          
          <div className="shrink-0">
            <Link href="/emergency">
              <Button size="lg" className="h-16 px-8 text-xl bg-white hover:bg-gray-50 text-red-700 shadow-xl rounded-full font-bold group transition-all hover:scale-105 active:scale-95">
                <HeartPulse className="mr-3 h-6 w-6 text-red-600 animate-pulse" />
                Emergency Request
                <ArrowRight className="ml-2 h-5 w-5 text-red-300 group-hover:text-red-600 transition-colors" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

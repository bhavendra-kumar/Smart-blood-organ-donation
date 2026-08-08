'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Droplet, Building2 } from 'lucide-react';
import { H2, P } from '@/components/ui/typography';
import Link from 'next/link';

export default function FinalCTA() {
  return (
    <section className="py-24 bg-red-600 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay" />
      <div className="absolute -top-50 -right-50 w-125 h-125 rounded-full bg-red-500 blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute -bottom-50 -left-50 w-125 h-125 rounded-full bg-red-700 blur-3xl opacity-50 pointer-events-none" />
      
      <div className="container px-4 md:px-8 max-w-5xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <H2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
            Become Someone&apos;s <br className="hidden md:block" /> Lifeline Today.
          </H2>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <P className="text-xl text-red-100 max-w-2xl mx-auto mb-10">
            Join thousands of heroes already making a difference in their communities. It takes only 5 minutes to register.
          </P>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/register?role=donor" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg bg-white text-red-700 hover:bg-gray-50 rounded-full font-bold shadow-xl hover:scale-105 active:scale-95 transition-all">
              <Droplet className="mr-2 h-5 w-5 fill-red-600 text-red-600" />
              Become a Donor
            </Button>
          </Link>
          <Link href="/register?role=hospital" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg bg-transparent text-white border border-white hover:bg-white/10 rounded-full transition-all">
              <Building2 className="mr-2 h-5 w-5" />
              Register Hospital
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

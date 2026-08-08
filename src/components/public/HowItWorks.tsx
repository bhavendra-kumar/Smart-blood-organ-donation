'use client';

import { motion } from 'framer-motion';
import { UserPlus, FileText, BellRing, Droplet, HeartHandshake } from 'lucide-react';

import { H2, H3, P } from '@/components/ui/typography';

const steps = [
  {
    title: 'Register',
    description: 'Sign up securely with your basic details.',
    icon: UserPlus,
  },
  {
    title: 'Complete Profile',
    description: 'Add your blood type and availability status.',
    icon: FileText,
  },
  {
    title: 'Receive Requests',
    description: 'Get notified of nearby emergencies instantly.',
    icon: BellRing,
  },
  {
    title: 'Donate',
    description: 'Visit the hospital to donate your blood.',
    icon: Droplet,
  },
  {
    title: 'Save Lives',
    description: 'Your single donation saves up to 3 lives.',
    icon: HeartHandshake,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white overflow-hidden">
      <div className="container px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <H2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            How It Works
          </H2>
        </motion.div>
          <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <P className="text-lg text-gray-600 max-w-2xl mx-auto">
            A seamless, real-time process designed to save lives faster. From request to donation, we handle the logistics so you can focus on making an impact.
          </P>
        </motion.div>
        </div>

        <div className="relative">
          {/* Horizontal Connecting Line */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-1 bg-linear-to-r from-red-100 via-red-300 to-red-100 rounded-full" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12 lg:gap-4 relative">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="flex flex-col items-center text-center relative group"
              >
                <div className="h-24 w-24 rounded-full bg-white border-4 border-white flex items-center justify-center relative z-10 shadow-xl shadow-red-900/5 mb-6 group-hover:-translate-y-2 transition-transform duration-300">
                  <div className="h-20 w-20 rounded-full bg-linear-to-br from-red-500 to-red-700 flex items-center justify-center text-white">
                    <step.icon className="h-8 w-8" />
                  </div>
                  {/* Step number badge */}
                  <div className="absolute -top-1 -right-1 h-8 w-8 rounded-full bg-gray-900 text-white font-bold flex items-center justify-center text-sm shadow-md ring-4 ring-white">
                    {index + 1}
                  </div>
                </div>
                <H3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</H3>
                <P className="text-gray-500 text-sm max-w-50 leading-relaxed">{step.description}</P>
                
                {/* Mobile vertical line */}
                {index !== steps.length - 1 && (
                  <div className="lg:hidden w-1 h-12 bg-red-100 mt-6 rounded-full" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

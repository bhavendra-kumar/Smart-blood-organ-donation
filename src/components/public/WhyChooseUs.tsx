'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Clock, CheckCircle2, Lock, BellRing, MapPin } from 'lucide-react';
import { Card } from '@/components/ui/card';

import { H2, H3, P } from '@/components/ui/typography';

const features = [
  {
    title: 'Verified Donors',
    description: 'Every donor passes a medical screening and verification process to ensure safety.',
    icon: ShieldCheck,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    title: 'Real-Time Availability',
    description: 'Donors can toggle their live status, meaning hospitals only contact available people.',
    icon: Clock,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
  },
  {
    title: 'AI-Powered Matching',
    description: 'Our AI predictive algorithm connects requests with the nearest compatible donors instantly based on availability, location, and complex medical variables.',
    icon: MapPin,
    color: 'text-red-600',
    bgColor: 'bg-red-50',
  },
  {
    title: 'Hospital Verified',
    description: 'Only accredited hospitals and blood banks can broadcast emergency requests.',
    icon: CheckCircle2,
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
  },
  {
    title: 'Secure Platform',
    description: 'Enterprise-grade encryption protecting sensitive health and personal data.',
    icon: Lock,
    color: 'text-gray-900',
    bgColor: 'bg-gray-100',
  },
  {
    title: 'Live Notifications',
    description: 'Push alerts and SMS notifications ensure donors never miss a critical request.',
    icon: BellRing,
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-slate-100">
      <div className="container px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <H2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">
              Why Choose Our Network?
            </H2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <P className="text-lg text-gray-600">
              We&apos;ve reimagined the blood and organ donation ecosystem to be faster, safer, and completely transparent for everyone involved.
            </P>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="p-8 h-full border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white group cursor-default">
                <div className={`h-14 w-14 rounded-2xl ${feature.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`h-7 w-7 ${feature.color}`} />
                </div>
                <H3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</H3>
                <P className="text-gray-500 leading-relaxed">{feature.description}</P>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

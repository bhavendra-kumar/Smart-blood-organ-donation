'use client';

import { motion } from 'framer-motion';
import { Building2, Search, BellRing, ChartBar } from 'lucide-react';

const features = [
  {
    title: 'Smart Matching',
    description: 'Our algorithm instantly connects emergency requests with nearby compatible and available donors.',
    icon: Search,
  },
  {
    title: 'Instant Notifications',
    description: 'Donors receive immediate alerts on their devices when their blood type is urgently needed.',
    icon: BellRing,
  },
  {
    title: 'Hospital Integration',
    description: 'Hospitals and blood banks can seamlessly manage inventory, requests, and donor databases.',
    icon: Building2,
  },
  {
    title: 'Advanced Analytics',
    description: 'Comprehensive reporting for administrators to track donations, success rates, and shortages.',
    icon: ChartBar,
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Powerful Features for a Modern Network</h2>
          <p className="text-lg text-muted-foreground">
            We provide a comprehensive suite of tools designed to streamline the blood donation process for everyone involved.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background rounded-2xl p-8 border shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="h-12 w-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center mb-6 dark:bg-red-900/30">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

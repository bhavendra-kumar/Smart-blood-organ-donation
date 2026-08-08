'use client';

import { motion } from 'framer-motion';

import { P } from '@/components/ui/typography';

const partners = [
  "City General Hospital",
  "National Red Cross",
  "Memorial Healthcare",
  "Valley Medical Center",
  "State Blood Services",
  "Hope Foundation"
];

export default function TrustedBy() {
  return (
    <section className="py-12 bg-white border-b border-gray-100">
      <div className="container px-4 md:px-8 max-w-7xl mx-auto">
        <P className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest mb-8">
          Trusted by Leading Healthcare Providers
        </P>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale">
          {partners.map((partner, index) => (
            <motion.div
              key={partner}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-lg md:text-xl font-black text-gray-600"
            >
              {partner}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

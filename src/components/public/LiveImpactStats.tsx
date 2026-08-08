'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

import { H4, P } from '@/components/ui/typography';

// Counter component for animated numbers
const AnimatedCounter = ({ from = 0, to, duration = 2 }: { from?: number, to: number, duration?: number }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (inView) {
      let startTimestamp: number | null = null;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        // easeOutQuart
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeProgress * (to - from) + from));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          setCount(to);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [inView, from, to, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
};

const stats = [
  { label: 'Registered Donors', value: 12500, prefix: '', suffix: '+' },
  { label: 'Lives Saved', value: 4800, prefix: '', suffix: '+' },
  { label: 'Hospitals Connected', value: 350, prefix: '', suffix: '+' },
  { label: 'Avg. Response Time', value: 15, prefix: '<', suffix: ' mins' },
];

export default function LiveImpactStats() {
  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="container px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center divide-x divide-gray-100">
          {stats.map((stat, index) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="flex flex-col items-center justify-center p-4"
            >
              <H4 className="text-4xl md:text-5xl font-black text-gray-900 mb-2 flex items-center">
                {stat.prefix}
                <AnimatedCounter to={stat.value} />
                {stat.suffix}
              </H4>
              <P className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.label}</P>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

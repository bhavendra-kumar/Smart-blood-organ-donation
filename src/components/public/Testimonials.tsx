'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Star } from 'lucide-react';

import { H2, P, H4 } from '@/components/ui/typography';

const testimonials = [
  {
    name: 'Emily Chen',
    role: 'Emergency Room Doctor',
    content: 'SmartBlood has revolutionized how we find rare blood types during critical surgeries. The real-time network saves us precious hours.',
    rating: 5,
  },
  {
    name: 'Marcus Johnson',
    role: 'Regular Donor',
    content: 'I love that I get notified when my specific blood type is needed nearby. It makes donating feel so much more impactful and urgent.',
    rating: 5,
  },
  {
    name: 'Sarah Williams',
    role: 'Accident Survivor',
    content: 'Within 15 minutes of my hospital making a request, 4 donors were on their way. I am alive today because of this platform.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-slate-50 border-y border-gray-100">
      <div className="container px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <H2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-6">
            Stories of Impact
          </H2>
          <P className="text-lg text-gray-600">
            Hear from the donors, doctors, and patients whose lives have been changed by our network.
          </P>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="p-8 h-full bg-white border-gray-100 shadow-sm hover:shadow-lg transition-shadow rounded-3xl">
                <div className="flex space-x-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <P className="text-gray-600 italic mb-8 leading-relaxed">&quot;{t.content}&quot;</P>
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-500">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <H4 className="font-semibold text-gray-900">{t.name}</H4>
                    <P className="text-sm text-gray-500">{t.role}</P>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

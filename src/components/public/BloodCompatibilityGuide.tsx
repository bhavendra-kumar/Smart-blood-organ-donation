'use client';

import { motion } from 'framer-motion';

import { H2, P } from '@/components/ui/typography';

const compatibility = [
  { type: 'O-', donateTo: 'All Types (Universal Donor)', receiveFrom: 'O-' },
  { type: 'O+', donateTo: 'O+, A+, B+, AB+', receiveFrom: 'O+, O-' },
  { type: 'A-', donateTo: 'A+, A-, AB+, AB-', receiveFrom: 'A-, O-' },
  { type: 'A+', donateTo: 'A+, AB+', receiveFrom: 'A+, A-, O+, O-' },
  { type: 'B-', donateTo: 'B+, B-, AB+, AB-', receiveFrom: 'B-, O-' },
  { type: 'B+', donateTo: 'B+, AB+', receiveFrom: 'B+, B-, O+, O-' },
  { type: 'AB-', donateTo: 'AB+, AB-', receiveFrom: 'AB-, A-, B-, O-' },
  { type: 'AB+', donateTo: 'AB+', receiveFrom: 'All Types (Universal Recipient)' },
];

export default function BloodCompatibilityGuide() {
  return (
    <section className="py-24 bg-white">
      <div className="container px-4 md:px-8 max-w-5xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <H2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">
              Blood Compatibility Guide
            </H2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <P className="text-lg text-gray-600 max-w-2xl mx-auto">
              Knowing your blood type is crucial. See who you can donate to and who can receive your life-saving gift.
            </P>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="overflow-x-auto rounded-3xl border border-gray-200 shadow-sm"
        >
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="py-5 px-6 font-semibold text-gray-900 whitespace-nowrap">Blood Type</th>
                <th className="py-5 px-6 font-semibold text-gray-900">Can Donate To</th>
                <th className="py-5 px-6 font-semibold text-gray-900">Can Receive From</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {compatibility.map((row) => (
                <tr key={row.type} className="hover:bg-red-50/50 transition-colors">
                  <td className="py-5 px-6">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-red-700 font-bold border border-red-200">
                      {row.type}
                    </span>
                  </td>
                  <td className="py-5 px-6 text-gray-600">{row.donateTo}</td>
                  <td className="py-5 px-6 text-gray-600">{row.receiveFrom}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}

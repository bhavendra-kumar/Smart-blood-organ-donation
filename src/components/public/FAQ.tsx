'use client';

import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { H2, P } from '@/components/ui/typography';

const faqs = [
  {
    question: "Who can donate blood or organs?",
    answer: "Generally, anyone aged 18-65 in good health can donate blood. Organ donation eligibility is determined on a case-by-case basis by medical professionals. Final eligibility for any donation depends on a medical screening questionnaire."
  },
  {
    question: "How does the AI emergency matching work?",
    answer: "When a hospital creates an emergency request for blood or an organ, our AI algorithm instantly finds donors with a compatible profile based on location, availability, and specific medical compatibility. If you are a match, you will receive an instant notification."
  },
  {
    question: "Is my personal information secure?",
    answer: "Yes. Your medical history and contact details are encrypted and stored securely. Hospitals can only contact you through the platform, preserving your privacy until you agree to donate."
  },
  {
    question: "How often can I donate?",
    answer: "You must wait at least 8 weeks (56 days) between whole blood donations. Our platform automatically calculates your eligibility date and will pause notifications until you can donate again."
  },
  {
    question: "Are hospitals verified?",
    answer: "Yes, every hospital and medical center on SmartBlood must provide legal accreditation before they are permitted to request blood, organs, or access the donor database."
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-white">
      <div className="container px-4 md:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <H2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">
              Frequently Asked Questions
            </H2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <P className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need to know about the donation process, eligibility, and how our platform works.
            </P>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Accordion className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-gray-200">
                <AccordionTrigger className="text-left text-lg font-medium text-gray-900 hover:text-red-600 hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 text-base leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}


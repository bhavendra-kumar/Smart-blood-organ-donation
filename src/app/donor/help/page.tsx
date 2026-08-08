'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MessageCircle, Mail, Phone, ExternalLink, HelpCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function HelpPage() {
  return (
    <div className="space-y-8 pb-12 max-w-4xl mx-auto">
      <div className="text-center py-10">
        <div className="mx-auto w-16 h-16 bg-red-50 text-red-600 rounded-full flex items-center justify-center mb-6">
          <HelpCircle className="w-8 h-8" />
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">How can we help?</h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          Find answers to common questions or reach out to our support team for assistance with your donor account.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 text-center border-gray-100 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
          <MessageCircle className="w-8 h-8 text-blue-500 mx-auto mb-4" />
          <h3 className="font-bold text-gray-900 mb-2">Live Chat</h3>
          <p className="text-sm text-gray-500 mb-4">Chat with our support team in real-time.</p>
          <Button variant="outline" className="w-full rounded-xl">Start Chat</Button>
        </Card>
        <Card className="p-6 text-center border-gray-100 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
          <Mail className="w-8 h-8 text-emerald-500 mx-auto mb-4" />
          <h3 className="font-bold text-gray-900 mb-2">Email Support</h3>
          <p className="text-sm text-gray-500 mb-4">Send us an email and we&apos;ll reply within 24h.</p>
          <Button variant="outline" className="w-full rounded-xl">support@smartdonor.org</Button>
        </Card>
        <Card className="p-6 text-center border-gray-100 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
          <Phone className="w-8 h-8 text-amber-500 mx-auto mb-4" />
          <h3 className="font-bold text-gray-900 mb-2">Helpline</h3>
          <p className="text-sm text-gray-500 mb-4">Available 24/7 for medical emergencies.</p>
          <Button variant="outline" className="w-full rounded-xl">1-800-DONATE</Button>
        </Card>
      </div>

      <Card className="p-6 md:p-8 bg-white border border-gray-100 rounded-3xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
        <Accordion className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-left font-semibold text-gray-900">How often can I donate blood?</AccordionTrigger>
            <AccordionContent className="text-gray-500 leading-relaxed">
              In most countries, you can donate whole blood every 56 days (8 weeks). For other types of donations like platelets or plasma, the frequency is different. Our system automatically tracks your eligibility date and will notify you when you can donate again.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger className="text-left font-semibold text-gray-900">Is my organ pledge legally binding?</AccordionTrigger>
            <AccordionContent className="text-gray-500 leading-relaxed">
              Your digital organ pledge on SmartDonor serves as an official declaration of your intent. However, medical professionals will still consult with your registered nominee/family members to obtain final consent at the time of donation. It is crucial to inform your family about your decision.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger className="text-left font-semibold text-gray-900">How does the emergency matching work?</AccordionTrigger>
            <AccordionContent className="text-gray-500 leading-relaxed">
              When a hospital broadcasts an emergency request, our AI algorithm filters donors based on blood group compatibility, live location distance, and current availability status. If you are matched, you will receive an urgent notification to accept or decline the request.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger className="text-left font-semibold text-gray-900">Can I update my medical information?</AccordionTrigger>
            <AccordionContent className="text-gray-500 leading-relaxed">
              Yes, you can update your medical history and current health status from the &apos;My Profile&apos; section. Keeping this updated ensures our matching algorithm operates safely and accurately.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Card>
      
      <div className="flex flex-wrap justify-center gap-4 mt-8">
        <Button variant="link" className="text-gray-500 hover:text-gray-900">
          Terms of Service <ExternalLink className="w-3 h-3 ml-1" />
        </Button>
        <Button variant="link" className="text-gray-500 hover:text-gray-900">
          Privacy Policy <ExternalLink className="w-3 h-3 ml-1" />
        </Button>
      </div>
    </div>
  );
}

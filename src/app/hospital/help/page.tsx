'use client';

import { 
  HelpCircle, BookOpen, MessageSquare, PhoneCall, 
  FileQuestion, ExternalLink, ShieldAlert
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function HelpPage() {
  return (
    <div className="space-y-8 pb-10 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Help & Support
          </h1>
          <p className="text-gray-500 mt-2 font-medium">
            Resources and support for hospital administrators.
          </p>
        </div>
      </div>

      {/* Emergency Contact banner */}
      <div className="bg-red-50 border-l-4 border-l-red-500 p-6 rounded-r-xl border border-y-red-100 border-r-red-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start">
          <ShieldAlert className="w-6 h-6 text-red-600 mr-3 mt-0.5 shrink-0" />
          <div>
            <h3 className="font-bold text-red-900 text-lg">Platform Emergency Support</h3>
            <p className="text-sm text-red-800 mt-1">If the system is down during a critical emergency, call our priority hotline immediately.</p>
          </div>
        </div>
        <Button className="bg-red-600 hover:bg-red-700 text-white shadow-sm shrink-0 whitespace-nowrap">
          <PhoneCall className="w-4 h-4 mr-2" /> 1-800-EMERGENCY
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="border-gray-100 shadow-sm hover:border-blue-200 transition-colors cursor-pointer group">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-2">Documentation</h3>
            <p className="text-sm text-gray-500 mb-4">Detailed guides on using the AI matching system and managing inventory.</p>
            <span className="text-blue-600 text-sm font-semibold flex items-center justify-center">
              Read Guides <ExternalLink className="w-3.5 h-3.5 ml-1" />
            </span>
          </CardContent>
        </Card>

        <Card className="border-gray-100 shadow-sm hover:border-emerald-200 transition-colors cursor-pointer group">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-2">Contact Support</h3>
            <p className="text-sm text-gray-500 mb-4">Open a ticket with our hospital relations team for account assistance.</p>
            <span className="text-emerald-600 text-sm font-semibold flex items-center justify-center">
              Open Ticket <ExternalLink className="w-3.5 h-3.5 ml-1" />
            </span>
          </CardContent>
        </Card>

        <Card className="border-gray-100 shadow-sm hover:border-purple-200 transition-colors cursor-pointer group">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <FileQuestion className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-2">FAQs</h3>
            <p className="text-sm text-gray-500 mb-4">Quick answers to common questions about donor scheduling.</p>
            <span className="text-purple-600 text-sm font-semibold flex items-center justify-center">
              View FAQs <ExternalLink className="w-3.5 h-3.5 ml-1" />
            </span>
          </CardContent>
        </Card>
      </div>

      <Card className="border-gray-100 shadow-sm">
        <CardHeader className="border-b border-gray-50">
          <CardTitle className="text-lg font-bold text-gray-900">Frequently Asked Questions</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-gray-50">
            <div className="p-6">
              <h4 className="font-bold text-gray-900 mb-2 flex items-start">
                <HelpCircle className="w-5 h-5 mr-2 text-gray-400 shrink-0" /> 
                How does the AI matching calculate the match score?
              </h4>
              <p className="text-gray-600 text-sm pl-7 leading-relaxed">
                The score is a weighted combination of blood group compatibility (must be 100%), physical distance from the hospital, recent donation eligibility, and the donor&apos;s historical response rate to previous requests.
              </p>
            </div>
            <div className="p-6">
              <h4 className="font-bold text-gray-900 mb-2 flex items-start">
                <HelpCircle className="w-5 h-5 mr-2 text-gray-400 shrink-0" /> 
                Can donors see patient details?
              </h4>
              <p className="text-gray-600 text-sm pl-7 leading-relaxed">
                No. Patient names and IDs are anonymized when broadcasted to donors. They only see the required blood type, urgency level, and hospital location to protect patient privacy.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

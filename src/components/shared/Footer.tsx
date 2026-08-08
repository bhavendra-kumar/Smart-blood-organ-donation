import Link from 'next/link';
import { Activity, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

import { P, H3 } from '@/components/ui/typography';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-6 group">
              <div className="h-10 w-10 bg-red-100 rounded-xl flex items-center justify-center group-hover:bg-red-200 transition-colors">
                <Activity className="h-6 w-6 text-red-600" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-gray-900">SmartBlood</span>
            </Link>
            <P className="text-gray-500 mb-8 max-w-sm leading-relaxed">
              A modern, premium healthcare platform connecting blood donors, hospitals, and patients during critical emergencies to save lives efficiently.
            </P>
            <div className="flex space-x-4">
              <a href="#" className="h-10 w-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-all shadow-sm">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a href="#" className="h-10 w-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-all shadow-sm">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="h-10 w-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-all shadow-sm">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="h-10 w-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-all shadow-sm">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <H3 className="font-semibold text-gray-900 mb-6">Quick Links</H3>
            <ul className="space-y-4">
              <li><Link href="/" className="text-gray-500 hover:text-red-600 transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-gray-500 hover:text-red-600 transition-colors">About Us</Link></li>
              <li><Link href="/how-it-works" className="text-gray-500 hover:text-red-600 transition-colors">How It Works</Link></li>
              <li><Link href="/contact" className="text-gray-500 hover:text-red-600 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <H3 className="font-semibold text-gray-900 mb-6">Resources</H3>
            <ul className="space-y-4">
              <li><Link href="/find-donors" className="text-gray-500 hover:text-red-600 transition-colors">Find Donors</Link></li>
              <li><Link href="/blood-banks" className="text-gray-500 hover:text-red-600 transition-colors">Blood Banks</Link></li>
              <li><Link href="/compatibility" className="text-gray-500 hover:text-red-600 transition-colors">Compatibility Guide</Link></li>
              <li><Link href="/faq" className="text-gray-500 hover:text-red-600 transition-colors">FAQs</Link></li>
            </ul>
          </div>

          <div>
            <H3 className="font-semibold text-gray-900 mb-6">Newsletter</H3>
            <P className="text-gray-500 mb-4 text-sm">Stay updated with our latest healthcare initiatives and alerts.</P>
            <div className="flex space-x-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <Button className="bg-gray-900 hover:bg-gray-800">Subscribe</Button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <P className="text-sm text-gray-500 flex items-center">
            © {new Date().getFullYear()} SmartBlood Network. Built with <Heart className="h-4 w-4 text-red-500 mx-1 fill-red-500" /> for humanity.
          </P>
          <div className="flex space-x-6 text-sm">
            <Link href="/privacy" className="text-gray-500 hover:text-gray-900">Privacy Policy</Link>
            <Link href="/terms" className="text-gray-500 hover:text-gray-900">Terms of Service</Link>
            <Link href="/cookies" className="text-gray-500 hover:text-gray-900">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

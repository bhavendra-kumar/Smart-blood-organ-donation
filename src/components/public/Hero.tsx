'use client';

import { motion, Variants } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Droplet, Heart, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { H1, P } from '@/components/ui/typography';

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const floatVariants: Variants = {
    initial: { y: 0 },
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 6,
        ease: "easeInOut",
        repeat: Infinity,
      }
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-white pt-20">
      {/* Background Gradients */}
      <div className="absolute top-0 inset-x-0 h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-150 h-150 rounded-full bg-red-100/40 blur-[100px] opacity-70" />
        <div className="absolute top-40 -left-40 w-125 h-125 rounded-full bg-blue-100/40 blur-[100px] opacity-70" />
      </div>

      <div className="container px-4 md:px-8 max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          <motion.div
            className="text-left max-w-2xl"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center rounded-full border border-red-100 bg-red-50/80 px-4 py-1.5 text-sm font-medium text-red-600 mb-8 backdrop-blur-sm shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-red-600 mr-2 animate-pulse"></span>
              Live Emergency Network
            </motion.div>

            <motion.div variants={itemVariants}>
              <H1 className="text-5xl md:text-6xl lg:text-[4.5rem] font-extrabold tracking-tight text-gray-900 leading-[1.1] mb-6">
                Connecting Blood & Organ Donors <br className="hidden sm:block" />
                with <span className="text-red-600">Lives That Need Saving.</span>
              </H1>
            </motion.div>

            <motion.div variants={itemVariants}>
              <P className="text-xl text-gray-600 mb-10 max-w-xl font-normal leading-relaxed">
                The smartest way to donate and request blood or organs. Our AI-powered real-time network matches you with the exact people who need your help in seconds.
              </P>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4">
              <Link href="/register?role=donor" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg bg-red-600 hover:bg-red-700 text-white shadow-xl shadow-red-200/50 rounded-full transition-all hover:scale-105 active:scale-95">
                  <Droplet className="mr-2 h-5 w-5 fill-white" />
                  Become a Donor
                </Button>
              </Link>
              <Link href="/emergency" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg border-gray-200 hover:bg-gray-50 text-gray-900 rounded-full group transition-all">
                  Emergency Request
                  <ArrowRight className="ml-2 h-5 w-5 text-gray-400 group-hover:text-gray-900 transition-colors" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative lg:h-150 w-full hidden md:flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Main Visual abstraction */}
            <div className="absolute inset-0 bg-linear-to-tr from-red-100 to-white rounded-3xl transform rotate-3 scale-95 opacity-50 blur-sm" />
            <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col">
              <div className="h-12 border-b bg-gray-50/50 flex items-center px-6">
                <div className="flex space-x-2">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-amber-400" />
                  <div className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>
              </div>
              <div className="flex-1 p-8 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-size-[16px_16px] relative flex items-center justify-center">

                {/* Background Dashboard Image */}
                <div className="absolute inset-6 flex items-center justify-center bg-white rounded-2xl overflow-hidden shadow-2xl border border-gray-100">
                  <Image src="/hero-dashboard.png" alt="Platform Interface" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover opacity-90" priority />
                </div>

                {/* Floating Cards inside the mockup */}
                <motion.div variants={floatVariants} initial="initial" animate="animate" className="absolute top-10 left-10 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center space-x-4">
                  <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center">
                    <Heart className="h-6 w-6 text-red-600 fill-red-600" />
                  </div>
                  <div>
                    <P className="text-sm font-semibold text-gray-900">Emergency Match</P>
                    <P className="text-xs text-gray-500">O- Negative needed at City Hospital</P>
                  </div>
                </motion.div>

                <motion.div variants={floatVariants} initial="initial" animate="animate" className="absolute bottom-20 right-10 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center space-x-4 delay-1000">
                  <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center">
                    <Droplet className="h-6 w-6 text-emerald-600 fill-emerald-600" />
                  </div>
                  <div>
                    <P className="text-sm font-semibold text-gray-900">Donation Confirmed</P>
                    <P className="text-xs text-gray-500">3 Lives saved today</P>
                  </div>
                </motion.div>

              </div>
            </div>


          </motion.div>
        </div>
      </div>
    </section>
  );
}

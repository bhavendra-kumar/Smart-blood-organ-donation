import { ReactNode } from 'react';
import { HospitalSidebar } from '@/components/hospital/layout/HospitalSidebar';
import { HospitalNavbar } from '@/components/hospital/layout/HospitalNavbar';
import { HospitalProvider } from '@/providers/HospitalProvider';

export default function HospitalLayout({ children }: { children: ReactNode }) {
  return (
    <HospitalProvider>
      <div className="flex h-screen bg-slate-50 overflow-hidden selection:bg-blue-100 selection:text-blue-900">
        <HospitalSidebar />
        <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
          <HospitalNavbar />
          <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar relative z-10">
            <div className="max-w-6xl mx-auto w-full">
              {children}
            </div>
          </main>
        </div>
      </div>
    </HospitalProvider>
  );
}

import { ReactNode } from 'react';
import { Sidebar } from '@/components/donor-panel/layout/Sidebar';
import { Topbar } from '@/components/donor-panel/layout/Topbar';

export default function DonorLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden selection:bg-red-100 selection:text-red-900">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar relative z-10">
          <div className="max-w-6xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

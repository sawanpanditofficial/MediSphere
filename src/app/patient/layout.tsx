'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { 
  LayoutDashboard, 
  FileText, 
  Clock, 
  Pill, 
  FlaskConical, 
  Users, 
  ShieldAlert, 
  Calendar, 
  Sparkles, 
  TrendingUp, 
  Lock, 
  History, 
  Stethoscope
} from 'lucide-react';

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { patient, setIsQRModalOpen, setQrModalMode } = useApp();

  const navItems = [
    { label: 'Overview', href: '/patient/dashboard', icon: LayoutDashboard },
    { label: 'Health Passport', href: '/patient/health-passport', icon: FileText },
    { label: 'Medical Timeline', href: '/patient/timeline', icon: Clock },
    { label: 'Medications', href: '/patient/medications', icon: Pill },
    { label: 'Lab Reports', href: '/patient/reports', icon: FlaskConical },
    { label: 'AI Health Assistant', href: '/patient/ai-health', icon: Sparkles },
    { label: 'Health Trends', href: '/patient/health-trends', icon: TrendingUp },
    { label: 'Family Health Tree', href: '/patient/family', icon: Users },
    { label: 'Appointments', href: '/patient/appointments', icon: Calendar },
    { label: 'Find Doctors', href: '/patient/doctors', icon: Stethoscope },
    { label: 'Emergency Profile', href: '/patient/emergency', icon: ShieldAlert },
    { label: 'Consent Manager', href: '/patient/consent', icon: Lock },
    { label: 'Access Audit Logs', href: '/patient/access-log', icon: History },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 text-slate-900 flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 p-4 shrink-0 hidden md:flex flex-col justify-between shadow-xs">
        <div className="space-y-6">
          {/* User mini-card */}
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 font-black text-sm flex items-center justify-center border border-sky-200">
              {patient.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="overflow-hidden">
              <h4 className="font-bold text-sm text-slate-900 truncate">{patient.name}</h4>
              <span className="text-[10px] font-mono text-sky-700 font-semibold block truncate">{patient.healthId}</span>
            </div>
          </div>

          {/* Nav List */}
          <nav className="space-y-1 text-xs">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl font-medium transition-all ${
                    isActive
                      ? 'bg-sky-600 text-white font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Quick Emergency Button in Sidebar */}
        <div className="pt-4 border-t border-slate-100">
          <button
            onClick={() => {
              setQrModalMode('emergency');
              setIsQRModalOpen(true);
            }}
            className="w-full py-2.5 px-3 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold border border-red-200 flex items-center justify-center gap-2 transition-all"
          >
            <ShieldAlert className="w-4 h-4 text-red-600" />
            <span>Show Emergency QR</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-6xl">
        {children}
      </main>
    </div>
  );
}

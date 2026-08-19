'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { 
  ShieldCheck, 
  LayoutDashboard, 
  Users, 
  Stethoscope, 
  Building, 
  History, 
  Lock, 
  TrendingUp,
  AlertTriangle,
  FileText,
  Calendar,
  Settings,
  ArrowRight
} from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { role, setRole } = useApp();

  // Role Access Guard: Only Admin can access the Admin Console
  if (role !== 'admin') {
    return (
      <div className="min-h-[75vh] flex items-center justify-center p-4 bg-slate-50">
        <div className="max-w-md w-full medical-card p-8 bg-white border border-slate-200 text-center space-y-4 shadow-sm">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black text-slate-900">Administrator Access Required</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            You are currently signed in as a <strong>{role === 'doctor' ? 'Doctor' : 'Patient'}</strong>. The Administrative Control Center is restricted to hospital administrators and clinical network governance officers.
          </p>
          <div className="pt-2 flex flex-col gap-2">
            <Link
              href={role === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard'}
              className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-1.5"
            >
              <span>Return to My Portal</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => {
                setRole('admin');
                router.push('/admin/dashboard');
              }}
              className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs border border-slate-200"
            >
              Switch to Administrator Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  const navItems = [
    { label: 'Control Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Doctor Verification', href: '/admin/doctors', icon: Stethoscope },
    { label: 'Patient Registry', href: '/admin/users', icon: Users },
    { label: 'Hospital Networks', href: '/admin/hospitals', icon: Building },
    { label: 'Enterprise Audit Logs', href: '/admin/audit', icon: History },
    { label: 'Platform Analytics', href: '/admin/analytics', icon: TrendingUp },
    { label: 'Security Governance', href: '/admin/security', icon: Lock },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 text-slate-900 flex flex-col md:flex-row">
      <aside className="w-64 bg-white border-r border-slate-200 p-4 shrink-0 hidden md:block shadow-xs">
        <div className="space-y-6">
          <div className="p-3.5 rounded-xl bg-purple-50 border border-purple-200 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-purple-950">Chief Medical Officer</h4>
              <span className="text-[10px] text-purple-700 font-semibold">System Administrator</span>
            </div>
          </div>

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
                      ? 'bg-purple-600 text-white font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}

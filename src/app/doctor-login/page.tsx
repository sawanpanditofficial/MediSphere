'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Stethoscope, ArrowRight, ShieldCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function DoctorLoginPage() {
  const router = useRouter();
  const { setRole } = useApp();

  const handleDoctorLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setRole('doctor');
    router.push('/doctor/dashboard');
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-2xl">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
            <Stethoscope className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black text-white">Doctor Clinical Sign In</h1>
          <p className="text-xs text-slate-400">Authenticated workstation login for registered physicians</p>
        </div>

        <form onSubmit={handleDoctorLogin} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">Medical Registration License No:</label>
            <input
              type="text"
              defaultValue="MD-98214-DEL (Dr. Ananya Sharma)"
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 text-white font-mono font-bold focus:outline-none focus:border-blue-400"
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Hospital Single Sign-On / Password:</label>
            <input
              type="password"
              defaultValue="••••••••••••"
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-blue-400"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
          >
            <span>Launch Clinical Station (Doctor Demo)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-2 border-t border-slate-800 text-center text-xs text-slate-400">
          <Link href="/login" className="text-cyan-400 font-bold hover:underline">
            ← Switch to Patient Portal
          </Link>
        </div>
      </div>
    </div>
  );
}

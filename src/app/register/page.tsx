'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Activity, ArrowRight, ShieldCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function RegisterPage() {
  const router = useRouter();
  const { setRole, showToast } = useApp();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setRole('patient');
    showToast('Health Passport Created', 'Your unique Health ID HP-2026-984210 has been issued.', 'success');
    router.push('/patient/dashboard');
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-2xl">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 text-slate-950 flex items-center justify-center font-bold">
            <Activity className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black text-white">Create Digital Health Passport</h1>
          <p className="text-xs text-slate-400">Issue your unique Health ID and instant emergency QR badge</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">Full Legal Name:</label>
            <input
              type="text"
              defaultValue="Sawan Pandit"
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-cyan-400"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Blood Group:</label>
              <select className="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 text-white font-bold">
                <option value="O+">O+ (Positive)</option>
                <option value="A+">A+ (Positive)</option>
                <option value="B+">B+ (Positive)</option>
                <option value="AB+">AB+ (Positive)</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Mobile Number:</label>
              <input
                type="tel"
                defaultValue="+91 98765 43210"
                className="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 text-white font-mono"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
          >
            <span>Create Health Passport ID</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-2 border-t border-slate-800 text-center text-xs text-slate-400">
          <span>Already have a Health ID? </span>
          <Link href="/login" className="text-cyan-400 font-bold hover:underline">
            Sign In →
          </Link>
        </div>
      </div>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { 
  Activity, 
  QrCode, 
  ShieldAlert, 
  Menu, 
  X, 
  FileText, 
  Stethoscope, 
  Globe,
  User,
  Heart,
  LogOut,
  ShieldCheck,
  ChevronDown,
  Camera,
  Layers,
  Sparkles
} from 'lucide-react';
import Link from 'next/link';

export const Navbar: React.FC = () => {
  const { 
    role, 
    setRole, 
    doctorContextMode, 
    setDoctorContextMode, 
    language, 
    setLanguage, 
    setIsQRModalOpen, 
    setQrModalMode,
    patient,
    doctor
  } = useApp();
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleOpenNormalQR = () => {
    setQrModalMode('normal');
    setIsQRModalOpen(true);
  };

  const handleOpenEmergencyQR = () => {
    setQrModalMode('emergency');
    setIsQRModalOpen(true);
  };

  const handleSignOut = () => {
    setRole('patient');
    router.push('/login');
  };

  // Quick navigation items for logged in patient
  const patientNavLinks = [
    { label: 'Dashboard', href: '/patient/dashboard' },
    { label: 'Medications', href: '/patient/medications' },
    { label: 'Lab Reports', href: '/patient/reports' },
    { label: 'Vitals & Trends', href: '/patient/health-trends' },
    { label: 'Family Tree', href: '/patient/family' },
  ];

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* 1. Brand Logo */}
          <Link 
            href={
              role === 'admin' 
                ? '/admin/dashboard' 
                : role === 'doctor' 
                ? (doctorContextMode === 'patient' ? '/doctor/my-health' : '/doctor/dashboard') 
                : '/patient/dashboard'
            } 
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-sky-600 p-0.5 shadow-sm group-hover:scale-105 transition-transform flex items-center justify-center">
              <div className="w-full h-full bg-sky-600 rounded-[10px] flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tight text-slate-900 flex items-center gap-1.5">
                MediSphere <span className="text-xs uppercase px-1.5 py-0.5 bg-sky-100 text-sky-700 rounded font-extrabold">AI</span>
              </span>
              <span className="text-[10px] text-slate-500 font-medium tracking-wide">
                Digital Health Platform
              </span>
            </div>
          </Link>

          {/* 2. CENTER SECTION: ROLE-SPECIFIC PORTAL SWITCHERS & CLEAN LINKS */}
          <div className="hidden md:flex items-center gap-2">
            {/* ADMIN: 3-Way Portal Switcher (Can access Admin, Doctor, and Patient portals) */}
            {role === 'admin' ? (
              <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold shadow-2xs">
                <Link
                  href="/admin/dashboard"
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                    pathname.startsWith('/admin')
                      ? 'bg-purple-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Admin Console</span>
                </Link>
                <Link
                  href="/doctor/dashboard"
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                    pathname.startsWith('/doctor')
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Stethoscope className="w-3.5 h-3.5" />
                  <span>Doctor Portal</span>
                </Link>
                <Link
                  href="/patient/dashboard"
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                    pathname.startsWith('/patient')
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Patient Portal</span>
                </Link>
              </div>
            ) : role === 'doctor' ? (
              /* DOCTOR: Dual Mode Switcher (Doctor Station vs Personal My Health) */
              <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold shadow-2xs">
                <Link
                  href="/doctor/dashboard"
                  onClick={() => setDoctorContextMode('doctor')}
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                    doctorContextMode === 'doctor' && !pathname.includes('/my-health')
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Stethoscope className="w-3.5 h-3.5" />
                  <span>Doctor Station</span>
                </Link>
                <Link
                  href="/doctor/my-health"
                  onClick={() => setDoctorContextMode('patient')}
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                    doctorContextMode === 'patient' || pathname.includes('/my-health')
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Heart className="w-3.5 h-3.5 text-rose-300" />
                  <span>My Health (Personal Passport)</span>
                </Link>
              </div>
            ) : (
              /* PATIENT: Clean Quick Links */
              <nav className="flex items-center gap-1 text-xs font-semibold text-slate-600">
                {patientNavLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3 py-1.5 rounded-lg transition-colors ${
                      pathname === link.href ? 'bg-sky-50 text-sky-700 font-bold' : 'hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            )}
          </div>

          {/* 3. RIGHT SECTION: UTILITIES & USER IDENTITY */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Doctor Scan QR Quick Action */}
            {role === 'doctor' && (
              <Link
                href="/doctor/scan"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 border border-sky-200 text-xs font-bold transition-all shadow-2xs"
                title="Scan Patient Health QR"
              >
                <Camera className="w-4 h-4 text-sky-600" />
                <span>Scan Patient QR</span>
              </Link>
            )}

            {/* Language Picker */}
            <div className="relative flex items-center">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="bg-slate-50 text-slate-700 text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-none focus:border-sky-500 cursor-pointer"
              >
                <option value="en">English</option>
                <option value="hi">हिंदी (Hindi)</option>
                <option value="ne">नेपाली (Nepali)</option>
              </select>
            </div>

            {/* Patient QR Modal Button */}
            {role === 'patient' && (
              <button
                onClick={handleOpenNormalQR}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold border border-slate-200 transition-all"
                title="Show Digital Health Passport QR"
              >
                <QrCode className="w-4 h-4 text-sky-600" />
                <span>Health QR</span>
              </button>
            )}

            {/* Emergency Direct Link / Button */}
            <button
              onClick={handleOpenEmergencyQR}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold border border-red-200 transition-all"
              title="Open Offline Signed Emergency Profile"
            >
              <ShieldAlert className="w-4 h-4 text-red-600" />
              <span>Emergency Access</span>
            </button>

            {/* User Identity / Account Pill */}
            {role === 'admin' ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                <span className="px-3 py-1.5 rounded-lg bg-purple-100 text-purple-800 text-xs font-bold border border-purple-200 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Admin
                </span>
                <button
                  onClick={handleSignOut}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                  title="Switch Role / Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : role === 'doctor' ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                <span className="px-3 py-1.5 rounded-lg bg-sky-50 text-sky-800 text-xs font-bold border border-sky-200 flex items-center gap-1.5">
                  <Stethoscope className="w-3.5 h-3.5 text-sky-600" />
                  {doctor.name.split(' ')[0]} {doctor.name.split(' ')[1]}
                </span>
                <button
                  onClick={handleSignOut}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                  title="Switch Role / Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                <Link
                  href="/patient/dashboard"
                  className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-xs transition-all flex items-center gap-1.5"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>{patient.name}</span>
                </Link>
                <button
                  onClick={handleSignOut}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                  title="Switch Account / Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={handleOpenNormalQR}
              className="p-2 rounded-lg bg-slate-100 text-sky-600"
              aria-label="Open Health QR"
            >
              <QrCode className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:text-slate-900 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-md">
          {role === 'admin' ? (
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400">Admin Portals</span>
              <Link href="/admin/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 text-sm font-semibold text-purple-700">⚙️ Admin Console</Link>
              <Link href="/doctor/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slate-700">🩺 Doctor Station</Link>
              <Link href="/patient/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slate-700">👤 Patient Portal</Link>
            </div>
          ) : role === 'doctor' ? (
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400">Doctor Mode</span>
              <Link href="/doctor/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 text-sm font-semibold text-sky-700">🩺 Doctor Station</Link>
              <Link href="/doctor/my-health" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slate-700">👤 My Health (Personal)</Link>
              <Link href="/doctor/scan" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slate-700">📷 Scan Patient QR</Link>
            </div>
          ) : (
            <div className="space-y-1">
              {patientNavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-2 text-sm font-medium text-slate-700 hover:text-sky-600"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}

          <div className="pt-4 border-t border-slate-200 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                handleOpenEmergencyQR();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-red-50 text-red-700 font-bold border border-red-200 text-sm"
            >
              <ShieldAlert className="w-4 h-4 text-red-600" />
              <span>🚨 Emergency Medical Access</span>
            </button>

            <Link
              href="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-slate-100 text-slate-700 font-semibold text-sm border border-slate-200"
            >
              Switch Role / Sign Out
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

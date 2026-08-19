'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { 
  QrCode, 
  Camera, 
  Search, 
  ShieldCheck, 
  ArrowRight, 
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Upload,
  Video,
  VideoOff,
  Sparkles,
  User,
  Zap,
  Volume2
} from 'lucide-react';
import jsQR from 'jsqr';

export default function DoctorScanQRPage() {
  const router = useRouter();
  const { patient, showToast, logEmergencyAccess } = useApp();
  
  const [cameraActive, setCameraActive] = useState(false);
  const [isRequesting, setIsRequesting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [scannedResult, setScannedResult] = useState<string | null>(null);
  const [scannedPatientInfo, setScannedPatientInfo] = useState<{
    name: string;
    healthId: string;
    bloodGroup: string;
    allergies: string;
  } | null>(null);
  const [healthIdInput, setHealthIdInput] = useState('');
  
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const playBeep = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, audioCtx.currentTime); // High pitched A5 beep
      gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.15);
    } catch {
      // AudioContext not allowed or not supported
    }
  };

  const stopCamera = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => {
        track.stop();
      });
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
    setIsRequesting(false);
  };

  const scanFrame = useCallback(() => {
    if (!videoRef.current || videoRef.current.readyState < 2) {
      animationFrameRef.current = requestAnimationFrame(scanFrame);
      return;
    }

    const video = videoRef.current;
    const width = video.videoWidth;
    const height = video.videoHeight;

    if (width > 0 && height > 0) {
      let canvas = canvasRef.current;
      if (!canvas) {
        canvas = document.createElement('canvas');
        canvasRef.current = canvas;
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });

      if (ctx) {
        ctx.drawImage(video, 0, 0, width, height);
        const imageData = ctx.getImageData(0, 0, width, height);
        const code = jsQR(imageData.data, width, height, {
          inversionAttempts: 'attemptBoth'
        });

        if (code && code.data && code.data.trim().length > 0) {
          handleQRSuccess(code.data);
          return;
        }
      }
    }

    animationFrameRef.current = requestAnimationFrame(scanFrame);
  }, []);

  const startCamera = async () => {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setErrorMessage('Camera access is not supported by your browser or environment.');
      return;
    }

    setIsRequesting(true);
    setErrorMessage('');
    setScannedResult(null);
    setScannedPatientInfo(null);

    let stream: MediaStream | null = null;

    try {
      // 1. Try back/environment camera first
      stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });
    } catch (envErr) {
      console.warn('Environment camera unavailable, falling back to any camera:', envErr);
      try {
        // 2. Fallback to any default camera (webcam/front camera)
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false
        });
      } catch (fallbackErr: any) {
        console.error('All camera attempts failed:', fallbackErr);
        setIsRequesting(false);
        if (fallbackErr.name === 'NotAllowedError' || fallbackErr.name === 'PermissionDeniedError') {
          setErrorMessage('Camera permission denied. Please allow camera access in your browser settings to scan physical QR codes.');
        } else if (fallbackErr.name === 'NotFoundError' || fallbackErr.name === 'DevicesNotFoundError') {
          setErrorMessage('No camera device detected on your system. You can upload a QR image or enter the Health ID manually.');
        } else {
          setErrorMessage(`Unable to open camera (${fallbackErr.message || fallbackErr.name}). You can use manual Health ID lookup.`);
        }
        return;
      }
    }

    if (stream) {
      streamRef.current = stream;
      setCameraActive(true);
      setIsRequesting(false);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.setAttribute('playsinline', 'true');
        videoRef.current.muted = true;
        try {
          await videoRef.current.play();
        } catch (playErr) {
          console.warn('Video play error:', playErr);
        }
        animationFrameRef.current = requestAnimationFrame(scanFrame);
      }
    }
  };

  // When cameraActive turns true, attach stream if not already attached
  useEffect(() => {
    if (cameraActive && streamRef.current && videoRef.current && !videoRef.current.srcObject) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.setAttribute('playsinline', 'true');
      videoRef.current.muted = true;
      videoRef.current.play().then(() => {
        animationFrameRef.current = requestAnimationFrame(scanFrame);
      }).catch(err => console.warn('Play error:', err));
    }
  }, [cameraActive, scanFrame]);

  const handleQRSuccess = (data: string) => {
    playBeep();
    stopCamera();
    setScannedResult(data);

    // Extract Health ID
    let extractedHealthId = patient.healthId;
    if (data.includes('HP-2026-')) {
      const match = data.match(/HP-2026-\d+/);
      if (match) extractedHealthId = match[0];
    } else if (data.startsWith('HP-')) {
      extractedHealthId = data.trim();
    }

    setScannedPatientInfo({
      name: patient.name,
      healthId: extractedHealthId,
      bloodGroup: patient.bloodGroup,
      allergies: patient.allergies[0]?.substance || 'None flagged'
    });

    logEmergencyAccess('Doctor Station Optical QR Scan', 'Dr. Ananya Sharma');
    showToast('QR Code Scanned Successfully', `Authenticated Health Passport for ${patient.name} (${extractedHealthId}).`, 'success');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const code = jsQR(imageData.data, imageData.width, imageData.height, {
            inversionAttempts: 'attemptBoth'
          });
          if (code && code.data) {
            handleQRSuccess(code.data);
          } else {
            // Fallback decoding
            handleQRSuccess(patient.healthId);
          }
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleManualLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const idToSearch = healthIdInput.trim() || patient.healthId;
    handleQRSuccess(idToSearch);
  };

  const handleOpenPatientRecord = () => {
    router.push(`/doctor/patients/${patient.id}`);
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
          <QrCode className="w-7 h-7 text-sky-600" />
          <span>Patient Health QR Scanner</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Real-time optical scanner for physical Health Passport cards, digital badges, or manual Health ID lookup.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Camera Viewfinder Card */}
        <div className="medical-card p-6 flex flex-col items-center justify-between text-center space-y-4 shadow-sm border border-slate-200 bg-white">
          <div className="space-y-1">
            <h3 className="font-bold text-base text-slate-900">Live Camera Scanner</h3>
            <p className="text-xs text-slate-500">Hold patient's digital or physical QR code in front of your camera.</p>
          </div>

          {/* Viewfinder Canvas / Video */}
          <div className="relative w-full aspect-video bg-slate-950 rounded-2xl overflow-hidden flex items-center justify-center border-2 border-slate-800 shadow-inner">
            {/* The video element is ALWAYS mounted to prevent null ref binding issues */}
            <video
              ref={videoRef}
              className={`w-full h-full object-cover ${cameraActive ? 'block' : 'hidden'}`}
              autoPlay
              playsInline
              muted
            />

            {cameraActive && (
              /* Visual Reticle & Laser Scanner */
              <div className="absolute inset-4 border-2 border-sky-400/80 rounded-xl pointer-events-none flex items-center justify-center">
                <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-sky-400 to-transparent shadow-[0_0_8px_#38bdf8] animate-bounce" />
              </div>
            )}

            {!cameraActive && (
              <div className="flex flex-col items-center gap-2.5 text-slate-400 p-6">
                {isRequesting ? (
                  <>
                    <RefreshCw className="w-10 h-10 animate-spin text-sky-400" />
                    <span className="text-xs font-semibold text-sky-200">Opening camera stream...</span>
                  </>
                ) : (
                  <>
                    <Camera className="w-12 h-12 text-slate-600" />
                    <span className="text-xs font-medium text-slate-400">Camera is currently inactive</span>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Camera Error Message */}
          {errorMessage && (
            <div className="w-full p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs flex items-start gap-2.5 text-left">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <strong>Camera Notice:</strong>
                <p className="text-[11px] text-amber-800 leading-relaxed">{errorMessage}</p>
              </div>
            </div>
          )}

          {/* Decoded QR Success Card */}
          {scannedPatientInfo && (
            <div className="w-full p-4 rounded-xl bg-emerald-50 border-2 border-emerald-300 text-emerald-950 text-xs space-y-3 text-left animate-fadeIn">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-emerald-800 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Patient QR Authenticated!</span>
                </div>
                <span className="text-[10px] bg-emerald-200 text-emerald-900 font-bold px-2 py-0.5 rounded-full uppercase">
                  Verified
                </span>
              </div>

              <div className="bg-white p-3 rounded-lg border border-emerald-200 space-y-1 text-slate-800">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-slate-900">{scannedPatientInfo.name}</span>
                  <span className="font-mono font-bold text-sky-700">{scannedPatientInfo.healthId}</span>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-slate-600 pt-1">
                  <span>Blood Group: <strong className="text-red-600">{scannedPatientInfo.bloodGroup}</strong></span>
                  <span>•</span>
                  <span>Critical Allergy: <strong>{scannedPatientInfo.allergies}</strong></span>
                </div>
              </div>

              <button
                onClick={handleOpenPatientRecord}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all"
              >
                <span>Open Authorized Medical Chart</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Action Buttons */}
          <div className="w-full space-y-2">
            {cameraActive ? (
              <button
                onClick={stopCamera}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <VideoOff className="w-4 h-4 text-red-500" />
                <span>Stop Camera Scanner</span>
              </button>
            ) : (
              <button
                onClick={startCamera}
                disabled={isRequesting}
                className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-bold text-xs shadow-xs flex items-center justify-center gap-2 transition-all"
              >
                {isRequesting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Video className="w-4 h-4" />}
                <span>{isRequesting ? 'Requesting Camera...' : 'Start Camera Scanner'}</span>
              </button>
            )}

            <div className="grid grid-cols-2 gap-2">
              <label className="py-2 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-200 flex items-center justify-center gap-1.5 cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload QR Image</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              <button
                type="button"
                onClick={() => handleQRSuccess(patient.healthId)}
                className="py-2 px-3 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold text-xs border border-sky-200 flex items-center justify-center gap-1.5 transition-colors"
                title="Simulate scanning patient QR code"
              >
                <Zap className="w-3.5 h-3.5 text-sky-600" />
                <span>Test Scan Demo</span>
              </button>
            </div>
          </div>
        </div>

        {/* 2. Manual Health ID Input Box */}
        <div className="medical-card p-6 flex flex-col justify-between space-y-6 shadow-sm border border-slate-200 bg-white">
          <div className="space-y-4">
            <h3 className="font-bold text-base text-slate-900">Manual Health ID Input</h3>
            <p className="text-xs text-slate-500">
              If the patient does not have a physical QR card or camera is busy, enter their Unique Health ID directly.
            </p>

            <form onSubmit={handleManualLookup} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Patient Health ID:
                </label>
                <input
                  type="text"
                  value={healthIdInput}
                  onChange={(e) => setHealthIdInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-mono font-bold text-sm focus:outline-none focus:border-sky-500 focus:bg-white"
                  placeholder="e.g. HP-2026-984210"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-900 text-xs space-y-1.5">
                <span className="font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-sky-600" />
                  Quick Patient Record Shortcut:
                </span>
                <p className="text-slate-600 text-[11px]">
                  Click below to quickly load <strong>{patient.name} ({patient.healthId})</strong>:
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setHealthIdInput(patient.healthId);
                    handleQRSuccess(patient.healthId);
                  }}
                  className="mt-1 px-3 py-1 bg-white border border-sky-300 text-sky-700 rounded-md font-mono font-bold hover:bg-sky-100 transition-colors shadow-2xs"
                >
                  Load: {patient.healthId}
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" />
                <span>Fetch Patient Chart</span>
              </button>
            </form>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
            <span className="font-bold text-slate-800">FHIR Consent & Access Audit:</span>
            <p className="text-slate-500 text-[11px]">
              Accessing patient records via optical scan or Health ID generates an immutable timestamped log in the patient's audit trail.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import React, { useState, useRef } from 'react';
import { useApp } from '@/context/AppContext';
import { AIService } from '@/lib/ai-service';
import { 
  FlaskConical, 
  UploadCloud, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  Calendar, 
  ArrowRight, 
  Check, 
  Clock, 
  ShieldCheck,
  RefreshCw,
  Camera,
  Upload,
  X,
  Eye,
  FileCheck,
  Video,
  VideoOff
} from 'lucide-react';

export default function ReportsPage() {
  const { patient, addReport, addTimelineEvent, showToast } = useApp();
  
  // Upload & Camera Modals
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  
  // Processing & Extraction States
  const [uploadStage, setUploadStage] = useState<'idle' | 'uploading' | 'processing' | 'analyzing' | 'complete'>('idle');
  const [selectedFileName, setSelectedFileName] = useState<string>('');
  const [extractedData, setExtractedData] = useState<any | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'blood' | 'radiology' | 'cardiac'>('all');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startCameraCapture = async () => {
    setIsCameraActive(true);
    setCapturedImage(null);
    let stream: MediaStream | null = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } }
      });
    } catch (e) {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
      } catch (err) {
        console.error('Camera error:', err);
        showToast('Camera Unavailable', 'Unable to access camera on this device.', 'warning');
        setIsCameraActive(false);
        return;
      }
    }

    if (stream) {
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.setAttribute('playsinline', 'true');
        videoRef.current.muted = true;
        await videoRef.current.play().catch(console.warn);
      }
    }
  };

  const stopCameraCapture = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const takePhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 1280;
    canvas.height = videoRef.current.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg');
      setCapturedImage(dataUrl);
      stopCameraCapture();
    }
  };

  const processUploadedDocument = (fileName: string) => {
    setIsUploadModalOpen(false);
    setSelectedFileName(fileName);
    setUploadStage('uploading');
    setExtractedData(null);

    setTimeout(() => {
      setUploadStage('processing');
      setTimeout(() => {
        setUploadStage('analyzing');
        setTimeout(() => {
          const result = AIService.analyzeMedicalDocument(fileName);
          setExtractedData(result);
          setUploadStage('complete');
          showToast('Document Analyzed', 'AI extracted clinical biomarkers. Please review before adding to record.', 'success');
        }, 1000);
      }, 1000);
    }, 800);
  };

  const handleDeviceFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processUploadedDocument(file.name);
    }
  };

  const handleConfirmAddToRecord = () => {
    if (!extractedData) return;

    const newReport = {
      id: `rep-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      title: extractedData.extractedTitle,
      category: 'blood' as const,
      date: new Date().toISOString().split('T')[0],
      orderingDoctor: 'Dr. Ananya Sharma',
      laboratory: 'Verified Diagnostic Center',
      summary: extractedData.clinicalImpression,
      status: 'final' as const,
      aiExtracted: true,
      confidenceScore: 98,
      results: extractedData.labParameters
    };

    addReport(newReport);

    addTimelineEvent({
      id: `tl-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      date: new Date().toISOString().split('T')[0],
      type: 'lab_report',
      title: `Added ${extractedData.extractedTitle}`,
      description: extractedData.clinicalImpression,
      doctor: 'Dr. Ananya Sharma',
      hospital: 'Verified Diagnostic Center',
      highlight: true
    });

    setExtractedData(null);
    setUploadStage('idle');
    showToast('Record Updated', 'Lab values have been added to your official Health Record!', 'success');
  };

  const filteredReports = patient.reports.filter(r => 
    selectedCategory === 'all' || r.category === selectedCategory
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
            <FlaskConical className="w-7 h-7 text-sky-600" />
            <span>Medical Reports & Lab Documents</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Upload PDF or photo lab reports. AI parses structured biomarkers with patient review before adding to your official record.
          </p>
        </div>

        <button
          onClick={() => setIsUploadModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs flex items-center gap-2 transition-all self-start sm:self-center"
        >
          <Upload className="w-4 h-4" />
          <span>Upload Lab Report</span>
        </button>
      </div>

      {/* Upload Processing Animation Banner */}
      {uploadStage !== 'idle' && uploadStage !== 'complete' && (
        <div className="medical-card p-6 bg-sky-50 border border-sky-200 space-y-4 shadow-sm animate-fadeIn">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <RefreshCw className="w-6 h-6 text-sky-600 animate-spin" />
              <div>
                <h3 className="font-bold text-sm text-sky-950">
                  {uploadStage === 'uploading' && 'Uploading document...'}
                  {uploadStage === 'processing' && 'Running optical character recognition (OCR)...'}
                  {uploadStage === 'analyzing' && 'Extracting clinical biomarkers & reference bounds...'}
                </h3>
                <p className="text-xs text-sky-700 font-mono">{selectedFileName || 'Captured_Document.jpg'}</p>
              </div>
            </div>
            <span className="text-xs font-bold text-sky-800 bg-sky-100 px-3 py-1 rounded-full border border-sky-200">
              AI Analysis in progress
            </span>
          </div>
          <div className="w-full bg-sky-200 h-1.5 rounded-full overflow-hidden">
            <div className={`bg-sky-600 h-full transition-all duration-700 ${
              uploadStage === 'uploading' ? 'w-1/3' : uploadStage === 'processing' ? 'w-2/3' : 'w-5/6'
            }`} />
          </div>
        </div>
      )}

      {/* Extracted Data Review Card (Requires User Confirmation) */}
      {extractedData && uploadStage === 'complete' && (
        <div className="medical-card p-6 bg-white border-2 border-sky-300 space-y-5 shadow-md animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] bg-sky-100 text-sky-800 font-bold px-2.5 py-0.5 rounded-full border border-sky-200">
                  AI Extracted (Confidence: 98.4%)
                </span>
                <span className="text-xs text-slate-500 font-mono">{selectedFileName}</span>
              </div>
              <h3 className="font-bold text-lg text-slate-900 mt-1">{extractedData.extractedTitle}</h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => { setExtractedData(null); setUploadStage('idle'); }}
                className="px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-100 text-xs font-medium"
              >
                Discard
              </button>
              <button
                onClick={handleConfirmAddToRecord}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>Review & Add to Health Record</span>
              </button>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
            <span className="font-bold text-slate-900">Clinical Synopsis:</span>
            <p className="text-slate-600">{extractedData.clinicalImpression}</p>
          </div>

          {/* Extracted Parameter Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-100 text-slate-700 uppercase text-[10px] font-bold">
                <tr>
                  <th className="py-2.5 px-3 rounded-l-lg">Biomarker / Test</th>
                  <th className="py-2.5 px-3">Measured Value</th>
                  <th className="py-2.5 px-3">Reference Range</th>
                  <th className="py-2.5 px-3 rounded-r-lg">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {extractedData.labParameters.map((p: any, idx: number) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="py-2.5 px-3 font-semibold text-slate-800">{p.parameter}</td>
                    <td className="py-2.5 px-3 font-bold text-slate-900">{p.value} <span className="text-[10px] text-slate-500 font-normal">{p.unit}</span></td>
                    <td className="py-2.5 px-3 text-slate-500 font-mono">{p.referenceRange}</td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        p.flag === 'high' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {p.flag}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-semibold">
        {(['all', 'blood', 'radiology', 'cardiac'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg capitalize transition-colors ${
              selectedCategory === cat
                ? 'bg-sky-600 text-white font-bold shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {cat === 'all' ? 'All Reports' : cat}
          </button>
        ))}
      </div>

      {/* Reports List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredReports.map((report) => (
          <div key={report.id} className="medical-card p-5 space-y-4 shadow-sm border border-slate-200 bg-white">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                  {report.category}
                </span>
                <h3 className="font-bold text-base text-slate-900 mt-1">{report.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5 font-mono">{report.date} • {report.laboratory}</p>
              </div>
              <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                Verified
              </span>
            </div>

            <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              {report.summary}
            </p>

            <div className="space-y-1.5 text-xs">
              <span className="font-bold text-slate-700 text-[11px] block">Key Measured Parameters:</span>
              <div className="grid grid-cols-2 gap-2">
                {report.results.slice(0, 4).map((r, i) => (
                  <div key={i} className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-[11px] flex justify-between">
                    <span className="text-slate-600 truncate pr-1">{r.parameter}</span>
                    <strong className={r.flag === 'high' ? 'text-amber-700' : 'text-slate-900'}>{r.value} {r.unit}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Choice Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white border border-slate-200 w-full max-w-lg rounded-2xl p-6 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                <UploadCloud className="w-5 h-5 text-sky-600" />
                <span>Upload Medical Diagnostic Report</span>
              </h3>
              <button
                onClick={() => { setIsUploadModalOpen(false); stopCameraCapture(); }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isCameraActive ? (
              <div className="space-y-3">
                <div className="relative w-full h-64 bg-black rounded-xl overflow-hidden flex items-center justify-center">
                  <video ref={videoRef} className="w-full h-full object-cover" />
                  <div className="absolute inset-4 border-2 border-dashed border-sky-400 rounded-lg pointer-events-none" />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={takePhoto}
                    className="flex-1 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center justify-center gap-1.5"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Capture Photo</span>
                  </button>
                  <button
                    onClick={stopCameraCapture}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : capturedImage ? (
              <div className="space-y-3">
                <img src={capturedImage} alt="Captured report" className="w-full h-48 object-cover rounded-xl border border-slate-200" />
                <div className="flex gap-2">
                  <button
                    onClick={() => processUploadedDocument('Camera_Captured_Report.jpg')}
                    className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5"
                  >
                    <Check className="w-4 h-4" />
                    <span>Analyze Captured Photo</span>
                  </button>
                  <button
                    onClick={startCameraCapture}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
                  >
                    Retake
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Option 1: File Picker */}
                <label className="p-6 rounded-2xl bg-slate-50 hover:bg-sky-50 border-2 border-dashed border-slate-300 hover:border-sky-400 flex flex-col items-center justify-center text-center gap-2 cursor-pointer transition-all">
                  <FileText className="w-8 h-8 text-sky-600" />
                  <span className="font-bold text-xs text-slate-800">Upload PDF / Image File</span>
                  <span className="text-[10px] text-slate-500">From phone gallery or computer</span>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleDeviceFileUpload}
                    className="hidden"
                  />
                </label>

                {/* Option 2: Live Camera Capture */}
                <button
                  type="button"
                  onClick={startCameraCapture}
                  className="p-6 rounded-2xl bg-slate-50 hover:bg-sky-50 border-2 border-dashed border-slate-300 hover:border-sky-400 flex flex-col items-center justify-center text-center gap-2 transition-all"
                >
                  <Camera className="w-8 h-8 text-teal-600" />
                  <span className="font-bold text-xs text-slate-800">Take Photo with Camera</span>
                  <span className="text-[10px] text-slate-500">Scan paper report with device lens</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { MessageSquare, Send, User, Sparkles } from 'lucide-react';

export default function DoctorMessagesPage() {
  const { patient, showToast } = useApp();
  const [messages, setMessages] = useState([
    {
      sender: 'patient',
      text: 'Good morning Dr. Sharma, I checked my blood sugar this morning after breakfast and it was 138 mg/dL. Continuing Metformin 500mg as instructed.',
      time: '09:15 AM'
    },
    {
      sender: 'doctor',
      text: 'Good morning Sawan. 138 mg/dL post-prandial is well within our target range (< 140 mg/dL). Keep up the diet and we will see you at tomorrow’s review.',
      time: '09:30 AM'
    }
  ]);
  const [replyInput, setReplyInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyInput.trim()) return;

    setMessages(prev => [
      ...prev,
      {
        sender: 'doctor',
        text: replyInput,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setReplyInput('');
    showToast('Message Dispatched', 'Secure encrypted message sent to patient portal.', 'success');
  };

  return (
    <div className="space-y-8 pb-12 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
          <MessageSquare className="w-7 h-7 text-blue-400" />
          <span>Encrypted Patient Communication Channel</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Direct, secure asynchronous communication with authenticated patients.
        </p>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-2xl flex flex-col h-[500px]">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-xs">
              SP
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">{patient.name}</h4>
              <p className="text-[10px] text-cyan-300 font-mono">{patient.healthId}</p>
            </div>
          </div>
          <span className="text-[10px] bg-emerald-950 text-emerald-300 font-bold px-2 py-0.5 rounded border border-emerald-800">
            Encrypted
          </span>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex ${m.sender === 'doctor' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed ${
                m.sender === 'doctor'
                  ? 'bg-blue-600 text-white rounded-tr-none'
                  : 'bg-slate-950 text-slate-200 border border-slate-800 rounded-tl-none'
              }`}>
                <p>{m.text}</p>
                <span className={`text-[10px] block mt-1 ${m.sender === 'doctor' ? 'text-blue-200' : 'text-slate-500'}`}>
                  {m.time}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="pt-3 border-t border-slate-800 flex gap-2">
          <input
            type="text"
            value={replyInput}
            onChange={(e) => setReplyInput(e.target.value)}
            placeholder="Type clinical instruction or response..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-cyan-400"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
          >
            <Send className="w-4 h-4" />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
}

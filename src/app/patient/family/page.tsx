'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { 
  Users, 
  Plus, 
  Edit3, 
  Trash2, 
  Sparkles, 
  Heart, 
  Activity, 
  AlertTriangle, 
  CheckCircle2, 
  User, 
  X,
  Check
} from 'lucide-react';
import { FamilyMemberHistory } from '@/types';

export default function FamilyHealthGraphPage() {
  const { patient, addFamilyMember, updateFamilyMember, deleteFamilyMember, showToast } = useApp();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    relation: 'mother' as any,
    relationName: '',
    age: 45,
    gender: 'Female' as any,
    isDeceased: false,
    conditionsText: '',
    allergiesText: '',
    notes: ''
  });

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({
      relation: 'mother',
      relationName: '',
      age: 45,
      gender: 'Female',
      isDeceased: false,
      conditionsText: '',
      allergiesText: '',
      notes: ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (member: FamilyMemberHistory) => {
    setEditingId(member.id);
    setFormData({
      relation: member.relation,
      relationName: member.relationName,
      age: member.age || 40,
      gender: member.gender || 'Female',
      isDeceased: !!member.isDeceased,
      conditionsText: member.conditions.join(', '),
      allergiesText: member.allergies?.join(', ') || '',
      notes: member.notes || ''
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const conditions = formData.conditionsText.split(',').map(s => s.trim()).filter(Boolean);
    const allergies = formData.allergiesText.split(',').map(s => s.trim()).filter(Boolean);

    if (editingId) {
      updateFamilyMember(editingId, {
        relation: formData.relation,
        relationName: formData.relationName,
        age: formData.age,
        gender: formData.gender,
        isDeceased: formData.isDeceased,
        conditions,
        allergies,
        notes: formData.notes
      });
    } else {
      addFamilyMember({
        relation: formData.relation,
        relationName: formData.relationName,
        age: formData.age,
        gender: formData.gender,
        isDeceased: formData.isDeceased,
        conditions,
        allergies,
        notes: formData.notes
      });
    }

    setIsModalOpen(false);
  };

  const getRelationBadgeColor = (relation: string) => {
    if (relation.includes('grand')) return 'bg-purple-100 text-purple-800 border-purple-200';
    if (relation === 'father' || relation === 'mother') return 'bg-blue-100 text-blue-800 border-blue-200';
    if (relation === 'sibling') return 'bg-teal-100 text-teal-800 border-teal-200';
    return 'bg-slate-100 text-slate-800 border-slate-200';
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
            <Users className="w-7 h-7 text-sky-600" />
            <span>Family Health Tree & Hereditary Risks</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Dynamic pedigree graph mapping multi-generational cardiovascular, metabolic, and genetic predispositions.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs flex items-center gap-2 transition-all self-start sm:self-center"
        >
          <Plus className="w-4 h-4" />
          <span>Add Family Member</span>
        </button>
      </div>

      {/* AI Hereditary Insights Banner */}
      <div className="medical-card p-6 bg-purple-50/70 border border-purple-200 space-y-3 shadow-sm">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-700" />
          <h3 className="font-bold text-sm text-purple-950 uppercase tracking-wide">
            AI Hereditary Risk Analysis
          </h3>
        </div>
        <p className="text-xs text-purple-900 leading-relaxed">
          Paternal early Coronary Artery Disease (Paternal CAD at 47) and maternal Type 2 Diabetes indicate familial clustering. The AI Clinical System recommends strict LDL target maintenance (&lt; 100 mg/dL), annual microvascular screening, and regular exercise telemetry.
        </p>
      </div>

      {/* Family Tree Visual Cards Grid */}
      <div className="space-y-4">
        <h3 className="font-bold text-base text-slate-900">Documented Family Members ({patient.familyHistory.length})</h3>

        {patient.familyHistory.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {patient.familyHistory.map((member) => (
              <div key={member.id} className="medical-card p-5 bg-white border border-slate-200 space-y-3 shadow-sm flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs border border-slate-200">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-base text-slate-900">{member.relationName}</h4>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${getRelationBadgeColor(member.relation)}`}>
                            {member.relation.replace('_', ' ')}
                          </span>
                          <span className="text-xs text-slate-500">
                            {member.age ? `Age ${member.age}` : ''} {member.isDeceased ? '(Deceased)' : ''}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenEdit(member)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-sky-600 hover:bg-slate-100 transition-colors"
                        title="Edit Member Details"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteFamilyMember(member.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-slate-100 transition-colors"
                        title="Delete Family Member"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Medical Conditions */}
                  <div className="pt-2">
                    <span className="text-[11px] font-bold text-slate-700 block mb-1">Diagnosed Health Conditions:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {member.conditions.length > 0 ? (
                        member.conditions.map((cond, idx) => (
                          <span key={idx} className="px-2.5 py-1 rounded-lg bg-red-50 text-red-800 border border-red-200 text-xs font-semibold">
                            {cond}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-slate-400 italic">No chronic conditions recorded</span>
                      )}
                    </div>
                  </div>

                  {member.notes && (
                    <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      {member.notes}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 space-y-3">
            <Users className="w-10 h-10 text-slate-400 mx-auto" />
            <div>
              <h4 className="font-bold text-slate-800 text-sm">No family members added yet</h4>
              <p className="text-xs text-slate-500 mt-1">Map your parents, grandparents, and siblings to assess hereditary cardiometabolic and genetic risks.</p>
            </div>
            <button
              onClick={handleOpenAdd}
              className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add First Family Member</span>
            </button>
          </div>
        )}
      </div>

      {/* Add / Edit Family Member Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white border border-slate-200 w-full max-w-lg rounded-2xl p-6 shadow-xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-slate-900">
                {editingId ? 'Edit Family Member Record' : 'Add Family Member to Health Tree'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Relationship *</label>
                  <select
                    value={formData.relation}
                    onChange={(e) => setFormData({ ...formData, relation: e.target.value as any })}
                    className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 font-medium focus:bg-white"
                  >
                    <option value="father">Father</option>
                    <option value="mother">Mother</option>
                    <option value="paternal_grandfather">Paternal Grandfather</option>
                    <option value="paternal_grandmother">Paternal Grandmother</option>
                    <option value="maternal_grandfather">Maternal Grandfather</option>
                    <option value="maternal_grandmother">Maternal Grandmother</option>
                    <option value="sibling">Sibling</option>
                    <option value="child">Child</option>
                    <option value="spouse">Spouse</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sunita Pandit"
                    value={formData.relationName}
                    onChange={(e) => setFormData({ ...formData, relationName: e.target.value })}
                    className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Age</label>
                  <input
                    type="number"
                    min="1"
                    max="120"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                    className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Living Status</label>
                  <select
                    value={formData.isDeceased ? 'deceased' : 'living'}
                    onChange={(e) => setFormData({ ...formData, isDeceased: e.target.value === 'deceased' })}
                    className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                  >
                    <option value="living">Living</option>
                    <option value="deceased">Deceased</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Medical Conditions (Comma separated)</label>
                <input
                  type="text"
                  placeholder="e.g. Type 2 Diabetes, Hypertension, CAD"
                  value={formData.conditionsText}
                  onChange={(e) => setFormData({ ...formData, conditionsText: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Known Allergies (Comma separated)</label>
                <input
                  type="text"
                  placeholder="e.g. Penicillin, Dust, Peanuts"
                  value={formData.allergiesText}
                  onChange={(e) => setFormData({ ...formData, allergiesText: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Clinical Notes / Age of Onset</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Diagnosed with CAD at age 47, managed with stent in 2021."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Check className="w-4 h-4" />
                  <span>{editingId ? 'Save Changes' : 'Add to Tree'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  UserRole, 
  LanguageCode, 
  HealthLiteracyMode, 
  DoctorContextMode,
  PatientProfile, 
  DoctorProfile, 
  Appointment, 
  SafetyCheckResult,
  FamilyMemberHistory,
  ScheduledDose,
  EmergencyHealthPayload,
  MedicationItem,
  HealthMetricEntry,
  AllergyIntolerance,
  MedicalCondition
} from '@/types';
import { DEMO_PATIENT, DOCTOR_ANANYA, OTHER_DOCTORS, DEMO_APPOINTMENTS } from '@/lib/mock-data';
import { translations } from '@/lib/translations';
import { AuditService } from '@/lib/audit-service';

interface AppContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  doctorContextMode: DoctorContextMode;
  setDoctorContextMode: (mode: DoctorContextMode) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  healthLiteracyMode: HealthLiteracyMode;
  setHealthLiteracyMode: (mode: HealthLiteracyMode) => void;
  t: (key: string) => string;
  patient: PatientProfile;
  setPatient: React.Dispatch<React.SetStateAction<PatientProfile>>;
  doctor: DoctorProfile;
  allDoctors: DoctorProfile[];
  verifyDoctor: (docId: string, status: 'verified' | 'rejected' | 'suspended') => void;
  appointments: Appointment[];
  bookAppointment: (apt: Partial<Appointment>) => void;
  
  // Clean New User Registration & Reset
  isNewUser: boolean;
  createBlankPatient: (data: {
    fullName: string;
    email: string;
    phone: string;
    dob: string;
    gender: 'Male' | 'Female' | 'Other';
    bloodGroup: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
    emergencyContactName: string;
    emergencyContactPhone: string;
    emergencyRelation: string;
    knownAllergies?: string;
    chronicConditions?: string;
  }) => void;
  resetToDemoPatient: () => void;
  
  // Medication & Dose Tracking
  addMedication: (med: Partial<MedicationItem>) => void;
  deleteMedication: (medId: string) => void;
  markScheduledDose: (doseId: string, status: 'taken' | 'skipped' | 'snoozed') => void;
  isExcessDoseDetected: boolean;
  clearExcessDoseWarning: () => void;
  logManualDose: (medId: string) => void;
  
  // Vitals & Health Metrics
  addHealthMetric: (metric: HealthMetricEntry) => void;
  addAllergy: (allergy: Partial<AllergyIntolerance>) => void;
  addCondition: (condition: Partial<MedicalCondition>) => void;
  
  // Document Upload & Extraction
  addReport: (report: any) => void;
  addTimelineEvent: (event: any) => void;
  
  // Family Graph CRUD
  addFamilyMember: (member: Omit<FamilyMemberHistory, 'id'>) => void;
  updateFamilyMember: (id: string, updates: Partial<FamilyMemberHistory>) => void;
  deleteFamilyMember: (id: string) => void;
  
  // Consent & Emergency
  updateConsent: (docId: string, permissions: any) => void;
  logEmergencyAccess: (reason: string, responderName: string) => void;
  updateEmergencyInfo: (updates: { bloodGroup?: any; allergies?: any; emergencyContacts?: any; importantNotes?: any }) => void;
  getSignedEmergencyPayload: () => EmergencyHealthPayload;
  
  // Modals & Prescriptions
  activePrescriptionWarnings: SafetyCheckResult[];
  setActivePrescriptionWarnings: (warnings: SafetyCheckResult[]) => void;
  isQRModalOpen: boolean;
  setIsQRModalOpen: (open: boolean) => void;
  qrModalMode: 'normal' | 'emergency' | 'doctor';
  setQrModalMode: (mode: 'normal' | 'emergency' | 'doctor') => void;
  showToast: (title: string, message: string, type?: 'success' | 'warning' | 'danger' | 'info') => void;
  toast: { title: string; message: string; type: 'success' | 'warning' | 'danger' | 'info'; id: number } | null;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>('patient');
  const [doctorContextMode, setDoctorContextMode] = useState<DoctorContextMode>('doctor');
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [healthLiteracyMode, setHealthLiteracyMode] = useState<HealthLiteracyMode>('simple');
  const [patient, setPatient] = useState<PatientProfile>(DEMO_PATIENT);
  const [doctor] = useState<DoctorProfile>(DOCTOR_ANANYA);
  const [allDoctors, setAllDoctors] = useState<DoctorProfile[]>([DOCTOR_ANANYA, ...OTHER_DOCTORS]);
  const [appointments, setAppointments] = useState<Appointment[]>(DEMO_APPOINTMENTS);
  const [activePrescriptionWarnings, setActivePrescriptionWarnings] = useState<SafetyCheckResult[]>([]);
  const [isQRModalOpen, setIsQRModalOpen] = useState<boolean>(false);
  const [qrModalMode, setQrModalMode] = useState<'normal' | 'emergency' | 'doctor'>('normal');
  const [toast, setToast] = useState<{ title: string; message: string; type: 'success' | 'warning' | 'danger' | 'info'; id: number } | null>(null);
  const [isExcessDoseDetected, setIsExcessDoseDetected] = useState<boolean>(false);
  const [isNewUser, setIsNewUser] = useState<boolean>(false);

  // Sync access logs from audit service on load
  useEffect(() => {
    const logs = AuditService.getLogs();
    setPatient(prev => ({ ...prev, accessLogs: logs }));
  }, []);

  const showToast = (title: string, message: string, type: 'success' | 'warning' | 'danger' | 'info' = 'info') => {
    const id = Date.now();
    setToast({ title, message, type, id });
    setTimeout(() => {
      setToast(curr => (curr?.id === id ? null : curr));
    }, 4000);
  };

  const t = (key: string): string => {
    return translations[language]?.[key] || translations['en']?.[key] || key;
  };

  const createBlankPatient = (data: {
    fullName: string;
    email: string;
    phone: string;
    dob: string;
    gender: 'Male' | 'Female' | 'Other';
    bloodGroup: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
    emergencyContactName: string;
    emergencyContactPhone: string;
    emergencyRelation: string;
    knownAllergies?: string;
    chronicConditions?: string;
  }) => {
    const randomSuffix = Math.floor(100000 + Math.random() * 900000);
    const newHealthId = `HP-2026-${randomSuffix}`;
    const today = new Date().toISOString().split('T')[0];

    // Calculate approximate age
    let age = 25;
    if (data.dob) {
      const birthYear = new Date(data.dob).getFullYear();
      if (!isNaN(birthYear)) {
        age = new Date().getFullYear() - birthYear;
      }
    }

    const newAllergies: AllergyIntolerance[] = data.knownAllergies ? [
      {
        id: `alg-${Date.now()}`,
        substance: data.knownAllergies,
        category: 'medication',
        criticality: 'high',
        reaction: 'Self-reported during health passport registration',
        recordedDate: today,
        verifiedByDoctor: false
      }
    ] : [];

    const newConditions: MedicalCondition[] = data.chronicConditions ? [
      {
        id: `cond-${Date.now()}`,
        code: 'R69',
        name: data.chronicConditions,
        category: 'chronic',
        diagnosedDate: today,
        status: 'active',
        diagnosedBy: 'Self-reported on registration',
        notes: 'Declared by patient during profile setup.'
      }
    ] : [];

    const blankProfile: PatientProfile = {
      id: `patient-${Date.now()}`,
      healthId: newHealthId,
      name: data.fullName,
      email: data.email,
      phone: data.phone,
      dob: data.dob || '2000-01-01',
      age: age || 25,
      gender: data.gender,
      bloodGroup: data.bloodGroup,
      heightCm: 170,
      weightKg: 65,
      bmi: 22.5,
      address: 'Registered Address',
      primaryDoctor: {
        name: 'Dr. Ananya Sharma',
        specialty: 'Internal Medicine & Cardiology',
        hospital: 'Max Super Speciality Hospital, Saket',
        phone: '+91 11 2651 5050'
      },
      healthScore: 92,
      adherencePercentage: 100,
      lastEmergencyQRUpdated: today,
      allergies: newAllergies,
      conditions: newConditions,
      medications: [],
      reports: [],
      timeline: [
        {
          id: `tl-${Date.now()}`,
          date: today,
          type: 'diagnosis',
          title: 'Digital Health Passport Initialized',
          description: `Account created for ${data.fullName}. Health ID ${newHealthId} cryptographically provisioned.`,
          doctor: 'System Authority',
          hospital: 'MediSphere AI Network',
          highlight: true
        }
      ],
      familyHistory: [],
      emergencyContacts: [
        {
          id: `ec-${Date.now()}`,
          name: data.emergencyContactName || 'Emergency Contact',
          relation: data.emergencyRelation || 'Family',
          phone: data.emergencyContactPhone || data.phone,
          isPrimary: true
        }
      ],
      healthMetrics: [
        {
          date: today,
          systolicBp: 120,
          diastolicBp: 80,
          heartRate: 72,
          fastingGlucose: 95,
          spO2: 99,
          weight: 65.0
        }
      ],
      consentSettings: [
        {
          doctorOrOrgId: 'doc-ananya-01',
          name: 'Dr. Ananya Sharma',
          roleOrHospital: 'Max Super Speciality Hospital',
          grantedDate: today,
          expiryDate: '2027-12-31',
          status: 'active',
          permissions: {
            medicalHistory: true,
            prescriptions: true,
            labReports: true,
            medications: true,
            familyHistory: true,
            emergencyDataOnly: false
          }
        }
      ],
      accessLogs: [],
      importantNotes: [],
      organDonor: true
    };

    setPatient(blankProfile);
    setAppointments([]);
    setIsNewUser(true);
    setRole('patient');
    showToast('New Health Passport Ready', `Welcome, ${data.fullName}! Your clean Health Passport is ready.`, 'success');
  };

  const resetToDemoPatient = () => {
    setPatient(DEMO_PATIENT);
    setAppointments(DEMO_APPOINTMENTS);
    setIsNewUser(false);
    showToast('Demo Profile Loaded', 'Loaded sample profile (Sawan Pandit) with full clinical history.', 'info');
  };

  const verifyDoctor = (docId: string, status: 'verified' | 'rejected' | 'suspended') => {
    setAllDoctors(prev => prev.map(d => {
      if (d.id === docId) {
        return { ...d, verified: status === 'verified', verificationStatus: status };
      }
      return d;
    }));
    showToast('Doctor Status Updated', `Physician record status set to ${status.toUpperCase()}.`, 'success');
  };

  const addMedication = (med: Partial<MedicationItem>) => {
    const newMedId = `med-${Date.now()}`;
    const today = new Date().toISOString().split('T')[0];

    const defaultSchedule: ScheduledDose[] = [
      {
        id: `dose-${Date.now()}-1`,
        medicationId: newMedId,
        medicationName: med.name || 'Prescribed Medicine',
        dosage: med.dosage || '500 mg',
        timeSlot: 'morning',
        scheduledTime: '08:00 AM',
        status: 'upcoming',
        instructions: med.instructions || 'Take after breakfast with water'
      },
      {
        id: `dose-${Date.now()}-2`,
        medicationId: newMedId,
        medicationName: med.name || 'Prescribed Medicine',
        dosage: med.dosage || '500 mg',
        timeSlot: 'evening',
        scheduledTime: '08:00 PM',
        status: 'upcoming',
        instructions: med.instructions || 'Take after dinner with water'
      }
    ];

    const newMed: MedicationItem = {
      id: newMedId,
      name: med.name || 'Medication',
      genericName: med.genericName || med.name || 'Active Molecule',
      dosage: med.dosage || '1 Tablet',
      frequency: med.frequency || 'Twice Daily (BD)',
      timing: med.timing || 'after_meal',
      route: med.route || 'Oral',
      startDate: today,
      status: 'active',
      prescribedBy: med.prescribedBy || 'Dr. Ananya Sharma',
      doctorHospital: med.doctorHospital || 'Max Super Speciality Hospital',
      instructions: med.instructions || 'Take with water after meals',
      purpose: med.purpose || 'Therapeutic management',
      scheduledDoses: defaultSchedule,
      plainExplanation: {
        whatIsIt: `${med.name} is a prescribed medication.`,
        whyPrescribed: med.purpose || 'Prescribed for symptom relief and condition management.',
        howToTake: med.instructions || 'Take as directed by your physician.',
        whatToAvoid: 'Do not exceed the recommended daily dose.',
        sideEffects: 'Consult physician if unusual symptoms develop.',
        whenToContactDoctor: 'Contact clinic if adverse reactions occur.'
      }
    };

    setPatient(prev => ({
      ...prev,
      medications: [newMed, ...prev.medications]
    }));

    showToast('Medication Added', `${newMed.name} added to your active prescription list.`, 'success');
  };

  const deleteMedication = (medId: string) => {
    setPatient(prev => ({
      ...prev,
      medications: prev.medications.filter(m => m.id !== medId)
    }));
    showToast('Medication Removed', 'Prescription item discontinued and removed.', 'info');
  };

  const addHealthMetric = (metric: HealthMetricEntry) => {
    setPatient(prev => ({
      ...prev,
      healthMetrics: [...prev.healthMetrics, metric],
      weightKg: metric.weight || prev.weightKg
    }));
    showToast('Vitals Recorded', 'New telemetry readings saved and plotted on your health trends.', 'success');
  };

  const addAllergy = (allergy: Partial<AllergyIntolerance>) => {
    const newAllergy: AllergyIntolerance = {
      id: `alg-${Date.now()}`,
      substance: allergy.substance || 'Allergen',
      category: allergy.category || 'medication',
      criticality: allergy.criticality || 'high',
      reaction: allergy.reaction || 'Adverse reaction reported',
      recordedDate: new Date().toISOString().split('T')[0],
      verifiedByDoctor: false
    };

    setPatient(prev => ({
      ...prev,
      allergies: [...prev.allergies, newAllergy],
      lastEmergencyQRUpdated: new Date().toISOString().split('T')[0]
    }));

    showToast('Allergy Flag Added', `${newAllergy.substance} added to your clinical safety shield.`, 'warning');
  };

  const addCondition = (condition: Partial<MedicalCondition>) => {
    const newCondition: MedicalCondition = {
      id: `cond-${Date.now()}`,
      code: condition.code || 'R69',
      name: condition.name || 'Medical Condition',
      category: condition.category || 'chronic',
      diagnosedDate: new Date().toISOString().split('T')[0],
      status: condition.status || 'active',
      diagnosedBy: condition.diagnosedBy || 'Attending Physician',
      notes: condition.notes || 'Recorded in patient profile.'
    };

    setPatient(prev => ({
      ...prev,
      conditions: [...prev.conditions, newCondition]
    }));

    showToast('Diagnosis Added', `${newCondition.name} added to your problem list.`, 'success');
  };

  const markScheduledDose = (doseId: string, status: 'taken' | 'skipped' | 'snoozed') => {
    setPatient(prev => {
      let doseFound = false;
      const updatedMeds = prev.medications.map(med => {
        if (!med.scheduledDoses) return med;

        const updatedDoses = med.scheduledDoses.map(dose => {
          if (dose.id === doseId) {
            doseFound = true;
            return {
              ...dose,
              status,
              takenAt: status === 'taken' ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : undefined
            };
          }
          return dose;
        });

        return { ...med, scheduledDoses: updatedDoses };
      });

      const totalDoses = updatedMeds.flatMap(m => m.scheduledDoses || []).length;
      const takenDoses = updatedMeds.flatMap(m => m.scheduledDoses || []).filter(d => d.status === 'taken').length;
      const avgAdherence = totalDoses > 0 ? Math.round((takenDoses / totalDoses) * 100) : 100;

      return {
        ...prev,
        medications: updatedMeds,
        adherencePercentage: avgAdherence
      };
    });

    if (status === 'taken') {
      showToast('Scheduled Dose Logged', 'Marked as taken on time. Excellent adherence!', 'success');
    } else if (status === 'skipped') {
      showToast('Dose Skipped', 'Recorded as skipped for clinical tracking.', 'warning');
    } else {
      showToast('Reminder Snoozed', 'We will alert you again in 30 minutes.', 'info');
    }
  };

  const logManualDose = (medId: string) => {
    const med = patient.medications.find(m => m.id === medId);
    if (!med) return;

    const takenToday = med.scheduledDoses?.filter(d => d.status === 'taken').length || 0;
    const totalScheduled = med.scheduledDoses?.length || 2;

    if (takenToday >= totalScheduled) {
      setIsExcessDoseDetected(true);
      showToast('⚠️ DOSE LIMIT EXCEEDED', `You have already logged all ${totalScheduled} prescribed doses for ${med.name} today.`, 'danger');
      return;
    }

    showToast('Dose Logged', `Recorded additional dose of ${med.name}.`, 'success');
  };

  const clearExcessDoseWarning = () => {
    setIsExcessDoseDetected(false);
  };

  const addFamilyMember = (member: Omit<FamilyMemberHistory, 'id'>) => {
    const newMember: FamilyMemberHistory = {
      ...member,
      id: `fam-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`
    };
    setPatient(prev => ({
      ...prev,
      familyHistory: [...prev.familyHistory, newMember]
    }));
    showToast('Family Member Added', `${member.relationName} was added to your hereditary tree.`, 'success');
  };

  const updateFamilyMember = (id: string, updates: Partial<FamilyMemberHistory>) => {
    setPatient(prev => ({
      ...prev,
      familyHistory: prev.familyHistory.map(f => f.id === id ? { ...f, ...updates } : f)
    }));
    showToast('Family Record Updated', 'Hereditary history details updated.', 'success');
  };

  const deleteFamilyMember = (id: string) => {
    setPatient(prev => ({
      ...prev,
      familyHistory: prev.familyHistory.filter(f => f.id !== id)
    }));
    showToast('Member Removed', 'Family member removed from your health graph.', 'info');
  };

  const addReport = (report: any) => {
    setPatient(prev => ({
      ...prev,
      reports: [report, ...prev.reports]
    }));
    showToast('Report Added', `${report.title} is now integrated into your health record.`, 'success');
  };

  const addTimelineEvent = (event: any) => {
    setPatient(prev => ({
      ...prev,
      timeline: [event, ...prev.timeline]
    }));
  };

  const updateConsent = (docId: string, permissions: any) => {
    setPatient(prev => ({
      ...prev,
      consentSettings: prev.consentSettings.map(c => 
        c.doctorOrOrgId === docId ? { ...c, permissions: { ...c.permissions, ...permissions } } : c
      )
    }));
    showToast('Consent Updated', 'Data sharing authorization permissions updated instantly.', 'success');
  };

  const updateEmergencyInfo = (updates: { bloodGroup?: any; allergies?: any; emergencyContacts?: any; importantNotes?: any }) => {
    const today = new Date().toISOString().split('T')[0];
    setPatient(prev => ({
      ...prev,
      ...updates,
      lastEmergencyQRUpdated: today
    }));
    showToast('Emergency Profile Updated', `New emergency QR generated and signed on ${today}.`, 'success');
  };

  const getSignedEmergencyPayload = (): EmergencyHealthPayload => {
    return {
      version: '1.0',
      healthId: patient.healthId,
      name: patient.name,
      bloodGroup: patient.bloodGroup,
      criticalAllergies: patient.allergies.filter(a => a.criticality === 'high').map(a => a.substance),
      criticalConditions: patient.conditions.filter(c => c.status === 'active').map(c => c.name),
      criticalMedications: patient.medications.filter(m => m.status === 'active').map(m => `${m.name} ${m.dosage}`),
      emergencyContacts: patient.emergencyContacts.map(c => ({ name: c.name, relation: c.relation, phone: c.phone })),
      primaryDoctor: {
        name: patient.primaryDoctor.name,
        hospital: patient.primaryDoctor.hospital,
        phone: patient.primaryDoctor.phone
      },
      emergencyInstructions: 'Patient has life-threatening Penicillin allergy. In cardiac or acute respiratory distress, establish airway and administer standard non-beta-lactam protocols.',
      issuedDate: patient.lastEmergencyQRUpdated || '2026-08-19',
      signature: 'SHA256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
    };
  };

  const logEmergencyAccess = (reason: string, responderName: string) => {
    const entry = AuditService.logAccess({
      accessorName: responderName || 'Emergency First Responder',
      accessorRole: 'Emergency EMT',
      hospitalOrFacility: 'EMS Emergency Field Unit',
      action: 'Emergency Health Profile Scanned & Accessed',
      accessedData: ['Critical Allergies', 'Blood Group', 'Emergency Contacts', 'Active Medications'],
      reason: reason || 'Pre-hospital Acute Emergency Evaluation',
      isEmergency: true
    });

    setPatient(prev => ({
      ...prev,
      accessLogs: [entry, ...prev.accessLogs.filter(l => l.id !== entry.id)]
    }));
  };

  const bookAppointment = (apt: Partial<Appointment>) => {
    const newApt: Appointment = {
      id: `apt-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      patientId: patient.id,
      patientName: patient.name,
      doctorId: apt.doctorId || 'doc-ananya-01',
      doctorName: apt.doctorName || 'Dr. Ananya Sharma',
      doctorSpecialty: apt.doctorSpecialty || 'Cardiology & Internal Medicine',
      hospital: apt.hospital || 'Max Super Speciality Hospital, Saket',
      dateTime: apt.dateTime || 'Tomorrow at 10:00 AM',
      mode: apt.mode || 'in_person',
      status: 'confirmed',
      chiefComplaint: apt.chiefComplaint || 'Routine Health Consultation',
      tokenNumber: `A-${Math.floor(100 + Math.random() * 900)}`
    };

    setAppointments(prev => [newApt, ...prev]);
    showToast('Appointment Booked', `Confirmed with ${newApt.doctorName}. Token: ${newApt.tokenNumber}`, 'success');
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        doctorContextMode,
        setDoctorContextMode,
        language,
        setLanguage,
        healthLiteracyMode,
        setHealthLiteracyMode,
        t,
        patient,
        setPatient,
        doctor,
        allDoctors,
        verifyDoctor,
        appointments,
        bookAppointment,
        isNewUser,
        createBlankPatient,
        resetToDemoPatient,
        addMedication,
        deleteMedication,
        markScheduledDose,
        isExcessDoseDetected,
        clearExcessDoseWarning,
        logManualDose,
        addHealthMetric,
        addAllergy,
        addCondition,
        addReport,
        addTimelineEvent,
        addFamilyMember,
        updateFamilyMember,
        deleteFamilyMember,
        updateConsent,
        logEmergencyAccess,
        updateEmergencyInfo,
        getSignedEmergencyPayload,
        activePrescriptionWarnings,
        setActivePrescriptionWarnings,
        isQRModalOpen,
        setIsQRModalOpen,
        qrModalMode,
        setQrModalMode,
        showToast,
        toast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

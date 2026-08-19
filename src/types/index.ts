export type UserRole = 'patient' | 'doctor' | 'admin' | 'emergency_responder';

export type LanguageCode = 'en' | 'hi' | 'ne';

export type HealthLiteracyMode = 'professional' | 'simple' | 'very_simple';

export type DoctorContextMode = 'doctor' | 'patient';

export type DoctorVerificationStatus = 'verified' | 'pending' | 'suspended' | 'rejected';

export interface AllergyIntolerance {
  id: string;
  substance: string;
  category: 'medication' | 'food' | 'environment' | 'biologic';
  criticality: 'high' | 'medium' | 'low';
  reaction: string;
  recordedDate: string;
  verifiedByDoctor: boolean;
}

export interface ScheduledDose {
  id: string;
  medicationId: string;
  medicationName: string;
  dosage: string;
  timeSlot: 'morning' | 'afternoon' | 'evening' | 'night';
  scheduledTime: string; // e.g. '08:00 AM'
  status: 'upcoming' | 'taken' | 'skipped' | 'snoozed';
  takenAt?: string;
  instructions?: string;
}

export interface MedicationItem {
  id: string;
  name: string;
  genericName: string;
  dosage: string;
  frequency: string;
  timing: 'before_meal' | 'after_meal' | 'with_meal' | 'anytime';
  route: string;
  startDate: string;
  endDate?: string;
  status: 'active' | 'completed' | 'discontinued';
  prescribedBy: string;
  doctorHospital: string;
  instructions: string;
  purpose: string;
  remainingDays?: number;
  adherenceRate?: number;
  scheduledDoses?: ScheduledDose[];
  plainExplanation?: {
    whatIsIt: string;
    whyPrescribed: string;
    howToTake: string;
    whatToAvoid: string;
    sideEffects: string;
    whenToContactDoctor: string;
  };
}

export interface MedicationSchedule {
  id: string;
  medicationId: string;
  timeSlot: 'Morning (8:00 AM)' | 'Afternoon (1:00 PM)' | 'Evening (8:00 PM)' | 'Night (10:00 PM)';
  taken: boolean;
  skipped: boolean;
  snoozedUntil?: string;
  date: string;
}

export interface MedicalCondition {
  id: string;
  code: string;
  name: string;
  category: 'chronic' | 'acute' | 'surgical' | 'past';
  diagnosedDate: string;
  status: 'active' | 'in_remission' | 'resolved';
  diagnosedBy: string;
  notes: string;
  icdCode?: string;
}

export interface LabResultItem {
  parameter: string;
  value: number | string;
  unit: string;
  referenceRange: string;
  flag: 'normal' | 'low' | 'high' | 'critical';
}

export interface LabReport {
  id: string;
  title: string;
  category: 'blood' | 'radiology' | 'pathology' | 'cardiac' | 'urinalysis';
  date: string;
  orderingDoctor: string;
  laboratory: string;
  summary: string;
  results: LabResultItem[];
  fileUrl?: string;
  aiExtracted: boolean;
  status: 'final' | 'preliminary';
  rawDocumentUrl?: string;
  confidenceScore?: number;
}

export interface TimelineEvent {
  id: string;
  date: string;
  type: 'diagnosis' | 'medication_start' | 'medication_change' | 'lab_report' | 'consultation' | 'hospitalization' | 'vaccination' | 'surgery';
  title: string;
  description: string;
  doctor: string;
  hospital: string;
  details?: {
    diagnosis?: string;
    prescription?: string[];
    labsSummary?: string;
    notes?: string;
  };
  highlight?: boolean;
}

export interface FamilyMemberHistory {
  id: string;
  relation: 'father' | 'mother' | 'paternal_grandfather' | 'paternal_grandmother' | 'maternal_grandfather' | 'maternal_grandmother' | 'sibling' | 'child' | 'spouse' | 'other';
  relationName: string;
  age?: number;
  gender?: 'Male' | 'Female' | 'Other';
  isDeceased?: boolean;
  conditions: string[];
  allergies?: string[];
  notes?: string;
  ageAtOnset?: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
  altPhone?: string;
  address?: string;
  isPrimary: boolean;
}

export interface HealthMetricEntry {
  date: string;
  systolicBp?: number;
  diastolicBp?: number;
  heartRate?: number;
  fastingGlucose?: number;
  postPrandialGlucose?: number;
  spO2?: number;
  weight?: number;
  cholesterolTotal?: number;
}

export interface ConsentSetting {
  doctorOrOrgId: string;
  name: string;
  roleOrHospital: string;
  grantedDate: string;
  expiryDate: string;
  status: 'active' | 'revoked' | 'expired';
  permissions: {
    medicalHistory: boolean;
    prescriptions: boolean;
    labReports: boolean;
    medications: boolean;
    familyHistory: boolean;
    emergencyDataOnly: boolean;
  };
}

export interface AccessLogEntry {
  id: string;
  timestamp: string;
  accessorName: string;
  accessorRole: 'Doctor' | 'Emergency EMT' | 'Admin' | 'Specialist' | 'Hospital Staff';
  hospitalOrFacility: string;
  action: string;
  accessedData: string[];
  reason: string;
  isEmergency: boolean;
  ipAddress?: string;
}

export interface PatientProfile {
  id: string;
  healthId: string;
  name: string;
  age: number;
  dob: string;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
  heightCm: number;
  weightKg: number;
  bmi: number;
  phone: string;
  email: string;
  address: string;
  primaryDoctor: {
    name: string;
    specialty: string;
    hospital: string;
    phone: string;
  };
  healthScore: number;
  adherencePercentage: number;
  allergies: AllergyIntolerance[];
  conditions: MedicalCondition[];
  medications: MedicationItem[];
  reports: LabReport[];
  timeline: TimelineEvent[];
  familyHistory: FamilyMemberHistory[];
  emergencyContacts: EmergencyContact[];
  healthMetrics: HealthMetricEntry[];
  consentSettings: ConsentSetting[];
  accessLogs: AccessLogEntry[];
  importantNotes: string[];
  implantedDevices?: string[];
  organDonor?: boolean;
  lastEmergencyQRUpdated?: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  title: string;
  specialty: string;
  licenseNumber: string;
  hospital: string;
  department: string;
  experienceYears: number;
  rating: number;
  reviewsCount: number;
  languages: string[];
  avatarUrl: string;
  about: string;
  consultationFee: number;
  availableDays: string[];
  verified: boolean;
  verificationStatus?: DoctorVerificationStatus;
  email?: string;
  phone?: string;
  location?: string;
}

export interface ConsultationNote {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  hospital: string;
  date: string;
  chiefComplaint: string;
  historyOfPresentIllness: string;
  physicalExamination: string;
  assessment: string;
  plan: string;
  followUpDays: number;
  status: 'draft' | 'approved' | 'signed';
  aiGenerated: boolean;
}

export interface PrescriptionDraftItem {
  medicineName: string;
  genericName?: string;
  dosage: string;
  frequency: string;
  duration: string;
  timing: string;
  route: string;
  specialInstructions: string;
}

export interface SafetyCheckResult {
  severity: 'safe' | 'low' | 'moderate' | 'critical';
  title: string;
  description: string;
  conflictType: 'allergy' | 'drug_drug' | 'duplicate' | 'dose' | 'age_condition';
  violatingItem?: string;
  matchedPatientRecord?: string;
  explanation: string;
  recommendedAction: string;
  overrideRequired: boolean;
}

export interface TriageEvaluation {
  riskLevel: 'LOW' | 'MODERATE' | 'HIGH' | 'EMERGENCY';
  summary: string;
  potentialConsiderations: string[];
  redFlagAlerts: string[];
  safeSelfCareSteps: string[];
  recommendedDoctorSpecialty?: string;
  timeframeToSeekCare: string;
  emergencyActionRequired: boolean;
  disclaimer: string;
}

export interface ReferralPacket {
  id: string;
  patientId: string;
  patientName: string;
  patientHealthId: string;
  referringDoctor: string;
  targetSpecialty: string;
  targetDoctor?: string;
  urgency: 'routine' | 'urgent' | 'emergency';
  clinicalReason: string;
  aiClinicalSummary: string;
  attachedLabReportIds: string[];
  date: string;
  status: 'pending' | 'accepted' | 'completed';
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  hospital: string;
  dateTime: string;
  mode: 'in_person' | 'video' | 'follow_up';
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
  chiefComplaint: string;
  tokenNumber: string;
}

export interface EmergencyHealthPayload {
  version: string;
  healthId: string;
  name: string;
  bloodGroup: string;
  criticalAllergies: string[];
  criticalConditions: string[];
  criticalMedications: string[];
  emergencyContacts: { name: string; relation: string; phone: string }[];
  primaryDoctor: { name: string; hospital: string; phone: string };
  emergencyInstructions: string;
  issuedDate: string;
  signature: string;
}

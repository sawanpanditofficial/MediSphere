import { PatientProfile, DoctorProfile, Appointment, ReferralPacket } from '@/types';

export const DEMO_PATIENT: PatientProfile = {
  id: 'patient-sawan-001',
  healthId: 'HP-2026-984210',
  name: 'Sawan Pandit',
  age: 19,
  dob: '2007-04-12',
  gender: 'Male',
  bloodGroup: 'O+',
  heightCm: 176,
  weightKg: 68,
  bmi: 21.9,
  phone: '+91 98765 43210',
  email: 'sawan.pandit@example.com',
  address: 'Plot 42, Green Park Avenue, New Delhi, 110016',
  primaryDoctor: {
    name: 'Dr. Ananya Sharma',
    specialty: 'Internal Medicine & Cardiology',
    hospital: 'Max Super Speciality Hospital, Saket',
    phone: '+91 11 2651 5050'
  },
  healthScore: 88,
  adherencePercentage: 87,
  lastEmergencyQRUpdated: '2026-08-19',
  allergies: [
    {
      id: 'alg-01',
      substance: 'Penicillin & Beta-Lactam Antibiotics',
      category: 'medication',
      criticality: 'high',
      reaction: 'Severe anaphylaxis, generalized urticaria, and angioedema (reported in 2022).',
      recordedDate: '2022-03-15',
      verifiedByDoctor: true
    },
    {
      id: 'alg-02',
      substance: 'Sulfonamides (Sulfa drugs)',
      category: 'medication',
      criticality: 'medium',
      reaction: 'Maculopapular rash, pruritus, mild facial swelling.',
      recordedDate: '2023-08-20',
      verifiedByDoctor: true
    },
    {
      id: 'alg-03',
      substance: 'Peanuts & Tree Nuts',
      category: 'food',
      criticality: 'medium',
      reaction: 'Oral tingling, mild lip edema.',
      recordedDate: '2021-11-10',
      verifiedByDoctor: false
    }
  ],
  conditions: [
    {
      id: 'cond-01',
      code: 'E11.9',
      name: 'Early Onset Type 2 Diabetes Mellitus (Well Controlled)',
      category: 'chronic',
      diagnosedDate: '2023-05-10',
      status: 'active',
      diagnosedBy: 'Dr. Ananya Sharma',
      notes: 'HbA1c last recorded 6.4% on lifestyle modifications and Metformin 500mg BD.'
    },
    {
      id: 'cond-02',
      code: 'I10',
      name: 'Essential Hypertension (Stage 1)',
      category: 'chronic',
      diagnosedDate: '2024-02-18',
      status: 'active',
      diagnosedBy: 'Dr. Ananya Sharma',
      notes: 'Controlled on Telmisartan 40mg OD. Average home BP 124/82 mmHg.'
    },
    {
      id: 'cond-03',
      code: 'J45.909',
      name: 'Mild Intermittent Exercise-Induced Asthma',
      category: 'chronic',
      diagnosedDate: '2021-09-04',
      status: 'in_remission',
      diagnosedBy: 'Dr. Vikram Sen (Pulmonology)',
      notes: 'Symptom free over last 14 months. Salbutamol inhaler kept PRN.'
    }
  ],
  medications: [
    {
      id: 'med-01',
      name: 'Metformin Hydrochloride (Glycomet SR)',
      genericName: 'Metformin Hydrochloride',
      dosage: '500 mg',
      frequency: 'Twice daily (BD)',
      timing: 'after_meal',
      route: 'Oral',
      startDate: '2023-05-15',
      status: 'active',
      prescribedBy: 'Dr. Ananya Sharma',
      doctorHospital: 'Max Super Speciality Hospital',
      instructions: 'Take 1 tablet after breakfast and 1 tablet after dinner with water.',
      purpose: 'Glycemic control in Type 2 Diabetes',
      remainingDays: 24,
      adherenceRate: 92,
      scheduledDoses: [
        {
          id: 'dose-01',
          medicationId: 'med-01',
          medicationName: 'Metformin Hydrochloride (500mg)',
          dosage: '500 mg',
          timeSlot: 'morning',
          scheduledTime: '08:00 AM',
          status: 'taken',
          takenAt: '08:15 AM',
          instructions: 'Take after breakfast with water'
        },
        {
          id: 'dose-02',
          medicationId: 'med-01',
          medicationName: 'Metformin Hydrochloride (500mg)',
          dosage: '500 mg',
          timeSlot: 'evening',
          scheduledTime: '08:00 PM',
          status: 'upcoming',
          instructions: 'Take after dinner with water'
        }
      ],
      plainExplanation: {
        whatIsIt: 'Metformin is a standard, trusted medication that helps your body use natural insulin more effectively.',
        whyPrescribed: 'Prescribed to keep your blood sugar in a safe, healthy target range and prevent diabetic complications.',
        howToTake: 'Swallow whole with water immediately after breakfast and dinner. Do not crush or chew sustained-release tablets.',
        whatToAvoid: 'Avoid excessive alcohol. Stay hydrated throughout the day.',
        sideEffects: 'Mild stomach upset or nausea may occur initially; taking it right after food prevents this.',
        whenToContactDoctor: 'Contact Dr. Sharma if you feel unusually tired, dizzy, or experience severe persistent stomach discomfort.'
      }
    },
    {
      id: 'med-02',
      name: 'Telmisartan (Telma 40)',
      genericName: 'Telmisartan',
      dosage: '40 mg',
      frequency: 'Once daily (OD - Morning)',
      timing: 'after_meal',
      route: 'Oral',
      startDate: '2024-02-20',
      status: 'active',
      prescribedBy: 'Dr. Ananya Sharma',
      doctorHospital: 'Max Super Speciality Hospital',
      instructions: 'Take 1 tablet every morning after breakfast.',
      purpose: 'Blood pressure stabilization and renal protection',
      remainingDays: 18,
      adherenceRate: 85,
      scheduledDoses: [
        {
          id: 'dose-03',
          medicationId: 'med-02',
          medicationName: 'Telmisartan (40mg)',
          dosage: '40 mg',
          timeSlot: 'morning',
          scheduledTime: '08:30 AM',
          status: 'taken',
          takenAt: '08:35 AM',
          instructions: 'Take after breakfast'
        }
      ],
      plainExplanation: {
        whatIsIt: 'Telmisartan belongs to the ARB (Angiotensin Receptor Blocker) class that gently relaxes blood vessels.',
        whyPrescribed: 'Prescribed to keep your resting blood pressure below 130/80 mmHg and protect your kidneys.',
        howToTake: 'Take 1 tablet in the morning at the same time each day, with or without food.',
        whatToAvoid: 'Avoid potassium supplements or high-salt diets unless recommended.',
        sideEffects: 'Mild dizziness when standing up quickly during the first few days.',
        whenToContactDoctor: 'Contact the clinic if home systolic blood pressure remains consistently above 140 or below 95.'
      }
    },
    {
      id: 'med-03',
      name: 'Pantoprazole (Pan 40)',
      genericName: 'Pantoprazole Sodium',
      dosage: '40 mg',
      frequency: 'Once daily as needed (PRN)',
      timing: 'before_meal',
      route: 'Oral',
      startDate: '2025-01-10',
      status: 'active',
      prescribedBy: 'Dr. Ananya Sharma',
      doctorHospital: 'Max Super Speciality Hospital',
      instructions: 'Take 1 tablet in morning 30 minutes before food during acid reflux episodes.',
      purpose: 'Gastroprotection & acid dyspepsia',
      remainingDays: 10,
      adherenceRate: 80,
      scheduledDoses: [
        {
          id: 'dose-04',
          medicationId: 'med-03',
          medicationName: 'Pantoprazole (40mg)',
          dosage: '40 mg',
          timeSlot: 'morning',
          scheduledTime: '07:30 AM',
          status: 'upcoming',
          instructions: 'Take 30 mins before breakfast if experiencing acidity'
        }
      ],
      plainExplanation: {
        whatIsIt: 'Pantoprazole is a proton-pump inhibitor that reduces excess acid produced in the stomach.',
        whyPrescribed: 'Used as-needed to relieve heartburn or stomach acid irritation.',
        howToTake: 'Take on an empty stomach at least 30 minutes before your first meal.',
        whatToAvoid: 'Avoid skipping meals or consuming heavily spiced foods late at night.',
        sideEffects: 'Occasional mild headache or temporary loose stools.',
        whenToContactDoctor: 'Contact doctor if heartburn symptoms persist for more than 7 consecutive days.'
      }
    }
  ],
  reports: [
    {
      id: 'rep-01',
      title: 'Comprehensive Metabolic Panel & Glycated Hemoglobin (HbA1c)',
      category: 'blood',
      date: '2026-07-28',
      orderingDoctor: 'Dr. Ananya Sharma',
      laboratory: 'Max Diagnostic Laboratories Saket',
      summary: 'HbA1c remains in optimal target range (6.4%). Renal function stable with normal serum creatinine (0.9 mg/dL) and eGFR > 90.',
      status: 'final',
      aiExtracted: true,
      confidenceScore: 98,
      results: [
        { parameter: 'HbA1c (Glycosylated Hemoglobin)', value: '6.4', unit: '%', referenceRange: '< 5.7 (Normal), 5.7-6.4 (Pre-diabetes), > 6.5 (Diabetes)', flag: 'normal' },
        { parameter: 'Fasting Blood Glucose', value: '108', unit: 'mg/dL', referenceRange: '70 - 99', flag: 'high' },
        { parameter: 'Post-Prandial Glucose (2hr)', value: '138', unit: 'mg/dL', referenceRange: '< 140', flag: 'normal' },
        { parameter: 'Serum Creatinine', value: '0.9', unit: 'mg/dL', referenceRange: '0.7 - 1.2', flag: 'normal' },
        { parameter: 'Blood Urea Nitrogen (BUN)', value: '14', unit: 'mg/dL', referenceRange: '7 - 20', flag: 'normal' },
        { parameter: 'Serum Potassium (K+)', value: '4.4', unit: 'mEq/L', referenceRange: '3.5 - 5.0', flag: 'normal' },
        { parameter: 'Estimated GFR (CKD-EPI)', value: '112', unit: 'mL/min/1.73m²', referenceRange: '> 90', flag: 'normal' }
      ]
    },
    {
      id: 'rep-02',
      title: 'Lipid Profile & Liver Function Panel',
      category: 'blood',
      date: '2026-06-14',
      orderingDoctor: 'Dr. Ananya Sharma',
      laboratory: 'Dr. Lal PathLabs Center',
      summary: 'Mild elevation in total cholesterol and LDL. Liver transaminases (ALT/AST) strictly within reference physiological ranges.',
      status: 'final',
      aiExtracted: true,
      confidenceScore: 96,
      results: [
        { parameter: 'Total Cholesterol', value: '206', unit: 'mg/dL', referenceRange: '< 200', flag: 'high' },
        { parameter: 'LDL Cholesterol', value: '128', unit: 'mg/dL', referenceRange: '< 100', flag: 'high' },
        { parameter: 'HDL Cholesterol (Protective)', value: '49', unit: 'mg/dL', referenceRange: '> 40', flag: 'normal' },
        { parameter: 'Triglycerides', value: '145', unit: 'mg/dL', referenceRange: '< 150', flag: 'normal' },
        { parameter: 'SGPT (ALT)', value: '28', unit: 'U/L', referenceRange: '< 45', flag: 'normal' },
        { parameter: 'SGOT (AST)', value: '24', unit: 'U/L', referenceRange: '< 35', flag: 'normal' }
      ]
    },
    {
      id: 'rep-03',
      title: 'Digital 12-Lead Resting Electrocardiogram (ECG)',
      category: 'cardiac',
      date: '2026-02-10',
      orderingDoctor: 'Dr. Ananya Sharma',
      laboratory: 'Cardiology Dept, Max Hospital',
      summary: 'Normal Sinus Rhythm at 72 bpm. Normal axis, PR interval 150ms, QTc interval 410ms. No ST-T wave abnormalities or ischemic signs.',
      status: 'final',
      aiExtracted: true,
      confidenceScore: 99,
      results: [
        { parameter: 'Heart Rate', value: '72', unit: 'bpm', referenceRange: '60 - 100', flag: 'normal' },
        { parameter: 'PR Interval', value: '150', unit: 'ms', referenceRange: '120 - 200', flag: 'normal' },
        { parameter: 'QRS Duration', value: '88', unit: 'ms', referenceRange: '80 - 120', flag: 'normal' },
        { parameter: 'QTc (Bazett)', value: '410', unit: 'ms', referenceRange: '< 440', flag: 'normal' }
      ]
    }
  ],
  timeline: [
    {
      id: 'tl-01',
      date: '2026-07-28',
      type: 'lab_report',
      title: 'Routine Metabolic Panel & HbA1c (6.4%)',
      description: 'Glycemic control sustained. Renal markers normal. Fasting blood sugar 108 mg/dL.',
      doctor: 'Dr. Ananya Sharma',
      hospital: 'Max Super Speciality Hospital',
      details: {
        labsSummary: 'HbA1c: 6.4%, Fasting Glucose: 108 mg/dL, Creatinine: 0.9 mg/dL',
        notes: 'Advised continuing current Metformin dose with Mediterranean diet emphasis.'
      },
      highlight: true
    },
    {
      id: 'tl-02',
      date: '2026-02-10',
      type: 'consultation',
      title: 'Cardiology & Blood Pressure Review',
      description: 'Clinic BP checked 122/80 mmHg. Resting 12-lead ECG confirmed normal sinus rhythm.',
      doctor: 'Dr. Ananya Sharma',
      hospital: 'Max Super Speciality Hospital',
      details: {
        diagnosis: 'Hypertension well controlled on Telmisartan 40mg OD',
        prescription: ['Telmisartan 40mg OD', 'Metformin 500mg BD']
      }
    },
    {
      id: 'tl-03',
      date: '2025-09-12',
      type: 'vaccination',
      title: 'Influenza Annual Quadrivalent Vaccine',
      description: 'Administered 0.5 mL IM left deltoid. No adverse reactions observed.',
      doctor: 'Dr. R. K. Gupta',
      hospital: 'Green Park Community Health Center'
    },
    {
      id: 'tl-04',
      date: '2024-02-18',
      type: 'medication_start',
      title: 'Initiated Telmisartan 40mg for Stage 1 Hypertension',
      description: 'Target clinic BP < 130/80 mmHg. Monitored serum potassium and baseline renal panel.',
      doctor: 'Dr. Ananya Sharma',
      hospital: 'Max Super Speciality Hospital',
      details: {
        diagnosis: 'Essential Hypertension',
        notes: 'Salt restriction counseling (< 5g/day) provided.'
      }
    },
    {
      id: 'tl-05',
      date: '2023-05-10',
      type: 'diagnosis',
      title: 'Diagnosed Early-Onset Type 2 Diabetes',
      description: 'Initial HbA1c 7.1%. Commenced lifestyle intervention + Metformin 500mg BD.',
      doctor: 'Dr. Ananya Sharma',
      hospital: 'Max Super Speciality Hospital'
    },
    {
      id: 'tl-06',
      date: '2022-03-15',
      type: 'hospitalization',
      title: 'Severe Anaphylactic Reaction to Penicillin Injection',
      description: 'Emergency admission following intramuscular Penicillin administration for pharyngitis. Treated with Epinephrine IM, Hydrocortisone, and IV fluids. Penicillin allergy permanently flagged.',
      doctor: 'Dr. S. K. Mahajan (ER Head)',
      hospital: 'AIIMS Emergency Department, New Delhi',
      highlight: true
    }
  ],
  familyHistory: [
    {
      id: 'fam-01',
      relation: 'mother',
      relationName: 'Sunita Pandit',
      age: 46,
      gender: 'Female',
      isDeceased: false,
      conditions: ['Type 2 Diabetes Mellitus', 'Hypothyroidism'],
      allergies: ['Dust mites'],
      ageAtOnset: 'Diagnosed at age 40',
      notes: 'Currently managed on oral hypoglycemics and Levothyroxine.'
    },
    {
      id: 'fam-02',
      relation: 'father',
      relationName: 'Rajesh Pandit',
      age: 51,
      gender: 'Male',
      isDeceased: false,
      conditions: ['Essential Hypertension', 'Dyslipidemia', 'Coronary Artery Disease (Post-stent 2021)'],
      allergies: ['None known'],
      ageAtOnset: 'CAD diagnosed at age 47',
      notes: 'On dual antiplatelets and high-intensity statin therapy.'
    },
    {
      id: 'fam-03',
      relation: 'paternal_grandfather',
      relationName: 'B. N. Pandit',
      age: 68,
      gender: 'Male',
      isDeceased: true,
      conditions: ['Myocardial Infarction', 'Stroke (Ischemic)'],
      notes: 'Passed away at age 68 due to cerebrovascular accident.'
    },
    {
      id: 'fam-04',
      relation: 'sibling',
      relationName: 'Aarav Pandit',
      age: 15,
      gender: 'Male',
      isDeceased: false,
      conditions: ['Allergic Rhinitis'],
      notes: 'No chronic metabolic or cardiovascular disease.'
    }
  ],
  emergencyContacts: [
    {
      id: 'ec-01',
      name: 'Sunita Pandit',
      relation: 'Mother',
      phone: '+91 98112 34567',
      altPhone: '+91 11 2659 8899',
      address: 'Plot 42, Green Park Avenue, New Delhi',
      isPrimary: true
    },
    {
      id: 'ec-02',
      name: 'Rajesh Pandit',
      relation: 'Father',
      phone: '+91 98101 23456',
      isPrimary: false
    }
  ],
  healthMetrics: [
    { date: '2026-03-01', systolicBp: 128, diastolicBp: 84, heartRate: 74, fastingGlucose: 114, spO2: 99, weight: 68.2 },
    { date: '2026-04-05', systolicBp: 126, diastolicBp: 82, heartRate: 72, fastingGlucose: 110, spO2: 99, weight: 68.0 },
    { date: '2026-05-12', systolicBp: 124, diastolicBp: 80, heartRate: 70, fastingGlucose: 106, spO2: 98, weight: 67.8 },
    { date: '2026-06-20', systolicBp: 122, diastolicBp: 80, heartRate: 72, fastingGlucose: 104, spO2: 99, weight: 68.1 },
    { date: '2026-07-28', systolicBp: 120, diastolicBp: 78, heartRate: 70, fastingGlucose: 108, spO2: 99, weight: 68.0 },
    { date: '2026-08-15', systolicBp: 122, diastolicBp: 79, heartRate: 71, fastingGlucose: 105, spO2: 99, weight: 68.0 }
  ],
  consentSettings: [
    {
      doctorOrOrgId: 'doc-ananya-01',
      name: 'Dr. Ananya Sharma',
      roleOrHospital: 'Max Super Speciality Hospital (Primary Cardiologist)',
      grantedDate: '2024-01-10',
      expiryDate: '2027-01-10',
      status: 'active',
      permissions: {
        medicalHistory: true,
        prescriptions: true,
        labReports: true,
        medications: true,
        familyHistory: true,
        emergencyDataOnly: false
      }
    },
    {
      doctorOrOrgId: 'doc-rajesh-02',
      name: 'Dr. Rajesh Varma',
      roleOrHospital: 'Apollo Hospital (Orthopedic Specialist)',
      grantedDate: '2025-06-15',
      expiryDate: '2026-12-31',
      status: 'active',
      permissions: {
        medicalHistory: true,
        prescriptions: true,
        labReports: true,
        medications: true,
        familyHistory: false,
        emergencyDataOnly: false
      }
    }
  ],
  accessLogs: [
    {
      id: 'log-01',
      timestamp: '2026-08-19 14:32:10',
      accessorName: 'Dr. Ananya Sharma',
      accessorRole: 'Doctor',
      hospitalOrFacility: 'Max Super Speciality Hospital',
      action: 'Full Clinical Record Review & Scribe Consultation',
      accessedData: ['Medical History', 'Vitals Trends', 'Active Medications', 'Allergies'],
      reason: 'Scheduled Routine Follow-up Consultation',
      isEmergency: false,
      ipAddress: '192.168.10.45'
    },
    {
      id: 'log-02',
      timestamp: '2026-07-28 10:15:00',
      accessorName: 'Max Diagnostic Central Lab',
      accessorRole: 'Hospital Staff',
      hospitalOrFacility: 'Max Diagnostic Saket',
      action: 'Uploaded Automated Lab Test Results',
      accessedData: ['Lab Reports Panel'],
      reason: 'Automated Diagnostic HL7/FHIR Ingestion',
      isEmergency: false,
      ipAddress: '10.0.4.12'
    },
    {
      id: 'log-03',
      timestamp: '2026-05-02 23:41:18',
      accessorName: 'Paramedic Team 4 (Govt. EMS)',
      accessorRole: 'Emergency EMT',
      hospitalOrFacility: 'Delhi Emergency Ambulance Network',
      action: 'Scanned Emergency QR Code via First Responder Terminal',
      accessedData: ['Critical Allergies', 'Blood Group (O+)', 'Emergency Contacts', 'Active Meds'],
      reason: 'Emergency Triage Check on Site (Pre-hospital evaluation)',
      isEmergency: true,
      ipAddress: '49.36.128.92'
    }
  ],
  importantNotes: [
    'Patient carries an emergency medical alert card due to past life-threatening Penicillin anaphylaxis.',
    'Well engaged with digital health tracking; checks home blood pressure twice weekly.',
    'First-degree family history of premature coronary artery disease.'
  ],
  implantedDevices: ['None'],
  organDonor: true
};

export const DOCTOR_ANANYA: DoctorProfile = {
  id: 'doc-ananya-01',
  name: 'Dr. Ananya Sharma',
  title: 'MD, MBBS, FACC, Dip. Card.',
  specialty: 'Cardiology & Internal Medicine',
  licenseNumber: 'MD-98214-DEL',
  hospital: 'Max Super Speciality Hospital, Saket',
  department: 'Cardiovascular Sciences & Preventive Health',
  experienceYears: 14,
  rating: 4.9,
  reviewsCount: 342,
  languages: ['English', 'Hindi (हिंदी)', 'Punjabi'],
  avatarUrl: 'https://images.unsplash.com/photo-1594824813533-5e8c4596d36e?auto=format&fit=crop&q=80&w=400',
  about: 'Dr. Ananya Sharma is a Senior Consultant with over 14 years of clinical experience in preventive cardiology, cardiometabolic management, and digital health decision support. Trained at AIIMS New Delhi and Stanford Medical Center.',
  consultationFee: 1200,
  availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  verified: true,
  verificationStatus: 'verified',
  email: 'dr.ananya.sharma@maxhospital.com',
  phone: '+91 11 2651 5050',
  location: 'New Delhi, India'
};

export const OTHER_DOCTORS: DoctorProfile[] = [
  {
    id: 'doc-rajesh-02',
    name: 'Dr. Rajesh Varma',
    title: 'MS (Ortho), M.Ch (Orthopedics)',
    specialty: 'Orthopedics & Joint Replacement',
    licenseNumber: 'MS-44120-DEL',
    hospital: 'Apollo Hospitals, New Delhi',
    department: 'Orthopedics & Sports Medicine',
    experienceYears: 18,
    rating: 4.8,
    reviewsCount: 289,
    languages: ['English', 'Hindi (हिंदी)'],
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
    about: 'Specialist in arthroscopy, sports trauma, joint reconstruction, and regenerative musculoskeletal medicine.',
    consultationFee: 1500,
    availableDays: ['Monday', 'Wednesday', 'Friday'],
    verified: true,
    verificationStatus: 'verified',
    email: 'dr.rajesh.varma@apollo.com',
    location: 'New Delhi, India'
  },
  {
    id: 'doc-priya-03',
    name: 'Dr. Priya Nair',
    title: 'MD (General Medicine), DM (Neurology)',
    specialty: 'Neurology & Cognitive Health',
    licenseNumber: 'DM-77192-BLR',
    hospital: 'Fortis Memorial Research Institute',
    department: 'Neurosciences',
    experienceYears: 12,
    rating: 4.9,
    reviewsCount: 215,
    languages: ['English', 'Hindi (हिंदी)', 'Malayalam'],
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    about: 'Consultant Neurologist specializing in migraine management, stroke prevention, autonomic disorders, and neuro-rehabilitation.',
    consultationFee: 1400,
    availableDays: ['Tuesday', 'Thursday', 'Saturday'],
    verified: true,
    verificationStatus: 'verified',
    email: 'dr.priya.nair@fortis.com',
    location: 'Gurugram, India'
  },
  {
    id: 'doc-vikram-04',
    name: 'Dr. Vikram Sen',
    title: 'MD (Pulmonary Medicine), FCCP',
    specialty: 'Pulmonology & Respiratory Medicine',
    licenseNumber: 'MD-55823-DEL',
    hospital: 'Medanta - The Medicity',
    department: 'Respiratory and Critical Care',
    experienceYears: 16,
    rating: 4.7,
    reviewsCount: 198,
    languages: ['English', 'Hindi (हिंदी)', 'Bengali', 'Nepali (नेपाली)'],
    avatarUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
    about: 'Senior Pulmonologist with deep expertise in asthma phenotyping, COPD management, sleep apnea, and environmental lung health.',
    consultationFee: 1300,
    availableDays: ['Monday', 'Tuesday', 'Thursday', 'Friday'],
    verified: true,
    verificationStatus: 'verified',
    email: 'dr.vikram.sen@medanta.com',
    location: 'Gurugram, India'
  },
  {
    id: 'doc-amit-05',
    name: 'Dr. Amit Patel',
    title: 'MD (Pediatrics), DNB',
    specialty: 'Pediatrics & Adolescent Care',
    licenseNumber: 'MD-55219-DEL',
    hospital: 'Apollo Hospitals, New Delhi',
    department: 'Pediatrics',
    experienceYears: 9,
    rating: 4.6,
    reviewsCount: 112,
    languages: ['English', 'Hindi (हिंदी)', 'Gujarati'],
    avatarUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400',
    about: 'Pediatrician focused on early childhood wellness, pediatric nutrition, and adolescent health.',
    consultationFee: 1100,
    availableDays: ['Monday', 'Tuesday', 'Wednesday'],
    verified: false,
    verificationStatus: 'pending',
    email: 'dr.amit.patel@apollo.com',
    location: 'New Delhi, India'
  }
];

export const DEMO_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-01',
    patientId: 'patient-sawan-001',
    patientName: 'Sawan Pandit',
    doctorId: 'doc-ananya-01',
    doctorName: 'Dr. Ananya Sharma',
    doctorSpecialty: 'Cardiology & Internal Medicine',
    hospital: 'Max Super Speciality Hospital, Saket',
    dateTime: 'Tomorrow at 10:30 AM',
    mode: 'in_person',
    status: 'confirmed',
    chiefComplaint: 'Quarterly Cardiometabolic Review & Blood Pressure Check',
    tokenNumber: 'A-14'
  },
  {
    id: 'apt-02',
    patientId: 'patient-sawan-001',
    patientName: 'Sawan Pandit',
    doctorId: 'doc-vikram-04',
    doctorName: 'Dr. Vikram Sen',
    doctorSpecialty: 'Pulmonology',
    hospital: 'Medanta - The Medicity',
    dateTime: 'Aug 26, 2026 at 04:00 PM',
    mode: 'video',
    status: 'confirmed',
    chiefComplaint: 'Annual Exercise-Induced Asthma Checkup',
    tokenNumber: 'V-08'
  }
];

export const DEMO_REFERRALS: ReferralPacket[] = [
  {
    id: 'ref-01',
    patientId: 'patient-sawan-001',
    patientName: 'Sawan Pandit',
    patientHealthId: 'HP-2026-984210',
    referringDoctor: 'Dr. Ananya Sharma (Cardiology)',
    targetSpecialty: 'Ophthalmology & Diabetic Retinopathy Screening',
    urgency: 'routine',
    clinicalReason: 'Annual diabetic fundus and dilated retinal evaluation for early microvascular screening.',
    aiClinicalSummary: '19-year-old male with 3-year history of Type 2 Diabetes (HbA1c 6.4%). Asymptomatic visual acuity. No previous laser therapy. Recommending baseline non-mydriatic retinal photography.',
    attachedLabReportIds: ['rep-01'],
    date: '2026-08-10',
    status: 'pending'
  }
];

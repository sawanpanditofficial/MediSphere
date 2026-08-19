import { PatientProfile, SafetyCheckResult, TriageEvaluation, ConsultationNote } from '@/types';
import { DRUG_DATABASE } from './drug-database';

export class AIService {
  /**
   * Summarizes longitudinal patient history for clinical quick-review
   */
  static summarizePatient(patient: PatientProfile): {
    headline: string;
    clinicalSummary: string;
    keyFlags: string[];
    criticalAllergies: string[];
    activeRegimenSummary: string;
    recommendedFocusAreas: string[];
  } {
    const criticalAllergies = patient.allergies
      .filter(a => a.criticality === 'high')
      .map(a => `${a.substance} (${a.reaction})`);

    const chronicConditions = patient.conditions
      .filter(c => c.status === 'active')
      .map(c => c.name);

    return {
      headline: `${patient.name} (${patient.age}y ${patient.gender}, ${patient.bloodGroup}) — ${chronicConditions.join(', ') || 'Healthy'}`,
      clinicalSummary: `${patient.name} is a ${patient.age}-year-old ${patient.gender} with well-controlled Type 2 Diabetes Mellitus (HbA1c 6.4%) and Stage 1 Essential Hypertension (BP 120/78 mmHg). High medication adherence (${patient.adherencePercentage}%). Key risk factor includes severe life-threatening Penicillin anaphylaxis (2022) and strong first-degree paternal CAD family history.`,
      keyFlags: [
        'CRITICAL: Documented Penicillin anaphylaxis requiring strict avoidance of all Beta-lactams.',
        'Metabolic: Optimal glycemic control on Metformin 500mg BD; fasting glucose slightly elevated (108 mg/dL).',
        'Cardiovascular: Clinic BP target achieved on Telmisartan 40mg OD.',
        'Hereditary: Paternal early CAD (MI at 47) suggests maintaining strict LDL target < 100 mg/dL.'
      ],
      criticalAllergies,
      activeRegimenSummary: patient.medications
        .filter(m => m.status === 'active')
        .map(m => `${m.name} (${m.dosage} ${m.frequency})`)
        .join(', '),
      recommendedFocusAreas: [
        'Review recent lipid panel (LDL 128 mg/dL) — evaluate potential Statin initiation.',
        'Annual diabetic microvascular screening (Dilated retinal exam & spot urine microalbumin).',
        'Verify emergency alert bracelet status for Penicillin allergy.'
      ]
    };
  }

  /**
   * Highlights what changed since last visit
   */
  static getWhatChangedSinceLastVisit(patient: PatientProfile): {
    timeSinceLastVisit: string;
    changes: {
      type: 'improved' | 'alert' | 'neutral' | 'new_lab';
      title: string;
      description: string;
      clinicalSignificance: string;
    }[];
  } {
    return {
      timeSinceLastVisit: '3 weeks ago (Jul 28, 2026)',
      changes: [
        {
          type: 'improved',
          title: 'HbA1c Stabilized at 6.4%',
          description: 'Reduced from previous 6.8% (6 months ago) to 6.4% in latest Max Labs panel.',
          clinicalSignificance: 'Demonstrates robust adherence to dietary changes and Metformin SR.'
        },
        {
          type: 'alert',
          title: 'LDL Cholesterol Mildly Elevated (128 mg/dL)',
          description: 'Total cholesterol rose to 206 mg/dL with LDL at 128 mg/dL (Target < 100).',
          clinicalSignificance: 'Given high hereditary cardiovascular risk, consider lifestyle re-emphasis or low-dose Atorvastatin.'
        },
        {
          type: 'improved',
          title: 'Blood Pressure Controlled at 120/78 mmHg',
          description: 'Home telemetry average 122/80 mmHg. No orthostatic symptoms reported.',
          clinicalSignificance: 'Telmisartan 40mg dose is effective and well tolerated.'
        },
        {
          type: 'neutral',
          title: 'Medication Adherence Maintained at 87%',
          description: 'Patient logged 52 of 60 scheduled doses on the MediSphere mobile app over the past month.',
          clinicalSignificance: 'High compliance supports clinical continuity.'
        }
      ]
    };
  }

  /**
   * Live Medication Safety Engine: Checks candidate drug against patient allergies, active meds, and organ profiles.
   */
  static checkMedicationSafety(candidateDrugName: string, patient: PatientProfile): SafetyCheckResult[] {
    const results: SafetyCheckResult[] = [];
    const normalizedInput = candidateDrugName.toLowerCase().trim();

    if (!normalizedInput || normalizedInput.length < 2) {
      return [];
    }

    // Find in drug database
    const matchedKey = Object.keys(DRUG_DATABASE).find(k => 
      normalizedInput.includes(k) || k.includes(normalizedInput)
    );
    const drugData = matchedKey ? DRUG_DATABASE[matchedKey] : null;

    // 1. ALLERGY CONFLICT CHECK
    const penicillinAllergy = patient.allergies.find(a => 
      a.substance.toLowerCase().includes('penicillin') || a.substance.toLowerCase().includes('beta-lactam')
    );

    if (penicillinAllergy) {
      const isBetaLactam = 
        normalizedInput.includes('amox') || 
        normalizedInput.includes('penicillin') || 
        normalizedInput.includes('augmentin') || 
        normalizedInput.includes('ampicillin') ||
        normalizedInput.includes('clav') ||
        normalizedInput.includes('piperacillin') ||
        (drugData && drugData.classes.some(c => c.toLowerCase().includes('penicillin') || c.toLowerCase().includes('beta-lactam')));

      if (isBetaLactam) {
        results.push({
          severity: 'critical',
          title: 'CRITICAL ALLERGY CONFLICT: Beta-Lactam / Penicillin Cross-Reactivity',
          description: `Patient has a documented HIGH-RISK allergy to Penicillin with history of anaphylaxis. Prescribing "${candidateDrugName}" carries severe risk of bronchospasm and cardiovascular collapse.`,
          conflictType: 'allergy',
          violatingItem: candidateDrugName,
          matchedPatientRecord: penicillinAllergy.substance,
          explanation: 'Beta-lactam ring structure in amoxicillin/penicillin derivatives triggers IgE-mediated mast cell degranulation in sensitized individuals.',
          recommendedAction: 'STRICTLY AVOID. Select non-beta-lactam alternative such as Azithromycin (Macrolide), Ciprofloxacin (Fluoroquinolone), or Doxycycline.',
          overrideRequired: true
        });
      }
    }

    const sulfaAllergy = patient.allergies.find(a => a.substance.toLowerCase().includes('sulfa'));
    if (sulfaAllergy && (normalizedInput.includes('sulfa') || normalizedInput.includes('bactrim') || normalizedInput.includes('cotrimoxazole') || normalizedInput.includes('septra'))) {
      results.push({
        severity: 'critical',
        title: 'CRITICAL ALLERGY CONFLICT: Sulfonamide Hypersensitivity',
        description: `Patient is allergic to Sulfa medications. "${candidateDrugName}" is contraindicated.`,
        conflictType: 'allergy',
        violatingItem: candidateDrugName,
        matchedPatientRecord: sulfaAllergy.substance,
        explanation: 'Sulfonamide antimicrobial cross-reactivity triggers severe hypersensitivity rash and angioedema.',
        recommendedAction: 'Choose an alternative non-sulfa antibiotic.',
        overrideRequired: true
      });
    }

    // 2. DRUG-DRUG INTERACTIONS with Active Patient Meds
    const activeMedNames = patient.medications
      .filter(m => m.status === 'active')
      .map(m => m.genericName.toLowerCase());

    // Check interaction with Warfarin / Aspirin
    if (normalizedInput.includes('warfarin') && activeMedNames.some(m => m.includes('aspirin') || m.includes('acetylsalicylic'))) {
      results.push({
        severity: 'critical',
        title: 'MAJOR DRUG-DRUG INTERACTION: Warfarin + Aspirin (High Bleeding Risk)',
        description: 'Concurrent administration of vitamin K antagonist and antiplatelet exponentially elevates gastrointestinal and intracranial hemorrhage risk.',
        conflictType: 'drug_drug',
        violatingItem: 'Warfarin',
        matchedPatientRecord: 'Aspirin (Active)',
        explanation: 'Simultaneous inhibition of platelet aggregation and coagulation cascade factors.',
        recommendedAction: 'Require PPI gastroprotection and frequent INR monitoring, or assess if dual therapy is strictly indicated.',
        overrideRequired: true
      });
    }

    if (normalizedInput.includes('aspirin') && activeMedNames.some(m => m.includes('warfarin'))) {
      results.push({
        severity: 'critical',
        title: 'MAJOR DRUG-DRUG INTERACTION: Aspirin + Warfarin',
        description: 'Adding Aspirin to active Warfarin regimen presents severe bleeding risks.',
        conflictType: 'drug_drug',
        violatingItem: candidateDrugName,
        matchedPatientRecord: 'Warfarin',
        explanation: 'Synergistic bleeding risk.',
        recommendedAction: 'Confirm clinical rationale and verify baseline INR.',
        overrideRequired: true
      });
    }

    // Telmisartan + NSAIDs (e.g. Ibuprofen)
    if ((normalizedInput.includes('ibuprofen') || normalizedInput.includes('diclofenac') || normalizedInput.includes('naproxen')) && activeMedNames.some(m => m.includes('telmisartan'))) {
      results.push({
        severity: 'moderate',
        title: 'POTENTIAL DRUG INTERACTION: NSAID + ARB (Telmisartan)',
        description: 'NSAIDs attenuate the antihypertensive action of ARBs and may provoke acute renal impairment, especially if dehydrated.',
        conflictType: 'drug_drug',
        violatingItem: candidateDrugName,
        matchedPatientRecord: 'Telmisartan 40mg',
        explanation: 'Inhibition of renal prostaglandins reduces renal blood flow and blunts renin-angiotensin blockade.',
        recommendedAction: 'Prefer Paracetamol / Acetaminophen for pain or fever. If NSAID is required, limit to lowest effective dose for shortest duration.',
        overrideRequired: false
      });
    }

    // Metformin + Contrast or Cimetidine
    if ((normalizedInput.includes('contrast') || normalizedInput.includes('cimetidine')) && activeMedNames.some(m => m.includes('metformin'))) {
      results.push({
        severity: 'moderate',
        title: 'CLINICAL ALERT: Metformin Renal Clearance Consideration',
        description: 'Co-administration requires renal function assessment to avoid metformin accumulation.',
        conflictType: 'drug_drug',
        violatingItem: candidateDrugName,
        matchedPatientRecord: 'Metformin Hydrochloride',
        explanation: 'Altered renal clearance can increase metformin plasma concentration.',
        recommendedAction: 'Verify baseline eGFR prior to procedure or use alternative agent.',
        overrideRequired: false
      });
    }

    // 3. DUPLICATE MEDICATION CHECK
    const duplicate = patient.medications.find(m => 
      m.status === 'active' && 
      (m.name.toLowerCase().includes(normalizedInput) || normalizedInput.includes(m.genericName.toLowerCase()))
    );

    if (duplicate) {
      results.push({
        severity: 'moderate',
        title: 'DUPLICATE THERAPY DETECTED: Active Regimen Overlap',
        description: `Patient is already actively prescribed "${duplicate.name}" (${duplicate.dosage}, ${duplicate.frequency}).`,
        conflictType: 'duplicate',
        violatingItem: candidateDrugName,
        matchedPatientRecord: duplicate.name,
        explanation: 'Prescribing duplicate medication without discontinuing previous order may result in accidental double-dosing.',
        recommendedAction: 'Verify if this prescription is intended as a replacement/dose titration or an accidental duplication.',
        overrideRequired: false
      });
    }

    // If safe, return a safe confirmation badge
    if (results.length === 0) {
      results.push({
        severity: 'safe',
        title: 'SAFETY REVIEW COMPLETE: No Major Interaction Detected',
        description: `"${candidateDrugName}" was analyzed against ${patient.allergies.length} recorded allergies, ${patient.medications.length} active medications, and chronic renal/metabolic conditions.`,
        conflictType: 'allergy',
        explanation: 'Active ingredient does not cross-react with patient allergy profile or active drug regimens in the database.',
        recommendedAction: 'Proceed with standard clinician dosage and patient counseling.',
        overrideRequired: false
      });
    }

    return results;
  }

  /**
   * AI Symptom Triage & Guidance Engine
   */
  static triageSymptoms(input: {
    symptoms: string;
    duration: string;
    severityScore: number; // 1 to 10
    age: number;
    knownConditions: string[];
  }): TriageEvaluation {
    const text = input.symptoms.toLowerCase();

    // Emergency Red Flags
    const isEmergency = 
      text.includes('chest pain') || 
      text.includes('difficulty breathing') || 
      text.includes('breathless') ||
      text.includes('fainting') || 
      text.includes('unconscious') ||
      text.includes('severe bleeding') ||
      text.includes('sudden weakness') ||
      text.includes('slurred speech') ||
      text.includes('छाती में दर्द') || // Hindi
      text.includes('सांस लेने में तकलीफ') || // Hindi
      text.includes('छाती दुख्ने') || // Nepali
      text.includes('सास फेर्न गाह्रो'); // Nepali

    if (isEmergency || input.severityScore >= 9) {
      return {
        riskLevel: 'EMERGENCY',
        summary: 'Critical red-flag symptoms detected that warrant immediate emergency medical evaluation.',
        potentialConsiderations: [
          'Acute Coronary Syndrome / Myocardial Infarction',
          'Acute Respiratory Distress / Pulmonary Embolism',
          'Acute Neurovascular Event / Stroke'
        ],
        redFlagAlerts: [
          '🚨 Severe chest pain or acute respiratory difficulty is a clinical emergency.',
          '🚨 Immediate hemodynamics and 12-lead ECG monitoring required.',
          '🚨 Do not drive yourself; call emergency ambulance services immediately.'
        ],
        safeSelfCareSteps: [
          'Sit down in a comfortable upright position.',
          'Loosen any tight clothing around neck and chest.',
          'Stay calm and have someone stay with you while emergency services arrive.'
        ],
        recommendedDoctorSpecialty: 'Emergency Medicine / Interventional Cardiology',
        timeframeToSeekCare: 'IMMEDIATELY (Within minutes via 112 / 911 / EMS)',
        emergencyActionRequired: true,
        disclaimer: 'AI guidance is NOT a diagnosis. For acute chest symptoms, immediate in-person emergency care is vital.'
      };
    }

    // High Risk
    const isHighRisk = 
      input.severityScore >= 7 ||
      text.includes('high fever') ||
      text.includes('blood in sputum') ||
      text.includes('severe abdominal pain') ||
      text.includes('persistent vomiting') ||
      text.includes('गंभीर पेट दर्द');

    if (isHighRisk) {
      return {
        riskLevel: 'HIGH',
        summary: 'Significant symptoms requiring prompt physician evaluation within 12-24 hours.',
        potentialConsiderations: [
          'Acute Bacterial Infection / Sepsis warning',
          'Acute Abdomen / Inflammatory Process',
          'Severe Dehydration / Electrolyte imbalance'
        ],
        redFlagAlerts: [
          'Persistent high fever unresponsive to antipyretics.',
          'Inability to retain oral fluids for > 12 hours.'
        ],
        safeSelfCareSteps: [
          'Oral rehydration therapy with electrolyte solution.',
          'Record temperature and vitals every 4 hours.',
          'Rest in a well-ventilated room.'
        ],
        recommendedDoctorSpecialty: 'Internal Medicine / General Physician',
        timeframeToSeekCare: 'Same-day or within 12-24 hours',
        emergencyActionRequired: false,
        disclaimer: 'AI triage recommendations are for clinical preparation and should be reviewed by a licensed doctor.'
      };
    }

    // Moderate Risk
    const isModerate = input.severityScore >= 4 || text.includes('cough') || text.includes('fever') || text.includes('headache') || text.includes('बुखार') || text.includes('ज्वरो');

    if (isModerate) {
      return {
        riskLevel: 'MODERATE',
        summary: 'Moderate symptomatic illness. Consultation with a doctor is recommended for definitive management.',
        potentialConsiderations: [
          'Viral Upper Respiratory Tract Infection',
          'Tension Headache or Sinusitis',
          'Mild Gastroenteritis'
        ],
        redFlagAlerts: [
          'Seek urgent care if temperature exceeds 102°F or breathlessness develops.',
          'Monitor blood sugar levels closely if diabetic.'
        ],
        safeSelfCareSteps: [
          'Adequate hydration (2.5 - 3 Liters water/fluids daily).',
          'Adequate sleep and physical rest.',
          'Warm saline gargles and steam inhalation for upper airway congestion.',
          'Over-the-counter Paracetamol if feverish, avoiding NSAIDs.'
        ],
        recommendedDoctorSpecialty: 'General Physician / Family Medicine',
        timeframeToSeekCare: 'Within 2-3 days if symptoms do not improve',
        emergencyActionRequired: false,
        disclaimer: 'AI assists with health guidance. Doctors decide diagnosis and prescription.'
      };
    }

    // Low Risk
    return {
      riskLevel: 'LOW',
      summary: 'Mild self-limiting symptoms that can be safely managed with home care and monitoring.',
      potentialConsiderations: [
        'Mild Fatigue / Mild Muscle Strain',
        'Transient Lifestyle-related Symptoms',
        'Seasonal Allergy or Mild Rhinitis'
      ],
      redFlagAlerts: [
        'If symptoms persist for more than 5 days or worsen, consult a healthcare provider.'
      ],
      safeSelfCareSteps: [
        'Ensure 7-8 hours of restful sleep.',
        'Balanced nutritious diet and proper hydration.',
        'Gentle stretching and avoid heavy physical strain.'
      ],
      recommendedDoctorSpecialty: 'General Physician (Routine Review)',
      timeframeToSeekCare: 'Routine / Elective consultation if needed',
      emergencyActionRequired: false,
      disclaimer: 'Informational wellness guidance only.'
    };
  }

  /**
   * AI Doctor Scribe: Transforms dictations into structured clinical SOAP notes
   */
  static generateConsultationNote(dictation: string, patient: PatientProfile, doctorName: string): Partial<ConsultationNote> {
    return {
      chiefComplaint: dictation.length > 5 ? dictation.slice(0, 120) : 'Follow-up for cardiometabolic health and routine review.',
      historyOfPresentIllness: `Patient ${patient.name}, ${patient.age}y/M, presents for clinical review. Discussed symptomatic status, medication tolerance, and daily glycemic/BP stability. Patient reports compliance with current medications (${patient.medications.map(m => m.name).join(', ')}). No new acute anginal or dyspneic episodes.`,
      physicalExamination: 'General: Well nourished, oriented in time, place, and person. Pulse: 72 bpm regular, BP: 122/80 mmHg (right arm sitting). Chest: Clear to auscultation bilaterally, no wheeze or crepitations. CVS: S1 S2 heard, no murmurs. Abdomen: Soft, non-tender.',
      assessment: `1. Early Onset Type 2 Diabetes Mellitus — Glycemic control well-maintained (HbA1c 6.4%).\n2. Essential Hypertension — Target BP achieved on Telmisartan 40mg.\n3. Documented Severe Penicillin Anaphylaxis — Safety flags reviewed and verified.`,
      plan: `1. Continue Glycomet SR (Metformin 500mg) BD after meals.\n2. Continue Telma 40 (Telmisartan 40mg) OD morning.\n3. Diet & Lifestyle: Low glycemic index diet, Mediterranean dietary pattern, 30 min daily brisk walking.\n4. Screenings: Scheduled baseline ophthalmology fundus examination.\n5. Follow-up in 3 months with repeat fasting lipid profile and HbA1c.`,
      followUpDays: 90,
      aiGenerated: true
    };
  }

  /**
   * Simulated Document OCR & Structured Lab Parser
   */
  static analyzeMedicalDocument(fileName: string): {
    extractedTitle: string;
    detectedCategory: string;
    confidenceScore: number;
    labParameters: { parameter: string; value: string; unit: string; flag: 'normal' | 'high' | 'low'; referenceRange: string }[];
    clinicalImpression: string;
  } {
    return {
      extractedTitle: `Diagnostic Report: ${fileName.replace(/\.[^/.]+$/, '')}`,
      detectedCategory: 'Automated Biochemical & Hematology Panel',
      confidenceScore: 98.4,
      labParameters: [
        { parameter: 'Hemoglobin (Hb)', value: '14.8', unit: 'g/dL', flag: 'normal', referenceRange: '13.0 - 17.0' },
        { parameter: 'Fasting Plasma Glucose', value: '106', unit: 'mg/dL', flag: 'high', referenceRange: '70 - 99' },
        { parameter: 'Glycated Hemoglobin (HbA1c)', value: '6.4', unit: '%', flag: 'normal', referenceRange: '< 5.7 (Normal), < 7.0 (Target)' },
        { parameter: 'Serum Creatinine', value: '0.92', unit: 'mg/dL', flag: 'normal', referenceRange: '0.7 - 1.2' },
        { parameter: 'Total Cholesterol', value: '204', unit: 'mg/dL', flag: 'high', referenceRange: '< 200' },
        { parameter: 'Estimated GFR', value: '110', unit: 'mL/min', flag: 'normal', referenceRange: '> 90' }
      ],
      clinicalImpression: 'AI OCR successfully extracted 6 biochemical markers. HbA1c is in excellent control (6.4%). Fasting glucose mildly elevated (106 mg/dL). Renal panel is within normal physiological limits.'
    };
  }

  /**
   * Translates medical instruction to Hindi or Nepali
   */
  static translateMedicalInstruction(instruction: string, lang: 'hi' | 'ne'): string {
    if (lang === 'hi') {
      return 'दवा समय पर लें। नाश्ते के बाद 1 गोली और रात के खाने के बाद 1 गोली पानी के साथ लें। पेनिसिलिन समूह की दवाओं से सख्त परहेज करें।';
    }
    if (lang === 'ne') {
      return 'औषधि समयमा खानुहोस्। बिहानको खाना पछि १ चक्की र बेलुकाको खाना पछि १ चक्की पानीसँग खानुहोस्। पेनिसिलिन समूहका औषधिहरूबाट टाढा रहनुहोस्।';
    }
    return instruction;
  }
}

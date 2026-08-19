export interface DrugInfo {
  name: string;
  genericName: string;
  classes: string[]; // e.g. ['Beta-lactam antibiotic', 'Penicillin family']
  contraindicatedConditions: string[];
  knownInteractions: {
    interactingGeneric: string;
    severity: 'critical' | 'moderate' | 'low';
    mechanism: string;
    clinicalRecommendation: string;
  }[];
  standardMaxDailyDoseMg?: number;
  renalAdjustmentRequired?: boolean;
}

export const DRUG_DATABASE: Record<string, DrugInfo> = {
  amoxicillin: {
    name: 'Amoxicillin',
    genericName: 'Amoxicillin',
    classes: ['Beta-lactam antibiotic', 'Penicillin family', 'Antibacterial'],
    contraindicatedConditions: ['Infectious mononucleosis', 'Severe renal impairment'],
    knownInteractions: [
      {
        interactingGeneric: 'Methotrexate',
        severity: 'critical',
        mechanism: 'Reduces renal excretion of methotrexate leading to severe toxicity.',
        clinicalRecommendation: 'Avoid co-administration or closely monitor methotrexate serum levels.'
      },
      {
        interactingGeneric: 'Warfarin',
        severity: 'moderate',
        mechanism: 'May prolong INR and increase bleeding risk due to gut flora alteration.',
        clinicalRecommendation: 'Monitor INR during therapy.'
      }
    ],
    standardMaxDailyDoseMg: 3000
  },
  augmentin: {
    name: 'Augmentin (Amoxicillin + Clavulanate)',
    genericName: 'Amoxicillin / Clavulanic Acid',
    classes: ['Beta-lactam antibiotic', 'Penicillin family', 'Beta-lactamase inhibitor'],
    contraindicatedConditions: ['Penicillin allergy', 'History of Augmentin-associated cholestatic jaundice'],
    knownInteractions: [
      {
        interactingGeneric: 'Warfarin',
        severity: 'moderate',
        mechanism: 'Potentiates anticoagulant effect.',
        clinicalRecommendation: 'Monitor Prothrombin Time/INR.'
      }
    ],
    standardMaxDailyDoseMg: 4000
  },
  metformin: {
    name: 'Metformin',
    genericName: 'Metformin Hydrochloride',
    classes: ['Biguanide', 'Oral Hypoglycemic', 'Antidiabetic'],
    contraindicatedConditions: ['Severe renal failure (eGFR < 30)', 'Acute metabolic acidosis', 'Decompensated heart failure'],
    knownInteractions: [
      {
        interactingGeneric: 'Iodinated Contrast Media',
        severity: 'critical',
        mechanism: 'Contrast-induced nephropathy can cause severe lactic acidosis.',
        clinicalRecommendation: 'Withhold Metformin prior to or at time of procedure and for 48 hours post-contrast.'
      },
      {
        interactingGeneric: 'Cimetidine',
        severity: 'moderate',
        mechanism: 'Reduces renal clearance of metformin increasing plasma concentration.',
        clinicalRecommendation: 'Consider alternative H2 blocker or lower metformin dose.'
      }
    ],
    standardMaxDailyDoseMg: 2550
  },
  telmisartan: {
    name: 'Telmisartan',
    genericName: 'Telmisartan',
    classes: ['Angiotensin Receptor Blocker (ARB)', 'Antihypertensive'],
    contraindicatedConditions: ['Pregnancy (2nd & 3rd trimesters)', 'Bilateral renal artery stenosis'],
    knownInteractions: [
      {
        interactingGeneric: 'Potassium Supplements / Spironolactone',
        severity: 'critical',
        mechanism: 'Synergistic potassium retention triggering severe hyperkalemia.',
        clinicalRecommendation: 'Monitor serum potassium and renal panel regularly.'
      },
      {
        interactingGeneric: 'Ibuprofen / NSAIDs',
        severity: 'moderate',
        mechanism: 'NSAIDs attenuate antihypertensive effect and increase acute renal risk.',
        clinicalRecommendation: 'Prefer Paracetamol / Acetaminophen for analgesia.'
      }
    ],
    standardMaxDailyDoseMg: 80
  },
  warfarin: {
    name: 'Warfarin',
    genericName: 'Warfarin Sodium',
    classes: ['Vitamin K Antagonist', 'Anticoagulant'],
    contraindicatedConditions: ['Active bleeding', 'Severe thrombocytopenia', 'Uncontrolled malignant hypertension'],
    knownInteractions: [
      {
        interactingGeneric: 'Aspirin',
        severity: 'critical',
        mechanism: 'Combined antiplatelet and anticoagulant effect dramatically elevates major GI/cerebral hemorrhage risk.',
        clinicalRecommendation: 'Avoid combination unless specifically indicated in high-risk post-PCI cardiology regimens with gastroprotection.'
      },
      {
        interactingGeneric: 'Ibuprofen',
        severity: 'critical',
        mechanism: 'NSAID-induced gastric mucosal injury and platelet inhibition compounded by anticoagulation.',
        clinicalRecommendation: 'Avoid NSAIDs. Use topical analgesics or paracetamol.'
      }
    ],
    standardMaxDailyDoseMg: 15
  },
  aspirin: {
    name: 'Aspirin (Ecosprin)',
    genericName: 'Acetylsalicylic Acid',
    classes: ['NSAID', 'Antiplatelet', 'Salicylate'],
    contraindicatedConditions: ['Active peptic ulcer disease', 'Bleeding disorders', 'Aspirin-exacerbated respiratory disease'],
    knownInteractions: [
      {
        interactingGeneric: 'Warfarin',
        severity: 'critical',
        mechanism: 'Major bleeding risk elevation.',
        clinicalRecommendation: 'Check coagulation profile and provide PPI coverage.'
      },
      {
        interactingGeneric: 'Ibuprofen',
        severity: 'moderate',
        mechanism: 'Competitive binding to COX-1 limits cardioprotective antiplatelet effect of low-dose aspirin.',
        clinicalRecommendation: 'Take Aspirin at least 30 minutes before or 8 hours after ibuprofen.'
      }
    ],
    standardMaxDailyDoseMg: 4000
  },
  azithromycin: {
    name: 'Azithromycin',
    genericName: 'Azithromycin',
    classes: ['Macrolide antibiotic', 'Antibacterial'],
    contraindicatedConditions: ['History of cholestatic jaundice with macrolides', 'Known QT prolongation'],
    knownInteractions: [
      {
        interactingGeneric: 'Amiodarone',
        severity: 'critical',
        mechanism: 'Additive risk of QT prolongation and Torsades de Pointes.',
        clinicalRecommendation: 'Avoid combination; obtain baseline and follow-up ECG if essential.'
      }
    ],
    standardMaxDailyDoseMg: 500
  },
  ciprofloxacin: {
    name: 'Ciprofloxacin',
    genericName: 'Ciprofloxacin Hydrochloride',
    classes: ['Fluoroquinolone antibiotic'],
    contraindicatedConditions: ['History of tendinitis/tendon rupture with fluoroquinolones', 'Myasthenia gravis'],
    knownInteractions: [
      {
        interactingGeneric: 'Theophylline',
        severity: 'critical',
        mechanism: 'Inhibits CYP1A2 leading to theophylline toxicity (seizures, arrhythmias).',
        clinicalRecommendation: 'Reduce theophylline dose by 50% and monitor plasma levels.'
      },
      {
        interactingGeneric: 'Antacids (Aluminum/Magnesium)',
        severity: 'moderate',
        mechanism: 'Chelation reduces fluoroquinolone absorption by up to 90%.',
        clinicalRecommendation: 'Administer Ciprofloxacin 2 hours before or 6 hours after antacids.'
      }
    ],
    standardMaxDailyDoseMg: 1500
  },
  pantoprazole: {
    name: 'Pantoprazole',
    genericName: 'Pantoprazole Sodium',
    classes: ['Proton Pump Inhibitor (PPI)', 'Gastroprotective'],
    contraindicatedConditions: ['Known hypersensitivity to PPIs'],
    knownInteractions: [
      {
        interactingGeneric: 'Clopidogrel',
        severity: 'low',
        mechanism: 'Slightly alters CYP2C19 bioactivation, although Pantoprazole has lower interaction affinity than Omeprazole.',
        clinicalRecommendation: 'Preferred PPI when antiplatelet therapy is mandatory.'
      }
    ],
    standardMaxDailyDoseMg: 80
  },
  paracetamol: {
    name: 'Paracetamol (Dolo / Crocin)',
    genericName: 'Acetaminophen / Paracetamol',
    classes: ['Analgesic', 'Antipyretic'],
    contraindicatedConditions: ['Severe hepatic impairment', 'Active chronic liver disease'],
    knownInteractions: [
      {
        interactingGeneric: 'Chronic Alcohol Consumption',
        severity: 'moderate',
        mechanism: 'Induction of CYP2E1 increases toxic NAPQI metabolite production.',
        clinicalRecommendation: 'Limit daily intake to under 2000mg in patients with chronic alcohol use.'
      }
    ],
    standardMaxDailyDoseMg: 4000
  },
  atorvastatin: {
    name: 'Atorvastatin',
    genericName: 'Atorvastatin Calcium',
    classes: ['HMG-CoA Reductase Inhibitor', 'Statin', 'Lipid-Lowering Agent'],
    contraindicatedConditions: ['Active liver disease', 'Unexplained persistent transaminase elevations', 'Pregnancy'],
    knownInteractions: [
      {
        interactingGeneric: 'Clarithromycin',
        severity: 'critical',
        mechanism: 'Strong CYP3A4 inhibition elevates statin plasma AUC by 4-8x, precipitating rhabdomyolysis.',
        clinicalRecommendation: 'Temporarily suspend statin therapy during macrolide antibiotic course.'
      }
    ],
    standardMaxDailyDoseMg: 80
  }
};

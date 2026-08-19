import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, query, patientContext, language = 'en', literacyMode = 'simple' } = body;

    const apiKey = process.env.GOOGLE_AI_API_KEY || process.env.GEMINI_API_KEY;

    // If API key is available, use Google GenAI SDK
    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        
        let systemInstruction = `You are MediSphere AI, a clinical decision support and health literacy assistant.
CORE PHILOSOPHY: AI assists. Doctors decide. Patients stay in control.
SAFETY RULES:
1. Always communicate in a calm, clear, trustworthy, and empathetic tone.
2. If language is 'hi', respond in Hindi. If 'ne', respond in Nepali. Otherwise respond in English.
3. NEVER provide a definitive diagnosis or prescribe medication autonomously.
4. Detect red flags (severe chest pain, breathing difficulty, acute neurological deficits, uncontrolled bleeding) and advise immediate emergency care (Call 112 / EMS).
5. For health literacy mode '${literacyMode}':
   - 'professional': Use precise clinical terminology.
   - 'simple': Use clear, accessible everyday language with simple analogies.
   - 'very_simple': Use ultra-short, simple bullet points that any patient can easily understand.`;

        let prompt = '';

        if (action === 'triage') {
          prompt = `Patient symptom inquiry: "${query}".
Patient context: Age ${patientContext?.age || 'unknown'}, Gender ${patientContext?.gender || 'unknown'}, Known conditions: ${patientContext?.conditions?.map((c: any) => c.name).join(', ') || 'None'}.
Please provide:
1. Risk Level (LOW, MODERATE, HIGH, or EMERGENCY)
2. Plain language summary
3. Red flag warning symptoms
4. Safe self-care steps (hydration, rest)
5. Recommended doctor specialty and timeframe to seek care
6. Clear medical disclaimer.`;
        } else if (action === 'explain_medicine') {
          prompt = `Explain the following medicine in ${literacyMode} language:
Medicine: ${query}
Please cover:
1. What is this medicine?
2. Why was it prescribed?
3. How and when to take it?
4. What to avoid?
5. Common side effects?
6. When to contact the doctor?`;
        } else if (action === 'explain_report') {
          prompt = `Explain this diagnostic lab report in ${literacyMode} language:
Report: ${query}
Provide key findings, what the values mean, what is normal, and recommended discussion points with the doctor.`;
        } else {
          prompt = `Patient question: "${query}".
Answer clearly and safely with practical guidance and appropriate medical disclaimers.`;
        }

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
          config: {
            systemInstruction
          }
        });

        const text = response.text || '';
        return NextResponse.json({ success: true, text, provider: 'google_ai' });
      } catch (geminiError: any) {
        console.warn('Google AI invocation failed or key invalid, using clinical fallback engine:', geminiError?.message);
      }
    }

    // Deterministic Clinical Fallback Engine
    return NextResponse.json({
      success: true,
      text: null,
      provider: 'clinical_engine_fallback'
    });
  } catch (error: any) {
    console.error('Error in /api/ai:', error);
    return NextResponse.json({ error: 'Internal AI processing error' }, { status: 500 });
  }
}

import { PMCPaper } from '../hooks/useEuropePMC';
import { GoogleGenerativeAI } from '@google/generative-ai';

export interface SynthesisResult {
  efficacy: string[];
  safety: string[];
  keyTakeaways: string[];
}

const MOCK_DELAY = 2000;

export const synthesizeAbstracts = async (papers: PMCPaper[]): Promise<SynthesisResult> => {
  // Check localStorage first, then environment variable
  const apiKey = localStorage.getItem('gemini_api_key') || import.meta.env.VITE_GEMINI_API_KEY;

  if (apiKey) {
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

      const prompt = `
        You are an expert Life Sciences Industry Strategist. 
        Synthesize the following 5 medical abstracts into a high-fidelity clinical report.
        
        CRITICAL INSTRUCTIONS:
        1. Perform "Entity Extraction" rather than simple summarization.
        2. Focus on "Efficacy Results": Extract primary outcomes, statistical significance (p-values), and cohort improvements.
        3. Focus on "Drug Interactions & Safety": Extract contraindications, Adverse Events (AEs), and pharmacokinetic signals.
        4. Use professional clinical terminology (e.g., "Contraindicated", "Pharmacokinetics", "Adverse Events").
        
        Abstracts to analyze:
        ${papers.map((p, i) => `--- PAPER ${i + 1} ---\nTitle: ${p.title}\nAbstract: ${p.abstractText}`).join('\n\n')}
        
        Output the result strictly in this JSON format:
        {
          "efficacy": ["bullet 1", "bullet 2", "bullet 3"],
          "safety": ["bullet 1", "bullet 2", "bullet 3"],
          "keyTakeaways": ["bullet 1", "bullet 2", "bullet 3"]
        }
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Extract JSON from response (handling potential markdown formatting)
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]) as SynthesisResult;
      }
      throw new Error("Invalid LLM response format");
    } catch (error) {
      console.error("Gemini API Error, falling back to mock:", error);
    }
  }

  // Fallback to Mock Response if no API key or API call fails
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        efficacy: [
          'Primary outcomes demonstrated statistically significant improvement (p < 0.001) in overall survival rates across analyzed cohorts.',
          'Dose-dependent response observed in Phase II/III trials, with reduction in symptomatic progression.',
          'Biomarker analysis indicates strong efficacy correlation with patients exhibiting specific genetic profiles.'
        ],
        safety: [
          'Contraindicated with concurrent administration of strong CYP3A4 inhibitors due to altered pharmacokinetics.',
          'Grade 3/4 adverse events reported in 12% of patients, predominantly transient neutropenia.',
          'Safety signals suggest caution in elderly populations (>65 yrs) due to cardiovascular anomalies.'
        ],
        keyTakeaways: [
          'The aggregated data supports therapeutic viability, though safety monitoring is paramount.',
          'Recommend baseline liver function testing prior to initiation of therapy.',
          'Future RCTs should stratify for baseline biomarker expression.'
        ]
      });
    }, MOCK_DELAY);
  });
};

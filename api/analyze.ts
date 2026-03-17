import { VercelRequest, VercelResponse } from '@vercel/node';
import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || '',
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { claim, context } = req.body;

  if (!claim) {
    return res.status(400).json({ error: 'Claim is required' });
  }

  try {
    // Stage 1: Fact-Check Engine
    const factCheckResponse = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [
        {
          role: "system",
          content: "You are an expert scientific fact-checker. Provide a concise, rigorous verdict on the user's claim based strictly on the provided context."
        },
        {
          role: "user",
          content: `CLAIM: ${claim}\nCONTEXT: ${context || 'None provided.'}`
        }
      ],
      temperature: 0.2,
      max_completion_tokens: 500,
      top_p: 1,
      reasoning_effort: "low", // Keep it fast
      stream: false,
    });
    
    const factCheckResult = factCheckResponse.choices[0]?.message?.content || "Analysis failed.";

    // Stage 2: Source Detector
    const hasContext = context && context.trim().length > 0;
    const sourceDetectorResponse = await groq.chat.completions.create({
      model: "meta-llama/llama-4-scout-17b-16e-instruct",
      messages: [
        {
          role: "system",
          content: hasContext
            ? "You are a source detector. A reference context has been provided by the user. Assess how well the claim is supported by that context. Output ONLY valid JSON with 'sourceType' (must be 'Provided Context' since context was given) and 'credibilityScore' (0-100: how well the context supports the claim)."
            : "You are a source detector. NO reference context was provided by the user — the context field is empty. This means the LLM must rely purely on its internal parametric training data. Output ONLY valid JSON with 'sourceType' (must be 'Parametric') and 'credibilityScore' (0-100: how verifiable this claim is from public knowledge, penalise heavily for specific statistics or dates that cannot be confirmed without a source)."
        },
        {
          role: "user",
          content: hasContext
            ? `CLAIM: ${claim}\nCONTEXT PROVIDED: ${context}`
            : `CLAIM: ${claim}\nCONTEXT PROVIDED: [NONE - user left this field empty]`
        }
      ],
      temperature: 0.1,
      max_completion_tokens: 150,
      top_p: 1,
      stream: false,
      response_format: { type: "json_object" }
    });

    let sourceData = { sourceType: "Parametric", credibilityScore: 50 };
    try {
      sourceData = JSON.parse(sourceDetectorResponse.choices[0]?.message?.content || "{}");
    } catch (e) {
      console.error("JSON parse error for source detector");
    }

    // Stage 3: Synthetic Users
    const usersResponse = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `You are generating the reactions of 5 synthetic user archetypes to an AI fact-check. 
          Output ONLY a valid JSON array of exactly 5 objects. Each object must have: 
          - "archetype" (string: Skeptic, Expert, Casual, Trustee, Critical)
          - "reaction" (string: 1-2 sentence reaction to the transparency label)
          - "trustLevel" (number: 0-100)`
        },
        {
          role: "user",
          content: `CLAIM: ${claim}
          FACT-CHECK RESULT: ${factCheckResult}
          SOURCE TYPE: ${sourceData.sourceType}
          CREDIBILITY SCORE: ${sourceData.credibilityScore}`
        }
      ],
      temperature: 0.7,
      max_completion_tokens: 1000,
      top_p: 1,
      stream: false,
      response_format: { type: "json_object" }
    });

    let syntheticUsers = [];
    try {
      const parsedUsers = JSON.parse(usersResponse.choices[0]?.message?.content || "{}");
      syntheticUsers = Array.isArray(parsedUsers) ? parsedUsers : (parsedUsers.reactions || parsedUsers.users || []);
    } catch (e) {
      console.error("JSON parse error for synthetic users");
    }

    // Return the aggregated payload
    res.status(200).json({
      factCheckResult,
      sourceType: sourceData.sourceType,
      credibilityScore: sourceData.credibilityScore,
      syntheticUsers
    });

  } catch (error: any) {
    console.error(error);
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
}

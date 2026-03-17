import Groq from 'groq-sdk';
import 'dotenv/config';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || '',
});

async function run() {
  const claim = "The new tax policy increases corporate rates by 2%";
  const factCheckResult = "Verdict: The claim is accurate.";
  const sourceData = { sourceType: "Provided Context", credibilityScore: 90 };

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

  console.log("Raw Output:", usersResponse.choices[0]?.message?.content);
}

run();

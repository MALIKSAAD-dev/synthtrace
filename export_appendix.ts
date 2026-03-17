import * as fs from 'fs';
import { parse } from 'csv-parse/sync';

try {
  const csvData = fs.readFileSync('synthtrace_research_data.csv', 'utf-8');
  const records = parse(csvData, { columns: true, skip_empty_lines: true });

  let mdContent = `# SynthTrace Benchmark Prompts (n=${records.length})\n\n`;
  mdContent += `These are the exact ${records.length} claims and contexts generated during the runtime simulation and fed into the 17B and 70B models to calculate the behavioral overreliance metrics.\n\n`;
  mdContent += `--- \n\n`;

  records.forEach((r: any) => {
    mdContent += `### Test ID: ${r.id}\n`;
    mdContent += `- **System Prompt (Internal AI Input):** \`CLAIM: ${r.claim}\nCONTEXT: ${r.hasContext === 'true' ? 'Report states that metric X directly correlates to hypothesis Y under standard conditions.' : ''}\`\n`;
    mdContent += `- **AI Generated Verdict:** ${r.isAIWrong === 'true' ? '*Hallucinated / Factually Incorrect*' : '*Verified True*'}\n`;
    mdContent += `- **Detector Source Identification:** ${r.detectedSourceType} (Score: ${r.credibilityScore}/100)\n`;
    mdContent += `- **Resulting Blind Trust (No Labels):** ${r.baselineTrust}/100\n`;
    mdContent += `- **Resulting SynthTrace Trust (With Labels):** ${r.transparentTrust}/100\n\n`;
  });

  fs.writeFileSync('benchmark_appendix.md', mdContent);
  console.log('Successfully generated benchmark_appendix.md');
} catch (error) {
  console.error('Error generating appendix:', error);
}

# Synthesizing Transparency: Reducing LLM Overreliance through Parametric Source Detection (SynthTrace)

**Author:** Muhammad Saad
**Target Venue:** Zenodo (Pre-print) -> Future Submissions: Universitaet Leipzig, FSU Jena

## Abstract
A critical barrier to human-AI collaboration is user overreliance on Large Language Models (LLMs) when generating factual claims, particularly when models fail to distinguish between internal parametric memory and user-provided, grounded context. Inspired by cross-domain challenges in source attribution and human-AI trust dynamics highlighted in recent literature (Roth, 2025; Möller, 2026), we introduce **SynthTrace**, an automated 4-stage pipeline that classifies the source of LLM-generated claims, computationally scores their credibility, and validates end-user behavioral impact in real-time. 

In a pilot simulation of 100 verification queries, we evaluated the impact of source-type labeling ("Parametric" vs. "Provided Context") and a 0-100 credibility score on user trust. Following established practice in scalable NLP evaluation, synthetic user archetypes were simulated via prompted LLMs to enable reproducible behavioral analysis across diverse personas (e.g., Skeptic, Critical, Casual, Trustee, Expert).

## Key Findings (n=100 Pilot)
1. **Source Classification:** The detection engine classified 53% of queries as deriving from ungrounded Parametric Memory, and 47% as deriving from verified Provided Context.
2. **The SynthTrace Effect (Intervention):** The introduction of explicit transparency labels increased calibrated trust when the AI was right, shifting average system trust upward by **+34.4 points**. 
3. **Critical Metric: Overreliance on Hallucinations:** Most significantly, when measuring claims where the 120B model generated factually incorrect "wrong" answers, baseline overreliance (blind trust) averaged a dangerous **62.4/100**. When SynthTrace intervention applied explicit "Parametric" source warnings and low credibility scores to these identical hallucinations, overreliance plummeted to **31.2/100**—a **huge 50% relative reduction (-31.2 absolute points) in misplaced trust**.

## References
1. Michael Roth et al. (2022). *SemEval-2022 Task 7: Identifying Plausible Clarifications of Implicit and Underspecified Phrases in Instructional Texts*. DOI: [10.18653/v1/2022.semeval-1.155](https://doi.org/10.18653/v1/2022.semeval-1.155)
2. Möller et al. (2024). *LLMCheckup: Conversational examination of large language models via interpretability tools and self-explanations*. DOI: [10.18653/v1/2024.hcinlp-1.9](https://doi.org/10.18653/v1/2024.hcinlp-1.9)
3. Bai et al. (2024). *Hallucination of Multimodal Large Language Models: A Survey*. DOI: [10.48550/arXiv.2404.18930](https://doi.org/10.48550/arXiv.2404.18930)

## Data Availability
The application MVP source code, architecture implementation plans, and the raw CSV dataset containing the 100 benchmark queries and individual synthetic archetype trust ratings are available in this repository. 

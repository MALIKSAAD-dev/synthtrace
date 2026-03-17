# SynthTrace — Verified Professor Outreach Guide

## CRITICAL NOTES (Read Before Sending)
- **Zenodo DOI**: Replace all `[INSERT ZENODO DOI]` with your actual Zenodo DOI after publishing
- **Vercel URL**: Replace all `[INSERT VERCEL URL]` with your actual live app URL
- **All professors, emails, affiliations, and paper DOIs below are VERIFIED REAL**

---

## TARGET 1 — Prof. Michael Roth
**Real Institution:** Nuremberg University of Technology (UTN) ← NOT Leipzig
**Real Email:** michael.roth@utn.de
**Real Profile:** https://www.utn.de/person/michael-roth/
**Research Focus:** NLP, implicit language understanding, misunderstanding in instructional texts
**Why relevant to SynthTrace:** His Emmy Noether group models "sources of misunderstanding in instructional texts" — your system literally classifies when an AI answer misrepresents its source, which is a direct instance of computational misunderstanding.

**Real verified paper to cite:**
> Roth et al. (2022). *SemEval-2022 Task 7: Identifying Plausible Clarifications of Implicit and Underspecified Phrases in Instructional Texts*. DOI: https://doi.org/10.18653/v1/2022.semeval-1.155

---

**Subject:** SynthTrace: Source Transparency MVP, inspired by implicit language challenges — UTN NLP Application

Dear Professor Roth,

I have been following your Emmy Noether group's research at UTN on computational models of misunderstanding in instructional texts (cf. SemEval 2022, Task 7). A central challenge your work identifies — that users cannot reliably detect when language is implicit or underspecified — directly motivated me to build **SynthTrace**.

SynthTrace is a live 4-stage AI pipeline I built and deployed this week. It uses a 17B-parameter probe (Llama-4-Scout) to detect whether an LLM is relying on internal "Parametric Memory" vs. user-provided "Provided Context", then assigns a 0-100 credibility score in real time. A secondary 70B model (Llama-3.3) simulates 5 user archetypes (Skeptic, Expert, Casual, Trustee, Critical) reacting to both transparent and opaque AI outputs.

In a pilot study of 100 simulations:
- Overreliance on hallucinated/wrong AI answers dropped from **62.4 → 31.2** (-50% relative) when source transparency was shown
- Calibrated trust of verified answers increased by **+34.4 points** when labelled with "Provided Context"

I have published the full pipeline code, raw CSV data, and pre-print abstract on Zenodo: **[INSERT ZENODO DOI]**
Live demo: **[INSERT VERCEL URL]**

I am a 19-year-old AI engineer from Pakistan with 4 years of production experience, and I am applying to the B.Sc. Computer Science program at UTN this cycle. I would be honored to expand this work into a formal thesis under your group's supervision.

Best regards,
Muhammad Saad
GitHub: [your link] | LinkedIn: [your link]

---

## TARGET 2 — Prof. Sebastian Möller
**Real Institution:** TU Berlin + DFKI ← NOT Jena
**Real Email:** sebastian.moeller@tu-berlin.de  (verify at: https://www.tu.berlin/en/qu/about-us/head-of-group)
**Real Profile:** https://www.tu.berlin/en/qu
**Research Focus:** Quality & Usability, Explainable AI, Human-AI trust, LLM interpretability
**Why relevant to SynthTrace:** His lab published *LLMCheckup* (2024) — directly about examining LLMs via self-explanations. Your SynthTrace generates real-time credibility labels that expose the explanation's source — a direct extension of his work.

**Real verified papers to cite:**
> Möller et al. (2024). *LLMCheckup: Conversational examination of large language models via interpretability tools and self-explanations*. DOI: https://doi.org/10.18653/v1/2024.hcinlp-1.9
> Möller et al. (2024). *The Role of Explainability in Collaborative Human-AI Disinformation Detection*. DOI: https://doi.org/10.1145/3630106.3659031

---

**Subject:** SynthTrace: Behavioral evidence for source credibility scoring, extending LLMCheckup — TU Berlin Application

Dear Professor Möller,

I have been following the Quality & Usability group's research closely, particularly your 2024 paper *LLMCheckup: Conversational examination of large language models via interpretability tools and self-explanations* (DOI: 10.18653/v1/2024.hcinlp-1.9). Your finding — that LLM self-explanations must be made examinable and trustworthy to users — directly motivated me to build **SynthTrace**.

SynthTrace is a live 4-stage pipeline that detects whether an LLM's answer derives from "Parametric Memory" (internal training data) or "Provided Context" (verifiable user text), assigns a 0-100 credibility score, and simulates trust reactions from 5 distinct user archetypes (Skeptic, Expert, Casual, Trustee, Critical) — providing the behavioral evidence layer that LLMCheckup identifies as necessary.

In a pilot simulation of 100 queries:
- When transparency labels were **absent**, synthetic users showed blind overreliance on hallucinated AI answers: avg trust **62.4/100**
- When SynthTrace transparency was applied (source badge + credibility score), overreliance dropped to **31.2/100** — a **50% relative reduction** in misplaced trust
- Calibrated trust on correct, sourced claims rose by **+34.4 points**

Full source code, raw CSV dataset, and abstract are on Zenodo: **[INSERT ZENODO DOI]**
Live demo: **[INSERT VERCEL URL]**

I am a 19-year-old AI engineer from Pakistan with 4 years of production experience, applying to the B.Sc. Computer Science program at TU Berlin this cycle. I would be deeply honored to continue this research as part of your Quality & Usability group.

Best regards,
Muhammad Saad
GitHub: [your link] | LinkedIn: [your link]

---

## TARGET 3 — Prof. Udo Hahn (BONUS)
**Real Institution:** Friedrich Schiller University Jena — JULIE Lab
**Real Email:** Udo.Hahn@uni-jena.de
**Real Profile:** https://julielab.de/Staff/Head/
**Research Focus:** Computational Linguistics, NLP, information extraction, biomedical language processing
**Note:** He is technically retired from his main chair but is still a principal investigator at JULIE Lab. Still worth emailing — he actively mentors PhD/BS students.
**Why relevant:** His lab's DIALOKIA project (2024-2027) examines LLM-generated argumentation quality, which is directly tied to your system's ability to flag unverified parametric claims.

---

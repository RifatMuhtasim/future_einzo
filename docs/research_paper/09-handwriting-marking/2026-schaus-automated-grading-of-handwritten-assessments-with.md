---
title: "Automated Grading of Handwritten Assessments with Multimodal Large Language Models: Methodology and Empirical Evaluation"
authors: ["Pierre Schaus", "Benoît Ronval"]
year: 2026
venue: "arXiv preprint (check for a later peer-reviewed version)"
doi: ""
url: "https://arxiv.org/abs/2611.35608"
licence: "arXiv non-exclusive licence (full text not reusable); abstract is CC0 metadata"
content: abstract-only
scope: international
theme: 09-handwriting-marking
source: "arXiv metadata"
retrieved: 2026-12-31
---

# Automated Grading of Handwritten Assessments with Multimodal Large Language Models: Methodology and Empirical Evaluation

**Authors:** Pierre Schaus, Benoît Ronval  
**Year:** 2026  
**Published in:** arXiv preprint (check for a later peer-reviewed version)  
**Link:** <https://arxiv.org/abs/2611.35608>  
**Licence:** arXiv non-exclusive licence (full text not reusable); abstract is CC0 metadata  
**Content:** Abstract and link only (full text could not be copied here).

---

## Abstract

While generative AI has led many institutions back to supervised, pen-and-paper exams to ensure academic integrity, grading large cohorts of handwritten scripts remains a severe bottleneck. Manual marking is slow, prone to inter- and intra-rater noise and cognitive biases, and rarely leaves time for individualized formative feedback beyond bare rubric labels. We present and empirically evaluate a stateless multimodal Large Language Model (LLM) grading methodology for open-ended handwritten assessments. For each question, our pipeline evaluates a cropped image of the handwritten response against explicit, strictly additive rubric criteria in a single model call, outputting Boolean criterion selections, an auditable justification for the examiner, and personalized student feedback, while computing scores deterministically outside the LLM. We evaluate this approach on a high-stakes civil engineering mathematics entrance exam comprising 1,752 handwritten copies across four subjects (Geometry, Trigonometry, Analysis, and Algebra) graded by human instructors. Across five research questions, we show that: (1) frontier multimodal grading aligns closely with human scores (Pearson r of 0.92-0.97; mean absolute error of 4.7%-7.1% of the scale); (2) a frontier model substantially reduces leniency bias and dispersion over a compact open-weights alternative on multi-step symbolic derivations; (3) generated feedback is genuinely copy-specific, letting a blind judge match feedback back to its target script among five candidates in 90% of cases; (4) all 94 rubric criteria are meaningfully utilized across the cohort; and (5) grading is highly repeatable across independent runs, achieving a single-run intraclass correlation of 0.99 and a mean pairwise score difference of 1.4% of the scale.

---
title: "GanitLLM: Difficulty-Aware Bengali Mathematical Reasoning through Curriculum-GRPO"
authors: ["Shubhashis Roy Dipta", "Khairul Mahbub", "Nadia Najjar"]
year: 2026
venue: "arXiv preprint (check for a later peer-reviewed version)"
doi: ""
url: "https://arxiv.org/abs/2601.06767"
licence: "arXiv non-exclusive licence (full text not reusable); abstract is CC0 metadata"
content: abstract-only
scope: bangladesh
theme: 14-bangla-education-ai
source: "arXiv metadata"
retrieved: 2026-12-31
---

# GanitLLM: Difficulty-Aware Bengali Mathematical Reasoning through Curriculum-GRPO

**Authors:** Shubhashis Roy Dipta, Khairul Mahbub, Nadia Najjar  
**Year:** 2026  
**Published in:** arXiv preprint (check for a later peer-reviewed version)  
**Link:** <https://arxiv.org/abs/2601.06767>  
**Licence:** arXiv non-exclusive licence (full text not reusable); abstract is CC0 metadata  
**Content:** Abstract and link only (full text could not be copied here).

---

## Abstract

We present a Bengali mathematical reasoning model called GanitLLM (named after the Bangla word for mathematics, Ganit), together with a new difficulty-aware Bengali math corpus and a curriculum-based GRPO pipeline. Bengali is one of the world's most widely spoken languages, yet existing LLMs either reason in English and then translate, or simply fail on multi-step Bengali math, in part because reinforcement learning recipes are tuned for high-resource languages and collapse under reward sparsity in low-resource settings. To address this, we construct Ganit, a rigorously filtered and decontaminated Bengali math dataset with automatic difficulty tags derived from the pass@k of a strong evaluator model. Building on this dataset, we propose Curriculum-GRPO, which combines multi-stage training (SFT + GRPO) with difficulty-aware sampling and verifiable rewards for format, numerical correctness, and Bengali reasoning. On Bn-MGSM and Bn-MSVAMP, GanitLLM-4B improves over its Qwen3-4B base by +8 and +6 accuracy points, respectively, while increasing the percentage of Bengali reasoning tokens from 14% to over 88% and reducing average solution length from 943 to 193 words. Project page is available at https://dipta007.github.io/GanitLLM

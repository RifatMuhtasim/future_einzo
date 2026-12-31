---
title: "LEVANTE-bench: Multi-Scale Comparison of VLMs to Children Using Cognitive Tasks (or, \"Is Your VLM Smarter Than a 5th Grader?\")"
authors: ["Alvin Wei Ming Tan", "David Cardinal", "Tania Lorido-Botran", "Laura Bravo-Sanchez", "Sunny Yu", "Michael C. Frank"]
year: 2026
venue: "arXiv preprint (check for a later peer-reviewed version)"
doi: ""
url: "https://arxiv.org/abs/2606.05497"
licence: "CC BY-SA 4.0"
content: full-text
scope: international
theme: 11-child-mind-intelligence
source: "arXiv (HTML version)"
retrieved: 2026-12-31
---

# LEVANTE-bench: Multi-Scale Comparison of VLMs to Children Using Cognitive Tasks (or, "Is Your VLM Smarter Than a 5th Grader?")

**Authors:** Alvin Wei Ming Tan, David Cardinal, Tania Lorido-Botran, Laura Bravo-Sanchez, Sunny Yu, Michael C. Frank  
**Year:** 2026  
**Published in:** arXiv preprint (check for a later peer-reviewed version)  
**Link:** <https://arxiv.org/abs/2606.05497>  
**Licence:** CC BY-SA 4.0  
**Content:** Full text. Converted to markdown with images left out.

---

## Abstract

Given the inherently multimodal nature of human experience, vision-language models (VLMs) hold substantial promise for modeling human cognition as it grows and develops with experience. Realizing their potential requires tools for comparing VLMs with human cognitive development across tasks, ages, and populations. We present LEVANTE-bench, a benchmark based on tasks and data from the Learning Variability Network (LEVANTE), which distributes open-source tasks and data measuring children's cognition across languages and cultures. In LEVANTE-bench, we systematically assess VLMs on six tasks, comparing their alignment with children aged 5-12 ($N$ = 1547) across three countries. We compare models at multiple scales, assessing their overall accuracy, their task- and item-level alignment with children, and how well they match children's trial-level error distributions. Alignment was heterogeneous across scales: at the level of tasks and items, more capable models aligned better with humans. However, match to human error distributions varied widely across tasks, and for several tasks, smaller models matched younger children's errors better. In addition, even the best-performing VLMs struggled on matrix reasoning and mental rotation tasks. Thus, current VLM architectures align only partially with the cognitive abilities of children.

## 1 Introduction

Artificial intelligence models hold substantial promise as scientific tools for understanding human learning and cognition [1, 2]. Although the rise of language models has led to an explosion of cognitive evaluation work [3, 4, 5], the unimodal nature of such models is an important limitation in using them to study and understand human cognition [6]. In particular, for researchers interested in the efficiency and robustness of human learning, it is striking that language models are trained on much *more* language than humans and much *less* data of any other type [7, 8]. Visual experience is an especially rich form of data that enables learners to acquire information about the causal structure of the world [9, 10, 11].

Figure 1: (A) Example items from the six tasks of LEVANTE-bench as presented to human participants; adapted from [12]. (B) Overall accuracies of models (colored by family) and humans (red). *(image not included; see the original paper)*

Vision–language models (VLMs) [13, 14] thus offer important opportunities for cognitive modeling, especially for understanding human development. First, VLMs can be compared to human cognitive abilities [15] and can even be pre-trained on human visual experiences [16, 17, 18, 19]. In addition, VLMs can be evaluated using the multimodal format that is most common in experiments with children [20, 21]. These two observations mean that VLMs can potentially be used to simulate important aspects of human development, allowing inferences about what behaviors arise from powerful statistical learning mechanisms and rich experiences. The promise of such models is that they can formalize and implement scientific theories from cognitive science, such as helping us better understand which aspects of cognitive development are innately specified [16, 22, 23].

For VLMs to be used as cognitive models of learning, they must be evaluated in parallel with human behavioral performance – ideally, on learning trajectories from children. Many such efforts leverage experiments on visual cognition in adults [15, 24, 25]. However, some recent developmentally-inspired VLM benchmarks have assessed models on concepts and domains typically studied in children [18, 26, 27], and some have compared VLMs directly to data from children [18, 28, 29].

However, comparisons are limited by the challenges of collecting child data. Most datasets are English-only, decreasing the generalizability of cognitive comparisons [30]. Few benchmarks compare humans and models at the item level; instead, most only assess overall accuracy [31]. In addition, none of these benchmarks use tasks that have been psychometrically assessed for reliability and validity [32]. Finally, very few include data from multiple tasks on the same sample of children. This last point is especially important given that making cross-task comparisons may be relatively meaningless if the tasks are calibrated on different samples. The current paper aims to fill these gaps.

We take advantage of a new resource: the Learning Variability Network Exchange (LEVANTE) [33]. LEVANTE provides a set of tasks for measuring children’s learning and development, a task administration framework for researchers, and a global dataset of observations gathered from these tasks. The LEVANTE core tasks, in particular, are a set of psychometrically validated tasks that can be used to study learning development in children aged 5–12, spanning math, executive function, reading, language, spatial cognition, social cognition, and reasoning [12]. These tasks are hosted on a central platform, so that as researchers use them for data collection, their data flows into a centralized repository for open distribution. All LEVANTE data and task assets are licensed for non-commercial usage, meaning that they can be reused for VLM evaluation. Further, all tasks are typically given to the same set of children, meaning that task difficulty between children can be fairly compared.

In this work, we construct an evaluation benchmark (LEVANTE-bench) allowing systematic comparison of VLM performance with human cognitive development across tasks spanning math, reasoning, language, and social cognition (Figure 1A) and across three languages (English, Spanish, and German), using data from more than 1500 children. Tasks vary in difficulty: the easiest can be solved by small-scale open models, while the hardest are still challenging for current commercial frontier models. Our first contribution is thus to provide the largest and most comprehensive dataset to date for comparing VLMs to children’s cognition.

Our second contribution is to provide a framework for multi-scale comparison of model and humans. In particular, we measure model--human alignment across three scales: alignment on task difficulties, alignment on item difficulties within tasks, and alignment on trial-level error distributions. The results of this analysis suggest that alignment is varied across scales: while larger models broadly align on task difficulty, all models are at best modestly aligned on item difficulty and are heterogeneous in their trial-level alignment. Together these results highlight gaps in VLM cognitive alignment.

## 2 Prior work

A vast literature compares text-only language models with human cognition; overall, human–model behavioral alignment for models is striking [3, 34, 35] and improves with fine-tuning [4], though there are certainly still areas of lower alignment [36, 37, 38]. A smaller but still extensive set of benchmarks and studies explicitly compare learning trajectories to human development [39, 40]; many of these contain linguistic reframings of tasks that are typically given to children in multimodal formats. Theory of mind evaluation is an example of such an evaluation: Children’s understanding of others’ beliefs is typically assessed using picturebook tasks [41], but the vast majority of LLM theory of mind evaluations are in text-only formats [36, 42].

Our goal here is to quantify the broad developmental alignment between VLMs and children in multiple domains of cognition. Most relevant to our current work are developmental comparisons of VLMs to human data and phenomena. Several of these are concentrated in specific domains, such as visual cognition [26, 27, 43, 44], word learning [45], language [31], and relational reasoning [29]. Most of these do not seek broad coverage over multiple domains, with the exception of Wang et al. [18], who compare VLM abilities to tasks described by the NIH Baby Toolbox, a broad coverage tool for measuring cognition in early childhood [46]; however, data and stimulus accessibility issues limit their ability to directly compare children and models. Perhaps most closely related, Tan et al. [31] proposed a method for comparing children’s response distributions to those of models and applied it across a range of language tasks. Unlike LEVANTE-bench, these works lack human data spanning across ages and tasks, limiting the strength of cross-task comparisons that can be performed.

## 3 Human tasks and data

LEVANTE includes an open collection of measures of child learning and development designed to be useful in multiple countries, cultures, and languages [33]. All tasks were designed for children aged 5--12 years with a planned downward extension from 2--5 years. Currently, the tasks are available in English, Spanish, and German. All data collected through the LEVANTE framework are released for open reuse on Redivis. We selected six tasks from the LEVANTE core task battery [12] based on their suitability for processing by VLMs and their use of a simple multiple-choice format (see Figure 1A):

- **Math**. Each item is a math question that includes simple 4-alternative forced choice (4-AFC) number identification, comparison, arithmetic, and fraction problems. Number-line items were excluded because they did not use a multiple choice format.
- **Matrix reasoning**. Each item is a 3 $\times$ 3 matrix of images that form a pattern, with the lower right element omitted. The participant must deduce which option in four fits the pattern (4-AFC).
- **Theory of mind**. Each item is a story with a 2-, 3- or 4-AFC question tapping reasoning about the beliefs and emotions of the individuals in the stories.
- **Mental rotation**. Each item is a shape (either a 2D silhouette or a 3D shape) that must be rotated to match to one of two targets (one rotated and one mirrored; 2-AFC.
- **Sentence understanding**. Each item is a sentence that must be matched with one of four pictures (4-AFC).
- **Vocabulary**. Each item is a word that must be matched with one of four pictures (4-AFC).

We use human response data from the LEVANTE 2026.1 data release, which contains data collected from 5–12-year-old children in Colombia ( $N$ = 1020), Canada ( $N$ = 188), and Germany ( $N$ = 339) for a total of 309,108 trial-level responses across all tasks. Data in Colombia were collected in schools; data in Canada were collected in a laboratory setting; and data in Germany were collected remotely at the participants’ homes. See Kachergis et al. [12] for more details on data collection.

## 4 Human–Model Comparison

LEVANTE tasks contain items with a wide range of difficulty suitable for both younger and older children. To avoid boredom and frustration, not all participants saw all items; instead, after an initial period of normative data collection, tasks were made adaptive so that items were selected online based on their estimated difficulty for each task taker. Individual children’s scores are thus not determined based on their proportion of correct answers on all items, but instead using an item-response theory (IRT) model that assigns an ability score $\theta$ determined by fitting a model of the form $P(r_{i,j}=1\,|\,\theta_{i},\delta_{j})=\frac{e^{\theta_{i}-\delta_{j}}}{1+e^{\theta_{i}-\delta_{j}}}$, where $r_{i,j}$ is the response for participant $i$ and item $j$ [47, 48].

#### Cross-task alignment.

To estimate task difficulty, we used the $\theta$ and $\delta$ values to estimate human performance on all trials for all participants, even trials that they did not see. We then estimated the mean accuracy across all trials for each task, and correlated model and human task accuracies.

#### Within-task alignment.

We compared human item difficulty $\delta$ to model accuracy, calculated as the proportion of runs in which models correctly responded to a given trial. For ease of interpretation, we negated item difficulty values to obtain item easiness values, such that greater model–human alignment would be indicated by higher correlations.

#### Trial-level error alignment.

We also make use of raw LEVANTE trial data to recover item-level empirical response distributions for each item over the available answer options. These data allow us to evaluate models based not just on their accuracy, but also on the similarity of their answer distributions with human response patterns. In particular, we use a method similar to Tan et al. [31]: for each item, we computed the Kullback–Leibler divergence $D_{\textup{\small KL}}(d\parallel m)$ between the estimated multinomial response distributions for a model $m$ (empirically estimated from multiple runs) and human response distributions $d$, which we treat as the ground truth distribution. We added $\epsilon=10^{-12}$ to the proportion of each option to smooth the distributions. Because higher-ability children were more likely to see more difficult trials (e.g., older children are the only ones who see fractions trials in the math task), human response distributions are not comparable for items of different difficulty. To avoid this issue, we stratify response distributions by participant ability ( $\theta$) and consider the similarity of the model to the response distributions of participants at the same general level.

## 5 Experimental setup

#### Models.

Our goal is to be able to compare models with humans within model families and across model scales. We thus selected a variety of open-weight VLM families that span a range of parameter sizes: Gemma 4 (E2B, E4B, 26B, 31B); InternVL 3.5 (1B, 2B, 4B, 8B, 14B, 38B); Qwen 3.5 (0.8B, 2B, 4B, 9B, 27B); SmolVLM 2 (256M, 500M, 2.2B); and TinyLLaVA (3.1B). Models were run on a combination of compute resources depending on availability, including an NVIDIA GeForce RTX 3090, several NVIDIA A40s, and an NVIDIA DGX H100 supercomputing cluster, or via the HuggingFace API. We also ran three closed-weight commercial frontier models via API to provide a topline comparison: GPT 5.3, Gemini 2.5 Pro, and Gemini 3 Flash.

#### Evaluation configuration.

To estimate error distributions and minimize response bias effects [52], we evaluated each model a minimum of 10 times on each item, permuting response options between runs. We ran all models with max tokens set to 1024 for open-weight models and 2048 for commercial models. We used thinking mode and FlashAttention-2 for models that support them, and 16-bit floating point precision for consistency. Images were resized to 512 $\times$ 512 pixels. All experiment code as well as downloaders for LEVANTE assets and data can be found on [GitHub](https://anonymous.4open.science/r/levante-bench-3013/).

#### Question formatting.

Item prompts for the LEVANTE tasks were adjusted from the original tasks to account for differences in presentation format (e.g., non-sequential presentation). Prompt text (and the prompt image(s), if relevant) was passed to the model along with the possible response options. Response options were randomized and each option was labeled with a single capital letter (A through D). Most models were then instructed to provide a response in JSON format with the keys “answer” (a single capital letter) and “reason” (open-ended text); these responses were parsed with a parser that incorporated light error correction. Some of the smaller models (SmolVLM 2) were unable to accurately return JSON; instead, we instructed those models to return a single capital letter.

#### Prompt sensitivity study.

Prior to the main evaluation, we conducted an extensive task prompt sensitivity study spanning 5 model families (Qwen, InternVL, Gemma, SmolVLM 2, SpaceThinker) and all six tasks (Appendix A). We tested a wide range of strategies – structured layouts, chain-of-thought (CoT), few-shot exemplars, self-consistency, task-specific expert framing, and elimination instructions – and found three consistent patterns. First, the optimal prompt varied by model family and scale: enriched prompts that helped larger models ( $\geq$ 4B) often hurt smaller ones. Second, CoT and other reasoning elicitation strategies frequently *decreased* accuracy for sub-4B models substantially, while also lowering parse rates. Third, a minimal prompt with a JSON output format achieved competitive worst-case accuracy across all model-by-task cells. Based on these findings, we adopted a single default task prompt for all main experiments to ensure fair comparison.

Figure 2: VLM accuracies plotted by log<sub>*10*</sub> parameters (estimated for commercial models). Error bars indicate bootstrapped 95% confidence intervals. Colors denote model families. Dotted lines indicate chance levels, which vary between tasks due to varying numbers of response options. Dashed lines show best fitting logistic regressions. *(image not included; see the original paper)*

## 6 Results

We first examine overall model accuracies on LEVANTE-bench in English (§6.1). Next, we compare cross-task (§6.2) and within-task (§6.3) alignment in accuracies as well as alignment in response distributions (§6.4). Finally, we report cross-linguistic results for German and Spanish (§6.5).

### 6.1 Model accuracy

Figure 1B shows the overall performance of models and humans across all six tasks in LEVANTE-bench. Figure 2 shows model performance on each task as a function of model class and the number of parameters of the model. Recapitulating prior work showing systematic relationships between model size and performance [53], we found that larger models were more accurate across tasks, with performance following an approximately logistic form; this trend was also broadly observed within model classes. Models performed relatively well in language tasks (vocabulary and sentence understanding) and in the math task, but poorly in spatial and relational reasoning tasks (mental rotation and matrix reasoning). In particular, all models were approximately at chance for mental rotation, and even commercial frontier models did not reach high levels of performance (cf. [25]).

Figure 3: Correlation between model and human task accuracies plotted by (A) log<sub>*10*</sub> parameters and (B) overall accuracy. Error bars indicate bootstrapped 95% confidence intervals. Dotted line indicates zero. Dashed black lines show best fitting sigmoid regressions. Dashed red line and shaded region indicate human split-half correlation and bootstrapped 95% confidence interval. *(image not included; see the original paper)*

### 6.2 Cross-task alignment

Across our six tasks, humans and models were positively correlated with respect to task difficulty. In fact, larger and better-performing models tended to be more correlated with humans (Figure 3), although even commercial models remained significantly below human split-half correlations, estimated by calculating the task accuracy correlation between splits for 1000 bootstrapped random splits of human participants. This gap appears to be driven by models’ high performance on vocabulary and very low performance on mental rotation.

### 6.3 Within-task alignment

Next, we examined model–human alignment on the relative item difficulties within a task. Correlations were mostly positive but small across our models (Figure 4); larger models showed slightly higher correlations with humans. Additional analysis on item subtypes (Appendix B.2) suggests that models and humans diverge on what kinds of trials are easy – for example, humans are relatively better than models on addition but worse at fractions, and found 2D mental rotation easier while models found 3D easier; these differences resulted in relatively modest within-task alignment overall.

Figure 4: Correlation between model accuracy and item easiness estimated from human performance. Error bars indicate bootstrapped 95% confidence intervals. Dotted lines indicate zero. Dashed lines show best fitting linear regressions. Correlations could not be estimated for the math task for GPT 5.3 and Gemini 2.5 Pro, as they had 100% accuracy in retained items and thus no variance across items. *(image not included; see the original paper)*

### 6.4 Trial-level error alignment

Next, we investigated the alignment of response distributions between models and humans at the trial level, providing a finer-grained comparison on whether their error patterns are similar. We binned participants by ability (with $\theta$ bin size 1), and calculated the response distribution within each bin, excluding trials that were administered fewer than 10 times within a bin. We then calculated the Kullback–Leibler divergence ( $D_{\textup{\small KL}}$) between model response patterns and human response patterns.

Patterns of model–human divergence were highly heterogeneous between tasks (Figure 5), showing three patterns. First, math, sentence understanding, and theory of mind (not shown) showed a size effect: Larger models better matched higher-ability humans, while the smallest models matched lower-ability (low $\theta$) humans (who were often younger). This pattern suggests that smaller models, while lower accuracy, can still match lower-ability children’s errors (replicating findings in [31]). Second, for vocabulary and matrix reasoning, error pattern alignment was more model-specific, and $D_{\textup{\small KL}}$ tended to be similar across ability bins (with a few notable exceptions, including the largest models for matrix reasoning). Third, mental rotation (not shown) had relatively low and constant $D_{\textup{\small KL}}$ values, perhaps due to overall poor differentiation across models on this task. See Appendix B.1 for full $D_{\textup{\small KL}}$ results.

Figure 5: Tasks showed markedly different patterns of trial-level alignment. $D_{\textup{\small KL}}$ between model and human response distributions plotted by (A) log<sub>*10*</sub> number of parameters (for math and sentence understanding) and (B) human ability bins (for vocabulary and matrix reasoning). Lower values indicate greater model–human alignment. *(image not included; see the original paper)*

### 6.5 Cross-linguistic results

Figure 6: Comparison of model accuracies on English versus German/Spanish versions of our tasks. *(image not included; see the original paper)*

We additionally tested a subset of models using LEVANTE German and Spanish item translations. We used the professionally translated item prompts from the LEVANTE framework, and machine translation for the general task prompts. Models show relatively high correlation between English and German/Spanish accuracies across tasks (Figure 6). However, many models showed lower vocabulary scores and some model sizes showed lower performance on the math task. Overall, however, these results demonstrate models’ robustness across languages and suggest an opportunity for investigating cognitively plausible multilingual training regimes.

## 7 Discussion

Developing VLMs as models of human learning will require benchmarks to assess their alignment with children’s behavior. These benchmarks must span across cognitive abilities and ages, and should ideally assess children across linguistic and cultural groups. LEVANTE-bench takes a step towards accomplishing these goals by leveraging a large, cross-national collaborative open science project to use validated tasks and a large dataset for human–model comparison. Critically, rather than examining only absolute task performance, LEVANTE-bench affords multi-scale comparison at the level of tasks, items, and error distributions. We found that current VLMs show moderate task-level alignment that nonetheless falls short of human–human reliability; modest item-level alignment in larger models; and heterogeneous trial-level alignment that depended on both task and model size. Thus, current models show only partial alignment with human cognitive development.

Some differences between models and children that we observed plausibly stem from the well-documented weaknesses of current VLMs in spatial cognition (e.g., [25, 26]). For example, the failures of models in mental rotation tasks are not intrinsic to all vision models, as special-purpose networks can be highly successful [54]. Similarly, while multiplication and fraction trials in the math task were hard for humans, counting visual arrays was the most challenging for models [55] (see Appendix B.2). Thus, developing better cognitive models will likely require vision backbones with stronger cognitive abilities [11, 56].

### 7.1 Limitations and future directions

Because of the diversity of tasks, wide range of ages, and cross-linguistic diversity, LEVANTE-bench constitutes a substantial advance over previous developmental benchmarks. Nevertheless, it still has substantial limitations. The current dataset only includes data from six tasks and three languages. Work in progress seeks to increase the set of LEVANTE languages and to include tasks that span other key cognitive domains. Further, included tasks have a relatively small number of items (ranging from dozens in theory of mind to several hundred in math); this item set should be expanded to increase benchmark precision. Because LEVANTE is an open-source project, items are available on GitHub; despite its non-commercial license, it may still be included in the training data of some recent models, leading to possible contamination. Because our results do not center on absolute performance comparisons, we do not view this as a critical issue.

Scaling LEVANTE-bench can be challenging as analyses of trial-level alignment require repeated sampling across models. While we generated at least 10 responses for all models, more precise distributional estimates require substantial computational resources relative to conventional single-pass benchmarks. Finally, we made a number of procedural decisions in preparing benchmark materials (including prompt content, image size, and output parsing). We attempted to make choices that limited worst-case behavior by smaller models (minimizing “task demands” per [57]), but it is possible that specific optimizations could improve individual model families’ performance.

Finally, our eventual goal is to use our benchmark to help answer questions about human learning. For example, human alignment scores could be used to measure how VLMs’ representations change with training or to compare VLMs with cognitively-relevant differences in architecture or training data. Achieving this goal depends on access to models that can be analyzed in this way, however. We did not have access to generative VLMs trained on data from children (cf. [16, 19]), limiting our ability to make direct comparisons between humans and models trained on human data. Further, to our knowledge, no prominent VLM families have released checkpoint data, which would allow us to analyze alignment across training within a single model (as was done in [31]).

### 7.2 Conclusions

Language models promise to provide an important tool for understanding human learning and cognition [5, 58, 59]. Fulfilling this promise, however, will require models that learn from human-scale input [7, 16, 60] and that provide a good match to human learning trajectories from early childhood to adulthood. Benchmarks play a critical role in this process by furnishing the field with measurement instruments to better assess progress in model development. In particular, LEVANTE-bench allows for model–human comparisons at multiple scales – cross-task, within-task, and trial-level error alignments – using tasks that have been psychometrically validated in humans and have parallel versions in multiple languages. We hope that the current work will thus provide an improved measure with which to assess some of our progress towards models of the human mind.

## Acknowledgments and Disclosure of Funding

This work, including development and data collection for the LEVANTE core tasks, was supported by the Jacobs Foundation. Gemini credits were provided through a gift from Google, Inc. Some of the computing for this project was performed on the Marlowe cluster. We would like to thank Stanford University and Stanford Research Computing for providing computational resources and support that contributed to these research results, and Mika Braginsky for help with data processing.

#### Author contributions.

*Conceptualization*: AWMT, DC, TLB, LBS, MCF; *Data curation*: AWMT, MCF; *Formal analysis*: AWMT, TLB, SY; *Funding acquisition*: MCF; *Investigation*: AWMT, DC, TLB, LBS, MCF; *Methodology*: AWMT, DC, TLB, LBS, MCF; *Resources*: DC, MCF; *Software*: AWMT, DC, TLB, LBS, SY, MCF; *Supervision*: MCF; *Visualization*: AWMT, TLB, SY; *Writing – original draft*: AWMT, MCF; *Writing – review & editing*: AWMT, DC, TLB, LBS, SY, MCF.

#### Artificial intelligence disclosure.

*Artificial intelligence tools*: ChatGPT, Claude Code, Claude Cowork, Cursor, Gemini 2.5 Pro, and Perplexity; *Data collection methods*: Gemini 2.5 Pro was used to machine translate the task prompts into German and Spanish; *Execution*: ChatGPT, Claude Code, and Cursor were used to assist in code generation for running experiments; *Writing – original draft*: Cursor was used to help with writing Appendix A; *Writing – review & editing*: Claude Cowork and Perplexity were used to review the manuscript for coherence and clarity.

## Appendix A Prompt sensitivity analysis

We conducted a systematic exploration of prompt design across all six tasks and multiple model families before selecting the default prompt for the main experiments. The goal was to verify that our results reflect model capabilities rather than artifacts of a particular prompt phrasing. All notebooks and raw output are available in our supplementary materials.

#### Methodology.

For each task we defined a set of prompt *phases* that could be applied independently or in combination: **Phase 0** (baseline): the task stimulus followed by a JSON output instruction; **Phase 1** (structured layout): reformatted multiline text with labeled option blocks; **Phase 2** (enhanced parsing): parser-side improvements only (no prompt change); **Phase 3** (task system prompt): a task-specific system message (e.g., “You are a visual vocabulary expert”); **Phase 4** (task-specific hints): domain knowledge such as mirror/chirality hints for mental rotation or distractor-awareness cues for vocabulary; **Phase 5** (chain-of-thought): step-by-step reasoning instructions, sometimes with increased token budgets (512–1024 tokens). All phases were tested individually and in combinations up to the full stack.

#### Cross-model sweep.

A dedicated robustness sweep tested 5 models (Qwen 0.8B, InternVL 1B, SmolVLM2 2.2B, InternVL 4B, and Gemma3 4B) across all 6 tasks using 4 task-framing variants $\times$ 2 output-format variants (bare letter vs. JSON), for a total of 240 model–task–prompt cells. The overall mean accuracy was 46.9% (bare) vs. 45.7% (JSON), and mean parse rates were 98.1% vs. 96.8%, indicating that the output format choice has a small effect. A maximin analysis–selecting the prompt that maximizes the worst-case accuracy across models–favored the *minimal framing with JSON output* (TF1 $\times$ OF2) on 4 of 6 tasks.

#### Per-task findings.

Table 1 summarizes the key results.

Table 1: Prompt sensitivity by task: accuracy range observed across prompt strategies for representative models. $\Delta_{\max}$ is the spread between the best and worst prompt configuration.

| Task | Model | Baseline | Best prompt | Worst prompt | $\Delta_{\max}$ |
| --- | --- | --- | --- | --- | --- |
| Math | Qwen 0.8B | 29.6% | 57.0% (CoT) | 27.9% (few-shot) | 29.1 pp |
| Vocabulary | Qwen 0.8B | 71.8% | 84.1% (full stack) | 48.2% (CoT only) | 35.9 pp |
| Sentence und. | Qwen 0.8B | 36.4% | 43.4% (struct.) | 26.3% (CoT) | 17.1 pp |
| Sentence und. | Qwen 2B | 51.5% | 64.6% (struct.+desc.) | 43.4% (expert) | 21.2 pp |
| Theory of mind | InternVL 4B | 45.9% | 59.5% (system+anchor) | 40.5% (hints) | 19.0 pp |
| Matrix reasoning | InternVL 2B | 38.0% | 41.8% (struct.+hints) | 17.7% (expert) | 24.1 pp |
| Matrix reasoning | InternVL 8B | 44.3% | 57.0% (struct.+expert) | 44.3% (baseline) | 12.7 pp |
| Mental rotation | Qwen 0.8B | 59% | 60% (struct.) | 59% (baseline) | 1 pp |
| Mental rotation | Qwen2.5 3B | 48.2% | 62.7% (SC k=5) | 0% (perm. debias) | 62.7 pp |

Several patterns emerged consistently:

1. **CoT hurts small models.** For sub-2B models, chain-of-thought instructions reduced both accuracy and parse rate on vocabulary ( $-$ 23.5 pp), sentence understanding ( $-$ 10.1 pp), and matrix reasoning ( $-$ 7.6 pp). Extended reasoning consumed the token budget without producing a parseable answer.
2. **Prompt gains are model-specific.** The expert system prompt that boosted InternVL 8B on matrix reasoning by +12.7 pp *decreased* InternVL 2B accuracy by $-$ 20.3 pp on the same task. Similarly, the describe-first strategy that helped Qwen 2B on sentence understanding (+13.1 pp) was not effective for the 0.8B variant.
3. **Mental rotation resists prompting.** Across Qwen 0.8B, InternVL 2B, InternVL 8B, and three spatial fine-tuned models (SpaceThinker, SpaceOm, SpatialThinker), no prompt strategy reliably exceeded chance after controlling for position bias via answer-permutation debiasing. The apparent best result (62.7% via self-consistency on Qwen2.5-VL-3B) was not significant under a bias-aware null model ( $p\approx 0.183$).
4. **Spatial fine-tuning does not help.** Three models fine-tuned for spatial reasoning (SpaceThinker, SpaceOm, SpatialThinker-Oxford) all scored 59.0% with the baseline elimination prompt—identical to the position-biased ceiling—and dropped to 38.6–48.2% with their recommended paper prompts, which elicit longer reasoning chains.
5. **Stacking phases has diminishing or negative returns.** Full-stack combinations often underperformed the best single phase. In sentence understanding (0.8B), combining all phases yielded 35.4% vs. 43.4% for the structural stack alone. In vocabulary, the full stack was the exception that improved over individual phases (+12.4 pp), driven by synergistic interactions between structure and distractor awareness.

#### Justification for the default prompt.

Given these results, we opted for the minimal JSON-based prompt as the default for main experiments. This configuration (i) achieves competitive accuracy across all model families in maximin analysis, (ii) maintains parse rates above 95% for all models except the smallest, and (iii) enables a fair, model-agnostic comparison without introducing prompt-induced variance that could confound cross-model and cross-task analyses.

## Appendix B Additional results

### B.1 Full KL divergence results

Figure 7: $D_{\textup{\small KL}}$ between model and human response distributions plotted by log<sub>*10*</sub> number of parameters for all tasks. Lower values indicate greater model–human alignment. *(image not included; see the original paper)*

Figure 8: $D_{\textup{\small KL}}$ between model and human response distributions plotted by human ability bins for all tasks. Lower values indicate greater model–human alignment. *(image not included; see the original paper)*

Figures 7 and 8 show the full $D_{\textup{\small KL}}$ distributions for all models across all ability bins for all tasks. Math, sentence understanding, and theory of mind show similar trends, with larger models being more similar to higher ability humans and vice versa. Vocabulary and matrix reasoning show $D_{\textup{\small KL}}$ distributions that depend more on the specific model, while mental rotation shows collapse across models with very limited differentiation.

### B.2 Item subtype analysis

Figure 9: Accuracy deviation from overall task accuracy. Black dots and error bars indicate all-model means and bootstrapped 95% confidence intervals. Dotted line indicates zero. Human accuracy estimates are not yet available for some item subtypes. MR: mental rotation; ToM: theory of mind. *(image not included; see the original paper)*

To understand the distribution of model accuracies across items, we further examined model performance for tasks with item subtypes. We calculated each model’s accuracy for each item subtype (for tasks with subtypes), then calculated the difference between subtype accuracy and overall task accuracy.

This analysis revealed areas of divergence between models and humans. For the math task, humans were comparatively better at addition and missing number tasks relative to models, whereas they were comparatively much worse at multiplication and fraction questions. For mental rotation, humans found 2D shapes easier than 3D shapes, whereas the reverse was true for models. For theory of mind, humans showed a relative ordering between reality check, emotion reasoning, and false believe questions, whereas models were broadly similar on these three subtypes. Interestingly, sentence understanding showed relatively similar deviations in subtype accuracy between models and humans. These disparities suggest that items may function differentially between models and humans, especially in reasoning domains.

## References

1. H. A. Simon (1980) Cognitive science: the newest science of the artificial. Cognitive science 4 (1), pp. 33–46. Cited by: §1.
2. D. E. Rumelhart, J. L. McClelland, P. R. Group, et al. (1986) Parallel distributed processing, volume 1: explorations in the microstructure of cognition: foundations. The MIT press. Cited by: §1.
3. T. Webb, K. J. Holyoak, and H. Lu (2023) Emergent analogical reasoning in large language models. Nature Human Behaviour 7 (9), pp. 1526–1541. Cited by: §1, §2.
4. M. Binz and E. Schulz (2023) Using cognitive psychology to understand GPT-3. Proceedings of the National Academy of Sciences 120 (6), pp. e2218523120. Cited by: §1, §2.
5. M. C. Frank and N. D. Goodman (2025) Cognitive modeling using artificial intelligence. Annual Review of Psychology 77. Cited by: §1, §7.2.
6. E. Pavlick (2023) Symbols and grounding in large language models. Philosophical Transactions of the Royal Society A: Mathematical, Physical and Engineering Sciences 381 (2251). External Links: ISSN 1471-2962, [Link](http://dx.doi.org/10.1098/rsta.2022.0041), [Document](https://dx.doi.org/10.1098/rsta.2022.0041) Cited by: §1.
7. M. C. Frank (2023) Bridging the data gap between children and large language models. Trends in Cognitive Sciences 27 (11), pp. 990–992. Cited by: §1, §7.2.
8. A. Warstadt, A. Mueller, L. Choshen, E. Wilcox, C. Zhuang, J. Ciro, R. Mosquera, B. Paranjabe, A. Williams, T. Linzen, et al. (2023) Findings of the BabyLM challenge: sample-efficient pretraining on developmentally plausible corpora. In Proceedings of the BabyLM Challenge at the 27th Conference on Computational Natural Language Learning, Cited by: §1.
9. V. Ayzenberg, S. B. Sener, K. Novick, and S. F. Lourenco (2025) Fast and robust visual object recognition in young children. Science Advances 11 (27), pp. eads6821. Cited by: §1.
10. L. S. Huber, R. Geirhos, and F. A. Wichmann (2023) The developmental trajectory of object recognition robustness: children are like small adults but unlike big deep neural networks. Journal of vision 23 (7), pp. 4–4. Cited by: §1.
11. K. L. Aw, K. Kotar, W. Lee, S. Kim, K. Jedoui, R. Venkatesh, L. N. Chen, M. C. Frank, and D. L. Yamins (2026) Zero-shot world models are developmentally efficient learners. External Links: 2604.10333, [Link](https://arxiv.org/abs/2604.10333) Cited by: §1, §7.
12. G. Kachergis, F. O’Reilly, M. Braginsky, X. Xiao, A. Lightbody, K. Shannon, Z. Watson, L. Zhang, R. Zhu, A. Abutto, et al. (2025) Creation and validation of the LEVANTE core tasks: Internationalized measures of learning and development for children ages 5-12 years. External Links: [Link](https://doi.org/10.31234/osf.io/r4dhw_v1) Cited by: Figure 1, §1, §3, §3, footnote 4.
13. A. Radford, J. W. Kim, C. Hallacy, A. Ramesh, G. Goh, S. Agarwal, G. Sastry, A. Askell, P. Mishkin, J. Clark, et al. (2021) Learning transferable visual models from natural language supervision. In International conference on machine learning, pp. 8748–8763. Cited by: §1.
14. H. Liu, C. Li, Q. Wu, and Y. J. Lee (2023) Visual instruction tuning. Advances in neural information processing systems 36, pp. 34892–34916. Cited by: §1.
15. L. M. Schulze Buschoff, E. Akata, M. Bethge, and E. Schulz (2025) Visual cognition in multimodal large language models. Nature Machine Intelligence 7 (1), pp. 96–106. Cited by: §1, §1.
16. W. K. Vong, W. Wang, A. E. Orhan, and B. M. Lake (2024) Grounded language acquisition through the eyes and ears of a single child. Science 383 (6682), pp. 504–511. Cited by: §1, §7.1, §7.2.
17. W. K. Vong and B. M. Lake (2025) On the robustness of modeling grounded word learning through a child’s egocentric input. arXiv preprint arXiv:2507.14749. Cited by: §1.
18. S. Wang, A. Chandra, A. Liu, V. Saligrama, and B. Gong (2025) BabyVLM: data-efficient pretraining of vlms inspired by infant learning. In Proceedings of the IEEE/CVF International Conference on Computer Vision, pp. 1380–1390. Cited by: §1, §1, §2.
19. S. Wang, W. Wang, Z. Wang, M. Whitton, M. Wakeham, A. Chandra, J. Huang, P. Zhu, H. Chen, D. Li, et al. (2025) BabyVLM-V2: toward developmentally grounded pretraining and benchmarking of vision foundation models. arXiv preprint arXiv:2512.10932. Cited by: §1, §7.1.
20. A. Fernald, R. Zangl, A. L. Portillo, and V. A. Marchman (2008) Looking while listening. Language acquisition and language disorders, pp. 97–135. Cited by: §1.
21. M. C. Frank (2023) Baby steps in evaluating the capacities of large language models. Nature Reviews Psychology 2 (8), pp. 451–452. Cited by: §1.
22. J. L. Elman (1996) Rethinking innateness: a connectionist perspective on development. Vol. 10, MIT press. Cited by: §1.
23. L. Singh, M. Casillas, S. Allen, M. Frank, and C. Rowland (2026) Innateness is (still) an orienting principle for language development. PsyArXiv. External Links: [Link](https://osf.io/preprints/psyarxiv/ykz8j_v1) Cited by: §1.
24. X. Cao, Y. Shen, B. Lai, W. Ye, Y. Ma, J. Heintz, J. Chen, M. Huang, J. Cao, A. Zhang, and J. M. Rehg (2025) What is the visual cognition gap between humans and multimodal llms?. External Links: 2406.10424, [Link](https://arxiv.org/abs/2406.10424) Cited by: §1.
25. I. Stogiannidis, S. McDonagh, and S. A. Tsaftaris (2025) Mind the gap: benchmarking spatial reasoning in vision-language models. External Links: 2503.19707, [Link](https://arxiv.org/abs/2503.19707) Cited by: §1, §6.1, §7.
26. Y. Li, Q. Gao, T. Zhao, B. Wang, H. Sun, H. Lyu, R. D. Hawkins, N. Vasconcelos, T. Golan, D. Luo, and H. Deng (2025) Core knowledge deficits in multi-modal language models. External Links: 2410.10855, [Link](https://arxiv.org/abs/2410.10855) Cited by: §1, §2, §7.
27. L. Chen, W. Xie, Y. Liang, H. He, H. Zhao, Z. Yang, Z. Huang, H. Wu, H. Lu, Y. charles, Y. Bao, Y. Fan, G. Li, H. Shen, X. Chen, W. Xu, S. Si, Z. Cai, W. Chai, Z. Huang, F. Liu, T. Liu, B. Chang, X. Hu, K. Chen, Y. Ren, Y. Liu, Y. Gong, and K. Li (2026) BabyVision: visual reasoning beyond language. External Links: 2601.06521, [Link](https://arxiv.org/abs/2601.06521) Cited by: §1, §2.
28. A. W. M. Tan, J. Yang, T. Sepuri, K. L. Aw, R. Z. Sparks, Z. Yin, V. A. Marchman, M. C. Frank, and B. Long (2025) Assessing the alignment between infants’ visual and linguistic experience using multimodal language models. arXiv preprint arXiv:2511.18824. Cited by: §1.
29. E. Yiu, M. Qraitem, A. N. Majhi, C. Wong, Y. Bai, S. Ginosar, A. Gopnik, and K. Saenko (2025) KiVA: kid-inspired visual analogies for testing large multimodal models. External Links: 2407.17773, [Link](https://arxiv.org/abs/2407.17773) Cited by: §1, §2.
30. D. E. Blasi, J. Henrich, E. Adamou, D. Kemmerer, and A. Majid (2022) Over-reliance on English hinders cognitive science. Trends in cognitive sciences 26 (12), pp. 1153–1170. Cited by: §1.
31. A. W. M. Tan, S. Yu, B. Long, W. A. Ma, T. Murray, R. D. Silverman, J. D. Yeatman, and M. C. Frank (2025) DevBench: A multimodal developmental benchmark for language learning. In Advances in Neural Information Processing Systems, Vol. 37, Vancouver, BC, pp. 77445–77467. Cited by: §1, §2, §4, §6.4, §7.1.
32. S. Truong, Y. Tu, M. Hardy, A. Reuel, Z. Tang, J. Burapacheep, J. Perera, C. Uwakwe, B. Domingue, N. Haber, and S. Koyejo (2025) Fantastic bugs and where to find them in ai benchmarks. External Links: 2511.16842, [Link](https://arxiv.org/abs/2511.16842) Cited by: §1.
33. M. C. Frank, H. A. Baumgartner, M. Braginsky, G. Kachergis, A. A. Lightbody, R. Z. Sparks, R. Zhu, S. M. Carlson, S. Graham, S. J. Lipina, et al. (2025) Learning Variability Network Exchange (LEVANTE): A global framework for measuring children’s learning variability through collaborative data sharing. Child development 96 (6), pp. 1867–1884. Cited by: §1, §3, footnote 7.
34. Y. Xie, Q. Mei, W. Yuan, and M. O. Jackson (2025) Using large language models to categorize strategic situations and decipher motivations behind human behaviors. Proceedings of the National Academy of Sciences 122 (35), pp. e2512075122. Cited by: §2.
35. L. Hewitt, A. Ashokkumar, I. Ghezae, and R. Willer (2024) Predicting results of social science experiments using large language models. Preprint. Cited by: §2.
36. J. Hu, F. Sosa, and T. Ullman (2025) Re-evaluating theory of mind evaluation in large language models. Philosophical Transactions of the Royal Society B: Biological Sciences 380 (1932). Cited by: §2.
37. W. Xie, Z. Wang, S. Ma, X. Sun, K. Chen, E. Wang, W. Liu, and H. Tong (2026) AIPsychoBench: understanding the psychometric differences between llms and humans. Topics in Cognitive Science 18 (2), pp. e70041. Cited by: §2.
38. I. R. McKenzie, A. Lyzhov, M. Pieler, A. Parrish, A. Mueller, A. Prabhu, E. McLean, A. Kirtland, A. Ross, A. Liu, et al. (2023) Inverse scaling: when bigger isn’t better. arXiv preprint arXiv:2306.09479. Cited by: §2.
39. R. S. Shah, K. Bhardwaj, and S. Varma (2024) Development of cognitive intelligence in pre-trained language models. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pp. 9632–9657. Cited by: §2.
40. E. Yiu, E. Kosoy, and A. Gopnik (2024) Transmission versus truth, imitation versus innovation: what children can do that large language and language-and-vision models cannot (yet). Perspectives on Psychological Science 19 (5), pp. 874–883. Cited by: §2.
41. H. M. Wellman, D. Cross, and J. Watson (2001) Meta-analysis of theory-of-mind development: the truth about false belief. Child development 72 (3), pp. 655–684. Cited by: §2.
42. M. Kosinski (2024) Evaluating large language models in theory of mind tasks. Proceedings of the National Academy of Sciences 121 (45), pp. e2405460121. Cited by: §2.
43. L. Weihs, A. Yuile, R. Baillargeon, C. Fisher, G. Marcus, R. Mottaghi, and A. Kembhavi (2022) Benchmarking progress to infant-level physical reasoning in ai. Transactions on Machine Learning Research. Cited by: §2.
44. S. Sheybani, L. Smith, Z. Tiganj, S. Maini, and A. Dendukuri (2024) ModelVsBaby: a developmentally motivated benchmark of out-of-distribution object recognition. Preprint at https://osf. io/preprints/psyarxiv/83gae_v1. Cited by: §2.
45. G. Jiang, M. Xu, S. Xin, W. Liang, Y. Peng, C. Zhang, and Y. Zhu (2023) MEWL: few-shot multimodal word learning with referential uncertainty. In Proceedings of the 40th International Conference on Machine Learning, A. Krause, E. Brunskill, K. Cho, B. Engelhardt, S. Sabato, and J. Scarlett (Eds.), Proceedings of Machine Learning Research, Vol. 202, pp. 15144–15169. External Links: [Link](https://proceedings.mlr.press/v202/jiang23i.html) Cited by: §2.
46. R. Gershon, M. A. Novack, and A. J. Kaat (2024) The NIH Infant and Toddler Toolbox: a new standardized tool for assessing neurodevelopment in children ages 1–42 months. Child Development 95 (6), pp. 2252–2254. Cited by: §2.
47. S. E. Embretson and S. P. Reise (2013) Item response theory for psychologists. Psychology Press. Cited by: §4.
48. S. Truong, N. Goodman, E. Brunskill, B. Domingue, N. Haber, and S. Koyejo (2026) A measurement science roadmap: from human assessment to ai evaluation. Cited by: §4.
49. R. D. Bock and M. F. Zimowski (1997) Multiple group irt. In Handbook of modern item response theory, pp. 433–448. Cited by: footnote 4.
50. B. Li (2026) Incompressible knowledge probes: estimating black-box LLM parameter counts via factual capacity. External Links: 2604.24827, [Link](https://arxiv.org/abs/2604.24827) Cited by: footnote 5.
51. B. Sturgeon and L. Chan (2026) Sanity-checking “incompressible knowledge probes”. External Links: [Link](https://www.lesswrong.com/posts/veFMEzDDyWaer2Sms/sanity-checking-incompressible-knowledge-probes) Cited by: footnote 5.
52. R. Dominguez-Olmedo, M. Hardt, and C. Mendler-Dünner (2024) Questioning the survey responses of large language models. Advances in Neural Information Processing Systems 37, pp. 45850–45878. Cited by: §5.
53. Y. Ruan, C. J. Maddison, and T. Hashimoto (2024) Observational scaling laws and the predictability of language model performance. arXiv. External Links: 2405.10938, [Document](https://dx.doi.org/10.48550/arXiv.2405.10938) Cited by: §6.1.
54. S. R. Mason, A. Gjølbye, P. C. Højbjerg, L. Tětková, and L. K. Hansen (2026) Large vision models can solve mental rotation problems. External Links: 2509.15271, [Link](https://arxiv.org/abs/2509.15271) Cited by: §7.
55. M. F. Qharabagh, M. Ghofrani, and K. Fountoulakis (2026) LVLM-count: enhancing the counting ability of large vision-language models. External Links: 2412.00686, [Link](https://arxiv.org/abs/2412.00686) Cited by: §7.
56. Q. Garrido, N. Ballas, M. Assran, A. Bardes, L. Najman, M. Rabbat, E. Dupoux, and Y. LeCun (2025) Intuitive physics understanding emerges from self-supervised pretraining on natural videos. arXiv preprint arXiv:2502.11831. Cited by: §7.
57. J. Hu and M. C. Frank (2024) Auxiliary task demands mask the capabilities of smaller language models. arXiv preprint arXiv:2404.02418. Cited by: §7.1.
58. L. Connell and D. Lynott (2024) What can language models tell us about human cognition?. Current Directions in Psychological Science 33 (3), pp. 181–189. Cited by: §7.2.
59. S. W. McGrath, J. Russin, E. Pavlick, and R. Feiman (2024) How can deep neural networks inform theory in psychological science?. Current directions in psychological science 33 (5), pp. 325–333. Cited by: §7.2.
60. A. Warstadt, L. Choshen, A. Mueller, A. Williams, E. Wilcox, and C. Zhuang (2023) Call for papers—The BabyLM challenge: sample-efficient pretraining on a developmentally plausible corpus. arXiv preprint arXiv:2301.11796. Cited by: §7.2.

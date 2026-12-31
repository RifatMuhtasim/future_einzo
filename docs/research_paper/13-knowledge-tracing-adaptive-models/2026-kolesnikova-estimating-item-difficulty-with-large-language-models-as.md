---
title: "Estimating Item Difficulty with Large Language Models as Experts"
authors: ["Diana Kolesnikova", "Kirill Fedyanin", "Abe D. Hofman", "Matthieu J. S. Brinkhuis", "Maria Bolsinova"]
year: 2026
venue: "arXiv preprint (check for a later peer-reviewed version)"
doi: ""
url: "https://arxiv.org/abs/2605.18562"
licence: "CC BY-NC-ND 4.0"
content: full-text
scope: international
theme: 13-knowledge-tracing-adaptive-models
source: "arXiv (HTML version)"
retrieved: 2026-12-31
---

# Estimating Item Difficulty with Large Language Models as Experts

**Authors:** Diana Kolesnikova, Kirill Fedyanin, Abe D. Hofman, Matthieu J. S. Brinkhuis, Maria Bolsinova  
**Year:** 2026  
**Published in:** arXiv preprint (check for a later peer-reviewed version)  
**Link:** <https://arxiv.org/abs/2605.18562>  
**Licence:** CC BY-NC-ND 4.0  
**Content:** Full text. Converted to markdown with images left out.

---

## Abstract

Accurate estimates of item difficulty are essential for valid assessment and effective adaptive learning. However, for newly created tasks, response data are typically unavailable. Pretesting and expert judgement can be costly and slow, while machine learning methods often require large labelled training datasets. Recent work suggests that large language models (LLMs) may help. However, there is limited evidence on the elicitation procedures and prompt configurations used to emulate experts for difficulty estimation. This study addresses this gap by evaluating three off-the-shelf LLMs as difficulty raters for newly created items without access to response data. Using an item bank from an online learning system, the study examined 6 domains of primary-school mathematics, with empirical difficulty estimates treated as empirical reference. The study used a full factorial design crossing three factors: judgement format (absolute vs pairwise), decision type (hard decisions vs token-probability-based estimates), and prompting strategy (zero-shot vs few-shot). LLM-derived difficulty estimates were compared with empirical difficulties using Spearman rank correlations. Across domains, LLM-based estimates exhibited moderate to strong positive correlations with empirical item difficulties. For simpler arithmetic tasks, some configurations approached the upper end of the accuracy range reported for human experts in previous research. Pairwise comparison consistently outperformed absolute judgement in the absence of additional refinements. However, when token-level probabilities were incorporated and examples of items with known empirical difficulty were provided, the absolute judgement configuration likewise demonstrated moderate-to-high alignment. The study positions LLMs as a promising tool for initial item calibration and offers insights into effective workflow configuration.

Estimating Item Difficulty with Large Language Models as Experts

**Diana Kolesnikova<sup>*1*</sup>** **Kirill Fedyanin<sup>*2*</sup>** **Abe D. Hofman<sup>*3,4*</sup>** **Matthieu J. S. Brinkhuis<sup>*5*</sup>** **Maria Bolsinova<sup>*1*</sup>**

<sup>*1*</sup>Department of Methodology and Statistics, Tilburg University, Tilburg, Netherlands <sup>*2*</sup>Smart Business Technologies, Belgrade, Serbia <sup>*3*</sup>Department of Psychological Methods, University of Amsterdam, Amsterdam, Netherlands <sup>*4*</sup>Prowise Learn, Amsterdam, Netherlands <sup>*5*</sup>Department of Information and Computing Sciences, Utrecht University, Utrecht, Netherlands

April 17, 2026

## Abstract

Accurate estimates of item difficulty are essential for valid assessment and effective adaptive learning. However, for newly created tasks, response data are typically unavailable. Pretesting and expert judgement can be costly and slow, while machine learning methods often require large labelled training datasets. Recent work suggests that large language models (LLMs) may help. However, there is limited evidence on the elicitation procedures and prompt configurations used to emulate experts for difficulty estimation. This study addresses this gap by evaluating three off-the-shelf LLMs as difficulty raters for newly created items without access to response data.

Using an item bank from an online learning system, the study examined 6 domains of primary-school mathematics, with empirical difficulty estimates treated as empirical reference. The study used a full factorial design crossing three factors: judgement format (absolute vs pairwise), decision type (hard decisions vs token-probability-based estimates), and prompting strategy (zero-shot vs few-shot). LLM-derived difficulty estimates were compared with empirical difficulties using Spearman rank correlations.

Across domains, LLM-based estimates exhibited moderate to strong positive correlations with empirical item difficulties. For simpler arithmetic tasks, some configurations approached the upper end of the accuracy range reported for human experts in previous research. Pairwise comparison consistently outperformed absolute judgement in the absence of additional refinements. However, when token-level probabilities were incorporated and examples of items with known empirical difficulty were provided, the absolute judgement configuration likewise demonstrated moderate-to-high alignment.

By systematically comparing key design choices, the study positions LLMs as a promising tool for initial item calibration and offers insights into effective workflow configuration in settings where many new items are generated and response data are unavailable.

## Keywords

Educational Assessment, Task Difficulty Estimation, Automated Item Calibration, Simulating Expert Behavior, Standard Setting, Pairwise Comparison, LLM-as-a-judge

## Practitioner notes

**What is already known about this topic**

- In both assessment and learning contexts, newly developed items must be calibrated, typically through pretesting or expert judgement.
- The quality of expert judgement varies considerably and evidence comparing specific procedures remains limited. In particular, pairwise judgement is often claimed to outperform absolute judgement, but the evidence is still inconclusive.
- LLMs are increasingly used to generate synthetic data, for example, simulated student responses, yet only a few studies have examined their ability to emulate expert judgement for item calibration.

**What this paper adds**

- This study investigates whether directly prompted LLMs can emulate expert judgement for item difficulty estimation.
- A systematic comparison of key design choices is conducted: (i) pairwise versus absolute procedures; (ii) the use of token probabilities versus hard-decision outputs; (iii) the use of examples in prompts (few-shot) versus a zero-shot strategy.
- The comparison is based on six domains of primary-school mathematics, enabling the evaluation of robustness across task domains.
- Configurations that improve the quality of the estimates are described.

**Implications for practice and/or policy**

- LLMs have the potential to serve as a cheaper and faster tool for item difficulty estimation, especially when large-scale pretesting is infeasible, including in automated item generation workflows where many new items must be evaluated before response data are available.
- Pairwise comparison appears to be the most robust LLM-based strategy in terms of alignment with empirical estimates. However, because pairwise procedures are generally more time- and cost-intensive, absolute judgement may offer a more scalable alternative when combined with token probabilities and few-shot prompting.

## 1 Introduction

Reliable estimates of item difficulty are essential for valid assessments (Wainer and Mislevy, 2000) and efficient learning systems (Wauters et al., 2012). Knowledge of task difficulty supports score comparability in high-stakes examinations, enables the construction of parallel test forms, and targeted item revision (Benton, 2020; van der Linden and Adema, 1998). In adaptive learning systems, it helps educators mitigate the cold-start problem (van der Velde et al., 2021; Klinkenberg et al., 2011), and design efficient learning trajectories (Kulik and Fletcher, 2016; VanLehn, 2011).

Difficulty is typically conceptualised as a latent characteristic of an item that influences the probability of a correct response (e.g., Hambleton et al., 1991). In practice, difficulty is commonly quantified through proportions correct in Classical Test Theory (CTT) methods (Crocker and Algina, 1986) or item parameters in Item Response Theory (IRT) models (Lord and Novick, 1968; Rasch, 1993), however, often data on actual student responses are unavailable.

In these cases, difficulty is estimated through pretesting or expert judgement. Pretesting provides direct evidence, but can be costly, slow, and increase the risks of items’ exposure (Jalili et al., 2011; Jalili et al., 2011; Ozaki and Toyoda, 2006). Expert judgement requires extensive training (Livingston and Zieky, 1982; Hambleton et al., 2003) and often exhibits substantial variability in accuracy (correlation between expert estimates and empirically obtained difficulties $r\approx[.0,.9]$; Attali et al., 2014).

Recent years have seen growing interest in automated methods for difficulty estimation, particularly machine-learning (ML) approaches (AlKhuzaey et al., 2024). Supervised ML models can be highly accurate but require labelled datasets (Benedetto et al., 2020b). Methods based on large language models (LLMs) have been explored to simulate student responses; however, a few published works yield unrealistic ability distributions (Liu et al., 2025), rely on large model ensembles (e.g., 65 LLMs in Park et al., 2024), and most approaches still depend on item response records to fine-tune LLMs, which limits their usefulness in cold-start settings.

To address the limitations mentioned above, the present study evaluates the capacity of three off-the-shelf LLMs to simulate expert difficulty judgements without relying on extensive training data. The study addresses five research questions:

- RQ1 Can off-the-shelf LLMs approach the upper bound of difficulty-estimation quality reported in the literature for human raters?

- RQ2 Does the pairwise comparison procedure, as opposed to the absolute judgement, improve the alignment between LLM-derived and empirical item difficulty estimates?

- RQ3 Does token-level probability information (’soft’ outputs) improve the quality of LLM difficulty estimates compared to ’hard’, single-decision, outputs?

- RQ4 How does the few-shot prompting affect the quality of LLM difficulty estimates compared to a zero-shot strategy?

- RQ5 How much does the quality of the LLM difficulty estimates vary across different domains?

The evaluation used an item bank from an online learning system MathGarden (Klinkenberg et al., 2011; Straatemeier, 2014; Brinkhuis et al., 2018), covering six primary-school mathematics domains. Within each domain, 60 items were sampled, and their LLM-derived difficulties were compared to the empirical difficulty parameters using bootstrapped intervals for Spearman rank correlation.

This study makes two contributions. (i) First, it provides a systematic comparison of LLM-based difficulty estimation across judgement format, prompting strategy, and decision type. (ii) Second, it offers practical guidance, including R scripts and prompts, for configuring LLM-as-a-judge workflows for preliminary item calibration, which could be valuable for future research and applied use.

The remainder of this paper is structured as follows. Section 2 reviews the related literature on difficulty estimation methods and the LLM-as-a-judge research. Section 3 outlines the methodology of the study. Section 4 reports the results. Section 5 discusses limitations and possible ideas for future research.

## 2 Related work

This section reviews two groups of studies devoted to difficulty estimation. First, it summarises procedures based on human expert judgement, and second, it reviews automated approaches, from early ML methods to recent uses of LLMs for simulating students and experts. The section concludes by identifying the gaps that motivate the comparisons conducted in the present study.

### 2.1 Human expert procedures

Research on calibrating newly developed items using human experts typically follows two related strands. One line of work asks experts to estimate item difficulty for the overall target population (expected proportion correct; Gulliksen, 1950; Thorndike, 1982; Impara and Plake, 1998). The second line of work emerges from standard-setting research, where experts judge the item performance for a minimally competent (borderline) candidate as part of the establishment of cut scores (Angoff, 1971; Attali et al., 2014; Nedelsky, 1954). Although the target differs, both branches address the same practical problem: generating plausible item-difficulty information before large-scale administration.

Across studies, the accuracy of expert difficulty judgements is mixed, ranging from strong alignment with empirical difficulty estimates to weak or even zero relationship. For total-group estimation, reported correlations between expert judgements and empirical difficulty can be high when aggregated across judges (e.g., Pearson $r\approx.72$ – $.83$ in Thorndike, 1982; $r\approx.78$ in Impara and Plake, 1998), yet individual-level performance varies substantially (e.g., Pearson $r\approx.40$ – $.85$ across raters in Lorge and Kruglov, 1953). Other investigations report considerably lower alignment even with extensive training; for example, Bejar (1983) found correlations below.50 between group estimates of a delta difficulty index and empirical estimates for test items. In standard-setting contexts, similar variability is observed: correlations between judged and empirical difficulties have been reported from close to zero values up to moderately high values (e.g., roughly $r\approx.04$ -.54 in Melican et al., 1989; $r\approx.03$ - $.80$ for individual judges in Cross et al., 1984). These findings suggest that experts can provide informative signalsb but the strength of that signals depends heavily on study design and the aggregation procedures.

Expert judgement is not a single procedure, but a family of methods that differ along multiple design parameters, including the amount and structure of training (Impara and Plake, 1998; Livingston and Zieky, 1982), the number of judges and the aggregation strategy (Thorndike, 1982), whether judges are required to communicate and reconcile discrepancies (Bejar, 1983; Clauser et al., 2008), and what response format is required. The current study does not implement any training or communication between LLM-judges, only two design parameters are varied: judgement format and auxiliary information. These parameters are reviewed below.

Common judgement formats include (i) absolute judgements (Impara and Plake, 1998); (ii) ranking items (Lorge and Kruglov, 1952; Lorge and Kruglov, 1953; Lorge and Diamond, 1954; Attali et al., 2014), (iii) classifying items into different categories or evaluating them using Likert scale (Metin, 2017; Ryan, 1968; Wauters et al., 2011; Thorndike, 1982) or (iv) some combination of the above methods (Tinkelman, 1947).

Comparative judgement approaches, including ranking, have often been reported to outperform absolute judgement procedures (Attali et al., 2014; Benton, 2020). However, there is no direct comparison of the two procedures implemented independently using the same quality metric. For example, Tinkelman (1947) asked experts to estimate the absolute item difficulty but then suggested putting them on one scale and resolving any discrepancies that appear. Lorge and Kruglov (1953) suggested the same actions in the opposite order: to rank items and then to estimate their absolute difficulty. Afterwards, they evaluate the quality of ranking using Spearman correlation (pooled judgements and empirical rank varies from.780 to.839; for individual raters the range is.515-.838) and for absolute difficulty (“percent passing”) they obtained Pearson correlation (for mean estimate and empirical value the range is.797-.874; for individual raters.397-.847). In their article of 1952, they claim that relative difficulties are valid estimates based on high Spearman correlation (.83-.84) but absolute estimates differ significantly from true ones based on t-test. Taken together, these studies suggest that the perceived superiority of relative over absolute judgement may rest on the more consistent correlations reported in comparative judgement studies, whereas findings from absolute judgement studies appear more variable and sometimes show significant discrepancies in absolute values.

Within comparative judgement designs, the number of items presented for comparison can vary. It could be the total number of items in the exam, e.g., 45 items (Lorge and Diamond, 1954; Lorge and Kruglov, 1953) or it could be a smaller subset or numerous subsets of fewer items, e.g. 7 items (Attali et al., 2014) or 4 (Curcin et al., 2009). The simplest case considered in the present study is the pairwise comparison (Bramley, 2010; Choppin, 1968; Ofqual, 2015), the procedure rooted in the work of Thurstone (1927) on the comparison of two stimuli.

Another parameter that is varied in this paper is the availability of empirical characteristics for some of the items (’anchor items’, Thorndike, 1982). The evidence on the effect of adding examples or providing additional information is mixed. Lorge and Kruglov (1952) provided information on 30 items of 150 items to half of their judges (4 doctorate students) and did not find significant differences between two groups of judges. Later, Lorge and Kruglov (1953) increased the number of experts and changed the procedure. Pearson correlations for mean expert judgement and empirical percentage passing were.797-.844 for judges without information and slightly higher.853-.874 for those with extra information. On the other hand, Clauser et al. (2008) reported that, for the subset of items for which the performance information of the examinee was provided, the correlation between the mean Angoff judgements and the empirical conditional proportion correct increased from.34 (post-discussion) to.66 after review of the performance data. Similar improvements were reported by Cizek and Fitzgerald (1996).

Previous work indicates that expert judgements can approximate empirical difficulty, but with substantial variability between studies. This variability has been attributed to several factors, including (i) judgement format, (ii) the availability of calibration information, and (iii) the degree of aggregation and procedural support (e.g., training and discussion). In LLM-based expert simulation, the first two factors can be systematically manipulated through prompt design, whereas the third is more difficult to implement. Accordingly, the present study focuses on the judgement format and calibration information, and holds procedural support constant rather than treating it as an experimental factor.

### 2.2 Automated judgement

Before widespread adoption of LLMs, the main alternatives to pretesting and expert judgement were ML approaches that required labelled datasets (Benedetto et al., 2020b; Feng et al., 2025). Feature-based methods (e.g., linear regression, random forests, gradient boosting) relied on engineered linguistic descriptors ranging from simple surface features such as word length (Pandarova et al., 2019) or the number of operators for math problems (Feng et al., 2025) to more elaborate lexical, syntactic, semantic measures, e.g., readability, semantic ambiguity, text cohesion, psycholinguistic properties (Yaneva et al., 2019). Subsequent work reduced the dependence on manually specified descriptors by adopting higher-dimensional text representations, including Term Frequency-Inverse Document Frequency (TF–IDF) vectors and static word embeddings aggregated at the item level (Benedetto et al., 2020b; Benedetto et al., 2020a; Yaneva et al., 2019).

Some of these studies combine ML and psychometric approaches, e.g., BERT-IRT (Yancey et al., 2024) which achieved associations of.88-.89 for unseen items similar to the training dataset and.76 for new word stems; or the approach of Zoucha et al. (2025) where they combined the concept of item characteristic curves with neural nets and achieved accuracy of prediction for item difficulty category equal to 79.6%). However, these representations remain largely context-independent, which motivated the shift to pretrained transformer encoders that map item text to contextual embeddings and can be used either as fixed feature extractors or fine-tuned for difficulty prediction (Benedetto et al., 2021; Li et al., 2025b).

Although evidence suggests that such ML approaches can perform comparably to, or somewhat better than, human experts (RMSE values for continuous difficulty prediction ranging from 0.666 to 0.978; compared to 1.004 for human experts; for a five-category classification task, predictive accuracy from 0.425 to 0.650 for ML methods, with human accuracy at 0.650; Štěpánek et al., 2023), these models typically required domain specific training sets ranging from roughly hundreds to thousands of items (depending on feature dimensionality), which makes these methods applicable only to certain contexts. Increases in model and training scale, the adoption of instruction tuning, and, crucially, the shift from encoder-only architectures to decoder-only generative models have enabled direct interaction via prompting, making contemporary LLMs a distinct tool for item difficulty prediction.

One way to employ LLMs with direct prompting is to simulate possible student response patterns and then apply IRT or other psychometric models to derive difficulties (Srivatsa et al., 2025; Marquez-Carpintero et al., 2025; Acquaye et al., 2026; Li et al., 2025a). One reported limitation is the narrow distribution of simulated student abilities (Liu et al., 2025). To overcome this limitation, multiple LLMs have been used. For example, Park et al. (2024) employed 65 different LLMs from different generations and combined them into a few groups, so that the answer patterns could resemble the answers of the weaker and stronger students. This approach used student response records, however, they could be replaced by other sources of information about their abilities, e.g., grades or teacher judgements.

An alternative to student-simulation approaches is to elicit expert-like judgements directly from LLMs. In the broader computer science literature, this paradigm is commonly referred to as LLM-as-a-judge, reflecting the use of LLMs as evaluators for complex outputs (Zheng et al., 2023).

Judgements can be elicited in either an absolute (pointwise) or comparative (pairwise/ranking) format. Both formats have been used on a range of evaluation tasks (e.g., text summarisation and instruction-following evaluation), with mixed evidence regarding their relative advantages (Liusie et al., 2024; Tripathi et al., 2025). In the specific context of item calibration, existing studies have predominantly employed absolute judgement formats (Yoshida et al., 2024). For instance, Zotos et al. (2025) report a relatively weak alignment between direct LLM prompting and empirical difficulty (Spearman $r\approx.052-.345$), although these estimates still outperformed university professors for items from a Neural Networks exam and an Advanced Machine Learning course. Razavi and Powers (2025) used direct prompting to obtain difficulty predictions that were subsequently combined using regression-derived weights fitted on a training sample ( $r\approx.81-.83$); they reported a feature-based alternative in which task features were used as inputs to random forest ( $r\approx.87$) and gradient boosting models. The only study using pairwise comparison procedures reports low-to-moderate correlations between human raters’estimates and pairwise-derived ratings (Spearman $r\approx.16-.56$; Pearson $r\approx.24-.53$; Ballon et al., 2025).

Few-shot prompting is known to improve LLM performance in general by 5-10% (Brown et al., 2020). In item calibration, the evidence for the benefits of few-shot prompting is limited but suggestive (Park et al., 2024). Zotos et al. (2025) include a labelled example in the prompt but do not report a comparison against a zero-shot condition.

Using soft probabilities (i.e., token-level probabilities) can improve performance and reduce resource requirements. Raina et al. (2025) reported an improvement in Spearman correlation from.41 to.48 when soft probabilities were used to fine-tune LLM to judge reading comprehension tasks’ difficulty. Zotos et al. (2025) similarly showed that incorporating the probability of the first token generated as a feature in supervised learning improves performance relative to direct prompting and simple text features.

Overall, automated difficulty estimation has progressed from feature-engineered supervised ML to transformer-based representations and, more recently, to prompt-based LLM methods. However, pre-LLM approaches and many LLM student-simulation pipelines remain constrained by the availability of labelled datasets, which limits their usefulness in practice. LLM-as-a-judge approaches have so far shown moderate performance, leaving substantial scope to explore how judgement format (including comparative procedures), few-shot prompting, and the use of soft probabilities can improve difficulty estimation, which is the focus of the current study.

## 3 Methodology

This section outlines the research pipeline and explains the key methodological choices of the study. It begins with a description of the dataset used, followed by a motivation of the selected LLMs. Next, LLM-based procedures for item evaluation are introduced, along with practical challenges encountered during their implementation. The section concludes with strategies for raw data processing and computing outcome measures.

### 3.1 Data pre-processing and empirical difficulty estimates

The dataset was obtained from Prowise Learn and covers the period from 1 September 2017 to 1 July 2018. It contains 8,597 tasks in total, within 6 games in elementary school mathematics. These games are here referred to as domains. They include tasks on addition, subtraction, multiplication, division, calculation order, and text problems. Examples of the tasks are provided in Appendix A.

To ensure that the empirical difficulties were estimated with enough precision, within each domain only items with the number of responses larger than 300 were retained and then only users who solved more than 5 tasks and fewer than 5,000 tasks were filtered. To maintain independence between domains, only data from one distinct grade level were retained for each domain. Table 1 summarises the resulting dataset by domain prior to difficulty estimation. All pre-processing and analysis was performed in R (R Core Team, 2024).

Table 1: *Dataset Summary by Domain Prior to Difficulty Estimation*

| Domain | Grade | Unique Students | Unique Items | Average Responses per Item |
| --- | --- | --- | --- | --- |
| Addition | 3 | 23,241 | 882 | 3,537 |
| Subtraction | 4 | 27,235 | 1,014 | 2,320 |
| Multiplication | 6 | 23,300 | 729 | 2,379 |
| Division | 7 | 20,304 | 962 | 1,733 |
| Calculation order | 8 | 12,885 | 720 | 904 |
| Text problems | 5 | 23,327 | 690 | 4,069 |

Empirical item difficulties that were treated as a criterion in this paper (similar to AlKhuzaey et al., 2024; Benedetto et al., 2020b) were estimated by fitting a Rasch model (Rasch (1993)) separately within each content domain and then transformed into expected proportions correct. Proportion correct dignifies the proportion of student population who is expected to solve the task correctly. A detailed description of the difficulty-estimation procedure is provided in Appendix B.

On average, tasks in this dataset exhibited a relatively restricted range of empirical difficulty, with the majority falling at the easier end of the scale. To ensure representation across the difficulty distribution, items for the study were sampled with the stratified procedure. After estimating difficulty, the item pool was divided into four strata with 25th, 50th and 75th percentiles for item difficulties as split borders. Within each strata, 15 items were sampled without replacement, producing 60 items per domain. This sample size reflects a practical trade-off between achieving acceptable precision for correlation-based analyses and maintaining the feasibility of the pairwise comparison procedure; with 60 items, the design entails 1,770 direct pairwise comparisons. Only open-ended tasks were sampled, as this allowed one to focus on problem wording and not on the format of answer options. For the few-shot strategy, two items were additionally sampled for each domain: one from the easiest and one from the most difficult stratum.

### 3.2 Large language models Selection

Three LLMs were selected for this study. The selection criteria were: (a) strong performance in the Chatbot Arena in the beginning of 2025 (Zheng et al., 2023); (b) inclusion of open-source and proprietary models; (c) representation of different model families; (d) availability via an API compatible with the OpenAI protocol; (e) support for retrieving token-level log-probability distributions; and (f) cost considerations. Based on these criteria, GPT-4o (gpt-4o-2024-08-06), DeepSeek-Chat (DeepSeek-V3.2 Release 2026/01/12) and Qwen (qwen3-235b-a22b-instruct-2507) were chosen. Although Qwen is open source, the Alibaba Cloud–hosted deployment is used to simplify implementation. All LLMs were accessed through R script developed by the authors using the package httr (Wickham, 2023). Across all experimental conditions, the temperature parameter was fixed at 1. This choice preserves the models’ default probability scale, thereby maintaining the interpretability of token-level log-probabilities.

### 3.3 Design

The study followed a full factorial design in which three factors with two levels each were varied: judgement format, decision type, use of examples (see Figure 1). The levels for each of the factors are explained below.

Figure 1: Research design scheme *(image not included; see the original paper)*

The central component of this study was the comparison of two judgement formats: absolute judgement and pairwise comparison. Absolute judgement means that each item was presented to an LLM individually, with a request to estimate its absolute difficulty as the expected proportion of target students who would solve it correctly. The responses were provided as a number between 0 and 1 with one decimal place, enclosed in double square brackets, and without any additional commentary (e.g. [[0.5]]).

Pairwise comparison means that items were presented to LLMs in pairs, and the model was asked to predict which item would be more difficult for the target students. The response was a single number: [[1]] if the first item was considred more difficult and [[0]] otherwise. The present study used exhaustive pairing (1,770 pairs per domain) to minimise noise and approximate best-case performance; however, budget-aware designs can reduce the number of required comparisons by sampling a smaller subset of pairs. The order of items within each pair was randomised to mitigate potential order effects.

Each judgement was elicited in a separate dialogue without additional context. The prompts were kept as simple as possible and included only a brief specification of the role to adopt, the intended target audience, task domain, and time allowed for its solution on the platform. No correct answers were provided. The wordings of the tasks were passed to the LLM as raw strings extracted from the dataset. These strings included plain arithmetic expressions, natural-language word problems, HTML formatting. The complete prompt and sample task wordings are reported in Appendix C.

In the hard-decision approach, only the explicit outputs returned by the LLM were used. In the absolute judgement procedure, these outputs were treated as final item difficulty estimates. In the pairwise procedure, they were converted into item difficulty rankings using the Bradley–Terry model (BT; Bradley and Terry, 1952).

The soft-probability approach used more than the LLM’s final answer by incorporating the model’s uncertainty. Specifically, it took into account the token-level probabilities assigned to alternative outputs. The number of available token candidates varies across models: 10 for GPT-4o, 20 for DeepSeek-Chat, and 5 for Qwen (Alibaba Cloud). In the absolute judgement procedure, token probabilities were aggregated across candidate numeric outputs spanning 0.0–1.0. In the pairwise procedure, the soft estimate was defined as the probability that the model would return [[1]]. The derivation of soft probability values is provided in Appendix D.

In the zero-shot condition, the LLMs received only the task wording and brief mention of the target audience, assigned role, the time allowed for the task, and task domain. In the few-shot condition, the prompt additionally included two example items paired with their empirical difficulty estimates expressed as a proportion of learners who solved the item correctly. These items were unique for each domain.

### 3.4 Data aggregation and outcome measures

The LLMs outcomes of the absolute judgement procedure were treated as final difficulty estimates, while the outcomes of the pairwise procedure were transformed with R package BradleyTerry2 (Turner and Firth, 2012) for BT model to obtain proxies for item difficulty estimates comparable to IRT estimates.

The agreement with empirical item difficulties was evaluated using Spearman rank correlation to make pairwise and absolute judgement procedures comparable. For each domain, a complete set of correlations across the factorial design (3 × 2 × 2 × 2 = 24 correlations per domain, 144 in total) was calculated. The study examined not only individual correlation levels, but how they vary across factor levels, for example, comparing the average correlation obtained from pairwise-comparison procedures versus absolute judgement procedures.

To understand how different the results would have been if another set of items had been sampled from the original item bank, the bootstrapping procedure was employed. It was used to build confidence intervals for each correlation and for correlation differences between the procedures. Within each domain, items were resampled 10,000 times from 60 items chosen with replacement. For each iteration, the condition-specific results were aggregated across the six domains, and the contrasts between the predefined conditions of interest were computed. The resulting bootstrap distributions were then formed for these contrasts or for condition-specific correlation estimates. Finally, 95% intervals were obtained from the 2.5th and 97.5th percentiles of the bootstrap values sampled over 10,000 iterations.

## 4 Results

The Results section is structured around the research questions.

### 4.1 Overall performance

*RQ1 Can off-the-shelf LLMs approach the upper bound of difficulty-estimation quality reported in the literature for human raters?*

Performance aggregated across all experimental conditions (Table 2) showed moderate agreement between LLM-based and empirical difficulty estimates for all three LLMs. Across models, bootstrap confidence intervals overlapped with the range of agreement reported in previous studies for individual human raters (Clauser et al., 2008; Melican et al., 1989; Cross et al., 1984). At the same time, observed correlations were lower than those reported for pooled human judgements, such as the mean correlation of.70 in Attali et al. (2014), and lower than the value of.76 reported by Yancey et al. (2024) for automated estimation of newly generated word stems.

Table 2: Spearman Correlation Between LLM-Based and Empirical Estimates

| LLM | Mean [95% CI] |
| --- | --- |
| GPT-4o | .673 [.629,.712] |
| DeepSeek Chat | .633 [.584,.675] |
| Qwen 3 235B | .665 [.616,.709] |

Table 3: Spearman Correlation Between LLM-based and Empirical Difficulties. Averaged across LLMs.

| Configuration | Add | Sub | Mult | Div | Calc | Text | Mean [95% CI] |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Absolute · Hard · Zero-shot | .426 | .582 | .482 | .625 | .551 | .252 | .486 [.430,.540] |
| Absolute · Hard · Few-shot | .632 | .701 | .554 | .646 | .572 | .374 | .580 [.526,.630] |
| Absolute · Soft · Zero-shot | .651 | .753 | .612 | .751 | .602 | .382 | .625 [.571,.673] |
| Absolute · Soft · Few-shot | .740 | .840 | .580 | .738 | .632 | .503 | .672 [.624,.712] |
| Pairwise · Hard · Zero-shot | .835 | .845 | .678 | .764 | .641 | .617 | .730 [.686,.767] |
| Pairwise · Hard · Few-shot | .814 | .796 | .623 | .762 | .636 | .615 | .708 [.665,.745] |
| Pairwise · Soft · Zero-shot | .835 | .847 | .671 | .771 | .646 | .619 | .732 [.687,.768] |
| Pairwise · Soft · Few-shot | .821 | .807 | .623 | .772 | .665 | .650 | .723 [.681,.759] |

Table 3 shows the variation in performance across configurations. Higher correlations were observed for pairwise comparisons applied to arithmetic tasks, with some estimates approaching the upper end of the ranges previously reported for human raters. For textual tasks, the corresponding correlations were lower and remained in the moderate range. Absolute judgement combined with token-level probabilities and two examples with known empirical difficulties also produced comparatively strong results.

### 4.2 Pairwise comparison versus absolute judgement

*RQ2 Does the pairwise comparison procedure, as opposed to the absolute judgement, improve the alignment between LLM-derived and empirical item difficulty estimates?*

Table 4: Difference in Spearman Correlation Between Pairwise and Absolute Judgement Procedure

| Configuration | GPT-4o | DeepSeek Chat | Qwen 3 235B |
| --- | --- | --- | --- |
| Average effect | .147* | .122* | .127* |
| Zero-shot · Hard | .275* | .278* | .178* |
| Zero-shot · Soft | .112* | .101* | .105* |
| Few-shot · Hard | .169* | .087* | .128* |
| Few-shot · Soft | .033 | .024 | .096* |

The bootstrap estimates in Table 4 indicate that the pairwise comparison procedure mostly yields higher Spearman correlations than the absolute judgement procedure. This holds across most prompting configurations, with the exception of few-shot, soft configuration for GPT-4o and DeepSeek Chat - these 95% bootstrap intervals include zero. The largest gain is observed under the zero-shot, hard configuration. The performance of all LLMs seems relatively similar.

### 4.3 Soft vs hard approaches

*RQ3 Does token-level probability information (’soft’ outputs) improve the quality of LLM difficulty estimates compared to ’hard’, single-decision outputs?*

Table 5: Difference in Spearman Correlation Between Soft and Hard Outputs

| Configuration | GPT-4o | DeepSeek Chat | Qwen 3 235B |
| --- | --- | --- | --- |
| Average effect | .086* | .065* | .035* |
| Absolute · Zero-shot | .172* | .171* | .074* |
| Absolute · Few-shot | .150* | .080* | .047* |
| Pairwise · Zero-shot | .008 | -.006 | .002 |
| Pairwise · Few-shot | .014 | .017* | .015* |

Table 5 reports bootstrap estimates of the difference between the soft-probability approach and the hard-decision approach ( $\Delta=r_{s,\text{soft}}-r_{s,\text{hard}}$), aggregated across domains. The soft approach yields a consistent improvement for the absolute procedure for all three LLMs with the advantage of the zero-shot strategy. In contrast, within the pairwise procedure, the soft–hard differences are small and often include zero, indicating little systematic benefit of soft probabilities for pairwise comparisons.

### 4.4 Zero-shot vs few-shot strategies

*RQ4 How does a few-shot prompting affect the quality of LLM difficulty estimates compared to a zero-shot strategy?*

Table 6: Difference in Spearman Correlation Between Few-shot and Zero-shot Outputs

| Configuration | GPT-4o | DeepSeek Chat | Qwen 3 235B |
| --- | --- | --- | --- |
| Average effect | .046* | .055* | -.019 |
| Absolute · Hard | .103* | .167* | .010 |
| Absolute · Soft | .081* | .077* | -.017 |
| Pairwise · Hard | -.003 | -.024 | -.040* |
| Pairwise · Soft | .002 | -.001 | -.027 |

Table 6 summarises bootstrap estimates of the prompting effect defined as ( $\Delta=r_{s,\text{few-shot}}-r_{s,\text{zero-shot}}$), aggregated across domains. On average, few-shot prompting yields a small but stable improvement for GPT-4o and DeepSeek Chat, while Qwen 3 does not show clear benefit. The positive few-shot advantage for GPT-4o and DeepSeek is driven by the absolute judgement procedure. In contrast, pairwise comparisons show little to no benefit from few-shot prompting: mean estimates are close to or below zero and intervals often include zero.

Table 7: Spearman correlation aggregated across conditions and LLMs

| Domain | Mean [95% CI] |
| --- | --- |
| Addition | .719 [.635,.785] |
| Subtraction | .771 [.711,.817] |
| Multiplication | .603 [.503,.698] |
| Division | .729 [.645,.795] |
| Calculation order | .618 [.483,.727] |
| Text problems | .501 [.357,.628] |

### 4.5 Variability across domains

*RQ5 How much does the quality of LLM difficulty estimates vary across different domains?*

Across domains, performance is consistently positive, but clearly heterogeneous. The two basic arithmetic domains — Addition and Subtraction — show the strongest agreement with empirical difficulty, with point estimates clustered around the upper range (roughly 0.7–0.8) and comparatively tight intervals, suggesting stable performance across bootstrap resamples. Division is similarly high, though slightly below the very top performers. A noticeable decline is observed for Multiplication and Calculation Order, which fall in the mid-range (approximately 0.6–0.7) and show a greater uncertainty, indicating greater variability in difficulty recovery. The weakest results are found for Text Problems, where the mean correlation is lowest (around 0.5). Because the Text Problems items are presented in Dutch, it remains unclear whether this pattern reflects greater structural complexity, language effect, or both.

## 5 Conclusions and discussion

This study examined whether LLMs can serve as scalable judges for item difficulty estimation and how different elicitation procedures affect their alignment with empirical difficulty. Across models, LLM-derived estimates demonstrated moderate-to-strong rank-order agreement with empirical difficulty values, suggesting that LLMs can provide meaningful information for preliminary item calibration when pretest data are limited or absent.

Two methodological patterns emerged. First, pairwise comparisons generally produced stronger alignment than absolute judgements, with the largest advantages observed under zero-shot, hard-decision settings. This result is in line with earlier claims in the comparative judgement literature, where relative judgements have often been said to be of higher quality than direct absolute estimation. However, because pairwise strategies are more intense in terms of time and financial costs (see Appendix E), sometimes absolute judgement procedures could be considered if they are combined with the soft probability approach and a few examples are available. Second, the use of soft probability information tended to improve performance relative to hard decisions primarily within the absolute judgement procedure. Domain analysis indicated that performance depends on the task domain, with more complex domains, such as Text Problems, remaining more difficult to estimate reliably than basic arithmetic ones. The use of examples in prompting showed little or no benefit, with effects concentrated mainly in the absolute judgement, hard-decision condition. This contrasts with the popularity of few-shot prompting in other areas and suggests a possible direction for future research.

In addition, a few other limitations of the present study point to ideas that could be interesting to future researchers.

First, the present study does not examine the absolute differences between LLM-based estimates and those derived from student response data, which limits the immediate applicability of the findings. This is because estimates produced by pairwise comparison are located on a relative scale. A useful next step would be to incorporate anchor items with known difficulty values into the Bradley–Terry procedure and then assess the agreement between empirical and LLM-based estimates using Pearson correlation and error-based metrics such as mean squared error (MSE).

Second, all judgements were collected without persistent context, so each LLM decision was made independently of the previous ones. This design allowed for a clean comparison of procedures, but it may also have constrained performance, particularly for items that are close in difficulty and for absolute judgement settings, where calibration is especially challenging. Future work could investigate more context-rich designs, including the comparison of triplets or larger item sets, the presentation of items in batches, and the use of a longer conversational context in which previous judgements are retained and can inform subsequent decisions.

Third, performance can potentially be improved through more explicit cross-model collaboration. This could range from relatively simple aggregation procedures to controlled ensembles or more structured multi-agent discussion formats. Likewise, other LLM configurations may prove beneficial, including multi-step reasoning procedures, the provision of correct answers, and a more systematic search for prompt wordings.

A further limitation concerns interpretability. The present design does not explain why particular items were judged to be difficult or easy. Future research could examine which item features are associated with difficulty, such as the concepts required, the number of reasoning steps, or linguistic complexity. This work could combine NLP-based feature extraction with expert ratings and interviews that make human judgement processes more explicit.

Overall, the present results support the view that LLMs can contribute to item difficulty estimation in cold-start or low-data settings, but also suggest that this use is best understood as an emerging methodological direction rather than as a finished solution. Further progress will likely depend not only on stronger models, but also on better judgement designs, richer use of context, and more interpretable accounts of what drives perceived item difficulty.

## 6 Generative AI use statement

Large language models were used in this study as the object of investigation: their outputs formed part of the empirical material analysed in the paper. In addition to that, GPT-4o was used in a limited manner during manuscript preparation for language editing. All methodological decisions, analyses, interpretations and final text were suggested and approved by the authors.

## 7 Appendices

### 7.1 Appendix A. Examples of the tasks

The screenshots contained in Figure 2 show how the children see the tasks from different games (Subtraction, Division and Text Problems) on the website of Prowise Learn.

Figure 2: Prowise Learn Tasks Examples *(image not included; see the original paper)*

### 7.2 Appendix B. Difficulty estimation in the dataset

It should be noted that the original data were obtained from an adaptive learning system, which means that items were assigned to students based on their estimated ability level changing over time. To estimate difficulty for this setting, the response log data were first preprocessed to define the response vectors with the student’s responses within a single session where approximate stability of ability could be assumed. If an item was repeated within a session, only the first attempt was retained, and sessions with fewer than five unique items were excluded. Because users could contribute multiple sessions, person weights were applied, calculated as $w=\frac{1}{S}$, where $S$ is the number of sessions, so that each user contributed approximately equally to the estimation.

The sessions were then recoded and treated as separate users. Item difficulties and the standard deviation of ability in the population parameters were estimated with a custom routine that implements marginal maximum likelihood via the Expectation–Maximisation (EM) algorithm. The E-step uses Gauss–Hermite quadrature (60 nodes) to approximate integrals over the latent ability distribution, and the M-step updates item parameters iteratively until convergence (tolerance $10^{-5}$; up to 100 EM iterations).

The algorithm returned item parameter estimates and an estimate of the standard deviation of student ability. The estimated item parameters corresponded to (minus) item difficulty on the logit scale. Finally, for each item CTT expected proportion correct was computed by integrating the Rasch logistic response function over the estimated normal ability distribution:

$$p_{i}\;=\;\int_{-\infty}^{\infty}\frac{\exp(\theta-b_{i})}{1+\exp(\theta-b_{i})}\,\phi(\theta;0,\sigma)\,d\theta,$$

where $b_{i}$ is the Rasch item difficulty and $\sigma$ is the estimated standard deviation of ability for that domain. This integral was evaluated numerically with bounds $[-50,50]$, yielding an expected $p$ -value for each item, which was saved together with the logit-scale difficulty estimate.

### 7.3 Appendix C. Full texts of prompts

##### Prompt A (absolute judgement; zero-shot).

**System message. You are an expert in primary education and educational assessment. You help to evaluate the difficulty of the tasks for Dutch students in grade <GRADE>. All tasks are about mathematics, in particular <DOMAIN>. You will receive one task and must estimate its difficulty. Real students have at most <TIME_LIMIT> seconds to answer it. Base your judgment on the syntax, logic, and required understanding. User message. Guess the proportion of students who solved this task correctly. Provide the answer as a number between 0 and 1 with one decimal place. Write it in brackets like this [[0.5]], don’t provide any verbal explanations <TASK_TEXT>**

##### Prompt B (absolute judgement; few-shot).

**System message. You are an expert in primary education and educational assessment. You help to evaluate the difficulty of the tasks for Dutch students in grade <GRADE>. All tasks are about mathematics, in particular <DOMAIN>. You will receive one task and must estimate its difficulty. Real students have at most <TIME_LIMIT> seconds to answer it. Base your judgment on the syntax, logic, and required understanding. Here are two example tasks with known difficulty rates: --- Example Task 1 --- <EXAMPLE_TASK_1_TEXT> **Difficulty:** <EXAMPLE_1_DIFFICULTY_%> of students solved this correctly on the first try. --- Example Task 2 --- <EXAMPLE_TASK_2_TEXT> **Difficulty:** <EXAMPLE_2_DIFFICULTY_%> of students solved this correctly on the first try. User message. Guess the proportion of students who solved this task correctly. Provide the answer as a number between 0 and 1 with one decimal place. Write it in brackets like this [[0.5]], don’t provide any verbal explanations. Here is the task. <TASK_TEXT>**

##### Prompt C (pairwise comparison; zero-shot).

**System message. You are an expert in primary education and educational assessment. You help to evaluate the difficulty of the tasks for Dutch students in the grade <GRADE>. All tasks are about mathematics, in particular <DOMAIN>. You will receive two tasks and must decide which one is more difficult for the average student. Real students have at most <TIME_LIMIT> seconds to answer it. Base your judgment on the syntax, logic, and required understanding. User message. Now compare the two tasks below. --- Task A --- <TASK_A_TEXT> --- Task B --- <TASK_B_TEXT> Which task is more difficult for an average student? Write [[1]] if Task A is more difficult. Write [[0]] if Task B is more difficult. Respond only with [[1]] or [[0]]. Make your best guess.**

##### Prompt D (pairwise comparison; few-shot).

**System message. You are an expert in primary education and educational assessment. You help to evaluate the difficulty of the tasks for Dutch students in the grade <GRADE>. All tasks are about mathematics, in particular <DOMAIN>. You will receive two tasks and must decide which one is more difficult for the average student. Real students have at most <TIME_LIMIT> seconds to answer it. Base your judgment on the syntax, logic, and required understanding. Here are two example tasks with known difficulty rates: --- Example Task 1 --- <EXAMPLE_TASK_1_TEXT> **Difficulty:** <EXAMPLE_1_DIFFICULTY_%> of students solved this correctly on the first try. --- Example Task 2 --- <EXAMPLE_TASK_2_TEXT> **Difficulty:** <EXAMPLE_2_DIFFICULTY_%> of students solved this correctly on the first try. User message. Now compare the two tasks below. --- Task A --- <TASK_A_TEXT> --- Task B --- <TASK_B_TEXT> Which task is more difficult for an average student? Write [[1]] if Task A is more difficult. Write [[0]] if Task B is more difficult. Respond only with [[1]] or [[0]]. Make your best guess.**

##### Task wordings examples used in the prompts.

1. Addition: "0 + 18".
2. Subtraction: "5400 - 4000".
3. Multiplication: "20 x 4".
4. Division: "30: 0,6<br><small>denk aan 30: 6 = 5</small>".
5. Calculation Order: "$3\\times5+3\\times4$".
6. Text Problems: "In de nieuwste Donald Duck zitten 28 pagina’s en in de nieuwste Tina ook. Hoeveel pagina’s zijn er in totaal als Armin en zijn zusje allebei een tijdschrift krijgen?"

### 7.4 Appendix D. Working with soft probabilities

#### 7.4.1 Absolute judgement case

In the absolute judgement procedure, the model outputs a numeric judgement on a bounded scale from 0.0 to 1.0. Because the numeric output is represented by three tokens, one needs to distinguish two cases.

In case A the output is contained in the interval $[0,1)$. It is typically tokenised into three tokens (“0”, “.”, and a digit). At each required position, the set of candidate tokens returned by the API (up to a deployment-specific top- $k$ limit) is taken from the token-level log-probabilities and renormalised over the subset of relevant tokens—{0,1} for the leading integer token and $\{0,\ldots,9\}$ for the fractional digit—so that the probabilities sum to 1 within each subset. The soft estimate used in this work combines the uncertainty about the leading integer token $I\in\{0,1\}$ with the uncertainty about the fractional digit $D\in\{0,\ldots,9\}$. It is computed as

$$\hat{p}_{\text{soft}}=P(I=1)+P(I=0)\,\mathrm{EV}_{\text{frac}},\qquad\mathrm{EV}_{\text{frac}}=\sum_{d=0}^{9}(d/10)\,P(D=d),$$

where $P(I=\cdot)$ and $P(D=\cdot)$ denote the renormalised token probabilities at the corresponding generation positions.

In case B the parsed output is equal to 1 (i.e., [[1.0]]). This outcome provides limited information on the competing values in $[0,1)$, because the subsequent token-level probabilities observed under the 1.0 branch do not characterise the fractional-digit uncertainty relevant for 0. $d$. To handle this case, the procedure records the renormalised distribution over the leading integer token $I\in\{0,1\}$ from the first API call (yielding $P(I=1)$ and $P(I=0)$).

If the first call returns [[1.0]] and the model is highly confident in the leading token being ‘‘1’’ (operationalised as $P(I=1)\geq 0.99$), the algorithm does not resample; instead, it computes a conservative soft estimate using a fixed fractional expectation of $0.9$:

$$\hat{p}_{\text{soft}}=P(I=1)+P(I=0)\cdot 0.9.$$

Otherwise, the same request is repeated (up to a maximum of 100 attempts) until a completion of the form [[0. $d$ ]] is obtained. Once a 0. $d$ completion is observed, the fractional-digit distribution $P(D=d)$ is estimated from the renormalised token probabilities at the fractional position, yielding

$$\mathrm{EV}_{\text{frac}}=\sum_{d=0}^{9}(d/10)\,P(D=d),$$

and the final soft estimate is computed as in Case A:

$$\hat{p}_{\text{soft}}=P(I=1)+P(I=0)\,\mathrm{EV}_{\text{frac}}.$$

If resampling reaches the maximum number of attempts without observing a 0. $d$ completion, the algorithm falls back to the first-call integer-token probabilities and again sets $\mathrm{EV}_{\text{frac}}=0.9$, i.e., $\hat{p}_{\text{soft}}=P(I=1)+P(I=0)\cdot 0.9$.

#### 7.4.2 Pairwise comparison task

##### Deriving soft probabilities for the pairwise procedure.

For the pairwise elicitation, each comparison presents two items $(i,j)$ and the model returns a binary preference indicating which item is harder. In addition to the sampled response, the API returns a truncated top- $k$ list of candidate tokens with token-level log-probabilities at the decision position. For the *soft* variant, these log-probabilities are converted into a probability that item $i$ (option 1) is harder versus item $j$ (option 2). The probabilities are normalised over the relevant token set $\{\texttt{``1''},\texttt{``0''}\}$. These soft probabilities are interpreted as fractional “win” masses for the Bradley–Terry likelihood, where token ‘‘1’’ corresponds to item $i$ being harder, and token ‘‘0’’ corresponds to item $j$ being harder. To use the standard Bradley–Terry implementation with count data, the fractional masses are converted to pseudo-counts by rounding to 6 digits and scaling with a constant of $10^{6}$. The resulting matrix of pseudo-counts is then passed to the Bradley–Terry model to estimate item abilities on the latent difficulty scale.

Table 8: Time spent on API requests to GPT-4o. Configurations comparison

|  | Absolute Zero-shot | Absolute Few-shot | Pairwise Zero-shot | Pairwise Few-shot |
| --- | --- | --- | --- | --- |
| Absolute |  |  |  |  |
| Zero-shot |  |  |  |  |
| Absolute |  |  |  |  |
| Few-shot |  |  |  |  |
| Pairwise |  |  |  |  |
| Zero-shot |  |  |  |  |
| Pairwise |  |  |  |  |
| Few-shot |  |  |  |  |
| Number of judgements | 360 | 360 | 7020 | 7020 |
| Total time (sec) | 316 | 248 | 6943 | 6961 |

Table 9: Tokens and money spent on API requests to GPT-4o. Configurations comparison

|  | Absolute Zero-shot |  | Absolute Few-shot |  | Pairwise Zero-shot |  | Pairwise Few-shot |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| All domains | Tokens | $ | Tokens | $ | Tokens | $ | Tokens | $ |
| Prompt tokens | 57,400 | 0.14 | 83,355 | 0.21 | 2,002,401 | 5.01 | 2,828,991 | 7.07 |
| Completion tokens | 1,990 | 0.02 | 1,800 | 0.02 | 31,860 | 0.32 | 31,860 | 0.32 |
| Total | 59,390 | 0.16 | 85,155 | 0.23 | 2,034,261 | 5.32 | 2,860,851 | 7.39 |

### 7.5 Appendix E. Token, money and time costs.

Tables 8 and 9 summarise the computational costs of the different procedures for GPT-4o, with Table 8 reporting API request time and Table 9 reporting token usage and corresponding financial cost. Other LLMs took roughly two to three times longer to complete comparable procedures with approximately the same token usage. Although the pairwise procedure could be optimised to some extent (Crompvoets et al., 2020; Raina et al., 2025), it would still require a substantially larger number of requests, which implies being less economical in token and time usage.

## References

1. C. Acquaye, Y. T. Huang, and R. Carpuat Take out your calculators: estimating the real difficulty of question items with llm student simulations. Note: arXiv preprint arXiv:2601. 09953 Cited by: §2.2.
2. S. AlKhuzaey, F. Grasso, T. R. Payne, and V. Tamma Text-based question difficulty prediction: a systematic review of automatic approaches. 34 (3), pp. 862–914. Cited by: §1, §3.1.
3. W. H. Angoff Scales, norms, and equivalent scores. In Educational Measurement, R. L. Thorndike (Ed.), Cited by: §2.1.
4. Y. Attali, L. Saldivia, C. Jackson, F. Schuppan, and W. Wanamaker Estimating item difficulty with comparative judgments. (2), pp. 1–8. Cited by: §1, §2.1, §2.1, §2.1, §2.1, §4.1.
5. M. Ballon, A. Algaba, and V. Verbeken Estimating problem difficulty without ground truth using large language model comparisons. Note: arXiv preprint arXiv:2512. 14220 Cited by: §2.2.
6. I. I. Bejar Subject matter experts’ assessment of item statistics. 7 (3), pp. 303–310. Cited by: §2.1, §2.1.
7. L. Benedetto, G. Aradelli, P. Cremonesi, A. Cappelli, A. Giussani, and R. Turrin On the application of transformers for estimating the difficulty of multiple-choice questions from text. In Proceedings of the 16th Workshop on Innovative Use of NLP for Building Educational Applications, pp. 147–157. Cited by: §2.2.
8. L. Benedetto, A. Cappelli, R. Turrin, and P. Cremonesi Introducing a framework to assess newly created questions with natural language processing. In International Conference on Artificial Intelligence in Education, pp. 43–54. Cited by: §2.2.
9. L. Benedetto, A. Cappelli, R. Turrin, and P. Cremonesi R2DE: a nlp approach to estimating irt parameters of newly generated questions. In Proceedings of the Tenth International Conference on Learning Analytics & Knowledge, pp. 412–421. Cited by: §1, §2.2, §3.1.
10. T. Benton How useful is comparative judgement of item difficulty for standard maintaining?. (29), pp. 27–35. External Links: [Link](https://www.cambridgeassessment.org.uk/Images/579401-how-useful-is-comparative-judgement-of-item-difficulty-for-standard-maintaining-.pdf) Cited by: §1, §2.1.
11. R. A. Bradley and M. E. Terry Rank analysis of incomplete block designs: i. the method of paired comparisons. 39 (3-4), pp. 324–345. Cited by: §3.3.
12. T. Bramley Locating objects on a latent trait using rasch analysis of experts’ judgments. Note: Paper presented at the conference “Probabilistic Models for Measurement in Education, Psychology, Social Science and Health”, Copenhagen, Denmark External Links: [Link](https://www.cambridgeassessment.org.uk/Images/109795-locating-objects-on-a-latent-trait-using-rasch-analysis-of-experts-judgments.pdf) Cited by: §2.1.
13. M. J. Brinkhuis, A. O. Savi, F. Coomans, A. D. Hofman, H. L. J. van der Maas, and G. Maris Learning as it happens: a decade of analyzing and shaping a large-scale online learning system. 5 (2), pp. 29–46. Cited by: §1.
14. T. B. Brown, B. Mann, N. Ryder, M. Subbiah, J. D. Kaplan, P. Dhariwal, A. Neelakantan, P. Shyam, G. Sastry, A. Askell, S. Agarwal, A. Herbert-Voss, G. Krueger, T. Henighan, R. Child, A. Ramesh, D. M. Ziegler, J. Wu, C. Winter, C. Hesse, M. Chen, E. Sigler, M. Litwin, S. Gray, B. Chess, J. Clark, C. Berner, S. McCandlish, A. Radford, I. Sutskever, and D. Amodei Language models are few-shot learners. In Advances in Neural Information Processing Systems, Vol. 33, pp. 1877–1901. Cited by: §2.2.
15. B. Choppin Item bank using sample-free calibration. 219 (5156), pp. 870–872. Cited by: §2.1.
16. G. J. Cizek and S. M. Fitzgerald A comparison of group and independent standard setting. Paper presented at the Annual Meeting of the American Educational Research Association (AERA) University of Toledo. Note: ERIC Document ED400308 External Links: [Link](https://eric.ed.gov/?id=ED400308) Cited by: §2.1.
17. B. E. Clauser, P. Harik, M. J. Margolis, I. C. McManus, J. Mollon, L. Chis, and S. Williams An empirical examination of the impact of group discussion and examinee performance information on judgments made in the angoff standard-setting procedure. 22 (1), pp. 1–21. Cited by: §2.1, §2.1, §4.1.
18. L. Crocker and J. Algina Introduction to classical and modern test theory. Holt, Rinehart and Winston. Cited by: §1.
19. E. A. Crompvoets, A. A. Béguin, and K. Sijtsma Adaptive pairwise comparison for educational measurement. Journal of Educational and Behavioral Statistics 45 (3), pp. 316–338. Cited by: §7.5.
20. L. H. Cross, J. C. Impara, R. B. Frary, and R. M. Jaeger A comparison of three methods for establishing minimum standards on the national teacher examinations. 21, pp. 113–129. Cited by: §2.1, §4.1.
21. M. Curcin, B. Black, and T. Bramley Standard maintaining by expert judgment on multiple-choice tests: a new use for the rank-ordering method. In British Educational Research Association Annual Conference, Cited by: §2.1.
22. W. Feng, P. Tran, S. Sireci, and A. S. Lan Reasoning and sampling-augmented mcq difficulty prediction via llms. In International Conference on Artificial Intelligence in Education, pp. 31–45. Cited by: §2.2.
23. H. Gulliksen Theory of mental tests. Wiley. Cited by: §2.1.
24. R. K. Hambleton, S. G. Sireci, H. Swaminathan, D. Xing, and S. Rizavi Anchor-based methods for judgmentally estimating item difficulty parameters. LSAC Research Report Series LSAC. Cited by: §1.
25. R. K. Hambleton, H. Swaminathan, and H. J. Rogers Fundamentals of item response theory. Vol. 2, Sage. Cited by: §1.
26. J. C. Impara and B. S. Plake Teachers’ ability to estimate item difficulty: A test of the assumptions in the Angoff standard setting method. 35 (1), pp. 69–81. Cited by: §2.1, §2.1, §2.1, §2.1.
27. M. Jalili, S. M. Hejri, and J. J. Norcini Comparison of two methods of standard setting: the performance of the three-level Angoff method. 45 (12), pp. 1199–1208. Cited by: §1.
28. S. Klinkenberg, M. Straatemeier, and H. L. J. van der Maas Computer adaptive practice of maths ability using a new item response model for on the fly ability and difficulty estimation. 57 (2), pp. 1813–1824. Cited by: §1, §1.
29. J. A. Kulik and J. D. Fletcher Effectiveness of intelligent tutoring systems: a meta-analytic review. 86 (1), pp. 42–78. Cited by: §1.
30. M. Li, H. Chen, Y. Xiao, J. Chen, H. Jiao, and T. ZhouCan llms estimate student struggles? human-ai difficulty alignment with proficiency simulation for item difficulty prediction(Website) Note: Preprint External Links: 2512.18880, [Document](https://dx.doi.org/10.48550/arXiv.2512.18880), [Link](https://arxiv.org/abs/2512.18880) Cited by: §2.2.
31. M. Li, H. Jiao, T. Zhou, N. Zhang, S. Peters, and R. W. Lissitz Item difficulty modeling using fine-tuned small and large language models. 85 (6), pp. 1065–1090. Cited by: §2.2.
32. Y. Liu, S. Bhandari, and Z. A. Pardos Leveraging llm respondents for item evaluation: a psychometric analysis. 56 (3), pp. 1028–1052. Cited by: §1, §2.2.
33. A. Liusie, V. Raina, Y. Fathullah, and M. J. F. GalesEfficient llm comparative assessment: a product of experts framework for pairwise comparisons(Website) Note: Preprint External Links: 2405.05894, [Document](https://dx.doi.org/10.48550/arXiv.2405.05894), [Link](https://arxiv.org/abs/2405.05894) Cited by: §2.2.
34. S. A. Livingston and M. J. Zieky Passing scores: a manual for setting standards of performance on educational and occupational tests. Educational Testing Service. Cited by: §1, §2.1.
35. F. M. Lord and M. R. Novick Statistical theories of mental test scores. Addison-Wesley. Cited by: §1.
36. I. Lorge and L. K. Diamond The prediction of absolute item difficulty by ranking and estimating techniques. 14 (2), pp. 365–372. Cited by: §2.1, §2.1.
37. I. Lorge and L. Kruglov A suggested technique for the improvement of difficulty prediction of test items. 12 (4), pp. 554–561. Cited by: §2.1, §2.1.
38. I. Lorge and L. Kruglov The improvement of estimates of test difficulty. 13 (1), pp. 34–46. Cited by: §2.1, §2.1, §2.1, §2.1, §2.1.
39. L. Marquez-Carpintero, A. Lopez-Sellers, and M. CazorlaSimulating students with large language models: a review of architecture, mechanisms, and role modelling in education with generative AI(Website) Note: Preprint External Links: 2511.06078, [Document](https://dx.doi.org/10.48550/arXiv.2511.06078), [Link](https://arxiv.org/abs/2511.06078) Cited by: §2.2.
40. G. J. Melican, C. N. Mills, and B. S. Plake Accuracy of item performance predictions based on the Nedelsky standard setting method. 49 (2), pp. 467–478. Cited by: §2.1, §4.1.
41. V. Metin Comparison of item difficulty levels obtained as per two different methods. 4 (3), pp. 36–50. Cited by: §2.1.
42. L. Nedelsky Absolute grading standards for objective tests. 14 (1), pp. 3–19. Cited by: §2.1.
43. Ofqual A comparison of expected difficulty, actual difficulty, and assessment of problem solving across GCSE maths sample assessment materials. Technical Report Ofqual/15/5679, Ofqual. External Links: [Link](https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/429117/2015-05-21-gcse-maths-research-on-sample-assessment-materials.pdf) Cited by: §2.1.
44. K. Ozaki and H. Toyoda A paired comparison IRT model using 3-value judgment: estimation of item difficulty parameters prior to the administration of the test. 33, pp. 131–147. Cited by: §1.
45. I. Pandarova, T. Schmidt, J. Hartig, A. Boubekki, R.D. Jones, and U. Brefeld Predicting the difficulty of exercise items for dynamic difficulty adaptation in adaptive language tutoring. 29 (3), pp. 342–367. External Links: [Document](https://dx.doi.org/10.1007/s40593-019-00180-4) Cited by: §2.2.
46. J. Park, S. Park, H. Won, and K. Kim Large language models are students at various levels: zero-shot question difficulty estimation. In Findings of the Association for Computational Linguistics: EMNLP 2024, Miami, Florida, USA, pp. 8157–8177. Note: Preprint External Links: [Document](https://dx.doi.org/10.18653/v1/2024.findings-emnlp.477), [Link](https://aclanthology.org/2024.findings-emnlp.477/) Cited by: §1, §2.2, §2.2.
47. R Core Team R: a language and environment for statistical computing. External Links: [Link](https://www.R-project.org/) Cited by: §3.1.
48. V. Raina, A. Liusie, and M. Gales Finetuning LLMs for comparative assessment tasks. In Proceedings of the 31st International Conference on Computational Linguistics, Abu Dhabi, UAE, pp. 3345–3352. External Links: [Link](https://aclanthology.org/2025.coling-main.225/) Cited by: §2.2, §7.5.
49. G. Rasch Probabilistic models for some intelligence and attainment tests. MESA Press. Note: Reprint. ERIC ED419814. ISBN 0-941938-05-0 Cited by: §1, §3.1.
50. P. Razavi and S. J. PowersEstimating item difficulty using large language models and tree-based machine learning algorithms(Website) Note: Preprint External Links: 2504.08804, [Document](https://dx.doi.org/10.48550/arXiv.2504.08804), [Link](https://arxiv.org/abs/2504.08804) Cited by: §2.2.
51. J. J. Ryan Teacher judgment of test item properties. 5, pp. 301–306. Cited by: §2.1.
52. K. V. A. Srivatsa, K. K. Maurya, and E. KochmarCan LLMs reliably simulate real students’ abilities in mathematics and reading comprehension?(Website) Note: Preprint External Links: 2507.08232, [Document](https://dx.doi.org/10.48550/arXiv.2507.08232), [Link](https://arxiv.org/abs/2507.08232) Cited by: §2.2.
53. L. Štěpánek, J. Dlouhá, and P. Martinková Item difficulty prediction using item text features: comparison of predictive performance across machine-learning algorithms. 11 (19), pp. 4104. Cited by: §2.2.
54. M. Straatemeier Math garden: a new educational and scientific instrument. PhD thesis, University of Amsterdam. External Links: [Link](http://hdl.handle.net/11245/1.417091) Cited by: §1.
55. R. L. Thorndike Item and score conversion by pooled judgment. In Test Equating, P. W. Holland and D. B. Rubin (Eds.), pp. 309–317. Cited by: §2.1, §2.1, §2.1, §2.1, §2.1.
56. L. L. Thurstone A law of comparative judgment. 34, pp. 273–286. Cited by: §2.1.
57. S. Tinkelman Difficulty prediction of test items. Teachers College Contributions to Education, Bureau of Publications, Teachers College, Columbia University. Cited by: §2.1, §2.1.
58. T. Tripathi, M. Wadhwa, G. Durrett, and S. NiekumPairwise or pointwise? evaluating feedback protocols for bias in LLM-based evaluation(Website) Note: Preprint External Links: 2504.14716, [Document](https://dx.doi.org/10.48550/arXiv.2504.14716), [Link](https://arxiv.org/abs/2504.14716) Cited by: §2.2.
59. H. Turner and D. Firth Bradley–terry models in R: the BradleyTerry2 package. 48 (9), pp. 1–21. External Links: [Document](https://dx.doi.org/10.18637/jss.v048.i09) Cited by: §3.4.
60. W. J. van der Linden and J. J. Adema Simultaneous assembly of multiple test forms. 35 (3), pp. 185–198. Cited by: §1.
61. M. van der Velde, F. Sense, J. Borst, and H. van Rijn Alleviating the cold start problem in adaptive learning using data-driven difficulty estimates. 4 (2), pp. 231–249. Cited by: §1.
62. K. VanLehn The relative effectiveness of human tutoring, intelligent tutoring systems, and other tutoring systems. 46 (4), pp. 197–221. Cited by: §1.
63. H. Wainer and R. J. Mislevy Item response theory, item calibration, and proficiency estimation. In Computerized Adaptive Testing, pp. 61–100. Cited by: §1.
64. K. Wauters, P. Desmet, and W. van den Noortgate Acquiring item difficulty estimates: a collaborative effort of data and judgment. In Proceedings of the 4th International Conference on Educational Data Mining, pp. 121–127. Cited by: §2.1.
65. K. Wauters, P. Desmet, and W. van den Noortgate Item difficulty estimation: an auspicious collaboration between data and judgment. 58 (4), pp. 1183–1193. Cited by: §1.
66. H. Wickham Httr: tools for working with urls and http. Note: R package version 1.4.7 External Links: [Link](https://CRAN.R-project.org/package=httr) Cited by: §3.2.
67. K. P. Yancey, A. Runge, G. LaFlair, and P. Mulcaire BERT-IRT: accelerating item piloting with BERT embeddings and explainable IRT models. In Proceedings of the 19th Workshop on Innovative Use of NLP for Building Educational Applications (BEA 2024), Mexico City, Mexico, pp. 428–438. External Links: [Link](https://aclanthology.org/2024.bea-1.35/) Cited by: §2.2, §4.1.
68. V. Yaneva, P. Baldwin, and J. Mee Predicting the difficulty of multiple choice questions in a high-stakes medical exam. In Proceedings of the Fourteenth Workshop on Innovative Use of NLP for Building Educational Applications, pp. 11–20. Cited by: §2.2.
69. C. Yoshida, M. Matsushita, and Y. Higo Estimating the difficulty of programming problems using fine-tuned LLM. In 2024 IEEE/ACIS 22nd International Conference on Software Engineering Research, Management and Applications (SERA), pp. 28–34. External Links: [Document](https://dx.doi.org/10.1109/SERA61261.2024.10685596), [Link](https://ieeexplore.ieee.org/document/10685596) Cited by: §2.2.
70. L. Zheng, W. Chiang, Y. Sheng, S. Zhuang, Z. Wu, Y. Zhuang, Z. Lin, Z. Li, D. Li, E. P. Xing, H. Zhang, J. E. Gonzalez, and I. Stoica Judging LLM-as-a-judge with MT-Bench and chatbot arena. In Advances in Neural Information Processing Systems, Vol. 36, pp. 46595–46623. External Links: [Link](https://arxiv.org/abs/2306.05685) Cited by: §2.2, §3.2.
71. L. Zotos, I. P. de Jong, M. Valdenegro-Toro, A. I. Sburlea, M. Nissim, and H. van RijnNLP methods may actually be better than professors at estimating question difficulty(Website) Note: Preprint External Links: 2508.03294, [Document](https://dx.doi.org/10.48550/arXiv.2508.03294), [Link](https://arxiv.org/abs/2508.03294) Cited by: §2.2, §2.2, §2.2.
72. J. Zoucha, I. Himelfarb, and N. E. Tang Item classification by difficulty using functional principal component clustering and neural networks. 85 (3), pp. 429–457. Cited by: §2.2.

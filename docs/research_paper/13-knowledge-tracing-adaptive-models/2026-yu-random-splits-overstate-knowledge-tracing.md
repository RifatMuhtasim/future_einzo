---
title: "Random Splits Overstate Knowledge Tracing"
authors: ["Haiwei Yu"]
year: 2026
venue: "arXiv preprint (check for a later peer-reviewed version)"
doi: ""
url: "https://arxiv.org/abs/2612.17303"
licence: "CC BY 4.0"
content: full-text
scope: international
theme: 13-knowledge-tracing-adaptive-models
source: "arXiv (HTML version)"
retrieved: 2026-12-31
---

# Random Splits Overstate Knowledge Tracing

**Authors:** Haiwei Yu  
**Year:** 2026  
**Published in:** arXiv preprint (check for a later peer-reviewed version)  
**Link:** <https://arxiv.org/abs/2612.17303>  
**Licence:** CC BY 4.0  
**Content:** Full text. Converted to markdown with images left out.

---

## Abstract

Public knowledge tracing (KT) benchmarks split learners at random, so a model can be trained and selected on other learners' answers recorded after the responses it predicts. We measure how much higher models score when fitted on the full period rather than before a cut-off. KT-Timeline, a paired protocol for pyKT datasets, scores eleven local implementations on identical later responses of ten benchmarks after training on the full period (S), on records before a retrospective cut-off (G), or on G plus the test learners' own earlier records (PG). Full-period training scores higher on all ten benchmarks: the six-model median S-G is +0.45 to +13.89 AUC points, with a positive lower bound on each, whereas models in adjacent ranks of pyKT's question-level table differ by a median of 0.37 points on four shared benchmarks. In the first week after the cut-off the median already reaches one point on five of the eight benchmarks where that week can be scored (post hoc: three to five, depending on the windows). On the four benchmarks where we split targets by prior exposure, unseen items carry the largest gaps, and 1.80 to 4.53 points remain on items the cut-off arm has seen. The split can also reorder models: on XES3G5M, DKT leads SAKT by 2.79 points under S and trails it by 1.63 under PG, while on items that G has seen it leads under both S and G. S-G compares two evaluation policies, so it covers more training rows as well as later ones; the exposure split and the model orders are post hoc. We release split generators, invariant checks and the analysis code, and recommend reporting a cut-off arm next to the random split.

## 1 Introduction

Knowledge tracing (KT) predicts whether a learner will answer the next question correctly from the learner’s history [35]. New KT models are compared on public benchmarks under pyKT’s protocol [22], which assigns whole learners at random to training and test sets. On these splits models often differ by fractions of an AUC point: models in adjacent ranks of pyKT’s question-level table differ by a median of $0.37$ points on the four benchmarks it shares with this study (Appendix B). A random learner split lets a model be fitted and early-stopped on other learners’ interactions recorded after the responses it predicts. Such a split tells how well a model predicts new learners from the same collection period. How well a model fitted at one date predicts what comes later is a second question, and this paper measures how far the two answers lie apart.

Figure 1: Full-period training scores higher than cut-off training on every benchmark. (a) One random learner split, three training arms: S fits and selects on the full period, as a random split permits; G uses only records before the cut-off $T$; PG adds the test learners’ own earlier records to G. Every arm is scored on the same responses at or after $T$. (b) S $-$ G at $q=0.7$ for the six headline models over the whole later period, in the first week after $T$, and in that week on familiar items, which occur at least ten times in G’s training rows. Markers show the median and lines the range over the models (seed 0); the dashed line marks one point. Table 44 gives the values, and Appendix J.8 the medians of the two benchmarks without a first week (first week and familiar items: post hoc). *(image not included; see the original paper)*

KT-Timeline puts both questions to the same responses. It keeps pyKT’s learner split and validation folds and changes only the records that fitting and model selection may use: all records of the training learners (the full-period arm S, as in a random split), records before a retrospective cut-off $T$ (the cut-off arm G), or G plus the test learners’ own records before $T$ (PG). All arms are scored on identical responses at or after $T$ (Figure 1a). S has more training rows than G and more recent ones: on the nine benchmarks with a clock, about half of the records it adds lie between $T$ and the scored response and half after it (Table 6). S $-$ G therefore measures the whole difference between two evaluation policies: more rows, newer rows and rows recorded after the target.

We ask five questions in turn. *How large is the gap?* The six-model median S $-$ G ranges from $+0.45$ to $+13.89$ AUC points and has a positive lower bound on all ten benchmarks; on ASSISTments 2017, the registered headline benchmark, it is $+4.20\,[+3.68,+4.55]$ (Section 6.1). *Is it there at once, or does it come from a model that has grown old?* In the first week after a fresh cut-off the median reaches one point on five of eight benchmarks (four with every NeurIPS window, three at the main cut-off alone), and on two of them even on items that the cut-off arm has seen often (Section 6.2). *Is it confined to items the cut-off arm never saw?* On the four benchmarks that we split by exposure those items carry the largest gaps, but 1.80 to 4.53 points remain on seen ones (Section 6.3). *Is it only a loss of training data?* On six of ten benchmarks the step from sampled full-period rows to rows cut at $T$ is larger than the loss of volume for every model (Section 6.4). *Does it change which model one would choose?* On XES3G5M 11 of 28 pairs of published implementations change order (7 of 21 without DTransformer), and a logistic regression that ranks fifth under S ranks first under PG; on three benchmarks no pair changes (Section 6.5). Six registered hypotheses cover parts of these answers, and all six hold under the planned rules, three also under every stricter version that applies (Section 4); the other window counts, the exposure split and the order changes are post hoc.

#### Contributions.

(i) KT-Timeline for pyKT datasets: generators for the cut-off and control arms and independently written invariant checks (Sections 3 and 9). (ii) A measurement of the full-period advantage on ten benchmarks and eleven implementations that takes the first week, seen and unseen items, training volume and the test learners’ own history one at a time (Sections 6.1–6.4). (iii) A count of the model comparisons that change order between the two policies under a paired, directional rule (Section 6.5). (iv) A five-point reporting checklist (Section 7) and the analysis code.

**Evaluative claim, assumptions and scope *Claim.* On one learner split and identical later responses, fitting and selecting on the full period (S) gives a higher AUC than fitting and selecting on records before a cut-off (G). The title refers to this paired difference, S $-$ G. *Assumptions.* The released times, or the event order on ASSISTments 2009, are taken as recorded; G is fitted once per cut-off; each sequence model keeps one configuration in every arm (Appendix A). *Scope.* Local implementations, public benchmarks, retrospective cut-offs, recorded histories (Section 8).**

## 2 Related work

#### Student models.

Pelánek [34] discusses learner and time splits for student models and expects little effect on comparisons. Effenberger and Pelánek [6] identified access to later attempts as a methodological problem and observed a ranking change for problem-solving time on programming exercises, and Pardos et al. [32] studied year-end prediction. The accuracy of BKT was relatively stable across school years [20], whereas Lee et al. [19] found losses on later cohorts. KT models have also been evaluated in chronological order [4, 27]. To our knowledge, the difference between full-period and pre-cut-off fitting and selection, on the same responses of the standard KT benchmarks, has not been measured. A different leak arises inside a sequence when an item is expanded into its knowledge components, because one component can reveal the item’s label to the next [1]. Our sequence models read one position per response, so that leak does not arise in them.

#### Other domains.

The choice of split affects estimates in ecology [36], NLP [40] and recommender systems [26, 14, 43, 11], and in tabular learning time-based splits change the ranking of methods [37]. Records from after the prediction date are a form of leakage when the target is prospective [16]. Wild-Time tests models under temporal shift [47]. Size-matched controls separate the date of the training data from its amount [17, 15]; for sequential recommendation, Le et al. [18] attribute the lower scores under a split by time mainly to the absence of leakage, because controlling for training-set size gave similar results.

#### What the paired design adds.

In KT each prediction is conditioned on the learner’s own history, so a temporal split must say whether the test learners’ earlier records may be used for fitting; the PG arm measures this. New items appear during a school year, so it must also say which part of a gap lies on items that the cut-off arm never saw. And because every arm scores the same responses of the same learners, a difference between arms cannot come from a change in the scored population. Table 30 compares the closest designs, including concurrent work on chronological KT [29], educational recommendation [13] and order-aware logistic modelling [38].

## 3 The KT-Timeline protocol

#### Setting.

In interaction $(u,t,q,r)$, learner $u$ answers question $q$ at time $t$ with correctness $r\in\{0,1\}$. Outside the test set, pyKT assigns learners to five folds, four for fitting and one for validation. Rows contain at most 200 interactions, and the first interaction of each row is input only.

#### Scored responses and cut-offs.

The cut-off $T$ is the $q$ -quantile of training and validation times, a retrospective date ( $q=0.7$ for the main comparison). We pair test responses at or after $T$ by row and position, excluding row starts and padding. The first-week analysis has a rolling origin: G is fitted anew at each of $q=0.5,0.6,0.7,0.8,0.9$ and scored only on the seven days after its own cut-off.

#### Arms.

S and G keep the same learner partition and validation folds, exclude test learners from fitting and validation, and score test rows with their recorded histories (Table 1). PG assigns each added test learner’s eligible prefix to one fold, so PG $-$ G combines the added history with a change of the validation data. The sampled-row arm R draws whole full-period rows to approximate G’s training volume. In $\mathrm{S}-\mathrm{G}=(\mathrm{S}-\mathrm{R})+(\mathrm{R}-\mathrm{G})$, the first term compares all full-period rows with a sample of them, and the second the sample with rows cut at $T$. The remaining arms check the prefix rule, the row lengths that G leaves and the role of early stopping (Appendix A).

Table 1: Training arms: full period (S), cut-off (G), cut-off plus test prefixes (PG), sampled rows (R), prefix (P), length-matched (LP) and validation cut (V). Every arm is scored on the same post-cut-off test responses. Rows give training records, intended control relative to G and contrast.

| Arm | Training and validation rows | Control | Contrast |
| --- | --- | --- | --- |
| S | training learners’ full sequences, as in pyKT | – | S $-$ G: the cut-off policy difference |
| G | training learners’ interactions before $T$; each row cut at its first interaction at or after $T$; rows left with fewer than three interactions dropped | – | reference: a model fitted once at $T$ |
| PG | G plus the test learners’ own interactions before $T$; folds assigned per learner | training learners’ rows | S $-$ PG; PG $-$ G: prefix contrast |
| R | randomly chosen whole training rows from any time, targeting the total positions in G (one or three draws) | volume target | S $-$ R and R $-$ G (see text) |
| P | the first share $q$ of every training learner’s sequence | prefix rule | P $-$ G (amount not matched) |
| LP | each training learner’s first $k$ positions from any time, $k$ drawn from G’s lengths in the same length stratum | length strata | LP $-$ G where balanced |
| V | S with the validation fold cut at $T$ | early stopping | S $-$ V: model selection |

#### Estimand.

S $-$ G combines three differences: S has more training rows, more recent rows, and rows recorded after the target. It measures the three together, and it can be positive even if all extra records predate all targets (Appendix A). A random-split benchmark also scores S on the responses before $T$; Section 6.1 reports that total next to the paired difference.

#### Negative control and invariants.

For targets before $T$, both fits may contain records later than the target, so Section 6.4 compares the gap before and after $T$. Checks written independently of the generators confirm that the test file is byte-identical to the original, that learner folds match, that G holds no training interaction at or after $T$, and that the scored keys agree across arms; PG shares learners across fitting and testing by design, using eligible prefixes only (Appendix A).

## 4 Analysis plan

The first version of this paper [51] measured S $-$ G on eight benchmarks and, from those results, stated six hypotheses, H1–H6, for new models, benchmarks and cut-offs. Public addenda fixed their rosters, statistics and decision rules before the registered reading of this version’s outputs, and code committed in advance computes every verdict [50, 49]. The rules protect the decisions against choices made after this version’s scores were read; the hypotheses themselves build on the results of the first version. Under the planned rules all six hypotheses hold. Each verdict carries an evidence label: mixed for H1 and H3 and exploratory (limited evidence of prospective testing) for the others; some components of H1 and H3–H6 were read before their rules were fixed. Table 48 adds stricter versions; at least one of them does not hold for H1, H4 and H5. Everything outside H1–H6 is exploratory, and analyses added after the verdicts were read are marked post hoc. The title was chosen by a rule fixed before the registered reading. Appendices K, L and M give the verdicts and every change, the hypotheses verbatim, the timeline and the access audit.

#### Statistics.

Comparisons use common folds and full-precision endpoints of 95% percentile intervals; an end exactly at zero does not pass. The headline medians use fold-paired intervals, in which every arm and model shares each draw of test learners and of fold indices. These intervals resample test learners and fold indices of fitted models that share training data, so they describe this learner split and training population. The first-week screen counts a benchmark when the six-model median is at least +1 point with a positive lower limit in three interval versions: the original analysis, the same analysis with one S fit shared by all cut-off windows, and the fold-paired version. The six decisions share data and use different rules, so each is read on its own, without a joint error rate (Appendix B).

## 5 Experimental setup

#### Benchmarks.

The five main benchmarks of the first version are ASSISTments 2009 and 2017 [7, 33], Algebra 2005–2006 [42], NeurIPS 2020 tasks 3–4 [45] and EdNet [5]; it added ASSISTments 2012 [7], Bridge to Algebra 2006–2007 [42] and XES3G5M [24] for rankings. Junyi 2015 [2] and Slepemapy [31] are new here. We use pyKT files, including XES3G5M’s supplied conversion. ASSISTments 2009 lacks timestamps, so we match each raw order_id to recover the event order only. We grade each clock from the released data (post hoc, Appendix I.1): those of Algebra 2005, Bridge to Algebra 2006, NeurIPS tasks 3–4 and XES3G5M support both an order across learners and day units, and the others, including that of ASSISTments 2017, are ungraded or give an order only. Table 5 lists cut-offs and target counts.

#### Models.

We run local question-level implementations built on pyKT classes. DKT [35] and SAKT [30] use concepts only. AKT [10], simpleKT [23], sparseKT [12], DTransformer [48] and base qDKT [41] use items. Our qdktb backs off to concepts for unseen items. We reimplement Best-LR+ and a CoKT-style retrieval model and add a population-statistics probe. Medians are taken over six headline models: DKT, SAKT, AKT, simpleKT, sparseKT and DTransformer. Counts of order changes add Best-LR+ and base qDKT, eight published implementations in all (Appendix A).

#### Training and reference check.

Each sequence model keeps one configuration in every arm and stops after five epochs without a better validation AUC (pyKT’s scripts use ten). Selecting AKT and simpleKT separately in each arm leaves both gaps positive on all five benchmarks tested; the other headline models keep one configuration (post hoc, Appendix J.7). We also compare S on all test responses with published question-level values. Every one of the 17 model–benchmark pairs with a comparable reference is within 1.5 AUC points of it. The check covers the level of the S scores on the four benchmarks with a comparable reference, which ASSISTments 2017 and XES3G5M do not have (Table 7). Appendix G gives settings, code and hardware.

## 6 Results

All gaps are differences in AUC points (AUC $\times 100$) on identical responses at or after $T$.

### 6.1 How large is the gap?

S scores higher than G in all 106 model–benchmark pairs. The six-model median ranges from $+0.45$ to $+13.89$ points, and its 95% interval lies above zero on each of the 10 benchmarks (Table 2). It is below one point on Junyi 2015, Slepemapy and Algebra 2005, +1.30 on EdNet, between three and five points on five benchmarks, and +13.89 on XES3G5M. The post-cut-off period lasts 3–15 months. Log loss, Brier score and accuracy favor the same policy as AUC in all 106 planned S and G comparisons; calibration error favors the other policy in 13 (post hoc, Appendix J.6).

Table 2: Gaps in AUC points on the same later responses ( $q=0.7$), largest first. Unseen items: share of scored responses whose item does not occur in G’s training rows. S $-$ G: median of the six headline models with its 95% fold-paired interval (Section 4), range over the six, and median without DTransformer. S $-$ PG: median of the six, where all have PG fits. By exposure: median (range) of S $-$ G on items seen in G’s training rows and on new items with a seen concept, on the four benchmarks split this way; Table 38 adds new items with a new concept. Seeds: 0 for S $-$ PG; elsewhere 0–2 for AKT, simpleKT and sparseKT (0 on Junyi 2015 and Slepemapy) and 0 for the other three. The first S $-$ G column is registered; the last four columns are post hoc. A dagger marks a clock graded for order and days. AS: ASSISTments; NIPS34: NeurIPS 2020 tasks 3–4. Tables 12 and 13 give every model under S, G and PG.

|  | Unseen | S $-$ G, all later responses |  |  | S $-$ PG | S $-$ G by exposure of the item |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Benchmark | items | median of six | range | without DTrans. | median | seen | new, concept seen |
| XES3G5M<sup>*†*</sup> | 78% | 13.89 [13.51, 14.16] | 9.41–14.23 | 14.04 | 13.83 | 4.53 (3.55–5.47) | 13.64 (10.08–14.39) |
| AS2017 | 9% | 4.20 [3.68, 4.55] | 2.13–4.26 | 4.22 | 3.64 | 3.36 (1.51–3.61) | 10.73 (3.92–11.75) |
| NIPS34<sup>*†*</sup> | 25% | 3.61 [3.23, 4.09] | 2.95–4.58 | 3.65 | 3.53 | 1.80 (1.47–2.05) | 5.84 (3.53–6.91) |
| Bridge06<sup>*†*</sup> | 30% | 3.28 [2.67, 3.76] | 2.67–3.49 | 3.27 | 3.11 | 2.38 (1.98–2.99) | 4.96 (4.08–5.34) |
| AS2009 | 4% | 3.07 [2.67, 3.68] | 2.40–5.11 | 3.46 | 2.57 | – | – |
| AS2012 | 15% | 3.07 [2.88, 3.27] | 2.59–3.37 | 2.95 | 2.62 | – | – |
| EdNet | 3% | 1.30 [0.92, 1.58] | 0.28–1.63 | 1.31 | 0.60 | – | – |
| Algebra05<sup>*†*</sup> | 23% | 0.63 [0.47, 0.80] | 0.50–0.97 | 0.61 | 0.50 | – | – |
| Slepemapy | 0% | 0.57 [0.51, 0.62] | 0.50–0.76 | 0.58 | – | – | – |
| Junyi15 | 1% | 0.45 [0.41, 0.52] | 0.36–0.61 | 0.47 | – | – | – |

ASSISTments 2017, the benchmark that the registered rules name for the headline numbers, has a median of $+4.20\,[+3.68,+4.55]$. Its responses come from four schools, and leaving out any one of them keeps the median between 3.60 and 4.71 points (post hoc, Table 34). Without DTransformer, whose training loss counts padded positions (Section 8), the medians change by less than 0.4 points and keep a positive lower bound on 10/10 benchmarks (post hoc).

A model built at $T$ could also use the test learners’ own records before $T$. Adding them to G does not remove the gap: the median S $-$ PG is 0.50 to 13.83 points, with a positive lower bound on each of the eight benchmarks where all six models have PG fits (post hoc; the registered value for ASSISTments 2017 is +3.64 [+3.15, +4.01]). H1 and H2 test S $-$ PG for five added models and S $-$ G on two added benchmarks. Both hold under the planned rules, and H2 alone under the stricter ones (Appendix C.1).

A random-split benchmark scores S on every test response, not only on the later ones. Against G, that total difference has a positive lower bound on 9/10 benchmarks. The exception is Junyi 2015 ( $-0.85\,[-1.17,-0.49]$), where S itself scores lower on all responses than on the later ones. Against PG the lower bound is positive on 7 of the 8 benchmarks that can be evaluated; the EdNet interval includes zero (+1.26 [ $-$ 0.22, +3.38]; post hoc, Appendix J.8).

### 6.2 Is the gap there in the first week after the cut-off?

G is fitted once and the later period lasts months, so a gap over the whole period could come from a model that has grown old. The first-week analysis removes most of that time. The registered screen (Section 4) finds a median of at least one point on 5/8 benchmarks with an eligible week. The count is 4/8 when every eligible NeurIPS window is used instead of those before the school closures, and 3/8 for $q=0.7$ alone (post hoc counts, Appendix J.1). On ASSISTments 2017 the first-week median is $+1.96\,[+1.46,+2.39]$ with paired folds. H5 requires a positive pooled first-week gap there for each of eleven models; it holds under the planned rule and not under two stricter versions (Appendix C.5).

Table 3: The gap over time, the volume control and the order of models, by benchmark ( $q=0.7$, rows as in Table 2). S $-$ G: median of the six headline models at seed 0; familiar items occur at least ten times in G’s training rows, unseen items never. R $-$ G larger: models for which R $-$ G exceeds S $-$ R. Pairs: pairs of the eight published implementations that change order between S and PG with both 95% intervals excluding zero, among all 28 and among the 15 headline pairs; the third count keeps those of the first that remain with averaged seeds. $\tau_{b}$: Kendall’s agreement between the two orders. The signs behind the R $-$ G column are registered (H3); everything else is post hoc. A dash marks a value that is missing or rests on too few responses.

|  | S $-$ G, first week |  | S $-$ G, after 30 days |  | R $-$ G | Pairs that change order |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Benchmark | all items | familiar | familiar | unseen | larger | of 28 | of 15 | seeds averaged | $\tau_{b}$ |
| XES3G5M | 0.52 | 0.30 | 8.18 | 15.70 | 11/11 | 11 | 3 | 11 | 0.21 |
| AS2017 | 2.70 | 2.45 | 3.42 | 10.51 | 11/11 | 0 | 0 | 0 | 0.86 |
| NIPS34 | 0.84 | 0.68 | 1.82 | 10.25 | 11/11 | 6 | 2 | 4 | 0.43 |
| Bridge06 | 1.80 | 0.36 | 1.19 | 5.04 | 11/11 | 1 | 1 | 0 | 0.64 |
| AS2009 | – | – | – | – | 6/11 | 1 | 1 | 0 | 0.57 |
| AS2012 | 2.49 | 1.49 | 1.78 | 6.90 | 11/11 | 2 | 1 | 2 | 0.79 |
| EdNet | – | – | 0.88 | – | 6/11 | 0 | 0 | 0 | 0.93 |
| Algebra05 | 0.68 | 0.90 | 0.65 | 0.27 | 2/11 | 0 | 0 | 0 | 1.00 |
| Slepemapy | 0.49 | 0.49 | 0.61 | – | 1/9 | – | – | – | – |
| Junyi15 | 0.26 | 0.26 | 0.38 | 6.86 | 9/9 | – | – | – | – |

At $q=0.7$ and seed 0, where both periods use the same fits, the benchmarks differ in when the gap appears (Figure 1b, Table 3; post hoc). On the two ASSISTments sets with a clock, the first-week gap is already more than half as large as the full-period gap: 2.70 against 4.18 points in 2017 and 2.49 against 2.88 in 2012. On NeurIPS tasks 3–4 and XES3G5M the gap is small in the first week, 0.84 and 0.52 points, and reaches 3.77 and 13.88 over the full period. That XES3G5M week is the lowest of five: at the other cut-offs the first-week median is 2.08 to 7.43 points. A bound on the full-period minus the first-week gap is positive on 4 benchmarks and includes zero on 4 (Appendix J.2).

An old model and unseen items can be set aside together by scoring, in the first week, only familiar items, which occur at least ten times in G’s training rows. The median gap is still positive on all eight benchmarks, +0.26 to +2.45 points at $q=0.7$, and 40 of 48 model intervals (all archived seeds) lie above zero; seven of the other eight are on XES3G5M and Bridge to Algebra 2006 (post hoc, Appendix J.3). It reaches one point on two of them, ASSISTments 2012 and 2017. Part of the gap is thus usually there at once, and on well-known items.

### 6.3 Is the gap confined to items the cut-off arm never saw?

On the four benchmarks where we split targets by exposure, items that do not occur in G’s training rows carry the largest gaps, and a gap remains on the others. The median S $-$ G on new items with a seen concept is 13.64 points on XES3G5M, 10.73 on ASSISTments 2017, 5.84 on NeurIPS tasks 3–4 and 4.96 on Bridge to Algebra 2006. On seen items it is 4.53, 3.36, 1.80 and 2.38 points, and 24 of 24 model intervals lie above zero (post hoc, Table 2 and Appendix I.6).

Figure 2: Unseen items usually carry the larger gap, and the evaluation policy can change the order of models ( $q=0.7$, post hoc). (a) S $-$ G on unseen and on familiar items more than 30 days after the cut-off: median and range of the six headline models at seed 0. Grey: the full-period median of Table 2. The percentages give the share of scored responses on unseen items. ASSISTments 2009 has no clock; cells with too few responses are left out. (b) AUC ( $\times 100$) of the eight published implementations on XES3G5M under S and PG, in order (seed 0). The 11 crossings are the 11 pairs of Table 3; black: DKT and SAKT. *(image not included; see the original paper)*

On NeurIPS tasks 3–4, pairs of responses that involve an unseen target contribute most of the gap for all eight published implementations (exploratory, supplementary Table S4). H4 asks whether a gap remains on familiar items for each of the eleven models. The gaps are +1.53 to +6.67 points on ASSISTments 2017 and +0.84 to +2.00 on NeurIPS tasks 3–4, so H4 holds. A stricter version removes two CoKT-style cells that the rule requires: every cell it keeps passes, but without those two H4 does not hold (Appendix C.4).

The share of unseen items does not by itself set the size of the gap (Figure 2a). XES3G5M has the most unseen items, 78% of the scored responses, and the largest gap. ASSISTments 2017 has only 9%, but its seen items already carry 3.36 points. Algebra 2005 has 23% and a gap of +0.63; there unseen items carry no larger gap than familiar ones (medians 0.27 and 0.65 points after 30 days). On the other six benchmarks with enough late responses the unseen median is larger (post hoc, Table 3).

### 6.4 Is the gap only a loss of training data?

G also has fewer training rows than S, and a smaller training set alone could lower AUC on seen and unseen items alike. The arm R draws whole full-period rows until it has about as many positions as G, so S $-$ R measures the loss of volume and R $-$ G the step from sampled rows to rows cut at $T$. R also changes learners, items, histories and validation records, and it contains items first used after $T$, so R $-$ G includes part of the unseen-item effect.

R $-$ G exceeds S $-$ R for every model on six benchmarks (Table 3): ASSISTments 2012 and 2017, Bridge to Algebra 2006, NeurIPS tasks 3–4, XES3G5M and Junyi 2015. The result is mixed on ASSISTments 2009 and EdNet (6 of 11 models each). On Algebra 2005 and Slepemapy the loss of volume is the larger part for most models (R $-$ G is larger for 2 of 11 and 1 of 9). Unseen items are not needed for the pattern: on Junyi 2015, where they are 1% of the responses, R $-$ G is larger for 9 of 9 models. The total is 79 of 106 pairs, so H3, which asks for more than half, holds. One draw of R can change the sign of a single pair, and pairs on one benchmark share data (Appendix C.3).

The negative control also points beyond volume. For targets before $T$, where both fits may contain later records, the S $-$ G gap is smaller: intervals that keep the fits fixed show a larger gap after $T$ than before it in 95 of 106 cells, a smaller one in 0 and neither in 11 (post hoc, Appendix I.3).

### 6.5 Does the gap change which model one would choose?

A uniform shift would leave rankings intact. Everything in this section except H6 is post hoc. Table 3 counts, among the eight published implementations, the pairs that change order between S and PG with both intervals excluding zero. Of 224 pairs on eight benchmarks 21 do: 11 on XES3G5M, 6 on NeurIPS tasks 3–4, four on three other benchmarks, and none on ASSISTments 2017, EdNet or Algebra 2005. With averaged seeds 17 of them remain. Without DTransformer (Section 8) the count is 14 of 168. Kendall’s $\tau_{b}$ is lowest on the same two benchmarks (0.21 and 0.43).

The model with the highest point estimate changes as well. Without DTransformer it differs between S and PG on four benchmarks, and on three of them the two models involved reverse under the same rule: simpleKT and Best-LR+ on XES3G5M, AKT and Best-LR+ on NeurIPS tasks 3–4, and AKT and simpleKT on ASSISTments 2012. All three pairs also change order with averaged seeds. Of these seven models, Best-LR+, a logistic regression and the only one tuned within each arm, leads on six of the eight benchmarks under PG and on three under S (Table 37).

XES3G5M shows how far the order can move (Figure 2b). Best-LR+ rises from fifth place to first. Base qDKT, within 0.05 points of the best model under S, comes last: it has no back-off for new items and scores at chance on them under G (49.94 on new items with a seen concept). DKT leads SAKT by 2.79 [2.65, 2.93] points under S and trails it by 1.63 [1.39, 1.90] under PG; averaged over three seeds the margins are 2.75 and 1.52. No other reversal between headline models starts from a margin above 0.46 points under S, and 4 of the other 7 involve DTransformer.

SAKT leads DKT under G as well (67.75 against 66.22), and there the two can be compared by exposure (seed 0, Table 39). On seen items DKT leads in all five folds, 75.07 to 71.41 (79.71 to 76.87 under S). On new items with a seen concept the two are close, 67.83 to 67.55, with SAKT ahead in two folds. On items whose concept is also new (15% of responses) SAKT leads, 63.03 to 52.21.

The registered test, H6, compares Best-LR+ with two qDKT variants on NeurIPS tasks 3–4. Best-LR+ trails both under S and leads both under PG, so H6 holds, and CPU refits reproduce both reversals (post hoc, Table 18). Both margins are already positive under G, so the test learners’ own prefixes do not reverse them. The case depends on rarely seen items: neither reversal remains when every item occurs at least 10 times in both arms’ training rows. When learners and answer classes are resampled together, the reversal against qdktb remains, and at seed 0 the S interval of the one against base qDKT includes zero (post hoc, Appendix C.6).

These counts describe fixed fits on one split, and the pairs share models. Choosing a model for later use is a separate question: in a test with DKT and AKT on two benchmarks, both policies choose AKT, so this test does not separate them (Appendix D.4).

## 7 Discussion

The five answers form one argument. Full-period training scores higher on every benchmark. The advantage reaches one point in the first week on five of eight benchmarks (four with every NeurIPS window, three at $q=0.7$ alone). It is usually larger on items the cut-off arm never saw and remains on seen ones, and on six of ten benchmarks the cut costs every model more than the loss of training volume does. On XES3G5M, where the gap is largest, it changes the order of many models.

#### Would updating the model close the gap?

In part. On ASSISTments 2017 and NeurIPS tasks 3–4, fitting G again at the next cut-off raises AUC in the week after it, with a positive lower bound, in 54 of 54 eligible model–week comparisons of nine sequence models (50 if the CoKT-style fits flagged by the timing check count as missing). For the six headline models one update removes 47 to 70% of that week’s gap and leaves 0.85 to 2.82 points (point estimates; all post hoc, Table 41). Updating also adds rows, so the gain is that of newer and more data together.

#### Does the gap grow with time on familiar items?

On two benchmarks it does for every model. From the first week to the period after 30 days, the six-model median rises from 0.68 to 1.82 points on NeurIPS tasks 3–4 and from 0.30 to 8.18 on XES3G5M; on the other benchmarks it changes by less than one point (post hoc, Tables 3 and 45). This comparison scores different responses in different weeks, so an older model and a change in content, school term or learners can all contribute. On XES3G5M as few as 9,390 responses per fold after 30 days are on familiar items (221,694 on unseen ones), and the NeurIPS weeks include the school closures from 20 March 2020.

#### How does the gap compare with differences between models?

On the five main benchmarks of the first version, the gap of each of its four sequence models exceeds the random-split margin between the two best of them on every benchmark. Among the six headline models there is one exception: SAKT’s gap on EdNet, 0.28 points, is below the 0.32-point margin between simpleKT and AKT, the two best there at seed 0. Smaller margins should be checked under both policies.

**What to report when evaluating KT models 1. On identical later responses, report S, G and PG AUC, their paired differences and the learner folds. 2. Give first-week and full-period gaps at the same cut-offs before pooling, and the refit schedule. 3. Report AUC on seen and unseen items and the share of targets without training exposure. 4. Compare model pairs under both policies. For rankings, also vary seeds, selection and clusters. 5. Audit each method’s inputs at prediction time (Appendix E).**

## 8 Scope

The comparison is retrospective: cut-offs are quantiles of recorded times, and histories are scored as recorded on the released clock. Live use adds verified feedback times, feature availability and an update policy. We evaluate single updates; a periodically refitted arm and cut-offs fixed in advance are the next steps. ASSISTments 2009 supplies an order only, and the later NeurIPS windows overlap the school closures. The published models date from 2015 to 2023; CaRe-KT [27], for which we had no public code, is outside the comparison.

#### Two implementations differ from their design.

In DTransformer, padded positions enter an auxiliary training loss, and Python-level augmentation is unseeded. The local CoKT-style model retrieves only candidates that precede the query, with cosine weights computed on the entire training index, so a later record can change an earlier retrieval; the timing check flags all 60 fits that it covers. The registered decisions keep both models, Tables 2 and 48 also give results without them, and no conclusion concerns either model on its own (Appendices K and J.5).

#### Broader impacts.

A cut-off arm can lead developers to refit models more often and to rely less on differences smaller than the protocol effect; a possible harm is reading one retrospective number as a guarantee for live use or for every school.

## 9 Reproduction materials

The supplement (<https://github.com/USERZEROA/kt-global-timeline>) opens with a one-page guide that builds S, G and PG for a pyKT dataset and computes the gaps of this paper from the prediction files of any model. Rerun from the raw ASSISTments 2017 file, the guide’s example reproduced the archived gaps of the probe in 24 minutes on CPUs (post hoc). The supplement also contains the generators of the arms of Table 1, the cut-offs and the school-grouped split (Appendix F), code that recovers the event order of ASSISTments 2009, the invariant checks, the training wrappers and the registered analysis code, which replays the decisions, the title rule and the tables from saved aggregates. Appendices I.9 and J.9 follow one DKT fold to paired scores and repeat the DKT comparison on ASSISTments 2017 with fresh CPU fits (post hoc). Each benchmark comes from its provider via pyKT’s scripts; data, keyed predictions, logs and restricted fields stay outside the release.

## 10 Conclusion

On the same later responses, KT models fitted on the full period score higher than models fitted before a cut-off on all ten benchmarks, by a six-model median of $+0.45$ to $+13.89$ points. A random learner split answers how well a model predicts new learners from the same period; a cut-off arm adds how well it predicts what comes later. Unseen items, later weeks and lost training volume each carry part of this gap, in shares that vary by benchmark, so correcting for one does not replace the second measurement. We recommend reporting a cut-off arm, with its first-week and seen-item results, next to the random split.

Sections and tables numbered S are in the supplementary record, a separate file of the supplement.

## Appendix A Protocol details

#### Where each claim is supported.

Table 4 links each claim of the main text to its evidence, its status and the folder of the supplement that recomputes it from archived values.

Table 4: Claims of the main text, their evidence, status and supplement folder. Registered: the statistic and rule were fixed before the registered reading (Section 4). Post hoc: the summary or check was added after it.

| Claim | Section | Evidence | Status | Folder |
| --- | --- | --- | --- | --- |
| The median S $-$ G is positive on all ten benchmarks | 6.1 | Tables 2, 12, 13 | registered | replay, clock |
| The gap remains when the test learners’ own past is added (PG) | 6.1 | Tables 2, 12; Appendix J.8 | ASSISTments 2017 registered, others post hoc | allpost |
| The all-response total has a positive lower bound on 9/10 benchmarks against G and 7/8 against PG | 6.1 | Appendix J.8 | post hoc | allpost |
| The first-week median reaches one point on five of eight benchmarks (four with every NeurIPS window, three at $q=0.7$ alone) | 6.2 | Table 43; Appendix J.1 | registered; other window choices post hoc | clock, ballot |
| On some benchmarks most of the gap appears after the first week | 6.2 | Table 44; Appendix J.2 | post hoc | cutoff, summaries |
| In the first week and on familiar items the gap is positive, and one point on two benchmarks | 6.2 | Table 44 | post hoc | horizon, summaries |
| Unseen items usually carry the larger gap, and a gap remains on seen ones | 6.3 | Tables 38, 40, 16, S4 | strata and H4 registered, medians post hoc | coldstart, summaries |
| On six benchmarks the cut costs more than the lost volume for every model | 6.4 | Table 15; Appendix J.4 | H3 registered, counts by benchmark post hoc | aggregate, rowshare |
| The gap is larger after $T$ than before it | 6.4 | Appendix I.3 | post hoc | control |
| 21 of 224 model pairs change order, 11 of them on XES3G5M; 17 remain with averaged seeds | 6.5 | Table 3, Figure 2(b); Appendices I.5, J.7 | post hoc | rank, rerank |
| On three benchmarks the models with the highest point estimates under S and under PG change order, with both intervals excluding zero | 6.5 | Table 37 | post hoc | rank, summaries |
| DKT and SAKT change order on XES3G5M, but not on items that G has seen | 6.5 | Table 39 | post hoc | rank, coldstart |
| Best-LR+ changes order with two qDKT variants on NeurIPS tasks 3–4 | 6.5 | Tables 18, S11; Appendix J.10 | H6 registered, checks post hoc | rank, nips, classpair |
| One update removes part of the gap | 7 | Table 41; Appendix I.7 | post hoc | horizon, summaries |
| On two benchmarks the gap on familiar items grows with time | 7 | Table 45 | post hoc | horizon, summaries |
| All six hypotheses hold under the planned rules; at least one stricter version does not hold for H1, H4 and H5 | 4 | Tables 48, 51 | registered | aggregate |

#### Assumptions and scope of the evaluative claim.

*Assumptions.* (i) G and PG are fitted once on data before the cut-off and are not updated after it. The cut-off $T$ is a quantile of the full-period training and validation times, that is, a retrospective date, and the first-week window is the seven days after this data cut-off. (ii) All models use pyKT’s preprocessing and question-level files, and each sequence model keeps one configuration across arms. (iii) Unseen items are handled as in each model’s implementation; for base qDKT we also run a knowledge-component back-off (qdktb), and DKT and SAKT use knowledge-component identifiers only.

*Scope.* The measurements describe evaluation protocols on public data. They give the AUC a model reaches on a benchmark’s own responses after a cut-off, as recorded on the released clock, not the accuracy of a particular tutoring system; a reading about a model that could have been built at $T$ is made only where the clock checks of Addendum v2.2 pass (rule 14); the events are therefore described as recorded on the released clock, and no deployment reading is made (Table S4). The time cut-off and the school-grouped split are analysed separately. Reported AUCs are computed on responses after the cut-off; the reference check (Section 5) and the separate full-split comparison also include earlier test responses.

Table 5: Benchmarks, cut-offs ( $q=0.7$) and the number of scored test interactions after $T$. The first position of each 200-interaction row is input only and is not scored (ASSISTments 2017: 51,903 interactions after $T$, of which 51,668 are scored). Unseen items: share of scored interactions whose item does not occur in the G training rows of the same fold. ASSISTments 2009 uses an event order instead of a clock. The first eight rows are from the v1 freeze. The post-cut-off period lasts 3–15 months.

| Dataset | Time source | $T$ | Scored after $T$ | Unseen items |
| --- | --- | --- | --- | --- |
| ASSISTments 2017 | timestamps | 2006-01-12 | 51,668 | 9% |
| NeurIPS 2020 tasks 3–4 | timestamps | 2020-01-31 | 81,077 | 25% |
| ASSISTments 2009 | event order | – | 16,447 | 4% |
| EdNet | timestamps | 2019-07-03 | 35,865 | 3% |
| Algebra 2005 | timestamps | 2006-03-21 | 30,348 | 23% |
| ASSISTments 2012 | timestamps | 2013-03-22 | 163,867 | 15% |
| Bridge to Algebra 2006 | timestamps | 2007-02-22 | 102,204 | 30% |
| XES3G5M | timestamps | 2021-02-09 | 329,164 | 78% |
| Junyi 2015 | timestamps | 2014-10-22 | 1,522,769 | 1% |
| Slepemapy | timestamps | 2015-02-22 | 604,219 | 0% |

#### Timestamps.

On NeurIPS tasks 3–4 and XES3G5M, about half of the positions share their timestamp with the previous position (48% and 51%); this is a property of pyKT’s question-level files and is the same in every arm.

#### Models.

The eighth published model is Best-LR+ [39], here a local re-implementation: a logistic regression over question and knowledge-component indicators, time-window counts, smoothed mean correctness, n-grams of the last ten responses, R-PFA and PPE features. A CoKT-style re-implementation of peer retrieval [25] represents methods that use other learners’ data at prediction time; its retrieval, batch size and peer refresh differ from the original, every retrieved peer is checked to be another learner, a training row and strictly earlier in time, and it is reported apart from the published models. The local model projects inverse-frequency-weighted bags of question, concept and outcome tokens from at most 50 past positions into 128 dimensions. It ranks histories by cosine similarity. The weights use the whole training index (Section 8). The probe is a population-statistics baseline: a gradient-boosted tree [3] over shrunk estimates of how other training learners performed on the current question after the same recent (question, response) steps, together with item difficulty and features of the learner’s own history, with two ablations (population tables plus item difficulty; item difficulty only). Its population tables are built only from the training rows of the respective arm, out-of-fold for the rows that fit the booster.

#### Arms in full.

The length-permutation arm LP uses the first $k$ positions of each training learner’s own sequence over all calendar time, with $k$ drawn (seed 17) from G’s kept lengths of learners in the same length stratum and capped at the learner’s length; because of the cap, LP has 59% of G’s training positions on EdNet, 86% on ASSISTments 2009 and 90–100% on the other benchmarks, and only the LP arm of XES3G5M meets the balance tolerance of Addendum v2.2 (section 10.2). The P arm keeps the first 70% of each learner’s sequence, so its kept lengths differ from G’s within every length stratum by construction, and no rule-10 comparison is made with it. Table 8 gives the training and validation positions of R and G per fold.

#### Invariant checks in full.

The checks of Section 3 confirm that the test file is byte-identical to the original, that learner folds match, that G holds no training interaction at or after $T$ (each row stops before its first missing time or $t\geq T$; non-finite times are not tested), and that the scored keys agree across arms; R’s count tolerance is checked where applicable. PG deliberately shares learners across fitting and testing, using eligible prefixes only. The checker distinguishes failure from inapplicability. It was run on 91 arm directories for the first version, and on the 86 arm directories added for the extension. An independent post hoc multiset check also tests omissions and duplicates in PG (Table S13).

#### Construction of G and the restored prefixes.

G drops rows left with fewer than three interactions before $T$; X3 restores the prefixes with exactly two (Appendix D.3).

#### Exposure.

For the scored responses after $T$, Table 6 gives where the records that S adds to G’s fitting and validation data lie (rule 17 of Addendum v2.2, a description of exposure; the registered sentence is in Table S4).

Table 6: Shares of the fitting and validation positions that S adds to G, by time relative to $T$ and to the scored target.

| Benchmark | before $T$ | between $T$ and target | at the target’s time | after the target |
| --- | --- | --- | --- | --- |
| ASSISTments 2017 | 0.000 | 0.477 | 0.000 | 0.523 |
| NeurIPS 2020 tasks 3–4 | 0.000 | 0.500 | 0.000 | 0.500 |
| EdNet | 0.000 | 0.538 | 0.000 | 0.462 |
| Algebra 2005 | 0.000 | 0.499 | 0.000 | 0.501 |
| Bridge to Algebra 2006 | 0.000 | 0.495 | 0.000 | 0.505 |
| ASSISTments 2012 | 0.000 | 0.502 | 0.000 | 0.498 |
| XES3G5M | 0.000 | 0.505 | 0.000 | 0.494 |
| Junyi 2015 | 0.000 | 0.497 | 0.000 | 0.503 |
| Slepemapy | 0.000 | 0.505 | 0.000 | 0.495 |

#### Fidelity references.

The comparable references of each model are listed in Addendum v2.2 (section 14); X5 (Appendix D.5) checks the first-concept pipeline on Algebra 2005, and the selected sparseKT configuration of X8 (Appendix D.8) is shown next to the fidelity mark of sparseKT when rule 8 marks it. The adapted Algebra 2005 comparison with expanded concepts and fused scores meets the registered equivalence bound for DKT only (Appendix D.5). Rule 8 gives, for each model and benchmark with a comparable reference, the marks in Table 7; every difference is within 1.5 AUC points (the registered sentence is in Table S4).

Table 7: Fidelity references of rule 8: mean seed-0 all-event S AUC minus the comparable published value, in AUC points; every row is within 1.5 points. The simpleKT paper’s DKT, SAKT and AKT rows equal pyKT Table 8. sparseKT has two references: arXiv 2407.17097v1, Table 1, sparseKT-topK (soft-topK 0.7994; length 200, pyKT preprocessing), and the SIGIR 2023 version of record (DOI 10.1145/3539618.3592073), whose Table 1 gives 0.8043 (topK) and 0.8033 (soft) and which is the second sparseKT reference of Addendum v2.2, section 14 (dated correction of 2026-12-13).

| Model | Benchmark | Reference | Local $-$ reference |
| --- | --- | --- | --- |
| AKT | Algebra 2005 | pyKT, Table 8, question level (All-in-One) | +0.59 |
| DKT | Algebra 2005 | pyKT, Table 8, question level (All-in-One) | +0.45 |
| SAKT | Algebra 2005 | pyKT, Table 8, question level (All-in-One) | −1.25 |
| simpleKT | Algebra 2005 | simpleKT paper, Table 2, pyKT protocol, length 200 | +1.10 |
| AKT | ASSISTments 2009 | pyKT, Table 8, question level (All-in-One) | −0.02 |
| DKT | ASSISTments 2009 | pyKT, Table 8, question level (All-in-One) | +0.25 |
| SAKT | ASSISTments 2009 | pyKT, Table 8, question level (All-in-One) | +0.98 |
| simpleKT | ASSISTments 2009 | simpleKT paper, Table 2, pyKT protocol, length 200 | +1.23 |
| AKT | Bridge to Algebra 2006 | pyKT, Table 8, question level (All-in-One) | −1.26 |
| DKT | Bridge to Algebra 2006 | pyKT, Table 8, question level (All-in-One) | −0.32 |
| SAKT | Bridge to Algebra 2006 | pyKT, Table 8, question level (All-in-One) | −0.91 |
| simpleKT | Bridge to Algebra 2006 | simpleKT paper, Table 2, pyKT protocol, length 200 | −0.38 |
| AKT | NeurIPS 2020 tasks 3–4 | pyKT, Table 8, question level (All-in-One) | −0.34 |
| DKT | NeurIPS 2020 tasks 3–4 | pyKT, Table 8, question level (All-in-One) | −0.10 |
| SAKT | NeurIPS 2020 tasks 3–4 | pyKT, Table 8, question level (All-in-One) | −0.42 |
| simpleKT | NeurIPS 2020 tasks 3–4 | simpleKT paper, Table 2, pyKT protocol, length 200 | −0.32 |
| sparseKT | NeurIPS 2020 tasks 3–4 | arXiv 2407.17097v1, Table 1 | −0.53 |
| sparseKT | NeurIPS 2020 tasks 3–4 | SIGIR 2023, Table 1 (topK) | −0.99 |

#### Data sources and terms.

The data are used for non-commercial research and are not redistributed. EdNet is released under CC BY-NC 4.0 and the NeurIPS 2020 Education Challenge data under CC BY-NC-ND 4.0; XES3G5M is distributed by its authors under the MIT license of its repository; Junyi 2015 is provided for non-commercial use with a requested citation [2]; the KDD Cup 2010 sets are distributed through PSLC DataShop, which asks for a citation [42]; the ASSISTments data pages ask for the citations they name [7], and the 2017 competition data are free to use under its terms of use [33]; Slepemapy is described in its data-set paper [31], and its download page states no license. pyKT is released under the MIT license; the study used version 0.0.38 at commit ccbaf37 with four one-line changes, which the supplement lists. In a post hoc check, the preparation commands in the supplement rebuilt the question-level files of all ten benchmarks from the providers’ releases, with the digests of the files used in the study.

Table 8: Ratio of R to G in training positions / validation positions per fold at $q=0.7$ (first R draw; Table 10.2 of Addendum v2.2, registration/table_10_2_folds.tsv, which also gives the G counts and the second and third R draws).

| Benchmark | Fold 0 | Fold 1 | Fold 2 | Fold 3 | Fold 4 |
| --- | --- | --- | --- | --- | --- |
| AS2017 | 0.9854 / 1.0618 | 0.9984 / 1.0068 | 1.0128 / 0.9468 | 1.0073 / 0.9758 | 0.9966 / 1.0145 |
| NIPS34 | 0.9899 / 1.0405 | 1.0076 / 0.9702 | 1.0036 / 0.9853 | 0.9974 / 1.0109 | 1.0017 / 0.9935 |
| AS2009 | 1.0054 / 0.979 | 1.0042 / 0.9845 | 0.9816 / 1.0856 | 0.9958 / 1.0166 | 1.0144 / 0.9454 |
| EdNet | 0.9761 / 1.1316 | 1.0093 / 0.973 | 0.9674 / 1.1742 | 1.012 / 0.9546 | 1.0419 / 0.8627 |
| Algebra05 | 1.0153 / 0.9504 | 1.0023 / 0.9935 | 0.9834 / 1.0709 | 0.9968 / 1.0168 | 1.0045 / 0.9811 |
| AS2012 | 1.0033 / 0.9874 | 0.9951 / 1.0195 | 1.0 / 1.0001 | 1.0065 / 0.9739 | 0.9953 / 1.0194 |
| Bridge06 | 0.997 / 1.0132 | 1.0104 / 0.9586 | 1.009 / 0.9675 | 0.9954 / 1.0184 | 0.9893 / 1.0479 |
| XES3G5M | 1.0043 / 0.9831 | 0.9992 / 1.0032 | 0.9957 / 1.0174 | 1.0002 / 0.9991 | 1.0006 / 0.9975 |
| Junyi15 | 0.9968 / 1.013 | 1.002 / 0.9921 | 0.9969 / 1.0128 | 1.0042 / 0.9836 | 1.0001 / 0.9996 |
| Slepemapy | 1.0013 / 0.9953 | 0.9979 / 1.0088 | 1.0009 / 0.9966 | 1.0011 / 0.9956 | 0.999 / 1.0041 |

Table 9: Arms P, V, PG and LP for every benchmark ( $q=0.7$): number of folds / number of prediction files over all models and seeds, counted from the prediction entries of the freeze manifest manifest_v2freeze.json (SHA-256 b0d4d0590e2b, main part). No registered file records a training template. –: no prediction file of this arm in the manifest.

| Benchmark | P | V | PG | LP |
| --- | --- | --- | --- | --- |
| AS2017 | 5 / 80 | 5 / 70 | 5 / 310 | 5 / 50 |
| NIPS34 | 5 / 80 | 5 / 70 | 5 / 310 | 5 / 50 |
| AS2009 | 5 / 80 | 5 / 70 | 5 / 310 | 5 / 50 |
| EdNet | 5 / 80 | 5 / 70 | 5 / 310 | 5 / 50 |
| Algebra05 | 5 / 80 | 5 / 70 | 5 / 310 | 5 / 50 |
| AS2012 | 5 / 70 | 5 / 70 | 5 / 290 | 5 / 50 |
| Bridge06 | 5 / 70 | 5 / 70 | 5 / 290 | 5 / 50 |
| XES3G5M | 5 / 70 | 5 / 70 | 5 / 290 | 5 / 50 |
| Junyi15 | – | – | – | – |
| Slepemapy | – | – | – | – |

Table 10: Clock evidence per benchmark (Addendum v2.2, section 15.2): time field of the release, the event it records, unit, which uses it supports and the grade. File: registration/clock_evidence.tsv. The licences are given in the paragraph on data sources and terms.

| Benchmark | Field | Records | Unit | Supports | Grade |
| --- | --- | --- | --- | --- | --- |
| AS2017 | startTime | start of the problem | seconds, integer epoch field | order: unknown; days: unknown; absolute dates: not verified | not graded (unknown) |
| NIPS34 | DateAnswered | answer | minute | order: supported; days: supported (one-hour steps at daylight-saving changes of the preprocessing zone); absolute dates: not verified | shared offset |
| AS2009 | order_id (asof_time of this study) | order of the logged answers | order only | order: supported (order only); days: no; absolute dates: no | order only |
| EdNet | timestamp (KT1) | moment the question was given | milliseconds | order: unknown; days: unknown; absolute dates: no | not graded (unknown) |
| Algebra05 | First Transaction Time | first transaction on the step | seconds | order: supported; days: supported (one-hour steps at daylight-saving changes of the preprocessing zone); absolute dates: not verified | shared offset |
| AS2012 | start_time | start of the problem | seconds or milliseconds string | order: unknown; days: unknown; absolute dates: not verified | not graded (unknown) |
| Bridge06 | First Transaction Time | first transaction on the step | seconds | order: supported; days: supported (as algebra2005); absolute dates: not verified | shared offset |
| XES3G5M | timestamps | start of the interaction | milliseconds | order: supported; days: supported; absolute dates: not verified | shared offset |
| Junyi15 | time_done | completion of the attempt | microseconds, integer epoch field | order: unknown; days: unknown; absolute dates: not verified | not graded (unknown) |
| Slepemapy | inserted | insertion of the answer | seconds | order: unknown; days: unknown; absolute dates: not verified | not graded (unknown) |

## Appendix B Statistics in full

#### Intervals.

The registered intervals of H1–H3 are those of the two-level bootstrap of the first version ( $B=1{,}000$): it resamples test learners, with the same resample for every arm and model, and, within each arm, training replicates (folds, seeds and amount-matched draws). H4 shares, in each of $B=1{,}000$ draws, the learner resample and one draw of five fold indices between S and G, because the set of familiar targets differs between folds (Addendum v2.2, section 6.2); the interval of Addendum v2, which resamples each arm’s replicates on its own, is reported next to it. H5 uses the seven days after a cut-off only if that window contains at least 2,000 scored responses from at least 50 test learners; the pooled gap is the event-weighted mean over the eligible windows, without R. H6 computes, for each pair of models on their common folds, the paired AUC difference under S and under PG with 95% learner-bootstrap intervals ( $B=2{,}000$, the same resample under both arms and for all models). Fold-paired intervals (section 6.6), which also share one draw of the fold indices among arms and models, accompany H1, H2 and the headline numbers; the headline medians and the title rule use them. As registered sensitivity analyses (secondary analysis 1 and section 6.7 of Addendum v2.2), the H1–H4 gaps are also given with a learner $\times$ item bootstrap; on ASSISTments 2009 and 2017 with a school-cluster bootstrap, and on NeurIPS tasks 3–4 with a class-cluster bootstrap of H4, of the H6 differences and of the segments before and from 20 March 2020, each with $B=2{,}000$. A cluster interval is interpreted only when at least ten clusters contribute to the statistic (30 as a sensitivity); with fewer, as for the four schools of ASSISTments 2017, it is reported with the range over leaving out one cluster at a time and is not interpreted (Table 14). The ranking and horizon intervals of the first version come from a learner bootstrap with $B=500$.

#### Replicates and keys.

On the 8 earlier benchmarks, the 4 original sequence models used indices 0, 1 and 2 for S, G and the first R draw, and only 0 for later R draws. For newer models and contrasts involving PG we used index 0 on both sides. P, V and LP also used that index where available. The same contrasts with every available seed, which include these runs, are reported separately, as are the H6 seed columns. Scored keys are asserted identical across the arms of each model; across models, the five models of the first version score the same number of interactions on every benchmark (51,668 on ASSISTments 2017). Before computing any statistic, each registered run checks the keys and labels of every prediction file it reads against keys generated independently from the test file (Addendum v2.2, sections 1.3 and 9.6). Each of the 36 H2 model–benchmark–arm combinations uses index 0, one fit per fold, so H2 does not measure sensitivity to initialization.

*Available and selected indices per fold at $q=0.7$ (post hoc inventory).*

| Benchmarks | Models | S, G | PG | First R | Later R | P, V, LP |
| --- | --- | --- | --- | --- | --- | --- |
| Earlier | AKT, simpleKT, sparseKT, base qDKT | T | U | T | Z | Z |
| Earlier | DKT, SAKT, DTransformer, qdktb | U | U | U | – | – |
| Earlier | Probe | Z | Z | Z | Z | Z |
| Main | Best-LR+ | Z | Z | Z | – | Z, –, – |
| Other earlier | Best-LR+ | Z | Z | Z | – | – |
| Main | CoKT-style | Z | U | Z | – | – |
| Other earlier | CoKT-style | Z | Z | Z | – | – |
| Extension | H2 roster | Z | – | Z | – | – |
| Extension | CoKT-style, Best-LR+ | – | – | – | – | – |

Earlier includes the main benchmarks and the additional ranking benchmarks of the first version (Table 5). Extension denotes Junyi and Slepemapy. T uses all available indices (0, 1, 2). U has the same indices but uses only 0. Z has and uses only 0. A dash indicates no complete scored set or no planned fit. S paired with PG uses only 0 even for T. Sequence settings are 42, 1 and 2. The probe is fixed and Best-LR+ has no initialization parameter. See seedmap/inventory.tsv for fold and arm records.

#### Equivalence bound.

A sentence of no difference, or of a difference within a bound, needs the whole 95% interval inside $(-m,+m)$, with $m=0.37$ points: the median difference between models in adjacent ranks in pyKT’s question-level table on the four benchmarks it shares with this study. The same reading with $\pm 1$ point is a sensitivity analysis.

## Appendix C Results by hypothesis

### C.1 H1 and H2: full table, clustered intervals and cut-offs

#### Verdicts of H1 and H2.

H1 asks, for each of the five models added in this study (DKT, SAKT, DTransformer, qdktb and the CoKT-style model), whether the S $-$ PG interval lies above zero on at least four of the five main benchmarks. S $-$ PG is +0.24 to +6.74 points, and its interval lies above zero on 4, 4, 4, 4 and 5 of the five. H1 holds as registered with mixed evidence and no missing cell (Table S4 gives the registered verdict sentences). Three stricter versions set a higher bar, which H1 does not meet. On its unread subset the counts, in the order DKT, SAKT, DTransformer, qdktb and CoKT-style, are 1/2, 3/4, 2/3, 3/4, 3/3; SAKT and qdktb, the two models that could reach four, stay below it. With learner-by-item intervals SAKT crosses zero on Algebra 2005 and EdNet, and qdktb on ASSISTments 2009 and EdNet (Table 14). The verified (mismatch-filtered) version retains 20/25 cells and lacks a required model, so that version of H1 does not hold (Appendix K).

H2 requires a positive S $-$ G interval for each of its nine models on Junyi 2015 and Slepemapy, which were absent from the first version. S $-$ G is +0.36 to +1.17 points on Junyi 2015 and +0.45 to +0.76 on Slepemapy (Table 13). H2 holds with exploratory evidence and no missing cell, and all 15 unread cells pass.

For the probe and the four original sequence models, the earlier analysis compared development with and without eligible test-learner prefixes (v1 freeze). The observed PG $-$ G point estimates range between $-0.11{}$ and $+0.91{}$ across the 25 model–benchmark pairs. S $-$ PG is 0.39–6.60 points, and its interval excludes zero in 24 of the 25 pairs, the exception being qDKT on ASSISTments 2009 ( $+1.03{}$ [ $-0.71{}$, $+2.96{}$ ]). Of the 25 gaps of the main table of the first version (Table S5), one has an interval that contains zero and none has an interval on the other side of zero, a missing value or a conflict of direction (rule 7; Table S4). On ASSISTments 2017, whose 341 test learners come from four schools, school intervals are reported and not interpreted.

Moving early stopping to pre-cut-off validation data (arm V) changes AUC by at most 0.57 points across the 25 pairs of the first version, and the interval of S $-$ V includes zero in 23 of them (v1 freeze).

Table 11 repeats the main comparison at cut-offs $q=0.6$ and $0.8$ (v1 freeze). Across the three cut-offs the gap ranges from $-$ 0.6 to 13.8 points, and all but one of the 75 model–benchmark–cut-off gaps are positive. At $q=0.5$ and $0.9$ the range is −0.51 to +18.16, with 49 of 50 gaps positive.

#### Headline readings in full.

The registered renderings of rules 1, 2 and 7 are reproduced verbatim in Table S4. The archived renderer combined the paired ASSISTments estimate with the original first-week range; Table 43 reports each version with its own range. On the four benchmarks whose clocks are graded for order and days, the full-period medians run from +0.63 on Algebra 2005 to +13.89 on XES3G5M. With Best-LR+ added on the benchmarks that include it by design, the ASSISTments 2017 median is +4.18 [+3.61, +4.50], and the observed range across those benchmarks is +0.61 to +13.74 (Table S4). Without DTransformer the ASSISTments 2017 medians are $+4.221\,[3.642,4.597]$ for S $-$ G and $+3.543\,[3.062,3.931]$ for S $-$ PG (post hoc).

Table 11: Gap $S-G$ (AUC $\times 100$) at three cut-offs: the probe with its 95% two-level bootstrap interval, then the range over the sequence models (number of models with complete runs at the freeze in brackets).

| Dataset |  | $q=0.6$ | $q=0.7$ | $q=0.8$ |
| --- | --- | --- | --- | --- |
| AS2017 | Probe | +8.55 [+8.05, +9.10] | +4.62 [+4.13, +5.12] | +2.37 [+1.96, +2.74] |
|  | Sequence models | +7.46 to +13.80 (4) | +4.22 to +7.21 (4) | +2.39 to +4.84 (4) |
| NIPS34 | Probe | +3.96 [+3.59, +4.40] | +2.43 [+2.15, +2.82] | +2.30 [+1.97, +2.69] |
|  | Sequence models | +5.30 to +9.03 (4) | +3.57 to +6.50 (4) | +2.57 to +5.95 (4) |
| AS2009 | Probe | +4.13 [+3.15, +5.10] | +4.75 [+3.65, +5.85] | +6.72 [+5.41, +8.05] |
|  | Sequence models | +3.05 to +4.44 (4) | +1.46 to +3.80 (4) | $-$ 0.63 to +4.12 (4) |
| EdNet | Probe | +2.79 [+2.25, +3.39] | +3.21 [+2.53, +4.46] | +3.98 [+2.77, +6.65] |
|  | Sequence models | +1.66 to +2.22 (4) | +1.31 to +2.00 (4) | +1.02 to +1.36 (4) |
| Algebra05 | Probe | +0.71 [+0.57, +0.86] | +0.52 [+0.35, +0.69] | +0.25 [+0.09, +0.38] |
|  | Sequence models | +0.86 to +1.57 (4) | +0.60 to +1.19 (4) | +0.27 to +0.59 (4) |

Table 12: The headline table in its registered layout: difference in AUC points ( $\times 100$) on the same post-cut-off test responses ( $q=0.7$) for the six headline models, and the median over the six with its 95% fold-paired interval (Addendum v2.2, section 6.6). Top: S $-$ G on all ten benchmarks. Bottom: S $-$ PG on the five main benchmarks; as registered, its median is computed on ASSISTments 2017 only (Addendum v2.2, section 6.6), and the other rows show a dash. Every model, arm, AUC and interval, the probe, base qDKT, qdktb, Best-LR+ and the CoKT-style model are in Table 13.

| Benchmark | DKT | SAKT | AKT | simpleKT | sparseKT | DTrans. | Median of six |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S $-$ G |  |  |  |  |  |  |  |
| AS2017 | +2.98 | +2.13 | +4.26 | +4.24 | +4.22 | +4.18 | +4.20 [+3.68, +4.55] |
| NIPS34 | +4.37 | +2.95 | +4.58 | +3.57 | +3.65 | +3.20 | +3.61 [+3.23, +4.09] |
| AS2009 | +5.11 | +2.69 | +3.80 | +3.46 | +2.67 | +2.40 | +3.07 [+2.67, +3.68] |
| EdNet | +0.56 | +0.28 | +1.59 | +1.63 | +1.31 | +1.28 | +1.30 [+0.92, +1.58] |
| Algebra05 | +0.68 | +0.50 | +0.60 | +0.64 | +0.61 | +0.97 | +0.63 [+0.47, +0.80] |
| AS2012 | +2.59 | +2.70 | +3.37 | +2.95 | +3.19 | +3.29 | +3.07 [+2.88, +3.27] |
| Bridge06 | +3.38 | +2.85 | +2.67 | +3.27 | +3.29 | +3.49 | +3.28 [+2.67, +3.76] |
| XES3G5M | +13.74 | +9.41 | +14.04 | +14.08 | +14.23 | +11.61 | +13.89 [+13.51, +14.16] |
| Junyi15 | +0.53 | +0.42 | +0.47 | +0.43 | +0.61 | +0.36 | +0.45 [+0.41, +0.52] |
| Slepemapy | +0.50 | +0.76 | +0.58 | +0.50 | +0.58 | +0.56 | +0.57 [+0.51, +0.62] |
| S $-$ PG |  |  |  |  |  |  |  |
| AS2017 | +2.43 | +1.23 | +3.77 | +3.54 | +3.74 | +3.96 | +3.64 [+3.15, +4.01] |
| NIPS34 | +4.18 | +3.41 | +4.02 | +3.63 | +3.43 | +2.85 | – |
| AS2009 | +4.88 | +2.44 | +3.30 | +2.69 | +1.72 | +1.86 | – |
| EdNet | +0.42 | +0.24 | +0.87 | +0.84 | +0.70 | +0.49 | – |
| Algebra05 | +0.45 | +0.29 | +0.58 | +0.55 | +0.37 | +0.56 | – |

Table 13: All models: AUC ( $\times 100$) under S, G and PG on the same post-cut-off test interactions ( $q=0.7$), S $-$ G and S $-$ PG with 95% two-level intervals (learner $\times$ item intervals in Table 14). Replicates in brackets. As registered (Addendum v2.2, section 10.3), S, G and S $-$ G of the probe and the four original sequence models average every seed, and PG and S $-$ PG are seed 0 for every model; PG is the arm with one fold per learner (section 10.1). Fidelity marks as in Section 5; missing cells marked –.

| Benchmark | Model | S | G | PG | S $-$ G [95%] | S $-$ PG [95%] |
| --- | --- | --- | --- | --- | --- | --- |
| AS2017 | Probe (tree) | 80.3 [5] | 75.7 [5] | 76.0 [5] | +4.62 [+4.13, +5.12] | +4.29 [+3.80, +4.81] |
|  | DKT | 71.3 [5] | 68.3 [5] | 68.9 [5] | +2.98 [+2.53, +3.43] | +2.43 [+2.02, +2.81] |
|  | SAKT | 64.5 [5] | 62.3 [5] | 63.2 [5] | +2.13 [+1.63, +2.60] | +1.23 [+0.82, +1.64] |
|  | AKT | 75.6 [15] | 71.4 [15] | 71.8 [5] | +4.26 [+3.86, +4.67] | +3.77 [+3.35, +4.20] |
|  | simpleKT | 76.1 [15] | 71.9 [15] | 72.5 [5] | +4.24 [+3.73, +4.71] | +3.54 [+3.08, +4.00] |
|  | sparseKT | 74.3 [15] | 70.1 [15] | 70.6 [5] | +4.22 [+3.66, +4.74] | +3.74 [+3.13, +4.27] |
|  | DTransformer | 74.1 [5] | 69.9 [5] | 70.1 [5] | +4.18 [+3.75, +4.65] | +3.96 [+3.52, +4.41] |
|  | base qDKT | 74.3 [15] | 67.1 [15] | 67.7 [5] | +7.21 [+6.17, +8.11] | +6.60 [+5.58, +7.50] |
|  | qdktb | 74.7 [5] | 66.8 [5] | 68.0 [5] | +7.94 [+6.79, +9.02] | +6.74 [+5.78, +7.60] |
|  | Best-LR+ | 74.6 [5] | 71.1 [5] | 71.3 [5] | +3.47 [+3.18, +3.80] | +3.33 [+3.06, +3.63] |
|  | CoKT-style | 79.4 [5] | 73.1 [5] | 73.7 [5] | +6.30 [+5.56, +7.04] | +5.74 [+4.94, +6.50] |
| NIPS34 | Probe (tree) | 80.1 [5] | 77.7 [5] | 77.7 [5] | +2.43 [+2.15, +2.82] | +2.44 [+2.14, +2.81] |
|  | DKT | 76.4 [5] | 72.1 [5] | 72.3 [5] | +4.37 [+3.92, +4.88] | +4.18 [+3.76, +4.65] |
|  | SAKT | 74.0 [5] | 71.1 [5] | 70.6 [5] | +2.95 [+2.56, +3.36] | +3.41 [+2.96, +3.90] |
|  | AKT | 79.6 [15] | 75.0 [15] | 75.6 [5] | +4.58 [+4.17, +5.09] | +4.02 [+3.61, +4.47] |
|  | simpleKT | 79.6 [15] | 76.0 [15] | 75.9 [5] | +3.57 [+3.11, +4.11] | +3.63 [+3.23, +4.11] |
|  | sparseKT | 78.9 [15] | 75.3 [15] | 75.5 [5] | +3.65 [+3.20, +4.19] | +3.43 [+3.04, +3.90] |
|  | DTransformer | 79.3 [5] | 76.1 [5] | 76.5 [5] | +3.20 [+2.85, +3.65] | +2.85 [+2.53, +3.24] |
|  | base qDKT | 79.2 [15] | 72.7 [15] | 73.2 [5] | +6.50 [+5.88, +7.11] | +5.91 [+5.28, +6.53] |
|  | qdktb | 79.3 [5] | 73.7 [5] | 74.2 [5] | +5.59 [+5.05, +6.18] | +5.09 [+4.59, +5.63] |
|  | Best-LR+ | 78.6 [5] | 76.1 [5] | 76.3 [5] | +2.48 [+2.20, +2.90] | +2.29 [+2.00, +2.68] |
|  | CoKT-style | 79.8 [5] | 76.6 [5] | 76.8 [5] | +3.11 [+2.75, +3.55] | +2.99 [+2.65, +3.42] |
| AS2009 | Probe (tree) | 81.4 [5] | 76.7 [5] | 76.9 [5] | +4.75 [+3.65, +5.85] | +4.50 [+3.32, +5.60] |
|  | DKT | 73.7 [5] | 68.6 [5] | 68.8 [5] | +5.11 [+3.99, +6.00] | +4.88 [+3.82, +5.80] |
|  | SAKT | 72.3 [5] | 69.6 [5] | 69.9 [5] | +2.69 [+1.93, +3.56] | +2.44 [+1.69, +3.27] |
|  | AKT | 77.5 [15] | 73.7 [15] | 74.6 [5] | +3.80 [+2.91, +4.83] | +3.30 [+2.36, +4.29] |
|  | simpleKT | 78.4 [15] | 74.9 [15] | 75.4 [5] | +3.46 [+2.82, +4.07] | +2.69 [+1.84, +3.62] |
|  | sparseKT | 77.6 [15] | 74.9 [15] | 75.8 [5] | +2.67 [+2.05, +3.34] | +1.72 [+0.88, +2.53] |
|  | DTransformer | 78.1 [5] | 75.8 [5] | 76.3 [5] | +2.40 [+1.37, +3.43] | +1.86 [+1.04, +2.65] |
|  | base qDKT | 73.3 [15] | 71.8 [15] | 72.2 [5] | +1.46 [−0.02, +3.17] | +1.25 [−0.80, +3.31] |
|  | qdktb | 74.4 [5] | 72.4 [5] | 73.2 [5] | +2.00 [−0.03, +4.15] | +1.19 [−0.84, +3.56] |
|  | Best-LR+ | 78.0 [5] | 76.7 [5] | 76.8 [5] | +1.28 [+0.60, +2.04] | +1.16 [+0.49, +1.91] |
|  | CoKT-style | 77.9 [5] | 76.5 [5] | 76.8 [5] | +1.42 [+0.92, +2.06] | +1.11 [+0.54, +1.78] |
| EdNet | Probe (tree) | 75.6 [5] | 72.4 [5] | 72.9 [5] | +3.21 [+2.53, +4.46] | +2.71 [+1.99, +3.97] |
|  | DKT | 62.7 [5] | 62.2 [5] | 62.3 [5] | +0.56 [+0.21, +0.87] | +0.42 [−0.01, +0.80] |
|  | SAKT | 62.0 [5] | 61.7 [5] | 61.8 [5] | +0.28 [−0.08, +0.63] | +0.24 [−0.10, +0.57] |
|  | AKT | 72.2 [15] | 70.6 [15] | 71.5 [5] | +1.59 [+1.23, +1.99] | +0.87 [+0.51, +1.23] |
|  | simpleKT | 72.6 [15] | 71.0 [15] | 71.8 [5] | +1.63 [+1.22, +2.03] | +0.84 [+0.49, +1.23] |
|  | sparseKT | 71.9 [15] | 70.6 [15] | 71.2 [5] | +1.31 [+0.93, +1.62] | +0.70 [+0.25, +1.06] |
|  | DTransformer | 72.3 [5] | 71.0 [5] | 71.8 [5] | +1.28 [+0.82, +1.71] | +0.49 [−0.02, +0.93] |
|  | base qDKT | 68.9 [15] | 66.9 [15] | 67.7 [5] | +2.00 [+1.25, +2.54] | +1.23 [+0.56, +1.70] |
|  | qdktb | 69.1 [5] | 67.5 [5] | 68.4 [5] | +1.57 [+0.76, +2.20] | +0.71 [+0.10, +1.33] |
|  | Best-LR+ | 74.2 [5] | 71.7 [5] | 72.3 [5] | +2.53 [+1.96, +3.32] | +1.91 [+1.32, +2.78] |
|  | CoKT-style | 72.5 [5] | 70.0 [5] | 70.4 [5] | +2.52 [+1.80, +3.83] | +2.15 [+1.34, +3.46] |
| Algebra05 | Probe (tree) | 84.9 [5] | 84.3 [5] | 84.5 [5] | +0.52 [+0.35, +0.69] | +0.39 [+0.22, +0.54] |
|  | DKT | 81.2 [5] | 80.5 [5] | 80.7 [5] | +0.68 [+0.44, +0.92] | +0.45 [+0.21, +0.67] |
|  | SAKT | 77.1 [5] | 76.6 [5] | 76.8 [5] | +0.50 [+0.19, +0.78] | +0.29 [+0.04, +0.56] |
|  | AKT | 82.8 [15] | 82.2 [15] | 82.3 [5] | +0.60 [+0.37, +0.82] | +0.58 [+0.36, +0.82] |
|  | simpleKT | 82.9 [15] | 82.3 [15] | 82.5 [5] | +0.64 [+0.46, +0.83] | +0.55 [+0.37, +0.72] |
|  | sparseKT | 82.0 [15] | 81.4 [15] | 81.6 [5] | +0.61 [+0.41, +0.80] | +0.37 [+0.16, +0.58] |
|  | DTransformer | 81.6 [5] | 80.6 [5] | 81.0 [5] | +0.97 [+0.53, +1.40] | +0.56 [+0.16, +0.97] |
|  | base qDKT | 75.6 [15] | 74.4 [15] | 74.8 [5] | +1.19 [+0.90, +1.50] | +0.87 [+0.56, +1.19] |
|  | qdktb | 80.1 [5] | 78.9 [5] | 79.2 [5] | +1.21 [+0.84, +1.62] | +0.93 [+0.56, +1.27] |
|  | Best-LR+ | 83.1 [5] | 82.5 [5] | 82.6 [5] | +0.60 [+0.44, +0.79] | +0.45 [+0.29, +0.61] |
|  | CoKT-style | 82.9 [5] | 82.1 [5] | 82.3 [5] | +0.80 [+0.58, +1.03] | +0.60 [+0.38, +0.80] |
| AS2012 | Probe (tree) | 78.4 [5] | 75.6 [5] | 75.7 [5] | +2.81 [+2.65, +3.00] | +2.64 [+2.47, +2.84] |
|  | DKT | 73.2 [5] | 70.6 [5] | 70.7 [5] | +2.59 [+2.31, +2.88] | +2.53 [+2.28, +2.79] |
|  | SAKT | 70.9 [5] | 68.2 [5] | 68.6 [5] | +2.70 [+2.44, +2.99] | +2.32 [+2.06, +2.57] |
|  | AKT | 77.4 [15] | 74.0 [15] | 74.5 [5] | +3.37 [+3.15, +3.62] | +2.95 [+2.72, +3.17] |
|  | simpleKT | 77.3 [15] | 74.3 [15] | 74.8 [5] | +2.95 [+2.77, +3.17] | +2.45 [+2.28, +2.64] |
|  | sparseKT | 76.5 [15] | 73.3 [15] | 73.8 [5] | +3.19 [+2.98, +3.41] | +2.71 [+2.48, +2.96] |
|  | DTransformer | 77.1 [5] | 73.8 [5] | 74.2 [5] | +3.29 [+3.03, +3.52] | +2.95 [+2.71, +3.18] |
|  | base qDKT | 70.6 [15] | 64.9 [15] | 65.4 [5] | +5.74 [+5.33, +6.20] | +5.21 [+4.78, +5.67] |
|  | qdktb | 71.5 [5] | 67.6 [5] | 68.3 [5] | +3.95 [+3.66, +4.28] | +3.19 [+2.88, +3.53] |
|  | Best-LR+ | 76.8 [5] | 74.3 [5] | 74.5 [5] | +2.50 [+2.32, +2.68] | +2.27 [+2.09, +2.45] |
|  | CoKT-style | 76.4 [5] | 73.5 [5] | 73.8 [5] | +2.93 [+2.74, +3.14] | +2.55 [+2.35, +2.76] |
| Bridge06 | Probe (tree) | 81.7 [5] | 80.0 [5] | 80.0 [5] | +1.71 [+1.40, +2.00] | +1.68 [+1.36, +2.01] |
|  | DKT | 80.0 [5] | 76.6 [5] | 76.6 [5] | +3.38 [+2.71, +4.01] | +3.41 [+2.71, +4.05] |
|  | SAKT | 76.6 [5] | 73.8 [5] | 74.1 [5] | +2.85 [+2.30, +3.39] | +2.59 [+2.08, +3.12] |
|  | AKT | 78.7 [15] | 76.1 [15] | 76.8 [5] | +2.67 [+2.18, +3.16] | +2.16 [+1.66, +2.67] |
|  | simpleKT | 79.9 [15] | 76.7 [15] | 76.8 [5] | +3.27 [+2.72, +3.81] | +3.08 [+2.54, +3.62] |
|  | sparseKT | 79.3 [15] | 76.0 [15] | 76.1 [5] | +3.29 [+2.72, +3.85] | +3.22 [+2.60, +3.82] |
|  | DTransformer | 79.1 [5] | 75.6 [5] | 75.9 [5] | +3.49 [+2.98, +4.06] | +3.15 [+2.66, +3.65] |
|  | base qDKT | 71.5 [15] | 64.1 [15] | 64.6 [5] | +7.35 [+6.39, +8.31] | +6.81 [+5.77, +7.84] |
|  | qdktb | 73.0 [5] | 69.5 [5] | 69.8 [5] | +3.41 [+2.81, +3.97] | +3.20 [+2.63, +3.76] |
|  | Best-LR+ | 80.4 [5] | 77.6 [5] | 77.9 [5] | +2.80 [+2.31, +3.23] | +2.49 [+2.02, +2.92] |
|  | CoKT-style | 79.6 [5] | 77.3 [5] | 77.4 [5] | +2.35 [+1.98, +2.68] | +2.22 [+1.84, +2.62] |
| XES3G5M | Probe (tree) | 83.6 [5] | 74.2 [5] | 74.3 [5] | +9.37 [+9.04, +9.69] | +9.31 [+8.98, +9.62] |
|  | DKT | 80.0 [5] | 66.2 [5] | 66.1 [5] | +13.74 [+13.41, +14.06] | +13.81 [+13.42, +14.21] |
|  | SAKT | 77.2 [5] | 67.7 [5] | 67.8 [5] | +9.41 [+9.02, +9.80] | +9.39 [+9.03, +9.76] |
|  | AKT | 82.9 [15] | 68.8 [15] | 68.1 [5] | +14.04 [+13.52, +14.57] | +14.70 [+14.34, +15.08] |
|  | simpleKT | 82.9 [15] | 68.8 [15] | 69.0 [5] | +14.08 [+13.70, +14.46] | +13.93 [+13.59, +14.26] |
|  | sparseKT | 82.0 [15] | 67.8 [15] | 68.1 [5] | +14.23 [+13.87, +14.60] | +13.85 [+13.49, +14.21] |
|  | DTransformer | 82.4 [5] | 70.8 [5] | 71.1 [5] | +11.61 [+11.10, +12.14] | +11.28 [+10.89, +11.70] |
|  | base qDKT | 82.9 [15] | 54.9 [15] | 55.2 [5] | +27.99 [+27.50, +28.48] | +27.65 [+27.15, +28.20] |
|  | qdktb | 82.9 [5] | 65.0 [5] | 65.3 [5] | +17.90 [+17.54, +18.27] | +17.56 [+17.21, +17.94] |
|  | Best-LR+ | 82.1 [5] | 72.8 [5] | 72.8 [5] | +9.26 [+8.97, +9.55] | +9.26 [+8.97, +9.56] |
|  | CoKT-style | 83.7 [5] | 69.0 [5] | 68.8 [5] | +14.60 [+14.08, +15.07] | +14.89 [+14.15, +15.58] |
| Junyi15 | Probe (tree) | 82.1 [5] | 81.6 [5] | – | +0.48 [+0.44, +0.51] | – |
|  | DKT | 76.8 [5] | 76.3 [5] | – | +0.53 [+0.47, +0.60] | – |
|  | SAKT | 76.3 [5] | 75.8 [5] | – | +0.42 [+0.32, +0.54] | – |
|  | AKT | 81.6 [5] | 81.1 [5] | – | +0.47 [+0.40, +0.55] | – |
|  | simpleKT | 81.8 [5] | 81.4 [5] | – | +0.43 [+0.39, +0.48] | – |
|  | sparseKT | 81.3 [5] | 80.7 [5] | – | +0.61 [+0.53, +0.70] | – |
|  | DTransformer | 80.7 [5] | 80.4 [5] | – | +0.36 [+0.27, +0.44] | – |
|  | base qDKT | 81.6 [5] | 80.4 [5] | – | +1.17 [+1.05, +1.30] | – |
|  | qdktb | 81.6 [5] | 80.8 [5] | – | +0.79 [+0.72, +0.89] | – |
|  | Best-LR+ | – | – | – | – | – |
|  | CoKT-style | – | – | – | – | – |
| Slepemapy | Probe (tree) | 79.4 [5] | 79.0 [5] | – | +0.45 [+0.42, +0.49] | – |
|  | DKT | 77.8 [5] | 77.3 [5] | – | +0.50 [+0.46, +0.55] | – |
|  | SAKT | 76.6 [5] | 75.9 [5] | – | +0.76 [+0.69, +0.82] | – |
|  | AKT | 78.8 [5] | 78.2 [5] | – | +0.58 [+0.51, +0.63] | – |
|  | simpleKT | 78.8 [5] | 78.3 [5] | – | +0.50 [+0.45, +0.54] | – |
|  | sparseKT | 78.0 [5] | 77.4 [5] | – | +0.58 [+0.52, +0.65] | – |
|  | DTransformer | 78.2 [5] | 77.6 [5] | – | +0.56 [+0.47, +0.65] | – |
|  | base qDKT | 78.0 [5] | 77.5 [5] | – | +0.50 [+0.44, +0.56] | – |
|  | qdktb | 78.1 [5] | 77.6 [5] | – | +0.47 [+0.41, +0.53] | – |
|  | Best-LR+ | – | – | – | – | – |
|  | CoKT-style | – | – | – | – | – |

Table 14: Clustered sensitivity intervals (95%) of the registered gaps at $q=0.7$ (secondary analysis 1 and section 6.7 of Addendum v2.2). Rows: the 25 S $-$ G gaps that secondary analysis 1 names (the probe, AKT, simpleKT, sparseKT and base qDKT on the five main benchmarks, the gaps of the main table of the first version, Table S5), and the cells of H1, H2 and H4 as listed in the verdicts. Learner: the point with the two-level interval of run A. Learner $\times$ item: $B=2{,}000$ (run A2). Cluster: schools on ASSISTments 2009 and 2017 ( $B=2{,}000$, run A2), and classes on NeurIPS tasks 3–4 for H4, the one statistic of this table for which section 6.7 registers them (two lines: modal class, then actual class; interval of the registered fold-paired H4 statistic); no school or class structure is registered for the other benchmarks (–). Clusters: number of identified schools or classes contributing to the statistic’s own mask. <sup>*b*</sup>: fewer than ten contributing clusters; as registered, the interval is reported but not interpreted, and the range of the point over leaving out one cluster at a time (LOO) is given. <sup>*c*</sup>: 10–29 clusters (marked under the sensitivity threshold of 30). Seeds: s0 or all (section 10.3).

| Benchmark | Model | Seeds | Learner [95%] | Learner $\times$ item | Cluster | Clusters |
| --- | --- | --- | --- | --- | --- | --- |
| *S $-$ G (main table, secondary analysis 1)* |  |  |  |  |  |  |
| AS2017 | Probe (tree) | all | +4.62 [+4.13, +5.12] | [+3.95, +5.29] | [+2.82, +6.54]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +3.91 to +5.22 |
| AS2017 | AKT | all | +4.26 [+3.86, +4.67] | [+3.64, +4.87] | [+3.03, +5.55]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +3.75 to +4.78 |
| AS2017 | simpleKT | all | +4.24 [+3.73, +4.71] | [+3.57, +4.87] | [+2.64, +5.74]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +3.65 to +4.86 |
| AS2017 | sparseKT | all | +4.22 [+3.66, +4.74] | [+3.49, +4.94] | [+2.59, +5.61]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +3.59 to +4.91 |
| AS2017 | base qDKT | all | +7.21 [+6.17, +8.11] | [+6.03, +8.34] | [+5.38, +8.45]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +6.55 to +7.99 |
| NIPS34 | Probe (tree) | all | +2.43 [+2.15, +2.82] | [+1.92, +3.01] | – | – |
| NIPS34 | AKT | all | +4.58 [+4.17, +5.09] | [+3.79, +5.46] | – | – |
| NIPS34 | simpleKT | all | +3.57 [+3.11, +4.11] | [+2.83, +4.42] | – | – |
| NIPS34 | sparseKT | all | +3.65 [+3.20, +4.19] | [+2.95, +4.44] | – | – |
| NIPS34 | base qDKT | all | +6.50 [+5.88, +7.11] | [+5.48, +7.59] | – | – |
| AS2009 | Probe (tree) | all | +4.75 [+3.65, +5.85] | [+3.47, +5.99] | [+0.87, +6.70] | 35 |
| AS2009 | AKT | all | +3.80 [+2.91, +4.83] | [+2.69, +5.03] | [+1.88, +5.33] | 35 |
| AS2009 | simpleKT | all | +3.46 [+2.82, +4.07] | [+2.68, +4.31] | [+2.02, +4.98] | 35 |
| AS2009 | sparseKT | all | +2.67 [+2.05, +3.34] | [+1.93, +3.49] | [+1.76, +4.56] | 35 |
| AS2009 | base qDKT | all | +1.46 [−0.02, +3.17] | [−0.11, +3.27] | [−0.47, +6.39] | 35 |
| EdNet | Probe (tree) | all | +3.21 [+2.53, +4.46] | [+2.42, +4.57] | – | – |
| EdNet | AKT | all | +1.59 [+1.23, +1.99] | [+1.06, +2.16] | – | – |
| EdNet | simpleKT | all | +1.63 [+1.22, +2.03] | [+1.10, +2.20] | – | – |
| EdNet | sparseKT | all | +1.31 [+0.93, +1.62] | [+0.76, +1.79] | – | – |
| EdNet | base qDKT | all | +2.00 [+1.25, +2.54] | [+1.14, +2.67] | – | – |
| Algebra05 | Probe (tree) | all | +0.52 [+0.35, +0.69] | [+0.27, +0.80] | – | – |
| Algebra05 | AKT | all | +0.60 [+0.37, +0.82] | [+0.31, +0.88] | – | – |
| Algebra05 | simpleKT | all | +0.64 [+0.46, +0.83] | [+0.40, +0.90] | – | – |
| Algebra05 | sparseKT | all | +0.61 [+0.41, +0.80] | [+0.36, +0.89] | – | – |
| Algebra05 | base qDKT | all | +1.19 [+0.90, +1.50] | [+0.76, +1.67] | – | – |
| *H1: S $-$ PG* |  |  |  |  |  |  |
| AS2017 | DKT | s0 | +2.43 [+2.02, +2.81] | [+1.81, +3.02] | [+1.44, +3.24]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +2.07 to +2.85 |
| AS2017 | SAKT | s0 | +1.23 [+0.82, +1.64] | [+0.67, +1.83] | [+0.65, +2.07]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +0.86 to +1.40 |
| AS2017 | DTransformer | s0 | +3.96 [+3.52, +4.41] | [+3.31, +4.65] | [+2.54, +5.79]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +3.14 to +4.56 |
| AS2017 | qdktb | s0 | +6.74 [+5.78, +7.60] | [+5.52, +7.89] | [+4.43, +8.52]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +5.99 to +7.60 |
| AS2017 | CoKT-style | s0 | +5.74 [+4.94, +6.50] | [+4.73, +6.73] | [+3.11, +7.76]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +4.95 to +6.64 |
| NIPS34 | DKT | s0 | +4.18 [+3.76, +4.65] | [+3.37, +5.02] | – | – |
| NIPS34 | SAKT | s0 | +3.41 [+2.96, +3.90] | [+2.68, +4.20] | – | – |
| NIPS34 | DTransformer | s0 | +2.85 [+2.53, +3.24] | [+2.33, +3.47] | – | – |
| NIPS34 | qdktb | s0 | +5.09 [+4.59, +5.63] | [+4.21, +6.09] | – | – |
| NIPS34 | CoKT-style | s0 | +2.99 [+2.65, +3.42] | [+2.38, +3.65] | – | – |
| AS2009 | DKT | s0 | +4.88 [+3.82, +5.80] | [+3.67, +6.05] | [+1.75, +6.38] | 35 |
| AS2009 | SAKT | s0 | +2.44 [+1.69, +3.27] | [+1.43, +3.46] | [+1.43, +4.17] | 35 |
| AS2009 | DTransformer | s0 | +1.86 [+1.04, +2.65] | [+0.91, +2.88] | [+0.97, +3.04] | 35 |
| AS2009 | qdktb | s0 | +1.19 [−0.84, +3.56] | [−1.18, +3.73] | [−1.07, +5.55] | 35 |
| AS2009 | CoKT-style | s0 | +1.11 [+0.54, +1.78] | [+0.33, +1.98] | [+0.44, +3.05] | 35 |
| EdNet | DKT | s0 | +0.42 [−0.01, +0.80] | [−0.21, +0.94] | – | – |
| EdNet | SAKT | s0 | +0.24 [−0.10, +0.57] | [−0.25, +0.75] | – | – |
| EdNet | DTransformer | s0 | +0.49 [−0.02, +0.93] | [−0.22, +1.13] | – | – |
| EdNet | qdktb | s0 | +0.71 [+0.10, +1.33] | [−0.15, +1.46] | – | – |
| EdNet | CoKT-style | s0 | +2.15 [+1.34, +3.46] | [+1.20, +3.58] | – | – |
| Algebra05 | DKT | s0 | +0.45 [+0.21, +0.67] | [+0.11, +0.74] | – | – |
| Algebra05 | SAKT | s0 | +0.29 [+0.04, +0.56] | [−0.05, +0.66] | – | – |
| Algebra05 | DTransformer | s0 | +0.56 [+0.16, +0.97] | [+0.08, +1.09] | – | – |
| Algebra05 | qdktb | s0 | +0.93 [+0.56, +1.27] | [+0.44, +1.48] | – | – |
| Algebra05 | CoKT-style | s0 | +0.60 [+0.38, +0.80] | [+0.27, +0.94] | – | – |
| *H2: S $-$ G* |  |  |  |  |  |  |
| Junyi15 | Probe (tree) | all | +0.48 [+0.44, +0.51] | [+0.36, +0.63] | – | – |
| Junyi15 | DKT | s0 | +0.53 [+0.47, +0.60] | [+0.26, +0.99] | – | – |
| Junyi15 | SAKT | s0 | +0.42 [+0.32, +0.54] | [+0.20, +0.71] | – | – |
| Junyi15 | AKT | all | +0.47 [+0.40, +0.55] | [+0.28, +0.83] | – | – |
| Junyi15 | simpleKT | all | +0.43 [+0.39, +0.48] | [+0.33, +0.58] | – | – |
| Junyi15 | sparseKT | all | +0.61 [+0.53, +0.70] | [+0.44, +0.86] | – | – |
| Junyi15 | DTransformer | s0 | +0.36 [+0.27, +0.44] | [+0.20, +0.56] | – | – |
| Junyi15 | base qDKT | all | +1.17 [+1.05, +1.30] | [+0.76, +1.74] | – | – |
| Junyi15 | qdktb | s0 | +0.79 [+0.72, +0.89] | [+0.55, +1.18] | – | – |
| Slepemapy | Probe (tree) | all | +0.45 [+0.42, +0.49] | [+0.39, +0.51] | – | – |
| Slepemapy | DKT | s0 | +0.50 [+0.46, +0.55] | [+0.43, +0.59] | – | – |
| Slepemapy | SAKT | s0 | +0.76 [+0.69, +0.82] | [+0.66, +0.86] | – | – |
| Slepemapy | AKT | all | +0.58 [+0.51, +0.63] | [+0.49, +0.66] | – | – |
| Slepemapy | simpleKT | all | +0.50 [+0.45, +0.54] | [+0.44, +0.56] | – | – |
| Slepemapy | sparseKT | all | +0.58 [+0.52, +0.65] | [+0.50, +0.66] | – | – |
| Slepemapy | DTransformer | s0 | +0.56 [+0.47, +0.65] | [+0.46, +0.67] | – | – |
| Slepemapy | base qDKT | all | +0.50 [+0.44, +0.56] | [+0.41, +0.59] | – | – |
| Slepemapy | qdktb | s0 | +0.47 [+0.41, +0.53] | [+0.38, +0.56] | – | – |
| *H4: S $-$ G on items with at least ten occurrences* |  |  |  |  |  |  |
| AS2017 | Probe (tree) | all | +3.76 [+3.21, +4.34] | [+3.06, +4.43] | [+2.57, +4.73]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +2.98 to +4.14 |
| AS2017 | DKT | s0 | +2.75 [+2.22, +3.23] | [+2.08, +3.43] | [+1.85, +3.58]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +2.16 to +3.13 |
| AS2017 | SAKT | s0 | +1.53 [+1.13, +1.90] | [+0.95, +2.11] | [+1.15, +1.78]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +1.37 to +1.58 |
| AS2017 | AKT | all | +3.50 [+3.08, +3.96] | [+2.94, +4.08] | [+2.65, +4.24]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +2.92 to +3.86 |
| AS2017 | simpleKT | all | +3.31 [+2.76, +3.82] | [+2.65, +3.94] | [+2.24, +4.29]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +2.52 to +3.68 |
| AS2017 | sparseKT | all | +3.13 [+2.57, +3.66] | [+2.43, +3.82] | [+2.14, +4.01]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +2.34 to +3.48 |
| AS2017 | DTransformer | s0 | +3.38 [+2.96, +3.81] | [+2.77, +3.99] | [+2.76, +3.93]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +3.02 to +3.60 |
| AS2017 | base qDKT | all | +6.19 [+5.15, +7.04] | [+5.06, +7.33] | [+4.77, +7.32]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +5.08 to +6.68 |
| AS2017 | qdktb | s0 | +6.67 [+5.57, +7.58] | [+5.46, +7.87] | [+5.17, +7.81]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +5.59 to +7.16 |
| AS2017 | Best-LR+ | s0 | +2.71 [+2.53, +2.91] | [+2.31, +3.12] | [+2.52, +2.90]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +2.68 to +2.78 |
| AS2017 | CoKT-style | s0 | +5.16 [+4.27, +6.02] | [+4.15, +6.16] | [+3.43, +6.85]<sup>*b*</sup> | 4<sup>*b*</sup>, LOO +3.71 to +5.77 |
| NIPS34 | Probe (tree) | all | +0.84 [+0.60, +1.08] | [+0.53, +1.20] | [+0.63, +1.08] | 211 (modal) |
|  |  |  |  |  | [+0.56, +1.18] | 212 (actual) |
| NIPS34 | DKT | s0 | +1.64 [+1.29, +2.01] | [+1.12, +2.19] | [+1.28, +2.04] | 211 (modal) |
|  |  |  |  |  | [+1.18, +2.19] | 212 (actual) |
| NIPS34 | SAKT | s0 | +1.58 [+1.18, +1.96] | [+1.01, +2.19] | [+1.22, +1.98] | 211 (modal) |
|  |  |  |  |  | [+1.11, +2.13] | 212 (actual) |
| NIPS34 | AKT | all | +1.32 [+1.11, +1.56] | [+0.98, +1.67] | [+1.03, +1.64] | 211 (modal) |
|  |  |  |  |  | [+0.97, +1.72] | 212 (actual) |
| NIPS34 | simpleKT | all | +0.99 [+0.85, +1.16] | [+0.74, +1.28] | [+0.80, +1.21] | 211 (modal) |
|  |  |  |  |  | [+0.74, +1.30] | 212 (actual) |
| NIPS34 | sparseKT | all | +1.07 [+0.89, +1.26] | [+0.78, +1.37] | [+0.86, +1.31] | 211 (modal) |
|  |  |  |  |  | [+0.77, +1.40] | 212 (actual) |
| NIPS34 | DTransformer | s0 | +1.25 [+0.99, +1.54] | [+0.89, +1.62] | [+0.92, +1.58] | 211 (modal) |
|  |  |  |  |  | [+0.85, +1.68] | 212 (actual) |
| NIPS34 | base qDKT | all | +2.00 [+1.68, +2.33] | [+1.56, +2.43] | [+1.58, +2.45] | 211 (modal) |
|  |  |  |  |  | [+1.40, +2.64] | 212 (actual) |
| NIPS34 | qdktb | s0 | +1.92 [+1.51, +2.36] | [+1.34, +2.48] | [+1.50, +2.36] | 211 (modal) |
|  |  |  |  |  | [+1.38, +2.50] | 212 (actual) |
| NIPS34 | Best-LR+ | s0 | +0.96 [+0.70, +1.20] | [+0.60, +1.33] | [+0.73, +1.23] | 211 (modal) |
|  |  |  |  |  | [+0.63, +1.38] | 212 (actual) |
| NIPS34 | CoKT-style | s0 | +1.12 [+0.90, +1.37] | [+0.79, +1.49] | [+0.89, +1.39] | 211 (modal) |
|  |  |  |  |  | [+0.81, +1.48] | 212 (actual) |

### C.2 H2: first attempts on Junyi 2015

On Junyi 2015, 81% of scored interactions after the cut-off repeat the item of the learner’s previous interaction (later check including transitions between rows), so we also report, as registered, the gap on first attempts (no earlier event of the learner on the same item anywhere in the test file; Addendum v2.2, section 10.4): +0.41 [+0.24, +0.57] to +1.61 [+1.48, +1.74].

### C.3 H3: decomposition

Registered H3 count: $D>0$ in 79 of 106 evaluable pairs (share 0.745), with 0 roster pairs incomplete and full-roster missing-cell bounds 0.745 to 0.745 (Addendum v2.2, section 4.6); S $>$ G in 106; G $\leq$ R $\leq$ S in 103.

#### Counts by benchmark and by number of draws.

The positive counts of Section 6.4 follow from the signs of $D$ in Table 15, grouped by benchmark (post hoc grouping). Of the 106 pairs, 40 have three specified R draws and 66 have one; $D$ is positive in 32 of 40 and 47 of 66, respectively. A single draw can change the sign of $D$. The unread count is 33 of 47. In post hoc checks, matched seeds and shared folds give 78/106 positive differences, and requiring both training and validation targets to balance leaves 43/51 under the original weights (Appendix J.4).

#### Negative control.

On the H3 roster, fixed-fit intervals show a larger S $-$ G gap after $T$ than before it in 95 cells, a smaller one in 0 and no resolved difference in 11. The corresponding counts for R $-$ G are 94, 1 and 11 (post hoc, Appendix I.3).

H3 holds with mixed evidence, no missing cell and on its unread subset. The new part of the negative control (secondary analysis 27) was registered by description, and its code was committed after the first reading of this version’s outputs (Table S4).

In the first version, R $-$ G exceeds S $-$ R in 17 of 25 pairs (v1 freeze, Table S6): every pair on ASSISTments 2017 and NeurIPS tasks 3–4, four of five on ASSISTments 2009 (all but qDKT), three of five on EdNet (all but AKT and sparseKT) and none on Algebra 2005, whose data cover a single school year and where both parts stay below one point. With the per-learner prefix shape of G held equal (arm P), P $-$ G exceeds S $-$ P in 15 of the 25 pairs; P’s amount is not matched to G within the registered tolerance on any benchmark, so this count is descriptive. The interval of D $=(\mathrm{R}-\mathrm{G})-(\mathrm{S}-\mathrm{R})$, with the same draw of R in both parts, lies above zero in 71 of 106 pairs; LP is within the balance tolerance only on XES3G5M (Addendum v2.2, Table 10.2), where it is compared with R. In 77 of 106 H3 cells with an evaluable interval, R $-$ G is larger on target items that do not occur in the fold’s G fitting rows; this holds for each listed cell, not across cells, and Table S4 lists the cells. At the reported precision, pre-cut-off R $-$ G lies between $-0.77{}$ and $+0.22{}$ points in 39 of 40 model–benchmark pairs on the eight benchmarks of the first version; after the cut-off it is positive in 39 of 40. At display precision the exception in both is qDKT on ASSISTments 2009 ( $+1.10{}$ before, $-1.19{}$ after; v1 freeze). These v1 numbers are exploratory. A post hoc check of the same displayed limits includes 38 of 40 pairs at full precision and 39 after rounding. AKT on ASSISTments 2009 rounds down to the upper endpoint.

Table 15: Decomposition $S-G=(S-R)+(R-G)$ with one R draw in both parts, D with its interval, and, in the last column, the rows whose two parts have opposite signs or whose total gap is not positive (rule 10), for every model with S, R and G ( $q=0.7$). S $-$ G of each row is in Table 13.

| Benchmark | Model | $S-R$ | $R-G$ | D [95%] | Mark |
| --- | --- | --- | --- | --- | --- |
| AS2017 | Probe (tree) | +0.48 [+0.36, +0.61] | +4.14 [+3.70, +4.60] | +3.66 [+3.22, +4.09] |  |
|  | DKT | +0.81 [+0.49, +1.12] | +2.18 [+1.73, +2.58] | +1.37 [+0.79, +1.92] |  |
|  | SAKT | +0.14 [−0.10, +0.37] | +2.00 [+1.57, +2.42] | +1.86 [+1.35, +2.37] |  |
|  | AKT | +0.91 [+0.72, +1.17] | +3.35 [+3.01, +3.70] | +2.43 [+2.03, +2.84] |  |
|  | simpleKT | +1.24 [+0.96, +1.53] | +3.00 [+2.64, +3.35] | +1.76 [+1.35, +2.19] |  |
|  | sparseKT | +1.35 [+0.99, +1.75] | +2.87 [+2.47, +3.28] | +1.52 [+0.92, +2.05] |  |
|  | DTransformer | +1.18 [+0.80, +1.59] | +3.00 [+2.56, +3.50] | +1.81 [+1.09, +2.55] |  |
|  | qDKT | +1.73 [+1.39, +2.06] | +5.48 [+4.68, +6.16] | +3.75 [+3.05, +4.37] |  |
|  | qdktb | +1.55 [+1.12, +1.98] | +6.39 [+5.40, +7.35] | +4.83 [+3.81, +5.94] |  |
|  | Best-LR+ | +0.25 [+0.14, +0.36] | +3.22 [+2.93, +3.52] | +2.97 [+2.63, +3.28] |  |
|  | CoKT-style | +1.20 [+0.93, +1.47] | +5.10 [+4.48, +5.70] | +3.90 [+3.32, +4.51] |  |
| NIPS34 | Probe (tree) | +0.14 [+0.10, +0.18] | +2.29 [+2.01, +2.66] | +2.15 [+1.88, +2.52] |  |
|  | DKT | +0.25 [+0.16, +0.35] | +4.12 [+3.66, +4.61] | +3.86 [+3.38, +4.38] |  |
|  | SAKT | +0.26 [+0.11, +0.42] | +2.68 [+2.35, +3.06] | +2.42 [+2.07, +2.79] |  |
|  | AKT | +0.23 [+0.17, +0.31] | +4.35 [+3.92, +4.84] | +4.11 [+3.69, +4.62] |  |
|  | simpleKT | +0.20 [+0.16, +0.25] | +3.36 [+2.93, +3.87] | +3.16 [+2.73, +3.66] |  |
|  | sparseKT | +0.23 [+0.17, +0.30] | +3.42 [+2.98, +3.93] | +3.19 [+2.74, +3.70] |  |
|  | DTransformer | +0.17 [+0.03, +0.31] | +3.04 [+2.69, +3.45] | +2.87 [+2.46, +3.32] |  |
|  | qDKT | +0.57 [+0.45, +0.68] | +5.94 [+5.34, +6.56] | +5.37 [+4.78, +5.96] |  |
|  | qdktb | +0.55 [+0.41, +0.69] | +5.03 [+4.52, +5.56] | +4.48 [+3.95, +5.03] |  |
|  | Best-LR+ | +0.09 [+0.06, +0.12] | +2.39 [+2.08, +2.81] | +2.30 [+1.99, +2.72] |  |
|  | CoKT-style | +0.24 [+0.15, +0.33] | +2.87 [+2.52, +3.31] | +2.64 [+2.27, +3.06] |  |
| AS2009 | Probe (tree) | +1.53 [+0.88, +2.18] | +3.21 [+2.40, +3.97] | +1.68 [+0.67, +2.58] |  |
|  | DKT | +0.56 [+0.28, +0.85] | +4.55 [+3.53, +5.43] | +3.99 [+2.94, +4.89] |  |
|  | SAKT | +0.20 [−0.12, +0.54] | +2.49 [+1.66, +3.38] | +2.28 [+1.28, +3.32] |  |
|  | AKT | +1.13 [+0.46, +1.84] | +2.67 [+1.81, +3.50] | +1.53 [+0.27, +2.75] |  |
|  | simpleKT | +1.32 [+0.92, +1.72] | +2.14 [+1.51, +2.78] | +0.81 [−0.04, +1.69] |  |
|  | sparseKT | +1.03 [+0.64, +1.43] | +1.64 [+0.99, +2.37] | +0.61 [−0.29, +1.63] |  |
|  | DTransformer | +1.44 [+0.63, +2.14] | +0.96 [−0.17, +2.05] | −0.48 [−1.97, +1.17] |  |
|  | qDKT | +2.64 [+1.67, +3.77] | −1.19 [−2.95, +0.79] | −3.83 [−6.44, −1.15] | parts offset each other |
|  | qdktb | +2.49 [+0.85, +4.25] | −0.49 [−2.85, +1.99] | −2.97 [−6.18, +0.53] | parts offset each other |
|  | Best-LR+ | +0.97 [+0.40, +1.54] | +0.32 [−0.50, +1.17] | −0.65 [−1.86, +0.63] |  |
|  | CoKT-style | +0.82 [+0.33, +1.29] | +0.60 [+0.04, +1.24] | −0.22 [−1.10, +0.80] |  |
| EdNet | Probe (tree) | +0.58 [+0.41, +0.73] | +2.62 [+1.91, +3.93] | +2.04 [+1.33, +3.39] |  |
|  | DKT | +0.23 [−0.17, +0.49] | +0.33 [−0.02, +0.74] | +0.10 [−0.43, +0.77] |  |
|  | SAKT | +0.24 [−0.04, +0.56] | +0.04 [−0.34, +0.37] | −0.20 [−0.81, +0.33] |  |
|  | AKT | +0.97 [+0.79, +1.16] | +0.62 [+0.25, +1.02] | −0.35 [−0.79, +0.10] |  |
|  | simpleKT | +0.79 [+0.62, +0.96] | +0.84 [+0.49, +1.21] | +0.05 [−0.36, +0.43] |  |
|  | sparseKT | +0.70 [+0.48, +0.86] | +0.61 [+0.22, +0.94] | −0.09 [−0.55, +0.37] |  |
|  | DTransformer | +0.73 [+0.41, +1.06] | +0.56 [+0.06, +1.03] | −0.17 [−0.89, +0.49] |  |
|  | qDKT | +0.76 [+0.53, +0.96] | +1.24 [+0.59, +1.72] | +0.48 [−0.18, +1.00] |  |
|  | qdktb | +0.77 [+0.41, +1.13] | +0.80 [−0.07, +1.44] | +0.02 [−1.05, +0.85] |  |
|  | Best-LR+ | +0.67 [+0.37, +0.89] | +1.86 [+1.31, +2.69] | +1.19 [+0.58, +2.10] |  |
|  | CoKT-style | +1.36 [+0.86, +2.18] | +1.15 [+0.58, +1.99] | −0.21 [−1.04, +0.63] |  |
| Algebra05 | Probe (tree) | +0.31 [+0.23, +0.39] | +0.21 [+0.05, +0.37] | −0.11 [−0.30, +0.09] |  |
|  | DKT | +0.34 [+0.16, +0.52] | +0.33 [+0.11, +0.58] | −0.01 [−0.33, +0.35] |  |
|  | SAKT | +0.41 [+0.20, +0.63] | +0.09 [−0.15, +0.29] | −0.32 [−0.67, −0.01] |  |
|  | AKT | +0.38 [+0.22, +0.53] | +0.22 [+0.03, +0.42] | −0.16 [−0.43, +0.14] |  |
|  | simpleKT | +0.39 [+0.27, +0.50] | +0.25 [+0.09, +0.42] | −0.13 [−0.34, +0.08] |  |
|  | sparseKT | +0.40 [+0.29, +0.53] | +0.21 [+0.01, +0.39] | −0.19 [−0.45, +0.04] |  |
|  | DTransformer | +0.37 [+0.07, +0.72] | +0.60 [+0.18, +1.03] | +0.22 [−0.46, +0.82] |  |
|  | qDKT | +0.63 [+0.45, +0.80] | +0.56 [+0.29, +0.84] | −0.07 [−0.41, +0.29] |  |
|  | qdktb | +0.59 [+0.26, +1.00] | +0.62 [+0.15, +1.06] | +0.02 [−0.75, +0.67] |  |
|  | Best-LR+ | +0.33 [+0.22, +0.43] | +0.27 [+0.08, +0.48] | −0.05 [−0.30, +0.22] |  |
|  | CoKT-style | +0.50 [+0.32, +0.67] | +0.30 [+0.06, +0.54] | −0.20 [−0.56, +0.16] |  |
| AS2012 | Probe (tree) | +0.44 [+0.39, +0.49] | +2.37 [+2.21, +2.54] | +1.93 [+1.76, +2.12] |  |
|  | DKT | +0.25 [+0.17, +0.32] | +2.34 [+2.05, +2.64] | +2.09 [+1.79, +2.42] |  |
|  | SAKT | +0.42 [+0.26, +0.57] | +2.28 [+2.02, +2.55] | +1.86 [+1.51, +2.20] |  |
|  | AKT | +0.78 [+0.70, +0.86] | +2.60 [+2.37, +2.83] | +1.82 [+1.57, +2.08] |  |
|  | simpleKT | +0.64 [+0.58, +0.70] | +2.31 [+2.11, +2.52] | +1.67 [+1.45, +1.89] |  |
|  | sparseKT | +0.77 [+0.70, +0.84] | +2.42 [+2.22, +2.63] | +1.65 [+1.43, +1.88] |  |
|  | DTransformer | +0.76 [+0.63, +0.88] | +2.53 [+2.29, +2.79] | +1.78 [+1.46, +2.09] |  |
|  | qDKT | +1.00 [+0.84, +1.18] | +4.74 [+4.35, +5.12] | +3.74 [+3.31, +4.17] |  |
|  | qdktb | +1.25 [+1.07, +1.43] | +2.70 [+2.40, +3.01] | +1.45 [+1.05, +1.85] |  |
|  | Best-LR+ | +0.44 [+0.38, +0.50] | +2.05 [+1.87, +2.24] | +1.61 [+1.40, +1.81] |  |
|  | CoKT-style | +0.70 [+0.59, +0.81] | +2.23 [+2.03, +2.43] | +1.54 [+1.27, +1.78] |  |
| Bridge06 | Probe (tree) | +0.35 [+0.29, +0.43] | +1.36 [+1.07, +1.68] | +1.00 [+0.72, +1.32] |  |
|  | DKT | +0.61 [+0.42, +0.80] | +2.78 [+2.08, +3.35] | +2.17 [+1.47, +2.74] |  |
|  | SAKT | +0.56 [+0.37, +0.79] | +2.28 [+1.74, +2.84] | +1.72 [+1.10, +2.34] |  |
|  | AKT | +0.38 [+0.24, +0.54] | +2.29 [+1.79, +2.77] | +1.90 [+1.38, +2.40] |  |
|  | simpleKT | +0.56 [+0.46, +0.67] | +2.72 [+2.19, +3.27] | +2.16 [+1.64, +2.72] |  |
|  | sparseKT | +0.48 [+0.38, +0.60] | +2.81 [+2.27, +3.38] | +2.33 [+1.75, +2.91] |  |
|  | DTransformer | +1.14 [+0.83, +1.47] | +2.35 [+1.78, +2.96] | +1.21 [+0.45, +2.02] |  |
|  | qDKT | +1.57 [+1.38, +1.78] | +5.78 [+4.86, +6.64] | +4.21 [+3.31, +5.06] |  |
|  | qdktb | +1.21 [+0.98, +1.45] | +2.20 [+1.62, +2.78] | +0.99 [+0.31, +1.68] |  |
|  | Best-LR+ | +0.53 [+0.38, +0.70] | +2.27 [+1.80, +2.71] | +1.74 [+1.21, +2.26] |  |
|  | CoKT-style | +0.47 [+0.31, +0.63] | +1.87 [+1.52, +2.21] | +1.40 [+1.02, +1.80] |  |
| XES3G5M | Probe (tree) | +0.14 [+0.12, +0.15] | +9.23 [+8.89, +9.56] | +9.10 [+8.75, +9.43] |  |
|  | DKT | +0.23 [+0.18, +0.29] | +13.51 [+13.15, +13.83] | +13.28 [+12.90, +13.62] |  |
|  | SAKT | +0.51 [+0.44, +0.59] | +8.90 [+8.53, +9.27] | +8.38 [+8.00, +8.76] |  |
|  | AKT | +0.20 [+0.17, +0.23] | +13.84 [+13.31, +14.35] | +13.64 [+13.12, +14.14] |  |
|  | simpleKT | +0.42 [+0.37, +0.47] | +13.66 [+13.27, +14.04] | +13.24 [+12.86, +13.61] |  |
|  | sparseKT | +0.31 [+0.27, +0.35] | +13.92 [+13.55, +14.28] | +13.61 [+13.24, +13.97] |  |
|  | DTransformer | +0.11 [+0.002, +0.21] | +11.49 [+10.98, +12.11] | +11.38 [+10.87, +12.01] |  |
|  | qDKT | +0.38 [+0.34, +0.43] | +27.61 [+27.15, +28.17] | +27.23 [+26.75, +27.80] |  |
|  | qdktb | +0.30 [+0.25, +0.35] | +17.61 [+17.25, +17.96] | +17.31 [+16.96, +17.66] |  |
|  | Best-LR+ | +0.07 [+0.05, +0.08] | +9.19 [+8.89, +9.48] | +9.12 [+8.83, +9.41] |  |
|  | CoKT-style | +0.33 [+0.28, +0.39] | +14.27 [+13.72, +14.75] | +13.94 [+13.39, +14.42] |  |
| Junyi15 | Probe (tree) | +0.05 [+0.04, +0.06] | +0.42 [+0.39, +0.46] | +0.37 [+0.33, +0.41] |  |
|  | DKT | +0.10 [+0.07, +0.12] | +0.44 [+0.37, +0.50] | +0.34 [+0.26, +0.42] |  |
|  | SAKT | +0.05 [−0.03, +0.13] | +0.37 [+0.28, +0.46] | +0.32 [+0.19, +0.46] |  |
|  | AKT | +0.10 [+0.06, +0.14] | +0.37 [+0.30, +0.45] | +0.26 [+0.17, +0.36] |  |
|  | simpleKT | +0.10 [+0.07, +0.13] | +0.33 [+0.29, +0.37] | +0.23 [+0.18, +0.28] |  |
|  | sparseKT | +0.16 [+0.10, +0.22] | +0.44 [+0.37, +0.53] | +0.28 [+0.16, +0.40] |  |
|  | DTransformer | −0.004 [−0.10, +0.09] | +0.36 [+0.28, +0.45] | +0.37 [+0.20, +0.53] | parts offset each other |
|  | qDKT | +0.08 [+0.06, +0.11] | +1.09 [+0.97, +1.22] | +1.01 [+0.88, +1.14] |  |
|  | qdktb | +0.13 [+0.09, +0.17] | +0.66 [+0.59, +0.75] | +0.53 [+0.44, +0.64] |  |
|  | Best-LR+ | – | – | – | – |
|  | CoKT-style | – | – | – | – |
| Slepemapy | Probe (tree) | +0.14 [+0.12, +0.16] | +0.31 [+0.28, +0.35] | +0.18 [+0.13, +0.22] |  |
|  | DKT | +0.25 [+0.20, +0.30] | +0.25 [+0.20, +0.29] | −0.004 [−0.08, +0.08] |  |
|  | SAKT | +0.53 [+0.47, +0.59] | +0.22 [+0.17, +0.29] | −0.31 [−0.40, −0.20] |  |
|  | AKT | +0.36 [+0.31, +0.40] | +0.22 [+0.16, +0.28] | −0.14 [−0.22, −0.06] |  |
|  | simpleKT | +0.30 [+0.26, +0.33] | +0.20 [+0.16, +0.23] | −0.10 [−0.16, −0.04] |  |
|  | sparseKT | +0.37 [+0.32, +0.42] | +0.21 [+0.16, +0.27] | −0.16 [−0.25, −0.06] |  |
|  | DTransformer | +0.40 [+0.31, +0.50] | +0.16 [+0.05, +0.27] | −0.25 [−0.43, −0.05] |  |
|  | qDKT | +0.33 [+0.28, +0.37] | +0.17 [+0.12, +0.22] | −0.16 [−0.23, −0.08] |  |
|  | qdktb | +0.27 [+0.21, +0.32] | +0.20 [+0.15, +0.26] | −0.07 [−0.16, +0.04] |  |
|  | Best-LR+ | – | – | – | – |
|  | CoKT-style | – | – | – | – |

### C.4 H4: items with and without a training history

H4 keeps only targets whose item occurs at least ten times in the fold’s G training rows and requires a positive S $-$ G interval for each of eleven models on ASSISTments 2017 and NeurIPS tasks 3–4. It holds with exploratory evidence, no missing cell and on its unread subset (5 of 5 cells pass). With the interval of Addendum v2, 22 of 22 cells pass and that version of H4 holds. The mismatch filter retains 20 of the 22 cells and all of them pass, but the verified version of H4 does not hold because two required CoKT-style cells are missing. On NeurIPS 2020 tasks 3–4, the cold-start-only pattern of rule 3 holds for 0 of 8 evaluable implementations, so no model is named (Table S4). Table 33 separates same-item from cross-item pairs.

On ASSISTments 2017, 9% of the post-cut-off interactions are on items absent from the G training rows, with a gap of 11.9 points for the probe and 19.7 for qDKT, and a further 3% are on items seen one to nine times ( $+7.74{}$ for the probe); on NeurIPS tasks 3–4, 25% are on unseen items, with gaps of 6.3 and 26.4 (v1 freeze, Table S7). These strata were read before H4 was registered and are reported apart from the H4 statistic.

The H4 statistic is the AUC difference computed directly on the familiar targets of each fold; it replaces the share-weighted mean of frequency strata in the “ $\geq$ 10” column of the first version (Table S7). The registered sentences on the strata of each published implementation follow rule 3 and are listed in Table S4. Base qDKT and qdktb, and DKT and SAKT, which see only knowledge components, are compared on unseen and familiar targets in secondary analyses 3 and 22, and the within-item AUC in secondary analysis 2 (Table S10).

On ASSISTments 2009, the probe gap of the first version is 6.20 points for learners with no pre-cut-off interaction and 0.58 for continuing learners (v1 freeze). S training includes other members of the late cohort. G training includes none. On the ASSISTments 2017 interactions whose item differs from the learner’s immediately preceding item (25,365 interactions), the probe’s gap is 3.36 points (v1 freeze).

Table 16: Gap S $-$ G ( $q=0.7$) on familiar targets (at least ten occurrences in the fold’s G training rows; H4), on targets without a training history and on all post-cut-off targets, with 95% intervals (H4: fold-paired) and event shares; base qDKT and qdktb side by side, and DKT and SAKT as models without item identifiers.

| Benchmark | Model | familiar | unseen | all | shares |
| --- | --- | --- | --- | --- | --- |
| AS2017 | Probe (tree) | +3.76 [+3.22, +4.32] | +11.86 [+10.03, +13.85] | +4.62 [+4.13, +5.12] | 88%/9% |
|  | DKT | +2.75 [+2.27, +3.20] | +3.92 [+2.21, +5.78] | +2.98 [+2.53, +3.43] | 88%/9% |
|  | SAKT | +1.53 [+1.08, +1.92] | +6.84 [+4.29, +9.60] | +2.13 [+1.63, +2.60] | 88%/9% |
|  | AKT | +3.50 [+3.08, +3.92] | +10.31 [+8.64, +12.21] | +4.26 [+3.86, +4.67] | 88%/9% |
|  | simpleKT | +3.31 [+2.74, +3.83] | +11.75 [+9.94, +13.84] | +4.24 [+3.73, +4.71] | 88%/9% |
|  | sparseKT | +3.13 [+2.56, +3.69] | +11.37 [+9.61, +13.27] | +4.22 [+3.66, +4.74] | 88%/9% |
|  | DTransformer | +3.38 [+2.93, +3.79] | +11.15 [+9.13, +13.36] | +4.18 [+3.75, +4.65] | 88%/9% |
|  | base qDKT | +6.19 [+5.11, +7.11] | +19.68 [+17.34, +21.82] | +7.21 [+6.17, +8.11] | 88%/9% |
|  | qdktb | +6.67 [+5.58, +7.55] | +15.32 [+12.06, +18.47] | +7.94 [+6.79, +9.02] | 88%/9% |
|  | Best-LR+ | +2.71 [+2.52, +2.89] | +9.45 [+7.87, +11.08] | +3.47 [+3.18, +3.80] | 88%/9% |
|  | CoKT-style | +5.16 [+4.25, +5.99] | +14.42 [+12.43, +16.61] | +6.30 [+5.56, +7.04] | 88%/9% |
| NIPS34 | Probe (tree) | +0.84 [+0.65, +1.05] | +6.27 [+5.36, +7.48] | +2.43 [+2.15, +2.82] | 69%/25% |
|  | DKT | +1.64 [+1.34, +1.99] | +15.20 [+13.94, +16.38] | +4.37 [+3.92, +4.88] | 69%/25% |
|  | SAKT | +1.58 [+1.24, +1.96] | +5.46 [+4.63, +6.36] | +2.95 [+2.56, +3.36] | 69%/25% |
|  | AKT | +1.32 [+1.06, +1.61] | +12.07 [+11.02, +13.33] | +4.58 [+4.17, +5.09] | 69%/25% |
|  | simpleKT | +0.99 [+0.83, +1.17] | +9.67 [+8.36, +11.16] | +3.57 [+3.11, +4.11] | 69%/25% |
|  | sparseKT | +1.07 [+0.88, +1.26] | +9.84 [+8.53, +11.40] | +3.65 [+3.20, +4.19] | 69%/25% |
|  | DTransformer | +1.25 [+0.97, +1.54] | +7.40 [+6.31, +8.80] | +3.20 [+2.85, +3.65] | 69%/25% |
|  | base qDKT | +2.00 [+1.62, +2.38] | +26.41 [+25.00, +27.78] | +6.50 [+5.88, +7.11] | 69%/25% |
|  | qdktb | +1.92 [+1.54, +2.30] | +17.87 [+16.55, +19.22] | +5.59 [+5.05, +6.18] | 69%/25% |
|  | Best-LR+ | +0.96 [+0.77, +1.20] | +6.08 [+5.14, +7.27] | +2.48 [+2.20, +2.90] | 69%/25% |
|  | CoKT-style | +1.12 [+0.91, +1.35] | +7.53 [+6.55, +8.77] | +3.11 [+2.75, +3.55] | 69%/25% |

### C.5 H5: first-week windows

H5 requires a positive pooled first-week S $-$ G for each of eleven models on ASSISTments 2017, where the cut-offs $q=0.5$, $0.7$ and $0.8$ are eligible. The gaps span +0.87 to +3.60 points, including the CoKT-style cut-off fits (Appendix D.7). H5 holds as registered with exploratory evidence and no missing cell. Two stricter versions set a higher bar, which H5 does not meet: the unread subset, whose historical check inspected only $q=0.7$ and gave 7/11 passes with 4 pools missing, and the learner $\times$ item intervals (Table S4). On the other eligible benchmarks the model-specific gaps span +0.06 to +7.42; ASSISTments 2009 has an event order but no clock.

#### The six-model screen.

On ASSISTments 2017 the first-week median is $+2.03\,[+1.51,+2.43]$ with the original seeds and $+1.96\,[+1.46,+2.39]$ with common seeds and paired folds; across benchmarks the observed ranges are $+0.26$ to $+3.90$ and $+0.26$ to $+3.75$. On the four benchmarks whose clocks are graded for order and days, 3/4 pass, and no benchmark is unresolved (Table 43). Without DTransformer the ASSISTments 2017 median is $+1.743\,[1.314,2.324]$, and the other five models pass the screen on 5/8 benchmarks (post hoc). On NeurIPS tasks 3–4, 46,516 of 81,077 scored interactions occur more than 30 days after $T$. The screen orders the reported results and does not test horizon effects. Appendix J.2 and Sections S12 and S13 of the supplementary record give post hoc access, school and window checks, and Appendix J.3 the same week on familiar items.

At $q=0.7$, the probe’s first-week gap is $+4.39{}$ [ $+3.45{}$, $+5.61{}$ ] on ASSISTments 2017 (2,928 interactions) and $+0.61{}$ on NeurIPS tasks 3–4, where it is $+1.43{}$ between 7 and 30 days and $+3.47$ after 30 days; the EdNet first-week window has 573 interactions, below the registered minimum of 2,000, and is not interpreted (v1 freeze, read before registration). On XES3G5M, 87% of the interactions more than 30 days after $T$ are on unseen items, and in that period the gap reaches 15.2 points for AKT and 31.5 for qDKT (v1 freeze); the growth of the gap with time goes with the growth of the share of unseen items, and the two are not separated here (rule 11).

Table 17: First-week windows ( $[T,T+7$ d $)$) at $q=0.5$ – $0.9$. First two rows of each benchmark: scored events/test learners of the window and its eligibility (Table 6.3 of Addendum v2.2). Model rows: S $-$ G in each window (in parentheses: window below the rule of 2,000 events and 50 learners, not used) and the pooled first-week S $-$ G over the eligible windows with its 95% interval (run E, $B=2{,}000$; seeds as in section 10.3). The ASSISTments 2017 rows are the eleven cells of the H5 roster. <sup>*a*</sup>: pooled over fewer windows than Table 6.3 lists as eligible. –: no window or no fit by design.

| Model | $q=0.5$ | $0.6$ | $0.7$ | $0.8$ | $0.9$ | Pooled S $-$ G [95%] |
| --- | --- | --- | --- | --- | --- | --- |
| **AS2017** |  |  |  |  |  |  |
| *events/learners* | 2,915/68 | 1,941/58 | 2,928/61 | 4,711/64 | 2,674/36 |  |
| *eligible* | yes | no | yes | yes | no |  |
| Probe (tree) | +1.34 | (+6.10) | +4.39 | +1.77 | (+3.13) | +2.38 [+1.87, +2.93] |
| DKT | +2.37 | (+2.59) | +2.83 | +1.69 | (+1.82) | +2.19 [+1.48, +2.89] |
| SAKT | +0.94 | (+2.95) | +1.37 | +0.53 | (+1.35) | +0.87 [+0.26, +1.47] |
| AKT | +0.67 | (+6.44) | +2.82 | +2.03 | (+2.16) | +1.87 [+1.31, +2.42] |
| simpleKT | +2.29 | (+4.99) | +2.67 | +1.83 | (+3.05) | +2.19 [+1.58, +2.79] |
| sparseKT | +1.56 | (+5.94) | +2.55 | +1.30 | (+3.07) | +1.72 [+1.20, +2.26] |
| DTransformer | +1.68 | (+6.74) | +4.03 | +2.08 | (+2.66) | +2.51 [+1.84, +3.20] |
| base qDKT | +1.78 | (+10.30) | +4.64 | +4.03 | (+4.84) | +3.58 [+2.74, +4.39] |
| qdktb | +1.70 | (+11.00) | +5.53 | +3.57 | (+5.21) | +3.60 [+2.77, +4.41] |
| Best-LR+ | −0.18 | (+7.51) | +2.85 | +1.31 | (+2.32) | +1.32 [+0.92, +1.72] |
| CoKT-style | +2.34 | (+7.49) | +5.08 | +2.35 | (+4.08) | +3.10 [+2.45, +3.79] |
| **NIPS34** |  |  |  |  |  |  |
| *events/learners* | 4,848/165 | 10,831/378 | 11,039/374 | 6,702/259 | 7,058/231 |  |
| *eligible* | yes | yes | yes | yes | yes |  |
| Probe (tree) | +0.56 | +1.14 | +0.61 | +1.49 | +0.51 | +0.87 [+0.71, +1.06] |
| DKT | +1.04 | +1.50 | +0.72 | +1.66 | +0.69 | +1.12 [+0.88, +1.39] |
| SAKT | +1.45 | +1.77 | +0.83 | +1.40 | +0.55 | +1.20 [+0.94, +1.48] |
| AKT | +0.90 | +1.14 | +0.74 | +1.48 | +0.54 | +0.96 [+0.78, +1.15] |
| simpleKT | +0.63 | +1.14 | +0.71 | +1.27 | +0.63 | +0.89 [+0.73, +1.07] |
| sparseKT | +0.89 | +1.33 | +0.79 | +1.26 | +0.66 | +1.00 [+0.82, +1.21] |
| DTransformer | +1.03 | +1.28 | +0.88 | +1.23 | +0.35 | +0.97 [+0.77, +1.20] |
| base qDKT | +1.41 | +2.05 | +1.27 | +2.68 | +1.12 | +1.70 [+1.43, +1.99] |
| qdktb | +1.19 | +1.90 | +1.38 | +2.37 | +1.22 | +1.63 [+1.38, +1.91] |
| Best-LR+ | +0.71 | +1.02 | +0.49 | +1.18 | +0.36 | +0.75 [+0.59, +0.93] |
| CoKT-style | +0.71 | +1.35 | +0.85 | +1.52 | +0.55 | +1.03 [+0.83, +1.24] |
| **AS2009**: *order ids only; no window (missing)* |  |  |  |  |  |  |
| **EdNet** |  |  |  |  |  |  |
| *events/learners* | 1,679/40 | 1,734/21 | 573/22 | 1,445/28 | 2,571/12 |  |
| *eligible* | no | no | no | no | no |  |
| Probe (tree) | (+0.92) | (+1.47) | (−0.16) | (+0.51) | (+4.64) | – |
| DKT | (+0.56) | (+0.55) | (−0.48) | (+0.48) | (−0.10) | – |
| SAKT | (−0.09) | (+0.03) | (+0.99) | (+0.31) | (+0.04) | – |
| AKT | (+1.61) | (+1.89) | (−0.37) | (+0.81) | (+1.89) | – |
| simpleKT | (+2.71) | (+1.60) | (−0.38) | (+0.46) | (+1.91) | – |
| sparseKT | (+1.87) | (+1.45) | (−0.48) | (+0.43) | (+1.33) | – |
| DTransformer | (+1.22) | (+1.92) | (+0.09) | (−0.14) | (+1.41) | – |
| base qDKT | (+1.57) | (+1.60) | (−0.32) | (+1.21) | (+1.41) | – |
| qdktb | (+1.81) | (+1.45) | (−0.26) | (+1.15) | (+0.97) | – |
| Best-LR+ | – | – | (−0.89) | – | – | – |
| CoKT-style | (+1.34) | (+1.27) | (+0.08) | (+0.18) | (+3.04) | – |
| **Algebra05** |  |  |  |  |  |  |
| *events/learners* | 998/18 | 5,600/72 | 4,723/62 | 2,240/41 | 3,004/50 |  |
| *eligible* | no | yes | yes | no | yes |  |
| Probe (tree) | (+1.17) | +0.40 | +0.60 | (+0.51) | +0.07 | +0.40 [+0.23, +0.57] |
| DKT | (+2.45) | +0.62 | +0.73 | (+0.06) | +0.15 | +0.55 [+0.26, +0.86] |
| SAKT | (+1.23) | +0.62 | +0.63 | (−0.18) | −0.07 | +0.47 [+0.13, +0.85] |
| AKT | (+1.55) | +0.69 | +0.61 | (+0.51) | −0.26 | +0.45 [+0.17, +0.68] |
| simpleKT | (+0.92) | +0.60 | +0.75 | (+0.59) | −0.16 | +0.48 [+0.27, +0.73] |
| sparseKT | (+1.65) | +0.62 | +0.64 | (+0.40) | +0.19 | +0.53 [+0.33, +0.78] |
| DTransformer | (+1.81) | +0.76 | +1.21 | (+0.02) | +0.09 | +0.77 [+0.33, +1.26] |
| base qDKT | (+1.43) | +0.92 | +0.88 | (+0.86) | −0.06 | +0.69 [+0.29, +1.08] |
| qdktb | (+1.66) | +0.69 | +0.78 | (+0.91) | +0.47 | +0.67 [+0.25, +1.12] |
| Best-LR+ | – | – | +0.56 | – | – | +0.56 [+0.17, +1.02]<sup>*a*</sup> |
| CoKT-style | (+1.47) | +0.66 | +1.03 | (+0.62) | +0.15 | +0.68 [+0.40, +0.97] |
| **AS2012** |  |  |  |  |  |  |
| *events/learners* | 8,352/609 | 5,120/433 | 9,757/622 | 11,929/724 | 3,789/245 |  |
| *eligible* | yes | yes | yes | yes | yes |  |
| Probe (tree) | +1.66 | +1.36 | +2.07 | +2.59 | +5.31 | +2.36 [+2.06, +2.70] |
| DKT | +1.32 | +1.06 | +2.01 | +2.57 | +5.57 | +2.26 [+1.92, +2.58] |
| SAKT | +1.77 | +1.79 | +2.57 | +2.43 | +4.66 | +2.46 [+2.07, +2.84] |
| AKT | +2.32 | +1.87 | +2.78 | +3.23 | +5.14 | +2.93 [+2.58, +3.29] |
| simpleKT | +1.89 | +1.36 | +2.37 | +2.59 | +4.79 | +2.44 [+2.11, +2.78] |
| sparseKT | +1.97 | +1.44 | +2.43 | +3.20 | +5.18 | +2.70 [+2.35, +3.07] |
| DTransformer | +2.36 | +1.94 | +2.82 | +3.10 | +4.95 | +2.90 [+2.53, +3.33] |
| base qDKT | +3.59 | +2.36 | +3.82 | +5.47 | +9.70 | +4.66 [+3.98, +5.39] |
| qdktb | +3.34 | +2.28 | +3.62 | +3.37 | +7.14 | +3.65 [+3.18, +4.15] |
| Best-LR+ | – | – | +1.71 | – | – | +1.71 [+1.32, +2.10]<sup>*a*</sup> |
| CoKT-style | – | – | +2.47 | – | – | +2.47 [+1.90, +3.05]<sup>*a*</sup> |
| **Bridge06** |  |  |  |  |  |  |
| *events/learners* | 8,998/79 | 8,725/94 | 10,383/88 | 9,344/101 | 6,830/49 |  |
| *eligible* | yes | yes | yes | yes | no |  |
| Probe (tree) | +1.37 | +0.79 | +1.12 | +1.00 | (+0.65) | +1.07 [+0.78, +1.37] |
| DKT | +1.29 | +1.36 | +1.83 | +1.75 | (+1.23) | +1.57 [+1.06, +2.10] |
| SAKT | +1.63 | +1.17 | +1.00 | +1.39 | (+1.38) | +1.29 [+0.71, +1.87] |
| AKT | +1.40 | +1.48 | +1.36 | +1.51 | (+0.77) | +1.43 [+0.95, +1.90] |
| simpleKT | +1.60 | +1.14 | +1.81 | +1.38 | (+1.17) | +1.50 [+1.04, +1.96] |
| sparseKT | +1.10 | +1.11 | +1.65 | +1.44 | (+1.17) | +1.34 [+0.86, +1.81] |
| DTransformer | +2.74 | +2.47 | +2.26 | +1.57 | (+2.29) | +2.25 [+1.75, +2.70] |
| base qDKT | +4.16 | +2.59 | +4.46 | +6.07 | (+2.43) | +4.35 [+3.19, +5.38] |
| qdktb | +3.66 | +2.12 | +2.35 | +2.79 | (+1.03) | +2.72 [+2.11, +3.26] |
| Best-LR+ | – | – | +1.76 | – | – | +1.76 [+0.61, +2.95]<sup>*a*</sup> |
| CoKT-style | – | – | +1.59 | – | – | +1.59 [+0.70, +2.38]<sup>*a*</sup> |
| **XES3G5M** |  |  |  |  |  |  |
| *events/learners* | 30,136/2,732 | 15,034/755 | 7,507/704 | 21,902/2,575 | 16,592/1,548 |  |
| *eligible* | yes | yes | yes | yes | yes |  |
| Probe (tree) | +3.03 | +5.61 | +0.45 | +2.19 | +1.66 | +2.79 [+2.58, +3.00] |
| DKT | +4.69 | +7.96 | +1.59 | +3.05 | +2.63 | +4.20 [+3.90, +4.51] |
| SAKT | +3.12 | +5.97 | +1.21 | +3.44 | +2.10 | +3.33 [+3.04, +3.62] |
| AKT | +4.62 | +8.14 | +0.46 | +3.30 | +2.02 | +4.07 [+3.80, +4.33] |
| simpleKT | +4.60 | +7.26 | +0.44 | +3.39 | +2.12 | +3.95 [+3.68, +4.22] |
| sparseKT | +4.44 | +7.59 | +0.67 | +2.94 | +2.05 | +3.85 [+3.58, +4.12] |
| DTransformer | +3.84 | +6.64 | +0.20 | +3.08 | +1.77 | +3.44 [+3.19, +3.69] |
| base qDKT | +8.46 | +12.79 | +1.65 | +6.75 | +4.15 | +7.42 [+7.00, +7.85] |
| qdktb | +5.33 | +11.26 | +1.55 | +3.88 | +3.28 | +5.27 [+4.92, +5.61] |
| Best-LR+ | – | – | +0.06 | – | – | +0.06 [−0.23, +0.34]<sup>*a*</sup> |
| CoKT-style | – | – | +0.68 | – | – | +0.68 [+0.22, +1.17]<sup>*a*</sup> |
| **Junyi15** |  |  |  |  |  |  |
| *events/learners* | – | – | 140,253/2,646 | – | – |  |
| *eligible* | – | – | yes | – | – |  |
| Probe (tree) | – | – | +0.21 | – | – | +0.21 [+0.17, +0.26] |
| DKT | – | – | +0.32 | – | – | +0.32 [+0.25, +0.39] |
| SAKT | – | – | +0.26 | – | – | +0.26 [+0.14, +0.38] |
| AKT | – | – | +0.26 | – | – | +0.26 [+0.18, +0.34] |
| simpleKT | – | – | +0.27 | – | – | +0.27 [+0.20, +0.33] |
| sparseKT | – | – | +0.44 | – | – | +0.44 [+0.33, +0.55] |
| DTransformer | – | – | +0.20 | – | – | +0.20 [+0.11, +0.31] |
| base qDKT | – | – | +0.35 | – | – | +0.35 [+0.21, +0.57] |
| qdktb | – | – | +0.39 | – | – | +0.39 [+0.27, +0.54] |
| Best-LR+ | – | – | – | – | – | – |
| CoKT-style | – | – | – | – | – | – |
| **Slepemapy** |  |  |  |  |  |  |
| *events/learners* | – | – | 54,775/469 | – | – |  |
| *eligible* | – | – | yes | – | – |  |
| Probe (tree) | – | – | +0.30 | – | – | +0.30 [+0.21, +0.39] |
| DKT | – | – | +0.41 | – | – | +0.41 [+0.27, +0.56] |
| SAKT | – | – | +0.55 | – | – | +0.55 [+0.38, +0.74] |
| AKT | – | – | +0.51 | – | – | +0.51 [+0.39, +0.64] |
| simpleKT | – | – | +0.42 | – | – | +0.42 [+0.32, +0.53] |
| sparseKT | – | – | +0.48 | – | – | +0.48 [+0.33, +0.64] |
| DTransformer | – | – | +0.51 | – | – | +0.51 [+0.34, +0.67] |
| base qDKT | – | – | +0.35 | – | – | +0.35 [+0.20, +0.52] |
| qdktb | – | – | +0.41 | – | – | +0.41 [+0.23, +0.60] |
| Best-LR+ | – | – | – | – | – | – |
| CoKT-style | – | – | – | – | – | – |

### C.6 H6: model pairs

#### The registered comparison.

H6 names two comparisons on NeurIPS tasks 3–4 and requires each paired difference and its 95% interval to lie below zero under S and above zero under PG (seed 0, five fixed folds). Best-LR+ (a local re-implementation) falls below base qDKT and qdktb (a local back-off variant) under S and rises above them under PG, on seed 0 and the given five-fold fits. Table 18 gives both differences under each arm. H6 holds with exploratory evidence and no missing cell; it has no unread conjunction. The ranking refers to recorded answer times, not to presentation times (Table S4). No published value on this benchmark is comparable to the H6 implementations.

Table 18: H6 on NeurIPS tasks 3–4 ( $q=0.7$): paired AUC differences with 95% learner-bootstrap intervals ( $B=2{,}000$, same resample under both arms) and the directional rule. The lower rows repeat both Best-LR+ contrasts on CPU (post hoc). Table S11 gives the archived pair estimates. Both all-seed comparisons pass. Seed controls exclude zero in 17/48 (35.4%) of comparisons, above the 10% reporting threshold. Under learner-by-class resampling at the registered seed, the qdktb reversal passes and the base-qDKT reversal is not supported (post hoc precision check in Section S14).

| Pair | under S | under PG | Rule |
| --- | --- | --- | --- |
| Best-LR+ $-$ base qDKT | −0.55 [−0.77, −0.31] | +3.07 [+2.43, +3.74] | passes |
| Best-LR+ $-$ qdktb | −0.72 [−0.95, −0.50] | +2.07 [+1.60, +2.56] | passes |
| Refit vs. base qDKT | $-0.47\,[-0.71,-0.22]$ | $+3.08\,[+2.45,+3.76]$ | passes |
| Refit vs. qdktb | $-0.77\,[-0.99,-0.55]$ | $+1.99\,[+1.53,+2.49]$ | passes |

#### How far it holds.

Both pairs also pass at each of seeds 0, 1, 2 and with seed-averaged AUCs (post hoc, Appendix I.5), under the specified fold-0 retuning and on the overlapping re-splits (both registered by description, code committed after the first reading; Appendices D.6 and D.1). Both pairs pass before 20 March 2020 UTC; in the later segment the S intervals include zero. When learners and answer classes are resampled together, the full-period S interval of the base qDKT comparison includes zero at seed 0. CPU refits from converted sequences reproduce both full-period reversals, but requiring each item to appear at least 10 times in both training arms leaves 0/2 archived and 0/2 refitted pairs passing (post hoc, Appendix J.10). Under G, Best-LR+ is +3.46 [+2.79, +4.16] points above base qDKT and +2.38 [+1.88, +2.89] above qdktb (post hoc).

#### Other pairs.

The census of published pairs (secondary analysis 34) and the experiments X1 and X6 were registered by description, and their code was committed after the first reading of this version’s outputs (Table S4). In the descriptive rankings of the first version (point estimates of eight models on the five main benchmarks and seven on the three added ones, including the probe and its two ablations; Table S8), Kendall’s $\tau$ between S and G is 1.00 on ASSISTments 2017 and Algebra 2005, where no pair changes order, and lowest on NeurIPS tasks 3–4 (0.50, 7/28 pairs) and XES3G5M (0.62, 4/21).

On ASSISTments 2017 the gap is 4.22–7.21 points across the four original sequence models (v1 freeze). The initial rendering recorded a pending count (secondary analysis 34; registered by description) for the published-model screen; the protocol comparison of rule 15 (secondary analysis 33) was registered by description, with code committed after the first reading (Table S4). Appendix I.5 reports the subsequent enumeration and the additional two-model panels.

The first version compared models on point estimates under G. On NeurIPS tasks 3–4, Best-LR+ moved from 0.37–1.03 points below sparseKT, qDKT and AKT under the random split to 0.80–3.42 points above them under the global timeline, and from 1.03 points below simpleKT to level with it ( $+0.06{}$; v1 freeze). Best-LR+ had no PG run in the first version.

The original rendering recorded Best-LR+ settings as pending (secondary analysis 15; registered by description) and the split at 20 March 2020 as pending (rule 5; registered by description). We retain that record separately from the subsequent reconstruction (Appendix I). The $\tau$ of the first version (Table S8) counted changes in the order of point estimates over eight models that included the probe and its two ablations; the counts here use the registered rule and published models only.

## Appendix D Experiments registered in Addendum v2.3

Addendum v2.3 registers eight further experiments or inputs. None of them changes the definition, roster or verdict of H1–H6, except X7, which supplies cells of the registered H5 roster. The following entries preserve the registered reading rules. Section S22 of the supplementary record documents coverage.

### D.1 X1: three fresh learner splits of NeurIPS tasks 3–4

X1 draws the held-out learners of NeurIPS tasks 3–4 again with three salted hashes, keeping their number (983) and the original cut-off date $T$, and fits Best-LR+, base qDKT and qdktb under S and PG (seed 0, five folds). Of the 983 held-out learners of each re-split, 197, 193 and 170 are also held out in the original split; re-splits 1 and 2 share 184, 1 and 3 share 177, 2 and 3 share 194, and 34 are held out in all three. $T$ falls at the 0.702, 0.699 and 0.697 quantile of the development events. They score 81,919, 81,024 and 80,949 post-cut-off events from 732, 715 and 705 learners. A pair passes if its S interval lies below zero and its PG interval above zero (learner bootstrap, $B=2{,}000$). All six pass, so, as registered: the reversal is observed in all three re-splits. The fits were completed after the freeze: a design registered in advance (tier B of Addendum v2.3), reported as an exploratory result.

Table 19: H6 pairs (Best-LR+ $-$ base qDKT, Best-LR+ $-$ qdktb) under S and PG on each of three re-splits, with the directional rule, coverage and overlap with the original split.

| Split | Pair | under S | under PG | Rule | Held out / events |
| --- | --- | --- | --- | --- | --- |
| re-split 1 | Best-LR+ $-$ base qDKT | −0.59 [−0.77, −0.42] | +1.88 [+1.41, +2.33] | passes | 983 / 81,919 |
| re-split 1 | Best-LR+ $-$ qdktb | −0.69 [−0.88, −0.52] | +1.34 [+0.96, +1.70] | passes | 983 / 81,919 |
| re-split 2 | Best-LR+ $-$ base qDKT | −0.51 [−0.74, −0.28] | +2.98 [+2.32, +3.69] | passes | 983 / 81,024 |
| re-split 2 | Best-LR+ $-$ qdktb | −0.68 [−0.89, −0.48] | +1.85 [+1.37, +2.31] | passes | 983 / 81,024 |
| re-split 3 | Best-LR+ $-$ base qDKT | −0.49 [−0.70, −0.27] | +2.48 [+1.82, +3.15] | passes | 983 / 80,949 |
| re-split 3 | Best-LR+ $-$ qdktb | −0.65 [−0.84, −0.45] | +1.54 [+1.06, +2.03] | passes | 983 / 80,949 |

### D.2 X2: S $-$ PG on Junyi 2015 and Slepemapy

X2 was registered by description, and its code was committed after the first reading (Table S4). X2 fits DKT and AKT on a PG arm with folds by learner for Junyi 2015 and Slepemapy and reuses the registered S and G fits (seed 0, five folds). Both benchmarks are cut on the release clock (Junyi 2015: completion time; Slepemapy: insertion time of the answer). On the common post-cut-off keys of H2 (1,522,769 events from 14,368 learners on Junyi 2015, 604,219 from 5,770 on Slepemapy; $B=1{,}000$ shared learner and fold draws), the paired lower end of S $-$ PG is above zero in 4 of 4 cells. The registered replication sentence requires the key, fold and prefix checks to be recorded as passed. The run’s specification leaves that field open (n24: “set to PASS after n24 v2.2 passes on both libraries”), so the sentence is not written and each cell is reported (Table 20). First attempts on Junyi 2015 are descriptive.

Table 20: S $-$ PG, S $-$ G and PG $-$ G for DKT and AKT on the two external benchmarks (seed 0, five folds, 1,000 shared learner and fold draws), with first attempts on Junyi 2015.

| Benchmark | Model | S $-$ PG | S $-$ G | PG $-$ G |
| --- | --- | --- | --- | --- |
| Junyi 2015 | DKT | +0.48 [+0.42, +0.55] | +0.53 [+0.47, +0.60] | +0.05 [+0.02, +0.07] |
| Junyi 2015 | AKT | +0.42 [+0.37, +0.49] | +0.47 [+0.39, +0.56] | +0.05 [+0.004, +0.10] |
| Slepemapy | DKT | +0.30 [+0.24, +0.36] | +0.50 [+0.46, +0.56] | +0.21 [+0.16, +0.25] |
| Slepemapy | AKT | +0.36 [+0.32, +0.41] | +0.58 [+0.52, +0.63] | +0.21 [+0.17, +0.26] |
| Junyi 2015, first attempts | DKT | +0.66 [+0.55, +0.78] | +0.73 [+0.66, +0.80] | +0.07 [−0.04, +0.20] |
| Junyi 2015, first attempts | AKT | +0.74 [+0.66, +0.81] | +0.84 [+0.71, +0.97] | +0.11 [+0.01, +0.22] |

### D.3 X3: two-interaction prefixes restored (G2, PG2)

X3 puts back the pre-cut prefixes of exactly two interactions that the minimum-length rule drops and refits DKT and SAKT under G2 and PG2 (seed 0, five folds). Restored on ASSISTments 2017: G2 2 rows of 2 training learners (fold 0: 1, fold 3: 1; 2 supervisable targets), PG2 these and 3 rows of 3 test learners (fold 0: 1, fold 3: 1, fold 4: 1; 3 targets); on NeurIPS tasks 3–4: G2 14 rows of 14 training learners (fold 0: 1, fold 1: 2, fold 2: 2, fold 3: 5, fold 4: 4; 14 supervisable targets), PG2 these and 2 rows of 2 test learners (fold 0: 1, fold 1: 1; 2 targets). A restored row of fold $f$ is a validation row of the fold- $f$ model and a fitting row of the other four. Against the registered S, G and PG fits on the same keys ( $B=2{,}000$ shared draws), the revised gap keeps a paired lower end above zero in 8 of 8 cells. The 95% interval of the change (G2 $-$ G or PG2 $-$ PG) lies inside $\pm m$ ( $m=0.37$ points) in 3 of 8 cells (G2 $-$ G of DKT on ASSISTments 2017; PG2 $-$ PG of DKT on ASSISTments 2017; PG2 $-$ PG of DKT on NeurIPS tasks 3–4), and inside $\pm 1$ point, the sensitivity reading, in 8 of 8.

Table 21: S $-$ G2, S $-$ PG2, G2 $-$ G and PG2 $-$ PG for DKT and SAKT on ASSISTments 2017 and NeurIPS tasks 3–4, with S $-$ G and S $-$ PG of the registered fits in the last two columns.

| Benchmark | Model | S $-$ G2 | S $-$ PG2 | G2 $-$ G | PG2 $-$ PG | S $-$ G | S $-$ PG |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ASSISTments 2017 | DKT | +2.82 [+2.40, +3.24] | +2.60 [+2.20, +2.99] | +0.16 [−0.05, +0.34] | −0.17 [−0.35, +0.02] | +2.98 [+2.53, +3.43] | +2.43 [+2.03, +2.82] |
| ASSISTments 2017 | SAKT | +1.73 [+1.34, +2.13] | +1.39 [+0.98, +1.78] | +0.40 [+0.07, +0.77] | −0.16 [−0.50, +0.19] | +2.13 [+1.64, +2.62] | +1.23 [+0.86, +1.59] |
| NeurIPS tasks 3–4 | DKT | +4.54 [+4.02, +5.09] | +4.19 [+3.73, +4.66] | −0.17 [−0.55, +0.29] | −0.01 [−0.24, +0.25] | +4.37 [+3.91, +4.84] | +4.18 [+3.73, +4.62] |
| NeurIPS tasks 3–4 | SAKT | +2.97 [+2.53, +3.49] | +3.13 [+2.64, +3.70] | −0.02 [−0.42, +0.28] | +0.28 [−0.06, +0.58] | +2.95 [+2.58, +3.35] | +3.41 [+2.92, +3.95] |

### D.4 X4: architecture chosen by an early protocol, evaluated later

X4 was registered by description, and its code was committed after the first reading (Table S4). X4 selects between DKT and AKT on ASSISTments 2017 and Slepemapy with a random-learner protocol at $T_{1}$ and with PG at $T_{0}$ (seed 0, five folds), on the same selection events of a 20% selection group (1,160 events from 232 learners; 288,284 from 2,538; exclusions in Table 23), and evaluates the choices under PG at $T_{1}$ ( $B=2{,}000$). Both protocols select the same architecture on both benchmarks, AKT, so the paired difference is zero in every draw and no direction is written. On ASSISTments 2017 the selection uses 1,160 events, fewer than the 2,000 of the support rule. Both results are a retrospective comparison on the release clock, whose basis is recorded as unverified.

Table 22: Selection AUC of DKT and AKT under each protocol, the architecture each protocol selects, late AUC and the paired difference (PG@T0 choice minus random-split choice) on ASSISTments 2017 and Slepemapy.

| Benchmark | Selected (S) | Selected (PG@T0) | Late AUC | Difference |
| --- | --- | --- | --- | --- |
| ASSISTments 2017 | AKT (DKT 62.65, AKT 69.58) | AKT (DKT 59.19, AKT 64.50) | AKT 71.78 [70.72, 72.81] | 0 [0, 0] |
| Slepemapy | AKT (DKT 78.42, AKT 79.13) | AKT (DKT 78.04, AKT 78.79) | AKT 78.44 [77.96, 78.91] | 0 [0, 0] |

Table 23: X4: candidate selection events of the selection group and the events excluded, by reason in the order of Addendum v2.3 (section 6.1); each event is counted under its first reason. Source: sel_info.json of each benchmark.

|  | ASSISTments 2017 | Slepemapy |
| --- | --- | --- |
| Candidates | 103,944 | 1,126,808 |
| Excluded: time unknown | 0 | 0 |
| Excluded: presented outside $[T_{0},T_{1})$ | 75,098 | 824,828 |
| Excluded: feedback exactly at $T_{1}$ | 0 | 0 |
| Excluded: feedback after $T_{1}$ | 1 | 1 |
| Excluded: an earlier answer not yet available | 27,685 | 13,695 |
| Selection events | 1,160 | 288,284 |
| Learners | 232 | 2,538 |

### D.5 X5: multi-concept expansion on Algebra 2005

X5 expands every knowledge component of a response on Algebra 2005, averages the component probabilities (All-in-One late fusion) and trains DKT and SAKT with a locally adapted loss, selecting each fit on the response-level validation AUC; no fold-by-fold selection record is available in the registered outputs. S $-$ G of this pipeline and of the registered first-concept fits are compared on 30,348 common post-cut-off keys from 98 learners ( $B=2{,}000$). The fused S $-$ G has a paired lower end above zero for 2 of 2 models. The interval of the pipeline difference lies inside $\pm m$ ( $m=0.37$ points) for 1 of 2 (DKT) and inside $\pm 1$ point, the sensitivity reading, for 2 of 2.

Table 24: S $-$ G for DKT and SAKT under the expanded-and-fused pipeline and the first-concept pipeline, and the pipeline difference, with coverage; no fold-by-fold selection record is available in the registered outputs.

| Model | Fused S $-$ G | First-concept S $-$ G | Difference | Common keys |
| --- | --- | --- | --- | --- |
| DKT | +0.54 [+0.33, +0.77] | +0.68 [+0.45, +0.91] | −0.13 [−0.34, +0.08] | 30,348 / 98 learners |
| SAKT | +0.61 [+0.33, +0.91] | +0.50 [+0.22, +0.80] | +0.11 [−0.17, +0.42] | 30,348 / 98 learners |

### D.6 X6: base qDKT and qdktb retuned on NeurIPS tasks 3–4

X6 fits base qDKT and qdktb with the same eight configurations in both arms on fold 0 of NeurIPS tasks 3–4 and selects in each arm on validation AUC among the candidates valid in both: base qDKT takes c8 under S and c7 under PG, qdktb c7 under S and c8 under PG (c8 is the registered configuration). Folds 1–4 are then fitted with the selected configuration, and the H6 pairs are computed with the learner bootstrap of H6 ( $B=2{,}000$). Both pairs pass in the registered and in the retuned version, so, as registered: the reversal holds under the specified fold-0 retuning (eight candidates per arm). The H6 verdict uses the registered fits only.

Table 25: The H6 pairs with each arm’s selected configuration (eight candidates per arm, fold-0 validation), next to the registered fits; the H6 verdict uses the registered fits only.

| Pair | Version | under S | under PG | Rule |
| --- | --- | --- | --- | --- |
| Best-LR+ $-$ base qDKT | registered (c8 in both arms) | −0.55 [−0.77, −0.31] | +3.07 [+2.43, +3.74] | passes |
| Best-LR+ $-$ base qDKT | retuned (S: c8, PG: c7) | −0.54 [−0.76, −0.30] | +3.34 [+2.65, +4.08] | passes |
| Best-LR+ $-$ qdktb | registered (c8 in both arms) | −0.72 [−0.95, −0.50] | +2.07 [+1.60, +2.56] | passes |
| Best-LR+ $-$ qdktb | retuned (S: c7, PG: c8) | −0.68 [−0.92, −0.44] | +2.09 [+1.59, +2.59] | passes |

### D.7 X7: CoKT-style cut-off cells for H5 on ASSISTments 2017

The 20 CoKT-style G fits on ASSISTments 2017 at $q=0.5$, $0.6$, $0.8$ and $0.9$ (seed 0) enter run E with all five folds at every cut-off. The first-week windows at $q=0.5,0.8$ are eligible and enter the H5 roster; the window at $q=0.6$ is not eligible (1,941 events); the window at $q=0.9$ is not eligible (36 learners). Check 12.5 covers the CoKT fits of H1 and H4 and does not apply to these fits; bound to the released code version, it would report a mismatch for each fit at the eligible cut-offs (Table 26).

Table 26: Availability and checks of the CoKT-style G fits at $q=0.5$, $0.6$, $0.8$ and $0.9$; their results enter the H5 roster (Table 17).

| Cut-off | Folds | Checks | First-week S $-$ G |
| --- | --- | --- | --- |
| $q=0.5$ | 5 of 5 | 12.5: not applicable (5 folds); sensitivity: mismatch (5) | +2.34 [+1.11, +3.69]; 2,915 events, 68 learners; eligible |
| $q=0.6$ | 5 of 5 | no row in the checks of section 12 | +7.49 [+5.26, +9.83]; 1,941 events, 58 learners; not eligible |
| $q=0.8$ | 5 of 5 | 12.5: not applicable (5 folds); sensitivity: mismatch (5) | +2.35 [+1.54, +3.17]; 4,711 events, 64 learners; eligible |
| $q=0.9$ | 5 of 5 | no row in the checks of section 12 | +4.08 [+2.89, +5.46]; 2,674 events, 36 learners; not eligible |

### D.8 X8: sparseKT configuration search on NeurIPS tasks 3–4

X8 fits six sparseKT configurations on fold 0 of S (NeurIPS tasks 3–4) and selects t4 (learning rate 0.0003, dropout 0.25; validation AUC 78.75) over the registered t1 (78.54); the selected configuration is fitted under S, G and PG (seed 0, five folds). Its all-event S AUC differs from the reference value 79.97 by −0.32 points, against −0.53 for the registered fits; against the version-of-record value 80.43 (sensitivity) the differences are −0.78 and −0.99. Rule 8 marks no sparseKT row, so the searched row is reported here only and enters no hypothesis or median.

Table 27: Fidelity difference, S $-$ G and S $-$ PG of the selected sparseKT configuration (six candidates, fold-0 validation under S), next to the registered row; not used by any hypothesis or headline median.

| Version | Fidelity diff. | S $-$ G | S $-$ PG |
| --- | --- | --- | --- |
| registered (t1) | −0.53 | +3.65 [+3.25, +4.14] | +3.43 [+3.04, +3.90] |
| searched (t4: learning rate 0.0003, dropout 0.25) | −0.32 | +3.23 [+2.86, +3.64] | +3.05 [+2.71, +3.50] |

## Appendix E One-sided audit of the probe

Before the symmetric protocol we ran a narrower audit, fixed in the first plan (Appendix K); the numbers below come from its records, outside the released table scripts. We restricted only the probe’s population tables to interactions before each prediction’s time block (“as-of” tables), leaving the comparators trained on the random learner split. The probe’s lead over the strongest baseline then kept 16% (ASSISTments 2017), 47% (Algebra 2005) and 38% (ASSISTments 2009) of its size. An amount-matched version of that audit showed that tables of the same size drawn from all times recover 52%, 23% and 9% of the loss, and that adding the interaction’s own time block recovers 72%, 40% and 33%. Read alone, this audit suggests that the probe’s advantage depends on future information. Under the symmetric protocol, where every model loses access to the future, the probe still has the highest AUC under G on every main benchmark, tied with Best-LR+ on ASSISTments 2009 (v1 freeze). Future-information audits should therefore restrict every compared model in the same way; the size of a one-sided audit says little about a comparison.

## Appendix F School-grouped split

The random learner split also ignores schools. To test this on the full calendar, we hold out a set of schools, keep pyKT’s test files unchanged and score only the test learners from the held-out schools. One arm (grp) trains on learners from the other schools only; the other (rnd) trains on the same number of positions drawn at random from all schools. On ASSISTments 2009 we hold out 26 schools (200 evaluated learners); on ASSISTments 2017 we use two single-school splits (39 and 55 learners). On each of the three held-out school sets examined, two of which are single schools, training without the held-out schools lowers AUC for the seven models evaluated, including the item-difficulty-only model, by 0.74–4.38 points (Table 28; v1 freeze). The statement covers these three sets. The time and school analyses were run separately.

Table 28: School-grouped split: AUC ( $\times 100$) of the same held-out test learners when no training row comes from their schools (grp) and when an equal amount of training rows is drawn at random from all schools (rnd), with the paired difference and a 95% learner-bootstrap interval. Held-out schools per split: 26 on ASSISTments 2009; one school in each of the two ASSISTments 2017 splits (single-school cases). Training draws per split: 1 (generator seed 11).

| Split (eval. learners) | Model | grp | rnd | grp $-$ rnd [95% CI] |
| --- | --- | --- | --- | --- |
| AS2009, split A (200) | Probe (tree) | 76.4 | 78.7 | $-$ 2.27 [ $-$ 2.93, $-$ 1.66] |
|  | AKT | 73.2 | 76.3 | $-$ 3.04 [ $-$ 3.87, $-$ 2.32] |
|  | simpleKT | 74.0 | 76.8 | $-$ 2.78 [ $-$ 3.56, $-$ 2.13] |
|  | sparseKT | 74.2 | 76.6 | $-$ 2.34 [ $-$ 2.99, $-$ 1.73] |
|  | qDKT | 62.8 | 66.3 | $-$ 3.49 [ $-$ 4.46, $-$ 2.53] |
|  | Population-only | 62.4 | 66.8 | $-$ 4.38 [ $-$ 5.77, $-$ 3.13] |
|  | Item-difficulty | 62.3 | 66.4 | $-$ 4.08 [ $-$ 5.30, $-$ 2.93] |
| AS2017, split 1 (39) | Probe (tree) | 79.4 | 81.3 | $-$ 1.94 [ $-$ 2.45, $-$ 1.29] |
|  | AKT | 73.0 | 74.5 | $-$ 1.47 [ $-$ 1.88, $-$ 1.00] |
|  | simpleKT | 73.2 | 74.7 | $-$ 1.44 [ $-$ 2.04, $-$ 0.74] |
|  | sparseKT | 70.7 | 72.3 | $-$ 1.68 [ $-$ 2.25, $-$ 0.98] |
|  | qDKT | 70.4 | 72.8 | $-$ 2.49 [ $-$ 3.28, $-$ 1.57] |
|  | Population-only | 66.7 | 68.7 | $-$ 1.98 [ $-$ 2.64, $-$ 1.22] |
|  | Item-difficulty | 61.5 | 62.2 | $-$ 0.76 [ $-$ 0.91, $-$ 0.60] |
| AS2017, split 3 (55) | Probe (tree) | 77.1 | 77.9 | $-$ 0.74 [ $-$ 1.26, $-$ 0.20] |
|  | AKT | 74.4 | 75.2 | $-$ 0.82 [ $-$ 1.30, $-$ 0.27] |
|  | simpleKT | 75.0 | 75.8 | $-$ 0.88 [ $-$ 1.38, $-$ 0.32] |
|  | sparseKT | 73.8 | 74.5 | $-$ 0.78 [ $-$ 1.46, $-$ 0.01] |
|  | qDKT | 71.3 | 73.3 | $-$ 2.04 [ $-$ 3.33, $-$ 0.70] |
|  | Population-only | 69.2 | 70.9 | $-$ 1.72 [ $-$ 3.01, $-$ 0.52] |
|  | Item-difficulty | 65.8 | 67.2 | $-$ 1.40 [ $-$ 2.39, $-$ 0.46] |

## Appendix G Training details and compute

#### Training.

Sequence models use pyKT’s model configurations, the first knowledge component of each question as concept input, up to 200 epochs and early stopping with patience 5 on validation AUC (pyKT’s training scripts use 10). Two settings differ from pyKT’s configuration files: AKT uses the learning rate $10^{-4}$ of pyKT’s AKT training script, and qDKT a batch size of 64. Each sequence model uses one configuration in every arm and is not retuned for G; Best-LR+ selects its decay setting and regularisation on each arm’s own validation fold. AKT and simpleKT retuned after the first version are separate rows and enter no hypothesis. Table 29 lists, per model, the training wrapper and its SHA-256, the epoch limit and patience, the arms and the GPU types of the fits, from the training ledger. Within each model the GPU types of the last completed runs are spread similarly across arms; no model has one arm on one GPU type and another arm on a different type throughout (released file of GPU types by model and arm).

#### Released scripts and freeze.

The input manifest (SHA-256 b0d4d0590e2b, Addendum v2.2, section 3) records file sizes, times and hashes, including training-script hashes where available. It covers files, not the code loaded at run time (Section S6). The results of the first version were frozen on 2026-12-10 at 12:00 EST and those of this version at V2_FREEZE, 2026-12-13 09:52:38 EST.

Table 29: Training ledger. Core block: the named fold fits of registration/named_cells.tsv in the registered ledger (checks/ledger_v24.py, Addendum v2.2, section 4.2(b),(e)), run after V2_FREEZE on queue and scheduler metadata only; 451 of 451 cells meet section 5.3 and 0 cells were missing at V2_FREEZE. The Addendum v2.3 and section 13.2 blocks are counted from the cell list of V2_FREEZE, because the ledger cannot key their cell lists; the total equals the 680 cells and 2,487 fold fits of V2_FREEZE. Post hoc, descriptive: code is the training wrapper and its SHA-256 in the registered-analysis manifest; Ep./pat. are the --epochs argument of the last completed run of each fold fit and the wrappers’ patience; 1,650.8 GPU hours is a job-level upper bound (elapsed time $\times$ allocated GPUs of the 4,016 jobs that ran a fit of this study, 2,687 of them CPU-only), including idle time of queue workers and other tasks they ran. <sup>*a*</sup> ledger definition (a run after a failed or cancelled run) / without runs that follow a job cancelled by its owner (all 680 cancelled jobs in the scheduler records since 2026-12-01 were cancelled by their owner). <sup>*b*</sup> GPU constraint of the queue task, as in the registered ledger / GPU type allocated to the job (late descriptive --cards input). <sup>*c*</sup> GPU type of the last completed run of each fold fit.

| Model | Code (SHA-256) | Ep./pat. | Arms | Fold fits | Runs | Retries<sup>*a*</sup> | Card ch.<sup>*b*</sup> | Card of last run<sup>*c*</sup> |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| *Core named cells (451 cells)* |  |  |  |  |  |  |  |  |
| Probe (tree) | kt12b_generic.py a2e79d9d | – / – | S, G<sub>*50*</sub>, G<sub>*70*</sub>, G<sub>*80*</sub>, R<sub>*70*</sub>, Rb<sub>*70*</sub>, Rc<sub>*70*</sub> | 240 | 338 | 40 / 0 | 0 / 0 | cpu 240 |
| DKT | kt17_more.py 663c3353 | 200 / 5 | S, G<sub>*50*</sub>, G<sub>*70*</sub>, G<sub>*80*</sub>, R<sub>*70*</sub>, PG<sub>*70*</sub> | 185 | 186 | 0 / 0 | 0 / 1 | a5000 156, rtx pro 6000 17, a6000 12 |
| SAKT | kt17_more.py 663c3353 | 200 / 5 | S, G<sub>*50*</sub>, G<sub>*70*</sub>, G<sub>*80*</sub>, R<sub>*70*</sub>, PG<sub>*70*</sub> | 185 | 186 | 0 / 0 | 0 / 0 | a5000 151, rtx pro 6000 19, a6000 15 |
| AKT | kt17_plugin.py 2ace5719 | 200 / 5 | S, G<sub>*50*</sub>, G<sub>*70*</sub>, G<sub>*80*</sub>, R<sub>*70*</sub>, Rb<sub>*70*</sub>, Rc<sub>*70*</sub> | 240 | 1,069 | 38 / 0 | 104 / 285 | a5000 203, a6000 20, rtx pro 6000 17 |
| simpleKT | kt17_plugin.py 2ace5719 | 200 / 5 | S, G<sub>*50*</sub>, G<sub>*70*</sub>, G<sub>*80*</sub>, R<sub>*70*</sub>, Rb<sub>*70*</sub>, Rc<sub>*70*</sub> | 240 | 865 | 0 / 0 | 95 / 258 | a5000 200, a6000 22, rtx pro 6000 18 |
| sparseKT | kt17_plugin.py 2ace5719 | 200 / 5 | S, G<sub>*50*</sub>, G<sub>*70*</sub>, G<sub>*80*</sub>, R<sub>*70*</sub>, Rb<sub>*70*</sub>, Rc<sub>*70*</sub> | 240 | 323 | 0 / 0 | 16 / 8 | a5000 206, a6000 29, rtx pro 6000 5 |
| DTransformer | kt17_more.py 663c3353 | 200 / 5 | S, G<sub>*50*</sub>, G<sub>*70*</sub>, G<sub>*80*</sub>, R<sub>*70*</sub>, PG<sub>*70*</sub> | 185 | 186 | 0 / 0 | 0 / 0 | rtx pro 6000 121, a6000 64 |
| qDKT | kt17_plugin.py 2ace5719 | 200 / 5 | S, G<sub>*50*</sub>, G<sub>*70*</sub>, G<sub>*80*</sub>, R<sub>*70*</sub>, Rb<sub>*70*</sub>, Rc<sub>*70*</sub>, PG<sub>*70*</sub> | 245 | 351 | 5 / 0 | 13 / 95 | a5000 140, a6000 55, rtx pro 6000 50 |
| qdktb | kt17_backoff.py 1e6dc21e | 200 / 5 | S, G<sub>*50*</sub>, G<sub>*70*</sub>, G<sub>*80*</sub>, R<sub>*70*</sub>, PG<sub>*70*</sub> | 185 | 186 | 0 / 0 | 0 / 0 | a5000 118, rtx pro 6000 53, a6000 14 |
| Best-LR+ | kt25_bestlrplus.py 027f079e | – / – | S, G<sub>*50*</sub>, G<sub>*60*</sub>, G<sub>*70*</sub>, G<sub>*80*</sub>, G<sub>*90*</sub>, R<sub>*70*</sub>, PG<sub>*70*</sub> | 155 | 305 | 0 / 0 | 0 / 0 | cpu 155 |
| CoKT-style | kt17_cokt.py 4c5dbfe7 | 200 / 5 | S, G<sub>*50*</sub>, G<sub>*70*</sub>, G<sub>*80*</sub>, R<sub>*70*</sub>, PG<sub>*70*</sub> | 155 | 196 | 0 / 0 | 0 / 10 | a5000 122, rtx pro 6000 33 |
| Core total |  |  |  | 2,255 | 4,191 | 83 / 0 | 228 / 657 |  |
| *Addendum v2.3 experiments* |  |  |  |  |  |  |  |  |
|  |  |  | 228 cells | 228 | – | – | – |  |
| *Section 13.2 PG refits* |  |  |  |  |  |  |  |  |
|  |  |  | 1 cell | 4 | – | – | – |  |
| *All named cells* |  |  |  |  |  |  |  |  |
|  |  |  | 680 cells | 2,487 |  |  |  |  |

## Appendix H Related work in detail

In learning analytics, post-hoc evaluation of dropout predictors overstates their accuracy in deployment [46], and cross-validation within a course session shows a small but persistent positive bias against evaluation on a future session, in many cases larger than the differences between algorithms [8]. Classmates’ data carry predictive signal for student models [44], and models validated on one school population generalise worse to others [28]. On the comparison of model families, Gervet et al. [9] and Schmucker et al. [39] showed that feature-based logistic models rival deep KT under controlled protocols. In language modelling, size-matched controls show that much of the drop on later data comes from training on the past rather than from having less data [17]. Similar recommendations exist for MOOC prediction [8] and recommender systems [14, 11]; for student models, they revise the learner-level cross-validation recommended by Pelánek [34].

#### Models that pool information across learners.

Several KT methods use other learners’ data at prediction time, for example by retrieving similar learners [25], by retrieving other learners’ histories leading up to related questions [27] or by looking up how other learners performed after similar response patterns [21]. Such methods may depend more on which learners’ data are available; this motivates including a CoKT-style model and a population-statistics probe among the models we evaluate.

Table 30: Closest prior and concurrent work by design element: same scored set, amount-matched control, negative control, seen-item restriction, interval-based flip rule, standard KT benchmarks.

| Work | Same set | Amount | Neg. ctrl | Seen items | Flip rule | KT bench. |
| --- | --- | --- | --- | --- | --- | --- |
| Pelánek [34] | not stated | not stated | not stated | not stated | not stated | no |
| Effenberger and Pelánek [6] | not stated | not stated | not stated | not stated | not stated | no |
| Lazaridou et al. [17] | yes | yes | not stated | not stated | not stated | no |
| Justen et al. [15] | yes | yes | not stated | not stated | not stated | no |
| Ji et al. [14] | yes | not stated | not stated | not stated | not stated | no |
| Gusak et al. [11] | no | not stated | not stated | not stated | not stated | no |
| Pan et al. [29] | not stated | not stated | not stated | yes | partly | yes |
| Jdidou [13] | no | not stated | not stated | partly | partly | yes |
| Saputra [38] | not stated | partly | not stated | not stated | partly | yes |
| KT-Timeline (this paper) | yes | approximate | yes | yes | yes | yes |

## Appendix I Reconstruction and additional checks

These post hoc checks keep the registered rosters, evidence labels and decision rules. Each is a reconstruction from saved outputs, a reanalysis of scored predictions or a test with synthetic inputs, and none of them dates the first reading of a result.

### I.1 Which clocks support a week across learners?

Our post hoc check required a provider statement that the release preserves ordering and elapsed days across learners, allowing a common shift. The registered grades support both uses on Algebra05 ( $+0.63$ / $+0.56$), Bridge06 ( $+3.28$ / $+1.49$), NIPS34 ( $+3.61$ / $+1.07$), and XES3G5M ( $+13.89$ / $+3.75$) (fold-paired full-period and first-week medians in AUC points). We found explicit confirmation for no benchmark (see provider_evidence.tsv and provider_sources.tsv). The AS2017 dictionary gives problem starts in Unix seconds without establishing a common offset, and conversions from local time on other benchmarks can introduce daylight-saving steps.

We take the unweighted median across benchmarks of the six-model fold-paired $S-G$ medians, using $q=0.7$ for the full period and all eligible benchmarks for the week. Within each model we weight windows $[T,T+7\,\mathrm{days})$ by scored events, requiring all named fits, at least 2,000 events and 50 learners, with NIPS34 windows ending before 20 March 2020 UTC on the release clock. A vote requires a median of at least $+1$ point and a positive lower endpoint of the 95% interval in each of the original, shared- $S$ and fold-paired analyses, with a strict majority determining the registered lead only in the full pool. For H1, the counts of positive $S-PG$ lower limits among the original benchmarks with registered ordering (including AS2009) are 3/3, 3/3, 3/3, 2/3, and 3/3 for DKT, SAKT, DTransformer, qdktb and CoKT, respectively. Restricting the H1 roster to clocks graded for both order and days leaves Algebra and NeurIPS tasks 3–4. Each H1 model has 2/2 positive lower bounds there. This subset has two benchmarks, fewer than the original coverage threshold of four.

| Clock evidence | Full $+$ | Full gap | Week $N$ | Week gap | Votes | Sens. |
| --- | --- | --- | --- | --- | --- | --- |
| All releases | 10/10 | $+3.07$ | 8 | $+1.28$ | 5/8 (0) | 5/8 (0) |
| Registered order and days | 4/4 | $+3.45$ | 4 | $+1.28$ | 3/4 (0) | 3/4 (0) |
| Provider confirmation | NE ( $n=0$) | NE | 0 | NE | NE | NE |

Full $+$ counts positive estimates with positive lower limits. Votes are $k/N$ with undefined votes $u$ in parentheses. Sens. omits the shared- $S$ requirement. NE denotes an empty set with no estimable median or vote. These descriptive summaries leave all registered decisions intact. The supplement gives the window weights and all versions, including AS2017 with original seeds ( $+2.03$) and with seeds common across arms, windows and folds per model ( $+1.96$).

The recorded times are those of problem starts and answers, not of feedback. At $q=0.7$ on NIPS34, 41,910 of 81,077 post-cutoff targets have a predecessor in the same or a later recorded minute, and no target has a recorded presentation time. The earlier-minute subset reuses predictions from the original histories. All window counts use the release clock. With full-period vocabularies, the comparison concerns fixed models scored retrospectively on the release clock, not what was feasible at $T$.

#### Repeated learners across cut-offs (post hoc).

We reconstructed window membership from the question-level files, excluding input-only positions and padding. The reconstructed learner and event totals agree with the stored counts in every measured window. The same response never entered multiple eligible windows, but the same learner could contribute to several.

On ASSISTments 2017, the 10554 responses correspond to 193 learner–window memberships among 173 learners, of whom 20 contribute more than once. On NeurIPS tasks 3–4, the lead calculation has 367 such learners among 595 (33420 events), compared with 396 among 671 (40478 events) for all eligible windows. The overlap tables report both pools for every timed benchmark and give all pairwise intersections. Because learners repeat, the windows are not independent samples.

### I.2 Fold, seed and window sensitivity (post hoc)

The registered intervals condition on the observed training population, including the prefixes available to PG. Paired draws reuse the same fold indices across arms, whereas fixed-fit draws resample only test learners. The 5 fits overlap in their training learners and are not independent samples of training populations; the accompanying cells.tsv and fits.tsv give intervals, valid draw counts and seed membership by fold.

Table 31: Post hoc comparison with the registered results (Reg.). H1 lists passes out of 5 for DKT, SAKT, DTransformer, qdktb and CoKT in order. Each needs 4. Other rows count positive points for H3 and positive lower bounds otherwise.

|  | Reg. | Paired | Fixed | Common | All | L $\times$ I | Unread | Omit CoKT |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H1 | 4,4,4,4,5 | 5,4,4,4,5 | 5,5,5,4,5 | 5,4,5,5,5 | 5,4,5,4,5 | 4,3,4,3,5 | 12/16 | 4,4,4,4 |
| H2 | 18/18 | 18/18 | 18/18 | 18/18 | 18/18 | 18/18 | 15/15 | – |
| H3 | 79/106 | 78/106 | – | – | 77/106 | 79/106 | 33/47 | 74/98 |
| H4 | 22/22 | 22/22 | – | 8/8<sup>*∗*</sup> | 22/22 | 22/22 | 5/5 | 20/20 |
| H5 | 11/11 | 11/11 | – | 4/4<sup>*∗*</sup> | 11/11 | 10/11 | 7/11 | 10/10 |

H1 (mixed) holds with the registered, paired, fixed and common-seed intervals, although only seed 0 is shared across CoKT fits. Learner-by-item resampling is stricter: the lower bounds move from $+0.04$ to $-0.05$ points for SAKT on Algebra and from $+0.10$ to $-0.15$ for qdktb on EdNet, and H1 does not hold. H2 (exploratory) holds in every complete comparison, whereas H1 does not hold on the historical unread subset.

H3 (mixed) retains a positive majority under balanced fold pairing and after excluding CoKT. H4 and H5 (exploratory) hold on their registered rosters and on reduced rosters without CoKT. Counting all CoKT cells as missing instead leaves H1, H4 and H5 short of required coverage (16/25, 20/22 and 10/11 passes), extending the historical mismatch check beyond its original scope.

For H5, learner-by-item resampling leaves SAKT below the rule, while shared S gives 11/11. The historical unread branch checked $q=0.7$ alone and does not hold (7/11, 4 missing records), whereas masking that window solely for the 5 original models gives 11/11. Applying disclosed and unresolved hits on either arm to each window (unspecified cutoffs match all) also leaves it below the rule under fixed event weights (3/11, 8 empty pools), with DTransformer retaining $q=0.5,0.8$ and qdktb and Best-LR+ retaining all eligible windows.

### I.3 Paired controls (post hoc)

#### Scoring period.

The earlier exploratory comparison found positive post-cutoff $R-G$ in 39 of 40 cells. For secondary analysis 27, we estimate the change from before to after $T$ at $q=0.7$, using the same 2000 learner draws in both periods, across arms and across fixed fits. Both pre-cutoff fits can use records later than the target, and the populations scored in the two periods can differ.

Table 32: Changes in policy gaps. Columns $+$, $-$ and $\ni 0$ classify the 95% intervals for the change as positive, negative or including zero. The next columns count pre-cutoff intervals strictly inside each bound in AUC points, with the wider bound a sensitivity check. $B$ is the minimum valid draw count.

| Roster | Gap | Valid/eligible | $+$ | $-$ | $\ni 0$ | $\pm 0.37$ | $\pm 1$ | $B$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Stored C roster | $S-G$ | 98/98 | 88 | 0 | 10 | 54 | 90 | 2000 |
| Stored C roster | $R-G$ | 98/98 | 88 | 1 | 9 | 68 | 96 | 2000 |
| H3 roster | $S-G$ | 106/106 | 95 | 0 | 11 | 59 | 98 | 2000 |
| H3 roster | $R-G$ | 106/106 | 94 | 1 | 11 | 75 | 104 | 2000 |
| With ablations | $S-G$ | 122/122 | 107 | 0 | 15 | 65 | 110 | 2000 |
| With ablations | $R-G$ | 122/122 | 107 | 1 | 14 | 84 | 119 | 2000 |

#### Within-item discrimination.

Secondary analysis 2 pools concordant correct–incorrect pairs over items and divides by the number of same-item pairs, giving ties half credit. We recovered the stored two-level intervals and decomposed the pooled gap in every draw as $w\Delta_{\rm same}+(1-w)\Delta_{\rm diff}$, where $w$ is the same-item share of all pairs. The contribution comparison measures how pairs enter the pooled gap and does not identify a learning mechanism.

Table 33: Within-item AUC in points for AKT, first alphabetically among the published implementations. Across the $n$ evaluable implementations, signs count within-item gap intervals above, below and including zero. The last column counts positive lower bounds for $(1-w)\Delta_{\rm diff}-w\Delta_{\rm same}$ over the fixed roster.

| Benchmark | $w$ (%) | S | G | $S-G$ [95% interval] | $n$ | Signs | $k/8$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AS2017 | 0.0914 | 69.36 | 66.62 | $+2.74\,[+2.35,+3.35]$ | 8 | 7/0/1 | 8/8 |
| NIPS34 | 0.1838 | 73.16 | 71.42 | $+1.74\,[+1.50,+2.01]$ | 8 | 8/0/0 | 8/8 |
| AS2009 | 0.0132 | 68.93 | 66.99 | $+1.94\,[+0.83,+2.96]$ | 8 | 3/0/5 | 7/8 |
| Algebra 2005 | 0.0130 | 67.33 | 66.90 | $+0.43\,[-0.13,+1.00]$ | 8 | 4/0/4 | 8/8 |
| EdNet | 0.0148 | 61.37 | 60.75 | $+0.63\,[+0.03,+1.29]$ | 8 | 5/0/3 | 7/8 |
| AS2012 | 0.0068 | 71.21 | 69.40 | $+1.81\,[+1.44,+2.25]$ | 8 | 8/0/0 | 8/8 |
| Bridge 2006 | 0.0038 | 63.88 | 62.82 | $+1.05\,[+0.54,+1.66]$ | 8 | 8/0/0 | 8/8 |
| XES3G5M | 0.1607 | 74.69 | 71.18 | $+3.51\,[+3.29,+3.73]$ | 8 | 8/0/0 | 8/8 |
| Junyi 2015 | 0.4489 | 69.52 | 69.21 | $+0.32\,[+0.24,+0.40]$ | 7 | 7/0/0 | 7/8 |
| Slepemapy | 0.1822 | 77.97 | 77.48 | $+0.49\,[+0.43,+0.55]$ | 7 | 7/0/0 | 7/8 |

### I.4 School composition, the row control and simulation precision

#### School composition (post hoc).

On ASSISTments 2017, we removed each school in turn from scoring, keeping the fits and the original 3 eligible first weeks and weighting the weeks by retained event counts. The registered full-period median was 4.20 points and the registered H5 conjunction held (exploratory), but not in the learner-by-item version. We retain the original windows even if a reduced window falls below threshold. The paired median’s lower bound stayed positive in 4 of 4 deletions and the conjunction held in 3 of 4, with the SAKT interval moving from $[0.26,1.47]$ to $[-0.07,1.66]$ on removal of the school with 65.4% of events at $q=0.5$. When the weeks are screened again after each deletion, the conjunction holds in 0/3 evaluable deletions (Section S13).

Table 34: School shares and $S-G$ on ASSISTments 2017 (post hoc). Columns follow descending full-period event share at $q=0.7$. The upper panel gives each share in percent, including ineligible weeks. Stars mark the original eligible weeks. The lower panel gives AUC points with 95% intervals. The last column resamples whole schools.

| Scored mask | Events | Share 1 | Share 2 | Share 3 | Share 4 | Schools |
| --- | --- | --- | --- | --- | --- | --- |
| Full period | 51668 | 37.0 | 24.7 | 21.0 | 17.2 | 4 |
| $q=0.5$ <sup>*∗*</sup> | 2915 | 0.0 | 65.4 | 34.6 | 0.0 | 2 |
| $q=0.6$ | 1941 | 50.6 | 29.2 | 20.1 | 0.1 | 4 |
| $q=0.7$ <sup>*∗*</sup> | 2928 | 18.1 | 48.2 | 18.2 | 15.6 | 4 |
| $q=0.8$ <sup>*∗*</sup> | 4711 | 22.9 | 35.9 | 6.9 | 34.3 | 4 |
| $q=0.9$ | 2674 | 43.9 | 16.0 | 40.1 | 0.0 | 3 |
| Statistic | All | Drop 1 | Drop 2 | Drop 3 | Drop 4 | Cluster CI |
| Median | $4.20$ $[3.68,4.55]$ | $3.85$ $[3.43,4.28]$ | $4.71$ $[4.23,5.08]$ | $3.60$ $[2.97,4.00]$ | $4.35$ $[3.84,4.76]$ | $[2.63,5.49]$ |
| $4.20$ |  |  |  |  |  |  |
| $[3.68,4.55]$ |  |  |  |  |  |  |
| $3.85$ |  |  |  |  |  |  |
| $[3.43,4.28]$ |  |  |  |  |  |  |
| $4.71$ |  |  |  |  |  |  |
| $[4.23,5.08]$ |  |  |  |  |  |  |
| $3.60$ |  |  |  |  |  |  |
| $[2.97,4.00]$ |  |  |  |  |  |  |
| $4.35$ |  |  |  |  |  |  |
| $[3.84,4.76]$ |  |  |  |  |  |  |
| Probe | $2.38$ $[1.87,2.93]$ | $2.07$ $[1.56,2.58]$ | $2.85$ $[2.01,3.60]$ | $2.35$ $[1.81,2.88]$ | $2.47$ $[1.89,3.08]$ | $[1.91,3.33]$ |
| $2.38$ |  |  |  |  |  |  |
| $[1.87,2.93]$ |  |  |  |  |  |  |
| $2.07$ |  |  |  |  |  |  |
| $[1.56,2.58]$ |  |  |  |  |  |  |
| $2.85$ |  |  |  |  |  |  |
| $[2.01,3.60]$ |  |  |  |  |  |  |
| $2.35$ |  |  |  |  |  |  |
| $[1.81,2.88]$ |  |  |  |  |  |  |
| $2.47$ |  |  |  |  |  |  |
| $[1.89,3.08]$ |  |  |  |  |  |  |
| AKT | $1.87$ $[1.31,2.42]$ | $1.53$ $[0.95,2.11]$ | $2.42$ $[1.66,3.11]$ | $1.84$ $[1.24,2.41]$ | $1.92$ $[1.26,2.56]$ | $[1.30,2.86]$ |
| $1.87$ |  |  |  |  |  |  |
| $[1.31,2.42]$ |  |  |  |  |  |  |
| $1.53$ |  |  |  |  |  |  |
| $[0.95,2.11]$ |  |  |  |  |  |  |
| $2.42$ |  |  |  |  |  |  |
| $[1.66,3.11]$ |  |  |  |  |  |  |
| $1.84$ |  |  |  |  |  |  |
| $[1.24,2.41]$ |  |  |  |  |  |  |
| $1.92$ |  |  |  |  |  |  |
| $[1.26,2.56]$ |  |  |  |  |  |  |
| simpleKT | $2.19$ $[1.58,2.79]$ | $1.89$ $[1.26,2.49]$ | $2.42$ $[1.51,3.16]$ | $2.20$ $[1.51,2.85]$ | $2.35$ $[1.61,3.02]$ | $[1.72,2.98]$ |
| $2.19$ |  |  |  |  |  |  |
| $[1.58,2.79]$ |  |  |  |  |  |  |
| $1.89$ |  |  |  |  |  |  |
| $[1.26,2.49]$ |  |  |  |  |  |  |
| $2.42$ |  |  |  |  |  |  |
| $[1.51,3.16]$ |  |  |  |  |  |  |
| $2.20$ |  |  |  |  |  |  |
| $[1.51,2.85]$ |  |  |  |  |  |  |
| $2.35$ |  |  |  |  |  |  |
| $[1.61,3.02]$ |  |  |  |  |  |  |
| sparseKT | $1.72$ $[1.20,2.26]$ | $1.52$ $[0.98,2.08]$ | $2.10$ $[1.33,2.80]$ | $1.68$ $[1.07,2.24]$ | $1.75$ $[1.17,2.34]$ | $[1.27,2.43]$ |
| $1.72$ |  |  |  |  |  |  |
| $[1.20,2.26]$ |  |  |  |  |  |  |
| $1.52$ |  |  |  |  |  |  |
| $[0.98,2.08]$ |  |  |  |  |  |  |
| $2.10$ |  |  |  |  |  |  |
| $[1.33,2.80]$ |  |  |  |  |  |  |
| $1.68$ |  |  |  |  |  |  |
| $[1.07,2.24]$ |  |  |  |  |  |  |
| $1.75$ |  |  |  |  |  |  |
| $[1.17,2.34]$ |  |  |  |  |  |  |
| qDKT | $3.58$ $[2.74,4.39]$ | $3.32$ $[2.49,4.15]$ | $4.05$ $[2.80,5.20]$ | $3.70$ $[2.79,4.51]$ | $3.45$ $[2.59,4.20]$ | $[3.20,4.09]$ |
| $3.58$ |  |  |  |  |  |  |
| $[2.74,4.39]$ |  |  |  |  |  |  |
| $3.32$ |  |  |  |  |  |  |
| $[2.49,4.15]$ |  |  |  |  |  |  |
| $4.05$ |  |  |  |  |  |  |
| $[2.80,5.20]$ |  |  |  |  |  |  |
| $3.70$ |  |  |  |  |  |  |
| $[2.79,4.51]$ |  |  |  |  |  |  |
| $3.45$ |  |  |  |  |  |  |
| $[2.59,4.20]$ |  |  |  |  |  |  |
| DKT | $2.19$ $[1.48,2.89]$ | $2.16$ $[1.39,2.92]$ | $2.22$ $[1.40,2.99]$ | $2.09$ $[1.30,2.81]$ | $2.31$ $[1.52,3.05]$ | $[1.76,2.76]$ |
| $2.19$ |  |  |  |  |  |  |
| $[1.48,2.89]$ |  |  |  |  |  |  |
| $2.16$ |  |  |  |  |  |  |
| $[1.39,2.92]$ |  |  |  |  |  |  |
| $2.22$ |  |  |  |  |  |  |
| $[1.40,2.99]$ |  |  |  |  |  |  |
| $2.09$ |  |  |  |  |  |  |
| $[1.30,2.81]$ |  |  |  |  |  |  |
| $2.31$ |  |  |  |  |  |  |
| $[1.52,3.05]$ |  |  |  |  |  |  |
| SAKT | $0.87$ $[0.26,1.47]$ | $0.89$ $[0.24,1.54]$ | $0.76$ $[-0.07,1.66]$ | $0.94$ $[0.25,1.63]$ | $0.78$ $[0.14,1.43]$ | $[0.25,1.25]$ |
| $0.87$ |  |  |  |  |  |  |
| $[0.26,1.47]$ |  |  |  |  |  |  |
| $0.89$ |  |  |  |  |  |  |
| $[0.24,1.54]$ |  |  |  |  |  |  |
| $0.76$ |  |  |  |  |  |  |
| $[-0.07,1.66]$ |  |  |  |  |  |  |
| $0.94$ |  |  |  |  |  |  |
| $[0.25,1.63]$ |  |  |  |  |  |  |
| $0.78$ |  |  |  |  |  |  |
| $[0.14,1.43]$ |  |  |  |  |  |  |
| DTransformer | $2.51$ $[1.84,3.20]$ | $2.22$ $[1.51,2.96]$ | $2.94$ $[2.00,3.87]$ | $2.43$ $[1.72,3.11]$ | $2.60$ $[1.86,3.35]$ | $[1.90,3.46]$ |
| $2.51$ |  |  |  |  |  |  |
| $[1.84,3.20]$ |  |  |  |  |  |  |
| $2.22$ |  |  |  |  |  |  |
| $[1.51,2.96]$ |  |  |  |  |  |  |
| $2.94$ |  |  |  |  |  |  |
| $[2.00,3.87]$ |  |  |  |  |  |  |
| $2.43$ |  |  |  |  |  |  |
| $[1.72,3.11]$ |  |  |  |  |  |  |
| $2.60$ |  |  |  |  |  |  |
| $[1.86,3.35]$ |  |  |  |  |  |  |
| qdktb | $3.60$ $[2.77,4.41]$ | $3.29$ $[2.44,4.09]$ | $4.02$ $[2.76,5.17]$ | $3.66$ $[2.78,4.46]$ | $3.62$ $[2.77,4.42]$ | $[3.12,4.39]$ |
| $3.60$ |  |  |  |  |  |  |
| $[2.77,4.41]$ |  |  |  |  |  |  |
| $3.29$ |  |  |  |  |  |  |
| $[2.44,4.09]$ |  |  |  |  |  |  |
| $4.02$ |  |  |  |  |  |  |
| $[2.76,5.17]$ |  |  |  |  |  |  |
| $3.66$ |  |  |  |  |  |  |
| $[2.78,4.46]$ |  |  |  |  |  |  |
| $3.62$ |  |  |  |  |  |  |
| $[2.77,4.42]$ |  |  |  |  |  |  |
| CoKT-style | $3.10$ $[2.45,3.79]$ | $2.85$ $[2.14,3.50]$ | $3.39$ $[2.40,4.34]$ | $3.07$ $[2.33,3.76]$ | $3.21$ $[2.40,3.97]$ | $[2.62,3.87]$ |
| $3.10$ |  |  |  |  |  |  |
| $[2.45,3.79]$ |  |  |  |  |  |  |
| $2.85$ |  |  |  |  |  |  |
| $[2.14,3.50]$ |  |  |  |  |  |  |
| $3.39$ |  |  |  |  |  |  |
| $[2.40,4.34]$ |  |  |  |  |  |  |
| $3.07$ |  |  |  |  |  |  |
| $[2.33,3.76]$ |  |  |  |  |  |  |
| $3.21$ |  |  |  |  |  |  |
| $[2.40,3.97]$ |  |  |  |  |  |  |
| Best-LR+ | $1.32$ $[0.92,1.72]$ | $1.19$ $[0.74,1.63]$ | $1.65$ $[1.22,2.12]$ | $1.42$ $[0.96,1.83]$ | $1.16$ $[0.68,1.58]$ | $[1.10,1.56]$ |
| $1.32$ |  |  |  |  |  |  |
| $[0.92,1.72]$ |  |  |  |  |  |  |
| $1.19$ |  |  |  |  |  |  |
| $[0.74,1.63]$ |  |  |  |  |  |  |
| $1.65$ |  |  |  |  |  |  |
| $[1.22,2.12]$ |  |  |  |  |  |  |
| $1.42$ |  |  |  |  |  |  |
| $[0.96,1.83]$ |  |  |  |  |  |  |
| $1.16$ |  |  |  |  |  |  |
| $[0.68,1.58]$ |  |  |  |  |  |  |

#### Sensitivity of the row control (post hoc).

For H3 (mixed), $D=(R-G)-(S-R)$ was positive in 79/106 registered pairs, including 78 with $G\leq R\leq S$ and $S>G$. The balanced and paired records agree on 78/106 positive points using equal fold weights, common seeds, shared fold draws and the same R samples in both terms. Only simpleKT on EdNet changed point sign ( $+0.045$ to $-0.011$), and 3 intervals changed category.

Table 35: Stability of $D$ on the fixed grid (post hoc). Each triple counts intervals above, touching or crossing, and below zero. The final columns count changed point signs and interval categories. The screen requires both fitting and selection target-count ratios $R/G$ in $[0.95,1.05]$ for every fold and draw.

|  |  | Registered |  | Balanced / paired |  | Changes |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Group | Pairs | $D>0$ | Intervals | $D>0$ | Intervals | Sign | CI |
| Algebra 2005 | 11 | 2 | 0/10/1 | 2 | 0/9/2 | 0 | 1 |
| ASSISTments 2009 | 11 | 6 | 4/6/1 | 6 | 5/4/2 | 0 | 2 |
| ASSISTments 2012 | 11 | 11 | 11/0/0 | 11 | 11/0/0 | 0 | 0 |
| ASSISTments 2017 | 11 | 11 | 11/0/0 | 11 | 11/0/0 | 0 | 0 |
| Bridge 2006 | 11 | 11 | 11/0/0 | 11 | 11/0/0 | 0 | 0 |
| EdNet | 11 | 6 | 2/9/0 | 5 | 2/9/0 | 1 | 0 |
| Junyi 2015 | 9 | 9 | 9/0/0 | 9 | 9/0/0 | 0 | 0 |
| NeurIPS tasks 3–4 | 11 | 11 | 11/0/0 | 11 | 11/0/0 | 0 | 0 |
| Slepemapy | 9 | 1 | 1/2/6 | 1 | 1/2/6 | 0 | 0 |
| XES3G5M | 11 | 11 | 11/0/0 | 11 | 11/0/0 | 0 | 0 |
| All pairs | 106 | 79 | 71/27/8 | 78 | 72/24/10 | 1 | 3 |
| Screen met | 51 | 43 | 43/2/6 | 43 | 43/2/6 | 0 | 0 |
| Screen missed | 55 | 36 | 28/25/2 | 35 | 29/22/4 | 1 | 3 |
| One R draw | 66 | 47 | 43/16/7 | 47 | 43/15/8 | 0 | 1 |
| Three R draws | 40 | 32 | 28/11/1 | 31 | 29/9/2 | 1 | 2 |

#### Monte Carlo precision (post hoc).

We reconstructed the original draws for H1–H3 from frozen per-fit vectors and matched H4–H6 to stored diagnostics by benchmark, model or pair, arm contrast and version. Among 186 directions, 4 met $|\hat{p}-0.025|<2\,\mathrm{SE}$, where $\mathrm{SE}=\sqrt{\hat{p}(1-\hat{p})/B_{\rm valid}}$ and the opposite tail includes ties at zero. At 20000 draws, only simpleKT on ASSISTments 2009 changed interval category, from crossing zero to above it, leaving the registered point-count rule unchanged.

Table 36: Original draws and post hoc precision checks. Valid draws are per direction, missing draws are summed, and the Near column reapplies the same threshold after resampling. For H3 the reference direction is the point sign. For H6 the two sides of each comparison have opposite reference directions.

| Rule | Directions | $B$ | Valid | Missing | Flagged | Rerun | Near | CI changes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H1 | 25 | 1000 | 1000 | 0 | 2 | 2 | 0 | 0 |
| H2 | 18 | 1000 | 1000 | 0 | 0 | 0 | 0 | 0 |
| H3 | 106 | 1000 | 1000 | 0 | 2 | 2 | 2 | 1 |
| H4 | 22 | 1000 | 1000 | 0 | 0 | 0 | 0 | 0 |
| H5 | 11 | 2000 | 2000 | 0 | 0 | 0 | 0 | 0 |
| H6 | 4 | 2000 | 2000 | 0 | 0 | 0 | 0 | 0 |

|  | Original |  |  | Post hoc, $B=20000$ |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| Direction | $\hat{p}$ | SE | CI | $\hat{p}$ | SE | CI |
| H1, EdNet, DKT | 0.02700 | 0.00513 | $[-0.006,0.803]$ | 0.03135 | 0.00123 | $[-0.022,0.768]$ |
| H1, EdNet, DTransformer | 0.03300 | 0.00565 | $[-0.021,0.927]$ | 0.02940 | 0.00119 | $[-0.017,0.950]$ |
| H3, Algebra 2005, SAKT | 0.02200 | 0.00464 | $[-0.674,-0.007]$ | 0.02410 | 0.00108 | $[-0.654,-0.002]$ |
| H3, AS2009, simpleKT | 0.03100 | 0.00548 | $[-0.043,1.690]$ | 0.02355 | 0.00107 | $[0.009,1.689]$ |

#### Scope.

The earlier school-grouped experiment changed the training sample, and our deletions assess the observed schools, whose number is below the 10-school threshold for interpreting cluster intervals. The row control changes contributors and histories even when supervision passes the screen, and the components offset each other in 3 pairs. The tail shares describe simulation precision for the existing fits and leave all registered decisions and evidence labels intact.

### I.5 Changes in the order of model pairs

#### Named comparisons and fit scope.

This post hoc audit retains the exploratory H6 verdict (holds, no unread conjunction) for local Best-LR+ minus base qDKT and minus qdktb, the local back-off, on the same post- $T$ events of NeurIPS tasks 3–4 at $q=0.7$. At seed 0, both S intervals lie below zero and both PG intervals above zero, as required separately for each pair at full precision with the five fixed folds. Both pairs also pass with shared fold draws, at every available seed, after averaging seed AUCs within each fold, on each overlapping learner re-split and under the specified fold-0 retuning.

|  | Against base qDKT |  | Against qdktb |  |
| --- | --- | --- | --- | --- |
| AUC points | S | PG | S | PG |
| Seed 0, fixed | $-0.55\,[-0.77,-0.31]$ | $+3.07\,[+2.43,+3.74]$ | $-0.72\,[-0.95,-0.50]$ | $+2.07\,[+1.60,+2.56]$ |
| Seed 0, shared | $-0.55\,[-0.79,-0.30]$ | $+3.07\,[+2.43,+3.75]$ | $-0.72\,[-0.96,-0.49]$ | $+2.07\,[+1.57,+2.62]$ |
| Seed 1, fixed | $-0.64\,[-0.87,-0.40]$ | $+3.06\,[+2.43,+3.69]$ | $-0.81\,[-1.02,-0.61]$ | $+1.99\,[+1.51,+2.48]$ |
| Seed 2, fixed | $-0.62\,[-0.84,-0.39]$ | $+3.05\,[+2.40,+3.71]$ | $-0.76\,[-0.96,-0.55]$ | $+1.99\,[+1.50,+2.51]$ |
| All/common, fixed | $-0.60\,[-0.82,-0.37]$ | $+3.06\,[+2.44,+3.71]$ | $-0.77\,[-0.97,-0.56]$ | $+2.02\,[+1.54,+2.50]$ |
| All/common, shared | $-0.60\,[-0.83,-0.36]$ | $+3.06\,[+2.41,+3.73]$ | $-0.77\,[-0.98,-0.55]$ | $+2.02\,[+1.53,+2.53]$ |
| Before | $-0.80\,[-1.04,-0.55]$ | $+1.17\,[+0.67,+1.68]$ | $-0.92\,[-1.14,-0.69]$ | $+0.69\,[+0.32,+1.06]$ |
| From | $+0.05\,[-0.42,+0.56]$ | $+8.95\,[+7.25,+10.73]$ | $-0.25\,[-0.70,+0.18]$ | $+6.07\,[+4.83,+7.33]$ |
| From $-$ before | $+0.85\,[+0.35,+1.41]$ | $+7.78\,[+6.10,+9.58]$ | $+0.67\,[+0.20,+1.14]$ | $+5.38\,[+4.15,+6.64]$ |
| Earlier minutes | $-0.54\,[-0.85,-0.23]$ | $+2.51\,[+1.74,+3.35]$ | $-0.76\,[-1.06,-0.47]$ | $+1.60\,[+1.00,+2.25]$ |
| Modal class | $-0.55\,[-0.80,-0.26]$ | $+3.07\,[+2.18,+4.09]$ | $-0.72\,[-0.96,-0.46]$ | $+2.07\,[+1.38,+2.87]$ |
| Learner $\times$ class | $-0.55\,[-1.01,+0.01]$ | $+3.07\,[+1.69,+4.52]$ | $-0.72\,[-1.15,-0.22]$ | $+2.07\,[+1.05,+3.14]$ |
| Modal $\times$ class | $-0.55\,[-1.04,-0.09]$ | $+3.07\,[+1.48,+4.67]$ | $-0.72\,[-1.20,-0.29]$ | $+2.07\,[+0.85,+3.26]$ |
| Learner $\times$ item | $-0.55\,[-0.90,-0.21]$ | $+3.07\,[+2.08,+4.05]$ | $-0.72\,[-1.08,-0.40]$ | $+2.07\,[+1.30,+2.88]$ |
| S recipe in PG | $-0.55\,[-0.77,-0.31]$ | $+3.11\,[+2.47,+3.78]$ | $-0.72\,[-0.95,-0.50]$ | $+2.10\,[+1.63,+2.60]$ |
| Retuned comparison | $-0.54\,[-0.76,-0.30]$ | $+3.34\,[+2.65,+4.08]$ | $-0.68\,[-0.92,-0.44]$ | $+2.09\,[+1.59,+2.59]$ |
| Re-split 1 | $-0.59\,[-0.77,-0.42]$ | $+1.88\,[+1.41,+2.33]$ | $-0.69\,[-0.88,-0.52]$ | $+1.34\,[+0.96,+1.70]$ |
| Re-split 2 | $-0.51\,[-0.74,-0.28]$ | $+2.98\,[+2.32,+3.69]$ | $-0.68\,[-0.89,-0.48]$ | $+1.85\,[+1.37,+2.31]$ |
| Re-split 3 | $-0.49\,[-0.70,-0.27]$ | $+2.48\,[+1.82,+3.15]$ | $-0.65\,[-0.84,-0.45]$ | $+1.54\,[+1.06,+2.03]$ |

95% percentile intervals use 2,000 paired draws, resampling learners by default and conditioning on fitted models and observed PG prefixes. Folds have equal weights. Shared draws resample folds jointly across arms and models. All/common uses the same seeds 0, 1, 2 in every fold and arm, with deterministic Best-LR+. Both date strata exceed 2,000 events and 50 learners and reuse S fits trained and validated with later records. All scored answers linked to classes (221 modal and 225 answer classes), with 8,876 differing from the modal assignment. Requiring all prior positions in the same sequence to fall in earlier recorded minutes retains 39,167 events from 705 learners. This restriction reuses predictions without masking history. The data record neither school exposure nor presentation times and keep the last answer per learner and question across the full period. Each re-split holds out 983 learners, of whom 732, 715 and 705 contribute respectively.

#### Dates and dependence.

Post- $T$ scoring covers 81,077 events from 705 of 983 held-out learners, with 55,817 events from 647 learners before midnight UTC on 20 March 2020 and 25,260 events from 358 learners from that instant (300 learners in both). Both pairs meet the rule before the boundary, but the later S intervals include zero, so the later period leaves the order under S open. Resampling learners and answer classes together raises the full-period S upper limit for base qDKT to $+0.0094$, and the early qdktb PG interval crosses zero under both schemes using answer classes.

#### Selection and transfer.

Best-LR+ selected the decay setting and $C$ separately by validation fold, giving E1, E10, D1, E1, E1 under S and E1, E0.1, E1, E10, E0.1 under PG in fold order (E for Eedi, D for EdNet, followed by $C$). Both pairs pass after reusing PG on fold 0 and refitting PG with S’s recipe elsewhere, where both searches tried the other arm’s choice but its rank and the transferred validation score are unavailable. The neural search chose c8/c7 and c7/c8 (S/PG, base then back-off, originally c8 throughout), while the separate selection experiment chose AKT under both protocols on ASSISTments 2017 and Slepemapy, with selection support below the rule on the former and ungraded clocks on both.

#### Descriptive pair counts.

The original panels contribute 7/140 and the additional panels 14/84 to the seed-0 screen in either direction, with 0 missing pairs in the planned roster. Of the 21 pairs meeting it, 17 retain that direction after averaging available seed AUCs, while 2 additional pairs meet the screen. These counts are dependent and pointwise. They describe pairs of local fits; a simultaneous inference about the leader, a published comparison and the benefit of model selection are separate questions.

| Benchmark | Planned | Evaluated | Pass | Headline | Retained |
| --- | --- | --- | --- | --- | --- |
| NeurIPS 3–4 | 28 | 28 | 6 | 2/15 | 4 |
| ASSISTments 2017 | 28 | 28 | 0 | 0/15 | 0 |
| ASSISTments 2009 | 28 | 28 | 1 | 1/15 | 0 |
| EdNet | 28 | 28 | 0 | 0/15 | 0 |
| Algebra 2005 | 28 | 28 | 0 | 0/15 | 0 |
| ASSISTments 2012 | 28 | 28 | 2 | 1/15 | 2 |
| Bridge to Algebra 2006 | 28 | 28 | 1 | 1/15 | 0 |
| XES3G5M | 28 | 28 | 11 | 3/15 | 11 |
| Main roster | 224 | 224 | 21 | 8/120 | 17 |

Headline gives passes/evaluated for AKT, simpleKT, sparseKT, DKT, SAKT and DTransformer. The main roster adds Best-LR+ and base qDKT and excludes qdktb. Retained counts use the original passes as denominator. In the NeurIPS panel, transferring the recipe retains 4/4 affected passes and retuning base qDKT retains 1/1. The separate X2 extension covers only DKT versus AKT on Junyi 2015 and Slepemapy, with 0/2 passes. Comparable fidelity references cover 0/3 named implementations. No record links the original Best-LR+ fits to the tested feature code. Both named margins were already positive under G. Both pairs pass for targets seen in both fits but not at 10 or more occurrences in each fit.

#### The model with the highest AUC.

Table 37 compares, on each benchmark, the model with the highest AUC under S with the one that has the highest AUC under PG. DTransformer is left out (Appendix J.5). With it, the highest AUC under PG on NeurIPS tasks 3–4 and under S on ASSISTments 2009 is DTransformer’s, and the other entries stay the same. The model with the highest point estimate differs on four benchmarks. On three of them both intervals exclude zero, and the pair keeps this direction with averaged seeds; on ASSISTments 2009 the interval under S contains zero. Best-LR+ selects its settings on the validation fold of each arm, whereas each sequence model keeps one configuration, so part of its rise can come from tuning. The comparison is pointwise and gives no simultaneous inference about the leader.

Table 37: Model with the highest AUC ( $\times 100$) under S and under PG among the published implementations without DTransformer ( $q=0.7$, seed 0, post hoc). Where the two differ, the last columns give the second minus the first with its 95% interval under each arm. Rows as in Table 2.

| Benchmark | Highest under S | Highest under PG | Difference under S | Difference under PG |
| --- | --- | --- | --- | --- |
| XES3G5M | simpleKT (82.88) | Best-LR+ (72.82) | $-$ 0.80 [ $-$ 0.90, $-$ 0.72] | +3.86 [+3.69, +4.04] |
| AS2017 | simpleKT (76.07) | simpleKT (72.52) | – | – |
| NIPS34 | AKT (79.58) | Best-LR+ (76.27) | $-$ 1.02 [ $-$ 1.15, $-$ 0.89] | +0.71 [+0.42, +0.99] |
| Bridge06 | Best-LR+ (80.43) | Best-LR+ (77.94) | – | – |
| AS2009 | simpleKT (78.14) | Best-LR+ (76.83) | $-$ 0.14 [ $-$ 0.59, +0.33] | +1.39 [+0.49, +2.20] |
| AS2012 | AKT (77.46) | simpleKT (74.78) | $-$ 0.22 [ $-$ 0.31, $-$ 0.14] | +0.27 [+0.16, +0.39] |
| EdNet | Best-LR+ (74.21) | Best-LR+ (72.30) | – | – |
| Algebra05 | Best-LR+ (83.06) | Best-LR+ (82.61) | – | – |

### I.6 Target exposure and previous inputs (post hoc)

#### Target strata.

At $q=0.7$, secondary analysis 13 separates targets whose item occurred in G fitting rows, new items with an observed first concept, and targets with neither exposure. In this order, DKT’s $S-G$ estimates in AUC points were $(+2.82,\ +3.92,\ \mathrm{NA})$ on ASSISTments 2017 and $(+2.05,\ +6.91,\ +27.56)$ on NeurIPS 2020 tasks 3–4. Across 4 benchmarks, 140 of 168 model–stratum cells met the support rule in every fold, with the last stratum empty on ASSISTments and below threshold on Bridge.

#### History reconstruction.

Secondary analysis 21 requires at least 10 supervised target-item occurrences per arm and earlier input items or concepts observed in both arms, including row starts. Across 20 reconstructed core cells, counts of $S-G$ intervals above, below and spanning zero were $(20,0,0)$ on the subset and $(20,0,0)$ on its complement, with 0 below support in either group. The other 2 cells have no CoKT peer histories. The inputs are reconstructed, without a run-time record that links them to the historical fits.

#### Same targets under S.

Exploratory H4 held as registered (22/22) and on the unread subset (5/5), but not after excluding detected mismatches (20/22). Secondary analysis 22 compares seed 0 fits on the same items with at least 10 occurrences in each fold’s G fitting rows, counting row starts. The differences describe the observed fits as a whole, not the effect of back-off alone.

| Benchmark | Events | Learners | qdktb $-$ base qDKT |
| --- | --- | --- | --- |
| ASSISTments 2017 | 45364–45718 | 196 | $+0.502\,[+0.232,+0.762]$ |
| NeurIPS 2020 tasks 3–4 | 53331–57900 | 655–682 | $+0.102\,[+0.002,+0.205]$ |

Counts give ranges across 5 folds and brackets give 95% percentile intervals in AUC points from 2000 shared learner and fold draws. Individual fold intervals include zero in 1 and 4 folds, respectively. The supplement gives all strata, complements and fold counts, flagging cells below 2000 events or 50 learners.

#### Medians by exposure.

Table 38 gives the median S $-$ G of the six headline models on the three strata. On seen items 24 of 24 model intervals lie above zero.

Table 38: S $-$ G by exposure of the target ( $q=0.7$, AUC points): share of the scored responses and median (range) over the six headline models. Seen: the item occurs in the fold’s G training rows. A star marks a stratum below the support rule in some fold.

|  | Seen item |  | New item, seen concept |  | New item, new concept |  |
| --- | --- | --- | --- | --- | --- | --- |
| Benchmark | share | S $-$ G | share | S $-$ G | share | S $-$ G |
| XES3G5M | 22% | 4.53 (3.55–5.47) | 62% | 13.64 (10.08–14.39) | 15% | 23.66 (12.52–25.92) |
| AS2017 | 91% | 3.36 (1.51–3.61) | 9% | 10.73 (3.92–11.75) | 0% | – |
| Bridge06 | 70% | 2.38 (1.98–2.99) | 30% | 4.96 (4.08–5.34) | 1% | 7.74 (6.88–14.20)<sup>*∗*</sup> |
| NIPS34 | 75% | 1.80 (1.47–2.05) | 13% | 5.84 (3.53–6.91) | 12% | 12.87 (5.68–27.56) |

#### DKT and SAKT on XES3G5M.

Table 39 splits the comparison of Section 6.5 by the same strata. Both models use concepts only. On all later responses DKT leads under S and SAKT leads under G (67.75 against 66.22), as under PG. On seen items DKT leads in all five folds under both arms. On new items with a seen concept the two are close under G, where SAKT is ahead in two of the five folds; no paired interval is archived for these strata. Averaged over the three archived seeds, DKT leads by 2.75 [2.62, 2.88] points under S and trails by 1.52 [1.30, 1.76] under PG. The archive holds these strata for S and G, not for PG, and they use seed 0. AUC on all responses also ranks responses across strata, so it is not an average of the rows.

Table 39: AUC ( $\times 100$) of DKT and SAKT on XES3G5M by exposure of the target ( $q=0.7$, seed 0, post hoc).

|  | Seen item |  | New item, seen concept |  | New item, new concept |  |
| --- | --- | --- | --- | --- | --- | --- |
| Model | S | G | S | G | S | G |
| DKT | 79.71 | 75.07 | 80.43 | 67.83 | 78.13 | 52.21 |
| SAKT | 76.87 | 71.41 | 77.63 | 67.55 | 75.55 | 63.03 |

#### Familiar and unseen items after 30 days.

The four benchmarks of Table 38 are not the only ones with a clock. Table 40 compares familiar items, which occur at least ten times in G’s training rows, with unseen ones in the period after the first 30 days; Figure 2(a) plots it. Both cells meet the support rule on seven benchmarks. The unseen median is the larger one on six of them, and Algebra 2005 is the exception.

Table 40: S $-$ G more than 30 days after the cut-off ( $q=0.7$, AUC points, post hoc): median (range) over the six headline models at seed 0, number of model intervals above zero with every available seed, and responses in the smallest fold. A star marks a cell below the support rule. Rows as in Table 2; ASSISTments 2009 has no clock.

|  | Familiar items |  |  | Unseen items |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| Benchmark | S $-$ G | above zero | responses | S $-$ G | above zero | responses |
| XES3G5M | 8.18 (6.89–13.77) | 6/6 | 9,390 | 15.70 (9.90–16.87) | 6/6 | 221,694 |
| AS2017 | 3.42 (1.70–3.54) | 6/6 | 36,777 | 10.51 (3.93–11.26) | 6/6 | 4,378 |
| NIPS34 | 1.82 (1.32–2.34) | 6/6 | 22,244 | 10.25 (5.74–15.46) | 6/6 | 17,759 |
| Bridge06 | 1.19 (0.91–1.97) | 6/6 | 15,136 | 5.04 (3.69–5.45) | 6/6 | 19,949 |
| AS2012 | 1.78 (1.56–2.10) | 6/6 | 85,632 | 6.90 (4.86–7.74) | 6/6 | 19,080 |
| EdNet | 0.88 (0.29–1.40) | 5/6 | 21,528 | 4.99 ( $-$ 1.16–6.56)<sup>*∗*</sup> | 4/6 | 907 |
| Algebra05 | 0.65 (0.39–1.29) | 6/6 | 9,876 | 0.27 ( $-$ 0.93–0.92) | 1/6 | 3,582 |
| Slepemapy | 0.61 (0.54–0.83) | 6/6 | 401,939 | 11.39 (0.60–20.14)<sup>*∗*</sup> | 0/6 | 13 |
| Junyi15 | 0.38 (0.30–0.55) | 6/6 | 886,915 | 6.86 (4.87–11.40) | 6/6 | 21,112 |

### I.7 Time since the cut-off and gains from updating (post hoc)

The original time bands left elapsed time and item exposure entangled. At $q=0.7$, we estimated S $-$ G and S $-$ PG in days $[0,7)$, $[7,30)$ and $30$ onward, separately for items occurring zero or at least 10 times in each fold’s G training rows. For familiar items, the change in S $-$ G from the first to the last band had a positive lower bound for 3 of 11 models on ASSISTments 2017 and 11 of 11 on NeurIPS tasks 3–4.

For consecutive cut-offs we compared both G fits on identical responses during the week starting at the later cut-off. On ASSISTments 2017, the weeks at $q=0.6$ and $q=0.9$ fell short with 1,941 events and 36 learners, respectively. The AUC gain from updating had a positive lower bound in 54 of 54 eligible model–week comparisons, and we pooled these gains within each model using fixed event counts.

| Window set | Pairs used | Events | Time | Update |
| --- | --- | --- | --- | --- |
| ASSISTments 2017 | 2/4 | 7,639 | 3/8/0/0 | 9/0/0/0 |
| NeurIPS, all | 4/4 | 35,630 | 11/0/0/0 | 9/0/0/0 |
| NeurIPS, before 20 March 2020 | 3/4 | 28,572 | — | 9/0/0/0 |

Pairs and events refer to updating, with the restricted pool using weeks ending before the date shown. Time and Update count model intervals above zero, including zero, below zero and unavailable, in that order. The pointwise 95% intervals share learner and fold draws within each design (1,000 for time, 2,000 for updating). Time covers the full period on familiar items because some first-week folds on each benchmark had no unseen responses or only one class.

#### Interpretation.

The original record marks rule 11 as untriggered and links neither comparison to an output. Counting documented CoKT mismatches as missing leaves 3 and 10 positive time contrasts, respectively, 50 of 54 positive model–week contrasts and 8 of 9 positive gains per pool. The time contrast describes a change in the gap on familiar targets, and updating also changes the amount of training data, so neither establishes drift at fixed training size.

#### How much of the gap one update removes.

The week after each later cut-off is scored by S, by the old G fit and by the new one, so the gap before the update is the gap after it plus the gain. Table 41 pools the eligible weeks of each benchmark with fixed event counts. For the six headline models one update removes 47 to 70% of the gap and leaves 0.85 to 2.82 points. These are point estimates without intervals.

Table 41: S $-$ G in the week after a later cut-off, before and after G is fitted again at that cut-off (AUC points, pooled eligible weeks, post hoc).

| Benchmark | Model | Gap before | Gap after | Gain | Share removed |
| --- | --- | --- | --- | --- | --- |
| AS2017 | DKT | 4.04 | 2.13 | 1.91 | 47% |
| AS2017 | SAKT | 2.32 | 0.85 | 1.47 | 63% |
| AS2017 | AKT | 6.41 | 2.33 | 4.08 | 64% |
| AS2017 | simpleKT | 5.72 | 2.15 | 3.57 | 62% |
| AS2017 | sparseKT | 5.61 | 1.78 | 3.83 | 68% |
| AS2017 | DTransformer | 6.53 | 2.82 | 3.71 | 57% |
| NIPS34 | DKT | 3.29 | 1.13 | 2.16 | 66% |
| NIPS34 | SAKT | 2.59 | 1.17 | 1.43 | 55% |
| NIPS34 | AKT | 3.17 | 0.96 | 2.21 | 70% |
| NIPS34 | simpleKT | 2.66 | 0.93 | 1.74 | 65% |
| NIPS34 | sparseKT | 3.00 | 1.02 | 1.98 | 66% |
| NIPS34 | DTransformer | 2.76 | 0.96 | 1.80 | 65% |

### I.8 Within-model seed and sampling controls

#### Seed variation.

We implemented the registered A/A diagnostics post hoc. On NeurIPS tasks 3–4, we compared all complete seed pairs for published sequence models and qdktb under S and PG, using the same 2000 learner resamples across fits. We report base qDKT and the local qdktb variant separately from the other published sequence models. Deterministic Best-LR+ has no seed contrast.

| Comparison | Arm | Below | Contains | Above | Missing |
| --- | --- | --- | --- | --- | --- |
| Base qDKT | S, PG | 1 | 5 | 0 | 0 |
| Local qdktb | S, PG | 1 | 5 | 0 | 0 |
| Other published models | S, PG | 9 | 21 | 6 | 0 |
| Earlier seed runs | S | 0 | 22 | 2 | 0 |
| Earlier seed runs | G | 7 | 14 | 3 | 0 |
| Draws (fixed/all seeds) | R | 3/7 | 69/64 | 0/1 | 0/0 |

#### Earlier fits.

The columns classify 95% intervals relative to zero. For the earlier benchmarks we required a frozen manifest entry and matching content for every fold before using the corresponding scores. For AKT, simpleKT and sparseKT we compared seeds 0 and 1 and R samples at seed 0 or across all fits, with 1000 shared learner draws and independent resampling of fits within each side. The supplement reports the full seed sets, between-seed standard deviations, all-fit R comparisons and leave-one-benchmark-out ranges.

#### Interpretation.

Intervals excluded zero in 17/48 (35.4%) of the NeurIPS seed comparisons and 12/48 (25.0%) of the earlier seed comparisons. The original index recorded no trigger and gave no exclusion rate. The reporting threshold is strictly above 10%. The registered H6 verdict holds (exploratory). The shared-fold version holds and the all-seed version holds. The learner interval describes two fitted models. Method-level interpretation rests on the two-level and all-seed versions. Comparisons share fits and learners, so these frequencies do not establish calibrated coverage.

### I.9 An example from converted sequences to paired scores

#### A single-fold DKT check (post hoc).

Starting from the converted ASSISTments 2017 sequences, we rebuilt the question-level split and the S, G and learner-fold PG inputs for validation fold 0 and seed index 0 (generator seed 42). The recovered writer ran on CPU with a limit of 200 epochs and patience 5, selecting checkpoints by validation AUC. We scored the same 51,668 held-out responses at or after the development-time quantile $0.70$ in each arm.

Table 42: DKT on common post-cutoff targets, in AUC points. The last column counts plain-test prediction files identical in bytes to their frozen counterparts.

| Source | S | G | PG | S $-$ G | S $-$ PG | Identical |
| --- | --- | --- | --- | --- | --- | --- |
| Frozen | $71.27$ | $68.42$ | $68.90$ | $+2.85$ | $+2.37$ | Reference |
| CPU | $71.41$ | $67.94$ | $68.69$ | $+3.46$ | $+2.72$ | 0/3 |

We checked sequence positions and labels against the plain test file before applying the time mask, with 6/6 files matching. The comparison covers one validation fold and one seed. A later run from the provider’s CSV file rebuilt the converted sequences and reproduced all three CPU prediction files byte for byte. The historical execution environment and the study-wide verdicts are outside both runs.

## Appendix J Scope of the paired comparison and additional checks

This section collects post hoc checks of three kinds: recalculations from retained scores, sensitivity analyses and independent executions. The first two condition on the fitted models; a fresh fit measures numerical agreement with them, without recovering the original process.

Table 43: First-week S $-$ G on the released timelines. Each entry is a median across the same six models in AUC points. The interval is for ASSISTments 2017. The observed range covers the 8 eligible benchmarks.

| Fit resampling | ASSISTments 2017 | Observed range |
| --- | --- | --- |
| Original seeds | $+2.03\,[+1.51,+2.43]$ | $+0.26$ to $+3.90$ |
| Shared S across weeks | $+2.03\,[+1.49,+2.43]$ | $+0.26$ to $+3.90$ |
| Shared folds and common seeds | $+1.96\,[+1.46,+2.39]$ | $+0.26$ to $+3.75$ |

### J.1 First-week votes and alternative windows (post hoc audit)

The original analysis (O) draws fits by arm and window. Shared-S (S) reuses the S draw across windows. The paired analysis (P) shares folds across models, arms and windows using common seeds within each model. All three share 2,000 learner draws and pool windows within model by event count before taking the median. The registered vote requires all three checks (OSP). OP alone is a post hoc comparison. A strict OSP majority determines the lead, retaining unresolved benchmarks in the denominator (0 unresolved).

| Benchmark | O | $L_{O}$ | S | $L_{S}$ | P | $L_{P}$ | OSP | OP |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ASSISTments 2017 | 2.032 | 1.513 | 2.032 | 1.492 | 1.961 | 1.459 | Yes | Yes |
| NeurIPS tasks 3–4<sup>*∗*</sup> | 1.086 | 0.905 | 1.086 | 0.906 | 1.074 | 0.896 | Yes | Yes |
| Algebra 2005<sup>*∗*</sup> | 0.508 | 0.360 | 0.508 | 0.360 | 0.557 | 0.386 | No | No |
| Bridge to Algebra 2006<sup>*∗*</sup> | 1.465 | 1.028 | 1.465 | 1.028 | 1.491 | 1.021 | Yes | Yes |
| ASSISTments 2012 | 2.582 | 2.312 | 2.582 | 2.315 | 2.543 | 2.283 | Yes | Yes |
| XES3G5M<sup>*∗*</sup> | 3.905 | 3.636 | 3.905 | 3.642 | 3.754 | 3.497 | Yes | Yes |
| Junyi 2015 | 0.264 | 0.231 | 0.264 | 0.229 | 0.264 | 0.227 | No | No |
| Slepemapy | 0.494 | 0.385 | 0.494 | 0.391 | 0.494 | 0.383 | No | No |

Entries show six-model medians and lower limits $L$ in AUC points. Stars indicate support for cross-learner order and day units. Design uses 4 NeurIPS windows ending by 20 March 2020 00:00 UTC. All adds the window crossing that boundary. Single uses the window at $q=0.7$ alone, with votes computed from unrounded window estimates. The five-model panel excludes DTransformer. The all-window NeurIPS estimate is the first version the registration reports for that benchmark (Addendum v2.2, section 6.3); vote counts under changed windows and the reduced panel are post hoc. H5 retains its separate roster and conjunction. Requiring every lower limit to exceed +1 point, which is not the registered rule, gives 4/8 with six models and 3/8 with five (post hoc).

| Models | Windows | OSP | OP | Starred OSP | Starred OP |
| --- | --- | --- | --- | --- | --- |
| 6 | Design | 5/8 | 5/8 | 3/4 | 3/4 |
| 6 | All | 4/8 | 4/8 | 2/4 | 2/4 |
| 6 | Single | 3/8 | 3/8 | 1/4 | 1/4 |
| 5 | Design | 5/8 | 5/8 | 3/4 | 3/4 |
| 5 | All | 4/8 | 4/8 | 2/4 | 2/4 |
| 5 | Single | 3/8 | 3/8 | 1/4 | 1/4 |

### J.2 Matching the scoring periods at one cut-off (post hoc)

At $q=0.7$, we used the same seed-0 S and G fits in both periods. Within each benchmark, the 6 models and both arms shared 2,000 draws of test learners and validation folds. We averaged the fold differences before taking the model median, scoring the full period directly on all targets at or after $T$, including the first week.

The table gives S $-$ G in AUC points with marginal 95% intervals and the difference $D$ between the full-period and first-week medians. The prescribed bound $[L_{F}-U_{W},U_{F}-L_{W}]$ lies above zero in 4 cases, below in 0, and includes zero in 4, with 0 unavailable. It concerns the scoring populations, which can differ even under identical learner draws. The full period also covers items unseen before the cut-off, whose share grows with time, so the bound does not separate time from exposure.

| Benchmark | Pool | Full ( $F$) | Week ( $W$) | $D$ [bound] | Single | LOO |
| --- | --- | --- | --- | --- | --- | --- |
| AS2017 | 1 | $4.18\,[3.66,4.50]$ | $2.70\,[1.78,3.47]$ | $1.48\,[0.20,2.72]$ | 1 | 3/3 |
| NeurIPS | 1 | $3.77\,[3.39,4.19]$ | $0.84\,[0.59,1.03]$ | $2.94\,[2.35,3.60]$ | 0 | 4/4 |
| Algebra | 0 | $0.70\,[0.53,0.85]$ | $0.68\,[0.41,1.13]$ | $0.02\,[-0.60,0.44]$ | 0 | 0/3 |
| AS2012 | 1 | $2.88\,[2.72,3.08]$ | $2.49\,[2.01,2.97]$ | $0.39\,[-0.25,1.07]$ | 1 | 5/5 |
| Bridge | 1 | $3.30\,[2.67,3.79]$ | $1.80\,[0.58,2.86]$ | $1.50\,[-0.18,3.21]$ | 1 | 4/4 |
| XES3G5M | 1 | $13.88\,[13.54,14.16]$ | $0.52\,[0.15,0.95]$ | $13.35\,[12.59,14.01]$ | 0 | 5/5 |
| Junyi | 0 | $0.45\,[0.41,0.52]$ | $0.26\,[0.23,0.33]$ | $0.19\,[0.08,0.29]$ | 0 | U/1 |
| Slepemapy | 0 | $0.57\,[0.51,0.62]$ | $0.49\,[0.38,0.57]$ | $0.07\,[-0.06,0.24]$ | 0 | U/1 |

The original pooled screen (Pool) has 5/8 votes, requiring a median of at least $+1$ point and a positive lower endpoint under each of the original, shared-S and fold-paired analyses. At the single cut-off, medians of printed and unrounded model gaps meet the floor on 3/8 and 3/8 benchmarks, respectively. Applying the full screen there yields 3/8 votes (Single), while the seed-0 paired screen alone yields 3/8.

In the original display (Figure S1), the first-week dot for NeurIPS tasks 3–4 uses $q=0.5,0.6,0.7,0.8$, whereas the model circles also include $q=0.9$. First-week dots use the original interval except on ASSISTments 2017, where folds are paired, and grey estimates cover the full period. Using all windows for both markers gives 4/8 votes. The screen counts 5/8 when both use the prespecified restriction for NeurIPS. For Bridge, the quantiles of the paired differences are positive but the prescribed bound includes zero. Both readings are reported. LOO counts votes across single-window deletions, with 2 empty pools counted as unavailable (U) and learner draws shared across windows.

### J.3 Familiar items in the first week and later (post hoc)

Table 44 gives the values behind Figure 1(b). The three gaps use the same seed-0 fits at $q=0.7$, so the full-period medians differ slightly from those of Table 2, which follow the registered seed rule. Familiar items occur at least ten times in the fold’s G training rows. ASSISTments 2009 has no clock, and EdNet’s first week at this cut-off has too few responses.

Table 44: Full period, first week and first week on familiar items at $q=0.7$: S $-$ G in AUC points, median (range) over the six headline models at seed 0. For familiar items the next two columns use every available seed: the median and the number of model intervals above zero. The last two columns give the smallest number of familiar-item responses and learners in any fold.

|  | Seed 0, median (range) |  |  | Familiar, all seeds |  | Smallest fold |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Benchmark | full period | first week | first week, familiar | median | above zero | responses | learners |
| AS2017 | 4.18 (2.13–4.32) | 2.70 (1.37–4.03) | 2.45 (1.38–3.56) | 2.42 | 6/6 | 2,629 | 61 |
| AS2012 | 2.88 (2.59–3.40) | 2.49 (2.01–2.82) | 1.49 (1.40–2.48) | 1.47 | 6/6 | 7,174 | 569 |
| Algebra05 | 0.70 (0.50–0.97) | 0.68 (0.56–1.21) | 0.90 (0.56–1.88) | 0.87 | 5/6 | 2,867 | 58 |
| NIPS34 | 3.77 (2.95–4.47) | 0.84 (0.65–0.88) | 0.68 (0.44–0.80) | 0.63 | 6/6 | 10,773 | 369 |
| Slepemapy | 0.57 (0.50–0.76) | 0.49 (0.41–0.55) | 0.49 (0.41–0.55) | 0.49 | 6/6 | 54,659 | 469 |
| Bridge06 | 3.30 (2.39–3.49) | 1.80 (1.00–2.26) | 0.36 (0.01–1.23) | 0.43 | 3/6 | 4,928 | 74 |
| XES3G5M | 13.88 (9.41–14.95) | 0.52 (0.20–1.59) | 0.30 (0.11–1.65) | 0.36 | 2/6 | 7,304 | 702 |
| Junyi15 | 0.45 (0.36–0.61) | 0.26 (0.20–0.44) | 0.26 (0.20–0.44) | 0.26 | 6/6 | 140,250 | 2,646 |

Table 45 follows the gap on familiar items with time since the cut-off. From the first week to the period after 30 days the gap grows, with a positive lower bound on the change, for all eleven models on NeurIPS tasks 3–4 and on XES3G5M. On the other benchmarks the median changes by less than one point, and no interval of the change lies below zero.

Table 45: S $-$ G on familiar items by time since the cut-off ( $q=0.7$, AUC points): median (range) over the six headline models at seed 0; number of models, of all with a value, whose change from the first to the last period has an interval above, across and below zero (all available seeds); smallest number of responses after 30 days in any fold. A star marks a cell below the support rule. The periods contain different responses.

| Benchmark | first 7 days | days 7–30 | after 30 days | change above / across / below zero | responses |
| --- | --- | --- | --- | --- | --- |
| AS2017 | 2.45 (1.38–3.56) | 2.37 (0.43–2.75) | 3.42 (1.70–3.54) | 3 / 8 / 0 | 36,777 |
| AS2012 | 1.49 (1.40–2.48) | 1.28 (1.00–1.59) | 1.78 (1.56–2.10) | 4 / 7 / 0 | 85,632 |
| Algebra05 | 0.90 (0.56–1.88) | 0.76 (0.44–1.39) | 0.65 (0.39–1.29) | 0 / 11 / 0 | 9,876 |
| NIPS34 | 0.68 (0.44–0.80) | 1.09 (0.77–1.33) | 1.82 (1.32–2.34) | 11 / 0 / 0 | 22,244 |
| Slepemapy | 0.49 (0.41–0.55) | 0.50 (0.42–0.64) | 0.61 (0.54–0.83) | 4 / 5 / 0 | 401,939 |
| Bridge06 | 0.36 (0.01–1.23) | 0.54 (0.47–0.82) | 1.19 (0.91–1.97) | 5 / 6 / 0 | 15,136 |
| XES3G5M | 0.30 (0.11–1.65) | 0.80 (0.64–1.52) | 8.18 (6.89–13.77) | 11 / 0 / 0 | 9,390 |
| Junyi15 | 0.26 (0.20–0.44) | 0.31 (0.23–0.41) | 0.38 (0.30–0.55) | 6 / 3 / 0 | 886,915 |
| EdNet | 0.35 ( $-$ 0.44–1.33)<sup>*∗*</sup> | 0.60 ( $-$ 0.17–0.87) | 0.88 (0.29–1.40) | – | 21,528 |

The late rise on XES3G5M rests on few responses. After 30 days as few as 9,390 responses per fold are on familiar items, against 221,694 on items that G never saw, so familiar items are a small part of what learners then practised. School terms, new content, a different group of learners and the age of the model can all contribute to such a change; the archived summaries do not identify terms, content releases or learner groups and so do not separate them.

### J.4 Paired shares for the whole-row control (post hoc)

At $q=0.7$, the registered H3 verdict is *holds* (mixed), with $D=(R-G)-(S-R)>0$ in 79/106 pairs overall and 33/47 in the historical unread subset. R samples whole rows to approximate G’s total position count, and the registered arm means weight R labels by fit count. The balanced estimates below put the positive shares for $D$, $S-G$ and $R-G$ at 0.736, 1.000 and 0.981.

The archived fold_paired simulation equally weighted R label means for its point and drew fits separately by arm. Within each benchmark it shared learner draws and sampled one R label uniformly per draw for models with the same label roster. The arms had equal fold proportions in 16 of 106,000 draws across pairs, compared with 106,000 after matching. Matching retains the fit sets and common R draw, shares 5 sampled folds across models and arms, and draws seeds separately within each fold.

Table 46: Positive shares and 95% percentile intervals. $f$ is the fraction of 1,000 draws with a $D$ -positive share above 0.5. Registered positive counts for $S-G$ and $R-G$ are 106/106 and 104/106.

| Method | $D$ count | $D$ interval | $f$ | $S-G$ interval | $R-G$ interval |
| --- | --- | --- | --- | --- | --- |
| Registered | 79/106 | – | – | – | – |
| Archived pools | 79/106 | [0.717, 0.821] | 1.000 | [0.991, 1.000] | [0.953, 1.000] |
| Matched folds | 79/106 | [0.717, 0.821] | 1.000 | [0.991, 1.000] | [0.953, 1.000] |
| Balanced, fixed | 78/106 | [0.717, 0.811] | 1.000 | [0.991, 1.000] | [0.953, 0.991] |
| Balanced, single | 78/106 | [0.717, 0.811] | 1.000 | [0.991, 1.000] | [0.953, 1.000] |
| Balanced, redrawn | 78/106 | [0.717, 0.811] | 1.000 | [0.991, 1.000] | [0.953, 0.991] |
| All common, fixed | 76/106 | [0.708, 0.802] | 1.000 | [1.000, 1.000] | [0.962, 1.000] |

Within each fold, matching seed IDs across S, G and every specified R label leaves only seed 0 under the original seed rule. Relaxing the rule gives multiple common seeds for 32 pairs, distinct from the earlier analysis of all available fits (77/106 positive). Individual labels give opposite signs in 3/40 repeated pairs with the original fits and 2/40 with common seeds, while 66 single-label pairs cannot measure variation across R samples.

Table 47: Shares with positive $D$. Balanced draws average fixed labels, select a single label, or redraw the original number of labels with replacement and average them. Ordered requires $S>G$ and $G\leq R\leq S$ at the fixed point. The ratio $(R-G)/(S-G)$ excludes 53/106,000 fixed-label draws with $S\leq G$.

| Pairs | Registered | Balanced | Fixed | Single | Redrawn | Ordered |
| --- | --- | --- | --- | --- | --- | --- |
| All | 79/106 | 78/106 | [0.717, 0.811] | [0.717, 0.811] | [0.717, 0.811] | 77/103 |
| Unread | 33/47 | 33/47 | [0.660, 0.787] | [0.660, 0.787] | [0.660, 0.787] | 32/45 |
| Screen in | 43/51 | 43/51 | [0.843, 0.882] | [0.843, 0.882] | [0.843, 0.882] | 42/50 |
| Screen out | 36/55 | 35/55 | [0.582, 0.764] | [0.582, 0.782] | [0.582, 0.764] | 35/53 |
| Single label | 47/66 | 47/66 | [0.682, 0.788] | [0.682, 0.788] | [0.682, 0.788] | 46/64 |
| Repeated | 32/40 | 31/40 | [0.750, 0.875] | [0.725, 0.900] | [0.725, 0.875] | 31/39 |

All 106 pairs pass the fitting target screen, which requires $R/G\in[0.95,1.05]$ in every fold and label of a benchmark, and the table also requires validation targets to pass. EdNet validation position ratios span 0.8627–1.1742 for the first label and 0.8449–1.2025 across labels, with target ratios of 0.8447–1.2056 across labels. The 130 label–fold checks have no historical row links, so the registered share rests on the point count and the simulations condition on label correspondence. The contrast includes differences in contributors, histories and validation as well as timing.

### J.5 DTransformer padding and roster sensitivity (post hoc)

#### What the writer counts.

This check covers how the training code handles padded responses, which the loader has already set to zero. Counting nonnegative responses extends augmentation and contrast to the padded width, while the item penalty independently averages over every position and the prediction loss masks targets. The writer seeds NumPy and Torch; Python-level augmentation is unseeded, and the archived commands do not record the historical imports.

#### Controlled checks.

For synthetic sequences padded from 8 to 12 positions with dropout off and nonzero difficulties, binary loss stayed at 0.6904 while weighted contrastive loss changed from 0.0984 to 0.1149 under length control. The fallback works from 5 counted positions upward; below that, our control omits contrast for the batch. With 3,627 core-hours projected against a 12 core-hour budget, both versions ran 2 steps each on S, G and PG without scoring.

#### Removing the model.

The registered analysis yielded 6 positive decisions, with mixed evidence for H1 and H3 and exploratory labels elsewhere. This sensitivity analysis removes DTransformer alone. The separate joint sensitivity analysis also excludes CoKT-style retrieval wherever it was required. With DTransformer missing, H3 and H6 pass the original rules, while the reduced rosters yield 6 conditional passes. The decomposition retains 72/96 positive points among evaluable pairs, with full-roster bounds [72/106, 82/106], and neither designated ranking pair uses DTransformer.

#### Headline scope.

At $q=0.70{}$, the title screen passes on 10/10 benchmarks originally, 0/10 with a required model missing and 10/10 on the reduced list. Requiring agreement across the original, shared-S and fold-paired versions gives 5/8 reduced-list votes across pooled weeks and 3/8 for that cut-off alone. The table gives paired intervals for ASSISTments 2017 and pooled votes, counting missing votes in the denominator.

| AUC points or votes | Original | Slot missing | Reduced |
| --- | --- | --- | --- |
| Full S $-$ G | $+4.20\ [+3.68,+4.55]$ | unavailable | $+4.22\ [+3.64,+4.60]$ |
| Full S $-$ PG | $+3.64\ [+3.15,+4.01]$ | unavailable | $+3.54\ [+3.06,+3.93]$ |
| First week S $-$ G | $+1.96\ [+1.46,+2.39]$ | unavailable | $+1.74\ [+1.31,+2.32]$ |
| First-week votes | 5/8 | 0/8 | 5/8 |

### J.6 Do probability scores favor the same split as AUC?

The original analysis stored arm means for log loss and a 10-bin calibration error. This post hoc audit implements secondary analysis 26, registered by description, at $q=0.7$. It compares the same fits and scored events at or after the cutoff in 106 planned model–benchmark cells, with 4 further cells outside the design.

For each fit we compute binary log loss in nats, Brier score, expected calibration error (ECE) with 15 equal-width bins and accuracy at $p\geq 0.5$. ECE weights each absolute gap between mean prediction and observed frequency by the bin’s event share. We average fit scores in each arm and report raw $S-G$ differences.

| Score | Better | Agree | Oppose | Tie | Undefined | Missing |
| --- | --- | --- | --- | --- | --- | --- |
| Log loss | lower | 106 | 0 | 0 | 0 | 0 |
| Brier score | lower | 106 | 0 | 0 | 0 | 0 |
| ECE | lower | 93 | 13 | 0 | 0 | 0 |
| Accuracy | higher | 106 | 0 | 0 | 0 | 0 |

Agreement requires matching nonzero signs for unrounded AUC and score differences after reversing the losses and ECE. A tie means that either difference is exactly zero. Each cell counts once per score. The comparison is about agreement between scores, not about the value of a prediction for a teaching decision. Calibration favors the opposite policy in 13 cells with 15 bins and 14 with 10 bins. The counts include the timing-affected retrieval fits to match the historical roster. They are descriptive and do not reinstate those fits for inference.

We resample test learners jointly and draw fits independently within each arm, then repeat with paired folds and common seeds. The table counts raw $95\%$ intervals below, across (including an endpoint at) or above zero from 1000 draws, with unavailable intervals shown separately. The supplement gives cell estimates, legacy and initial-release comparisons, ablations, retuned fits and input-check exceptions.

|  | Separate fit draws |  |  |  | Paired fold draws |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Score | Below | Across | Above | N/A | Below | Across | Above | N/A |
| Log loss | 102 | 4 | 0 | 0 | 102 | 4 | 0 | 0 |
| Brier score | 103 | 3 | 0 | 0 | 102 | 4 | 0 | 0 |
| ECE | 62 | 43 | 1 | 0 | 63 | 42 | 1 | 0 |
| Accuracy | 0 | 7 | 99 | 0 | 0 | 5 | 101 | 0 |

### J.7 Retuning and rank agreement across cutoffs (post hoc)

#### Retuning.

The main comparison uses fixed pyKT configurations for AKT and simpleKT across arms. At $q=0.7$, we examined the fits selected separately under S and G by validation AUC on fold 0. The 95% intervals for both retuned gaps lay above zero on 5/5 benchmarks with paired fits, including ASSISTments 2017. These are marginal intervals; they do not test whether each change lies within $\pm 0.37$ AUC points.

#### Ranking.

We recomputed Kendall’s $\tau_{b}$ from unrounded AUCs, retaining ties and weighting the 5 folds equally for seed 0. NeurIPS S versus PG agreement was 0.744 on the earlier mixed roster and 0.429 on the 8 published implementations with complete fits. Estimates before and from 20 March 2020 were 0.571 and 0.286, respectively, with no recoverable joint learner draws for those restricted rankings.

#### Pooling.

We compared each cutoff with a pool that includes it, averaging model AUCs within each arm with fixed event counts as weights. We held the roster constant across cutoffs and kept the original 6 models for the gap medians. The supplement reports both first-week and full post-cutoff pools because the amendment leaves the period and weighting unspecified.

| Benchmark | AKT | simpleKT | S vs. PG | Week gap | Post gap | Week $\tau_{b}$ |
| --- | --- | --- | --- | --- | --- | --- |
| AS2017 | 4.26 $\to$ 4.58 | 4.24 $\to$ 4.53 | 0.82 $\to$ 0.86 | 1.62–2.74 | 1.80–11.06 | 0.79, 0.71 |
| NeurIPS | 4.58 $\to$ 4.20 | 3.57 $\to$ 3.13 | 0.74 $\to$ 0.43 | 0.77–1.33 | 1.92–8.81 | 0.86, 0.93 |
| AS2009 | 3.80 $\to$ 3.23 | 3.46 $\to$ 3.18 | 0.72 $\to$ 0.57 | – | 1.35–5.03 | – |
| EdNet | 1.59 $\to$ 1.45 | 1.63 $\to$ 1.43 | 0.90 $\to$ 0.93 | – | 0.50–2.49 | – |
| Alg. 2005 | 0.60 $\to$ 0.65 | 0.64 $\to$ 0.63 | 0.97 $\to$ 1.00 | 0.01–0.68 | 0.07–1.22 | 0.81, 0.90 |
| Bridge 2006 | 2.67 $\to$ – | 3.27 $\to$ – | 0.79 $\to$ 0.64 | 1.27–1.73 | 1.26–6.18 | 0.81, 0.71 |
| AS2012 | 3.37 $\to$ – | 2.95 $\to$ – | 0.82 $\to$ 0.79 | 1.62–5.04 | 2.03–3.83 | 0.81, 0.81 |
| XES3G5M | 14.04 $\to$ – | 14.08 $\to$ – | 0.36 $\to$ 0.21 | 0.56–7.43 | 7.91–15.76 | 0.71, 0.71 |
| Junyi 2015 | 0.47 $\to$ – | 0.43 $\to$ – | – | 0.26<sup>*†*</sup> | 0.45<sup>*†*</sup> | 1.00, 1.00<sup>*†*</sup> |
| Slepemapy | 0.58 $\to$ – | 0.50 $\to$ – | – | 0.49<sup>*†*</sup> | 0.57<sup>*†*</sup> | 1.00, 1.00<sup>*†*</sup> |

AKT and simpleKT show fixed and retuned S $-$ G in AUC points at $q=0.7$, in that order. S vs. PG gives full post-cutoff $\tau_{b}$ on the earlier and restricted rosters, in that order. Week and post gap ranges span cutoff-specific S $-$ G medians under the original seed rules. Week $\tau_{b}$ gives the minimum agreement with the first-week pool for S and G, respectively. NeurIPS uses weeks ending before 20 March 2020. Both date segments reuse S fits trained and validated with later records. A dash denotes missing coverage, and a dagger marks a pool containing only its own cutoff. The accompanying tables give the individual cutoffs, fitted models, exclusions and available intervals.

### J.8 Scoring all responses or the same later responses

#### Which score changes?

S and G use the same random learner partition. We score S on all eligible responses and again on the later responses scored under G. Write $A$ for full-history S, $B$ for the same S fits on responses at or after $T$, and $C$ for G on those same later responses, all in AUC points. Then $A-C=(A-B)+(B-C)$ separates the change in scored population from the change in fitting and validation policy.

#### Paired estimates.

At $q=0.70$, we rank all eligible responses within each S fit, counting positive–negative pairs across $T$ in both directions and giving ties half credit. We use seed index 0 and five equally weighted folds, sharing 1,000 learner and fold resamples across scores and models within each benchmark. We take the median across the six headline models separately for each column, so medians need not add even though the identity holds for each model and valid draw.

|  | Original | Population | G |  | PG |  |
| --- | --- | --- | --- | --- | --- | --- |
| Benchmark | Policy | $A-B$ | Policy | Total [interval] | Policy | Total [interval] |
| ASSISTments 2017 | $+4.20$ | $+0.25$ | $+4.18$ | $+4.12\,[+3.41,+4.91]$ | $+3.64$ | $+3.69\,[+2.94,+4.43]$ |
| NeurIPS 2020 | $+3.61$ | $+0.45$ | $+3.77$ | $+4.28\,[+3.47,+5.11]$ | $+3.53$ | $+4.13\,[+3.29,+4.94]$ |
| ASSISTments 2009 | $+3.07$ | $+0.64$ | $+2.95$ | $+3.77\,[+2.04,+5.46]$ | $+2.57$ | $+3.38\,[+1.50,+5.11]$ |
| EdNet | $+1.30$ | $+0.49$ | $+1.32$ | $+2.08\,[+0.43,+4.19]$ | $+0.60$ | $+1.26\,[-0.22,+3.38]$ |
| Algebra 2005 | $+0.63$ | $+0.66$ | $+0.70$ | $+1.39\,[+0.61,+2.08]$ | $+0.50$ | $+1.12\,[+0.35,+1.85]$ |
| Bridge 2006 | $+3.28$ | $+1.26$ | $+3.30$ | $+4.36\,[+3.66,+5.11]$ | $+3.11$ | $+4.20\,[+3.45,+4.87]$ |
| ASSISTments 2012 | $+3.07$ | $+0.29$ | $+2.88$ | $+3.17\,[+2.82,+3.52]$ | $+2.62$ | $+2.87\,[+2.53,+3.25]$ |
| XES3G5M | $+13.89$ | $-1.01$ | $+13.88$ | $+12.75\,[+12.33,+13.12]$ | $+13.83$ | $+12.74\,[+12.29,+13.12]$ |
| Junyi 2015 | $+0.45$ | $-1.35$ | $+0.45$ | $-0.85\,[-1.17,-0.49]$ | — | — |
| Slepemapy | $+0.57$ | $+0.71$ | $+0.57$ | $+1.25\,[+0.82,+1.71]$ | — | — |

Original uses common seeds for AKT, simpleKT and sparseKT and seed 0 for the other models. Policy is $B-C$, and total is $A-C$. PG adds the test learners’ pre-cutoff prefixes to G. Brackets give 95% percentile intervals for the median total. A dash marks an incomplete roster. The supplement gives all component intervals and denominators.

#### Coverage and direction.

The original policy median and its lower limit were both positive on 10/10 benchmarks. In this post hoc reconstruction, the G policy and total meet that criterion on 10/10 and 9/10 respectively, with 0 incomplete rosters. With PG as comparator, the corresponding total passes on 7/10, with 1 interval including zero and 2 incomplete rosters. Across 56 original model–benchmark slots, 52 intervals for the G total lie above zero, 0 lie below, 4 include zero and 0 are missing.

#### Interpretation.

On ASSISTments 2017, the change in population is $+0.25\,[-0.41,+0.96]$ and the policy difference is $+4.18\,[+3.64,+4.53]$. We revisit analysis 29 for the models in item 11 and report the additional benchmarks and PG separately, leaving the original decisions unchanged. These intervals condition on the available fits, and neither component isolates the effect of training on records later than an individual prediction.

### J.9 DKT on the same responses after the cut-off (post hoc)

Fresh CPU fits of the full DKT comparison on ASSISTments 2017 give $+2.96$ against G and $+2.49$ against PG, compared with $+2.98$ and $+2.43$ in the archive; keys and labels matched in all 45 fits, while probabilities were not bit-identical. We compared stored DKT predictions on ASSISTments 2017 with CPU fits from verified converted sequences at $q=0.70$. We retained the 3 earlier example fits and ran the companion launcher for the other 42 combinations of arm, validation fold and seed. S uses full development histories, G truncates each sequence at the cut-off or its first negative (missing) time, and PG adds eligible pre-cut-off histories of held-out learners to G, grouped by learner.

We checked ordered positions and labels against the ordinary test file before restricting every fit to the same 51,668 responses from 196 learners. Among 45 pairs of prediction files, 45 matched byte for byte on positions, 45 on labels and 0 on the entire file. Validation outputs and stopping times identify the selected epoch for 45 CPU fits, and the selected weights were not saved to disk.

We averaged AUC within each fold over the indicated seeds, then equally over the 5 folds. The original DKT comparison uses index 0 (seed 42), and the sensitivity analysis averages all 3 seeds. Within each of 1,000 shared learner draws, we either resampled folds jointly or sampled the fitted runs independently by arm.

| Gap | Seeds | Stored | CPU | CPU minus stored |
| --- | --- | --- | --- | --- |
| S $-$ G | 42 | $+2.98\,[+2.51,+3.42]$ $[+2.53,+3.43]$ | $+2.96\,[+2.44,+3.48]$ $[+2.48,+3.44]$ | $-0.02\,[-0.37,+0.38]$ $[-0.40,+0.38]$ |
| $+2.98\,[+2.51,+3.42]$ |  |  |  |  |
| $[+2.53,+3.43]$ |  |  |  |  |
| $+2.96\,[+2.44,+3.48]$ |  |  |  |  |
| $[+2.48,+3.44]$ |  |  |  |  |
| $-0.02\,[-0.37,+0.38]$ |  |  |  |  |
| $[-0.40,+0.38]$ |  |  |  |  |
| S $-$ PG | 42 | $+2.43\,[+2.01,+2.82]$ $[+2.02,+2.81]$ | $+2.49\,[+2.02,+2.96]$ $[+2.06,+2.94]$ | $+0.06\,[-0.29,+0.38]$ $[-0.26,+0.38]$ |
| $+2.43\,[+2.01,+2.82]$ |  |  |  |  |
| $[+2.02,+2.81]$ |  |  |  |  |
| $+2.49\,[+2.02,+2.96]$ |  |  |  |  |
| $[+2.06,+2.94]$ |  |  |  |  |
| $+0.06\,[-0.29,+0.38]$ |  |  |  |  |
| $[-0.26,+0.38]$ |  |  |  |  |
| S $-$ G | All | $+2.93\,[+2.52,+3.32]$ $[+2.50,+3.33]$ | $+2.90\,[+2.49,+3.30]$ $[+2.50,+3.30]$ | $-0.03\,[-0.20,+0.15]$ $[-0.22,+0.18]$ |
| $+2.93\,[+2.52,+3.32]$ |  |  |  |  |
| $[+2.50,+3.33]$ |  |  |  |  |
| $+2.90\,[+2.49,+3.30]$ |  |  |  |  |
| $[+2.50,+3.30]$ |  |  |  |  |
| $-0.03\,[-0.20,+0.15]$ |  |  |  |  |
| $[-0.22,+0.18]$ |  |  |  |  |
| S $-$ PG | All | $+2.48\,[+2.14,+2.84]$ $[+2.15,+2.81]$ | $+2.51\,[+2.17,+2.84]$ $[+2.17,+2.86]$ | $+0.03\,[-0.16,+0.21]$ $[-0.16,+0.21]$ |
| $+2.48\,[+2.14,+2.84]$ |  |  |  |  |
| $[+2.15,+2.81]$ |  |  |  |  |
| $+2.51\,[+2.17,+2.84]$ |  |  |  |  |
| $[+2.17,+2.86]$ |  |  |  |  |
| $+0.03\,[-0.16,+0.21]$ |  |  |  |  |
| $[-0.16,+0.21]$ |  |  |  |  |

AUC points with 95% percentile intervals. Each cell shows the estimate and shared-fold interval above the two-level interval. Changes use differences within draws.

Across the 15 matched fold–seed pairs, changes ranged from $-0.47$ to $+0.61$ points for S $-$ G and from $-0.66$ to $+0.42$ for S $-$ PG. Every matched probability differed. The intervals condition on overlapping fits and are not equivalence tests. The converted sequences can be rebuilt from the provider’s CSV file (Appendix I.9); the historical cache bindings are not recorded. The check covers DKT; the headline median and the hypothesis decisions are outside it.

### J.10 Post hoc CPU refits on NeurIPS question sequences

We rebuilt the time splits from question sequences matching the recorded hashes, with 45 of 45 fits verified at seed index 0 on the original 5 folds. Among 270,970 ordinary targets, 81,077 from 705 learners fell at or after the cut-off. This check starts after provider conversion; which feature code and caches produced the archived fits is outside it. The ordinary prediction files matched byte for byte in 13/15 logistic fits and 0/30 neural fits. In the later segment, 0/2 archived pairs and 0/2 refitted pairs pass.

Local Best-LR+ used earlier responses and a lagged clock within each row, selecting among 6 candidates by validation AUC. Base qDKT and qdktb used seed 42 and the same validation targets as Best-LR+ within each arm and fold. The separately trained qdktb switches both the interaction embedding and the readout to the first concept for unseen items, with 10% random routing during training.

| Comparator | Fits | S | G | PG | Pass |
| --- | --- | --- | --- | --- | --- |
| Base qDKT | Archive | $-0.55\,[-0.77,-0.31]$ | $+3.46\,[+2.79,+4.16]$ | $+3.07\,[+2.43,+3.74]$ | yes |
|  | CPU | $-0.47\,[-0.71,-0.22]$ | $+3.42\,[+2.72,+4.14]$ | $+3.08\,[+2.45,+3.76]$ | yes |
| qdktb | Archive | $-0.72\,[-0.95,-0.50]$ | $+2.38\,[+1.88,+2.89]$ | $+2.07\,[+1.60,+2.56]$ | yes |
|  | CPU | $-0.77\,[-0.99,-0.55]$ | $+2.33\,[+1.83,+2.86]$ | $+1.99\,[+1.53,+2.49]$ | yes |

Entries give Best-LR+ minus its comparator in AUC points, averaging folds equally, with 95% intervals from 2,000 common draws of the 983 held-out learners. A pass requires the S estimate and upper limit below zero and the PG estimate and lower limit above zero, with G shown separately. The joint screen requires both pairs (archive yes, CPU yes).

| Comparator | Fits | Folds | Early | Late | Both $\geq 1$ | Both $\geq 10$ | Class | Seeds |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Base qDKT | Archive | yes | yes | no | yes | no | no | yes |
|  | CPU | yes | yes | no | yes | no | NA | NA |
| qdktb | Archive | yes | yes | no | yes | no | yes | yes |
|  | CPU | yes | yes | no | yes | no | NA | NA |

| Late S margin | Base qDKT | qdktb |
| --- | --- | --- |
| Archive | $+0.051\,[-0.421,+0.565]$ | $-0.254\,[-0.696,+0.184]$ |
| CPU | $+0.228\,[-0.283,+0.771]$ | $-0.331\,[-0.744,+0.080]$ |

The fold check also resamples folds jointly, and common support counts each target item’s training occurrences in both S and PG within each fold. The split at 20 March 2020 UTC gives 55,817 earlier and 25,260 later targets, retaining S fits that used later training and validation records. Learner-by-answer-class weighting (archived base S upper limit $+0.0094$) and the mean over 3 available seeds apply only to the archive, so those CPU entries are NA.

## Appendix K Analysis plan and changes

#### Overview.

The first version of this paper [51] froze its results on 10 December 2026 and then stated the six hypotheses. Public addenda fixed their rosters, statistics and decision rules on 10 and 13 December, before the registered reading of this version’s outputs. The plans and addenda were time-stamped by commits, RFC 3161 receipts and a frozen OSF registration (Appendix M). Each verdict carries an evidence label that states what was known when its rule was fixed: *mixed* where components had been read earlier, including in single-fold smoke tests, and *exploratory* for limited evidence of prospective testing; some cells of H4–H6 had also been read, as described below. Each is also reported on its *unread subset*, the cells not read before the rule was fixed.

On the original rosters, the registered rules yield 6 positive decisions. Table 48 gives the verdicts in brief and Table 49 the registration of each hypothesis: the roster, the statistic and the version that decides the verdict, the rule, and the time at which the rule was fixed. Table 51 gives the registered statements with their sensitivity versions, Table 55 the timeline with its receipts, Table 52 the provenance of each verdict and Table S2 the registration index and its recorded gaps.

Table 48: Registered hypotheses and their answers on the original rosters. Evidence label: mixed (earlier access to components) or exploratory (limited evidence of prospective testing). Stricter versions: the unread subset (cells not read before the rule was fixed); the verified version (cells that fail a scoring-path check removed; only H1 and H4 lose cells, and fits that cannot be checked are kept); learner $\times$ item intervals, with passes on the original rosters (H1 benchmarks per model, H3 pairs by point sign, H6 pairs). Registered statements, models and rules: Table 51.

|  | Registered question | Key result | Verdict | Unread subset | Verified | L $\times$ I | Sec. |
| --- | --- | --- | --- | --- | --- | --- | --- |
| H1 | Is S $-$ PG above zero on four of five main benchmarks per added model? | S $-$ PG +0.24 to +6.74; passes 4, 4, 4, 4 and 5 | holds (mixed) | does not hold | does not hold | 4,3,4,3,5 | 6.1 |
| H2 | Is S $-$ G above zero for every model on Junyi 2015 and Slepemapy? | +0.36 to +1.17; +0.45 to +0.76 | holds (exploratory) | holds | holds | 18/18 | 6.1 |
| H5 | Is pooled first-week S $-$ G above zero for every model on AS2017? | +0.87 to +3.60 | holds (exploratory) | does not hold | holds | 10/11 | 6.2 |
| H4 | Is S $-$ G on familiar targets above zero for every model? | AS2017 +1.53 to +6.67; NIPS34 +0.84 to +2.00 | holds (exploratory) | holds | does not hold | 22/22 | 6.3 |
| H3 | Does R $-$ G exceed S $-$ R in more than half of the pairs? | 79 of 106 pairs | holds (mixed) | holds | holds | 79/106 | 6.4 |
| H6 | Do both Best-LR+ pairs fall below zero under S and rise above zero under PG? | both pairs pass (Table 18) | holds (exploratory) | no unread conjunction | holds | 2/2 | 6.5 |

Table 49: Registration overview (Addendum v2.2, sections 4 and 6). Times US Eastern; “above zero” means that the lower end of the 95% interval is above zero, an end exactly at zero does not pass, and every comparison uses full-precision values.

|  | Roster | Statistic and deciding version | Holds if | Rule fixed |
| --- | --- | --- | --- | --- |
| H1 | DKT, SAKT, DTransformer, qdktb, CoKT-style; five main benchmarks; seed 0 | S $-$ PG (PG with folds per learner), two-level interval | each model above zero on at least four benchmarks; a missing cell counts as a failed benchmark | 2026-12-10 15:52 |
| H2 | probe, AKT, simpleKT, sparseKT, base qDKT, qdktb, DKT, SAKT, DTransformer; Junyi 2015, Slepemapy | S $-$ G, two-level interval | all 18 cells above zero; a missing cell makes H2 fail | 2026-12-10 15:52 |
| H3 | 106 pairs: eleven models $\times$ ten benchmarks, without CoKT and Best-LR+ on Junyi 2015 and Slepemapy | D $=(R-G)-(S-R)$, point estimate, one R draw in both parts | $D>0$ in more than half of the $n$ evaluable pairs; $u$ incomplete pairs listed with the bounds $[k/(n+u),(k+u)/(n+u)]$ | 2026-12-13 07:57:58 |
| H4 | eleven models; ASSISTments 2017, NeurIPS tasks 3–4 | S $-$ G on familiar targets, fold-paired interval ( $B=1{,}000$) | all 22 cells above zero; a missing or undefined cell makes H4 fail | 2026-12-13 07:57:58 |
| H5 | eleven models; ASSISTments 2017, eligible $q=0.5$, $0.7$, $0.8$ | pooled first-week S $-$ G, event weights | every model above zero; a missing required cut-off makes H5 fail | 2026-12-13 07:57:58 |
| H6 | Best-LR+, base qDKT, qdktb; NeurIPS tasks 3–4; seed 0 | $d_{S}$, $d_{PG}$ of both pairs, learner bootstrap ( $B=2{,}000$) | both pairs: $d_{S}<0$ with upper end below zero and $d_{PG}>0$ with lower end above zero | 2026-12-13 07:57:58 |

Table 50: Codes used in the appendices, the registration documents and the supplement, and the names used for them in the main text.

| Code | Name in the main text |
| --- | --- |
| S, G, PG | full-period arm; cut-off arm; cut-off arm plus the test learners’ eligible prefixes |
| R, P, LP, V | sampled-row arm; prefix arm; length-matched arm (length-permutation arm); validation-cut arm |
| X1 | three fresh learner splits of NeurIPS tasks 3–4 (“overlapping re-splits”) |
| X2, X3 | S $-$ PG on Junyi 2015 and Slepemapy; two-interaction prefixes restored |
| X4, X5 | architecture chosen by an early protocol; multi-concept expansion on Algebra 2005 (“adapted Algebra 2005 comparison”) |
| X6, X7, X8 | base qDKT and qdktb retuned (“fold-0 retuning”); CoKT-style cut-off fits for H5; sparseKT configuration search |
| Unread subset | the cells of a hypothesis not read before its rule was fixed |
| Verified version, mismatch filter | the registered version with every cell that fails a scoring-path check counted as missing |
| Headline models | DKT, SAKT, AKT, simpleKT, sparseKT and DTransformer |
| First-week screen, vote | the lead rule (rule 1 of Addendum v2.2, section 7) |

Table 51: Registered hypotheses, quoted in full in Appendix L; model sets and decision rules from Addenda v2 and v2.2. Every gap is measured on post-cut-off responses, and “ $>0$ ” means that the lower end of the 95% interval is above zero (“ $<0$ ”: the upper end below zero). Verdict: registered version, computed by the registered code. Label: evidence label of Appendix K. H3 counts point estimates.

|  | Statement | Models | Benchmarks | Verdict | Label |
| --- | --- | --- | --- | --- | --- |
| H1 | S $-$ PG $>0$ on at least four of the five main benchmarks, for each model ( $q=0.7$) | DKT, SAKT, DTransformer, qdktb, CoKT-style | five main | holds | mixed |
| H2 | S $-$ G $>0$ for every model ( $q=0.7$) | probe, AKT, simpleKT, sparseKT, base qDKT, qdktb, DKT, SAKT, DTransformer | Junyi 2015, Slepemapy | holds | exploratory |
| H3 | $(R-G)>(S-R)$ in more than half of the evaluable pairs ( $q=0.7$) | 106 pairs of eleven models | all ten | holds | mixed |
| H4 | S $-$ G $>0$ on familiar targets for every model ( $q=0.7$) | eleven models | ASSISTments 2017, NeurIPS tasks 3–4 | holds | exploratory |
| H5 | pooled first-week S $-$ G $>0$ for every model, eligible cut-offs of $q=0.5,\dots,0.9$ | eleven models | ASSISTments 2017; others reported | holds | exploratory |
| H6 | Best-LR+ $-$ base qDKT and Best-LR+ $-$ qdktb each $<0$ under S and $>0$ under PG ( $q=0.7$) | Best-LR+, base qDKT, qdktb | NeurIPS tasks 3–4 | holds | exploratory |

|  | H1 | H2 | H3 | H4 | H5 | H6 |
| --- | --- | --- | --- | --- | --- | --- |
| Unread subset | does not hold | holds | holds | holds | does not hold | no unread conjunction |
| Mismatch filter | does not hold | holds | holds | does not hold | holds | holds |
| Learner $\times$ item | 4,3,4,3,5 | 18/18 | 79/106 | 22/22 | 10/11 | 2/2 |
| Missing cells | 0 | 0 | 0 | 0 | 0 | 0 |

Before the global-timeline arm was trained, the first version timestamped a plan on the compute server that fixed the arms S and G, the cut-offs, the scored interactions, the five main benchmarks, the probe and four sequence models, and a rule that chose the framing of the paper from the first results. We recorded that, applied to those results, the rule selected the framing used here: a measurement of how the evaluation protocol changes the accuracy of every model, rather than a contrast between models that pool information across learners and sequence models. That reading is documented by its record, without the original inputs. The amount-matched arm R was added after the first S $-$ G results; the other arms, the negative control, the strata, the school-grouped split, Best-LR+ and three further benchmarks followed before the results of the first version were frozen. Some cells of H1 and H3–H6 had been read before their rules were fixed, and the audit of earlier reads lists v2 outputs read before Addendum v2.2 was pushed. Each hypothesis is decided on all of its cells, as registered, carries the evidence label that the registered code derives from these reads (H1 mixed, H2 exploratory, H3 mixed, H4 exploratory, H5 exploratory, H6 exploratory) and is also reported on its unread subset (Addendum v2.2, section 16).

#### Registered plans.

Two plans were written before the runs they govern and copied to the compute server, whose file times serve as timestamps (Table 55). The first plan (2026-12-09 21:53:52 EST, MD5 b6aa2bda) fixed the one-sided audit of Appendix E, which restricts only the probe’s population tables to earlier time blocks, and a rule that decided from its outcome whether the paper would present the probe as a reference model or audit the evaluation itself. The second plan (22:36:51 EST, MD5 930b6358) has two steps. Step 1 adds an amount-matched control and a same-time-block control to the one-sided audit, with a rule for reading them. Step 2 fixes the comparison reported in this paper: the arms S and G; the cut-off $q=0.7$, with $0.6$ and $0.8$ as sensitivity analyses; the scored interactions, those of the test learners at or after $T$, with their earlier interactions as input; the five benchmarks; the probe and the four sequence models; the gap $\Delta=\mathrm{AUC}_{S}-\mathrm{AUC}_{G}$; and a rule that chooses the framing of the paper. The first plan also contains material on other studies, which this paper does not use. Results governed by the plans were first read at 22:00 EST (one-sided audit), 22:40 EST (Step 1) and 22:58 EST (Step 2). The heading of the first plan gives 23:50; the earlier time above is the server file time. Both date the file, not the first reading of a result.

#### Rules and outcomes.

The outcomes below are those recorded when each rule was applied; the records document them without the original inputs and fold inventory. Under the first plan, the probe would have remained a reference model if its lead over the strongest baseline had kept at least 60% of its size on at least two of ASSISTments 2017, Algebra 2005 and ASSISTments 2009; it kept 16%, 47% and 38%, which made the evaluation, not the probe, the subject of the paper. Step 1 attributes the loss of the probe’s lead mainly to the amount of data, and selects an evaluation-sensitivity audit, if the amount-matched control recovers at most 25% of the loss on at least two of the three benchmarks; it recovered 23% on Algebra 2005 and 9% on ASSISTments 2009 (52% on ASSISTments 2017). Step 2 compares the probe’s gap with the mean gap of the sequence models. A median difference across benchmarks of at least 0.5 points, a probe gap at least twice that of the sequence models on at least three of the five benchmarks and at least one change of order among the six best models would together have selected a paper about leakage of future information; a median below 0.25 points, or no change of order, selects an evaluation-sensitivity audit; values in between select a measurement that bounds the leakage. On the first S $-$ G results, read with some folds still missing, the median was $-0.15$. A post hoc reconstruction from the rounded gaps in the frozen Table S5 gives approximately $-0.24$ points. The paper therefore measures how the evaluation protocol changes each model’s accuracy, and it reports the gap per model and benchmark because the difference between the probe and the sequence models changes sign across benchmarks.

#### Ranking flips.

Step 2 counts a change in the order of two models only if it holds under a paired bootstrap at the 95% level. The first version reported changes in the order of point estimates; this version counts a pair as reversed only under the rule of H6 (Appendix L), written with the direction of each interval in Addendum v2.2 (section 4.5). The wording of Addendum v2 (opposite signs, both intervals excluding zero) is evaluated as well; for H6 it gives the same verdict as the registered rule.

#### Additions after the first results.

Every other arm, control, stratum and benchmark was added after the first S $-$ G results and before the results of the first version were frozen on 2026-12-10 at 12:00 EST (Table 55). The two ablations of the probe (population tables with item difficulty, and item difficulty alone), which the first plan defines for a different test, were scored together with the first S $-$ G results and enter the ranking analysis. The amount-matched arm R was added at 22:59 EST to separate the loss of training data from the shift in time. The prefix, pure-global and validation-cut arms, the amount-matched arms at $q=0.6$ and $0.8$, the three further benchmarks, two more same-amount draws, the school-grouped split and Best-LR+ followed before midnight. The two-level bootstrap was first run at 23:49 EST, the item-frequency strata at 00:15 EST on 10 December, and the negative control, the horizon, decile, cohort and repeat strata and Kendall’s $\tau$ with the pairs that change order between 02:52 and 03:30 EST.

Three further changes were made before that freeze. The pure-global arm was first built with folds assigned per row and was rebuilt with folds assigned per learner; every PG result in this paper uses the rebuilt arm. Large-vocabulary qDKT runs use a smaller evaluation batch, which affects memory only, because evaluation is deterministic. To give every arm the same 200-epoch training template, the analysis scripts were switched away from an older set of standard-split predictions for AKT and simpleKT, some of them trained for at most 40 epochs, before the frozen results were inspected.

#### Labels.

An analysis is a registered test if it tests one of H1–H6 (Appendix L). The hypotheses were stated in arXiv 2612.17303v1 (submitted on 2026-12-10 at 13:53:47 EST; first recorded public listing at 23:14 EST) and made precise in Addendum v2 (14:41 EST, commit 1619e7e), Addendum v2.1 (15:52 EST, commit 5510ec9) and Addendum v2.2 (text commit 29a4b1d with the English Addenda v2.3, v2.3b and v2.3c, 2026-12-13 at 07:56:55 EST). Local records date its push to 07:56:57. Commit 9de01ea at 07:57:56 restored seven tables to the bytes matching their registered SHA-256. Its push at 07:57:58 set the H3–H6 access cut-off. Every other analysis is exploratory. This includes the S $-$ G measurements of the first version, whose design the second plan fixed but for which it registered no prediction, and the secondary analyses registered in the addenda, which carry no prediction.

Each verdict carries one evidence label (Addendum v2.2, section 1.7), set item by item by comparing the time at which its roster, seeds, statistic and criterion were first uniquely fixed with the first known disclosure of the item, of its components and of related proxies (Table 52). Cells read for the first version are components or proxies of H3, H4 and H5: the less-data and later-time parts of the probe, its ablations and the four original sequence models on the eight earlier benchmarks (H3, among them the 25 pairs of Table S6, in 17 of which $R-G$ exceeds $S-R$), their 10–99 and 100+ strata on ASSISTments 2017 and NeurIPS tasks 3–4 (H4, a proxy; the H4 statistic itself was never computed) and their first-week S $-$ G at $q=0.7$ (H5). Of the four rows of H6, the S difference of Best-LR+ and base qDKT was read and the other three are new. The registered code sets the labels from these reads and from the hits of the audit below: H1 and H3 are labelled mixed, because cells of each, including disclosed smoke-test reads, were read before its version was fixed; the other four are labelled exploratory, and the evidence notes of each list v2 outputs read before Addendum v2.2 was pushed. Each hypothesis is decided on all of its cells, as registered, and is also reported on its unread subset, to describe coverage under the recorded access flags. The audit of earlier reads can only lower these labels; the registered code applies its hits.

Table 52: Provenance of the six registered verdicts (Addendum v2.2, sections 1.7 and 16): when each item’s roster, seeds, statistic and criterion were fixed, the earliest credential, public access to the hypothesis text, the first related disclosure, and the resulting evidence label (from the registered code). Times US Eastern.

| Item | Rule fixed | Credential | Public access | First related disclosure | Label |
| --- | --- | --- | --- | --- | --- |
| H1 | 2026-12-10 15:52 | arXiv submission 13:53:47; commit 5510ec9 | 2026-12-10 23:14 (arXiv listing) | smoke tests (one fold); 21 audit hits (first 2026-12-08 17:08) | mixed |
| H2 | 2026-12-10 15:52 | as H1 | as H1 | sealed training logs; 4 audit hits (first 2026-12-09 05:32) | exploratory |
| H3 | 2026-12-13 07:57:58 | commit 29a4b1d; RFC 3161 07:58:53 | text: as H1; roster: push of v2.2 | S $-$ R and R $-$ G of five models on eight benchmarks (v1) | mixed |
| H4 | 2026-12-13 07:57:58 | as H3 | push of Addendum v2 (2026-12-10 14:41:07, commit 1619e7e) | 10–99 and 100+ strata (v1) | exploratory |
| H5 | 2026-12-13 07:57:58 | as H3 | as H4 | first-week S $-$ G at $q=0.7$ (v1) | exploratory |
| H6 | 2026-12-13 07:57:58 | as H3 | as H4 | S, G, R points of Best-LR+ and qDKT; qDKT under PG (v1) | exploratory |

#### Unread subsets.

The unread subsets of Addendum v2.2 (section 16) give: H1 does not hold, H2 holds, H3 holds (33 of 47), H4 holds (5 of 5), H5 does not hold (7 of 11) and H6 no unread conjunction. For H5, the decision code inspected only $q=0.7$ and requested refiltered pools that existed for only the original 5 models; missing records counted against the conjunction (Appendix I.2). Excluding cells with a detected mismatch in a scoring-path check (the verified version of section 12), the verdicts are H1 does not hold, H2 holds, H3 holds, H4 does not hold, H5 holds and H6 holds. With the H4 interval of Addendum v2, the number of criteria met is again 6.

#### Coverage of the scoring-path checks.

The checks of Addendum v2.2 (section 12) give pass, mismatch or not verifiable per fit; a cell with a mismatch is missing in the verified version and kept in the registered one, and a fit that cannot be verified is kept and listed as a coverage gap. The CoKT check (12.5) marks all 60 CoKT fold fits as a mismatch: 35 S and G fits of the earlier code version (SHA-256 6c5b6b7e…) and 25 PG fits of the released version (4c5dbfe7…).

Table 53: Coverage of the scoring-path checks of Addendum v2.2 (section 12) in the verified version: evaluations that pass / have a mismatch / cannot be verified. One evaluation is one cell and model to which the check applies (12.1–12.4 every cell, 12.5 the CoKT-style cells of H1 and H4, 12.8 sparseKT and DTransformer, 12.15 ASSISTments 2009; an H6 cell is a model pair and is evaluated for both models); –: the check applies to no cell of the hypothesis. A cell with a mismatch is missing in the verified version; a cell that cannot be verified is kept. Source: verdicts_v3.json, verified_version.per_check.

| Check | H1 | H2 | H3 | H4 | H5 | H6 |
| --- | --- | --- | --- | --- | --- | --- |
| 12.1 | 0/0/25 | 0/0/18 | 0/0/106 | 0/0/22 | 0/0/11 | 0/0/4 |
| 12.2 | 0/0/25 | 0/0/18 | 0/0/106 | 0/0/22 | 0/0/11 | 0/0/4 |
| 12.3 | 0/0/25 | 0/0/18 | 0/0/106 | 0/0/22 | 0/0/11 | 0/0/4 |
| 12.4 | 0/0/25 | 0/0/18 | 0/0/106 | 0/0/22 | 0/0/11 | 0/0/4 |
| 12.5 | 0/5/0 | – | – | 0/2/0 | – | – |
| 12.8 | 0/0/5 | 0/0/4 | 0/0/20 | 0/0/4 | 0/0/2 | – |
| 12.15 | 0/0/5 | – | 0/0/11 | – | – | – |
| Evaluations per general check | 25 | 18 | 106 | 22 | 11 | 4 |
| Cells (registered) | 25 | 18 | 106 | 22 | 11 | 2 |
| Cells kept (verified) | 20 | 18 | 106 | 20 | 11 | 2 |

Both local versions rank projected histories by cosine similarity. Inverse-frequency weights use the training corpus, including outcome frequencies. Changing records later than a query can therefore change the order of otherwise eligible peers. Filtering candidates alone leaves this dependency in place, so the post hoc timing screen excludes this pipeline throughout.

#### Cells dropped by the verified versions.

The historical mismatch filter applies the registered rule unchanged after counting every cell with a mismatch as missing (Addendum v2.2, section 12(b)). Only check 12.5 finds a mismatch in a cell of H1–H6, and the implementation links it only to CoKT-style fits behind H1 and H4. The check has no entry for other comparisons that use the same retrieval path. No other check that enters the verdict cells reports a mismatch, but for these checks every cell is “not verifiable” and is kept (Table 53): checks 12.1, 12.3, 12.4 and 12.8 test the code paths on synthetic data and have no row for an individual fit, and the 460 fold rows of 12.2 cannot be verified because no run-time record binds a fit to its cache or fitted object. The 50 fold rows of 12.15 on ASSISTments 2009 pass, but they name no model, and the registered code, which matches fold rows by model, counts the ASSISTments 2009 cells as not verifiable. Checks 12.13 and 12.16 report 30 and 12 mismatch rows; they concern deployment readings and the units of the external references and enter no verdict cell. The 65 mismatch rows of check 12.5 are the 60 CoKT fold fits above and 5 code-path rows. The verified version of H1 therefore keeps 20 of its 25 cells and that of H4 20 of its 22; those of H2, H3, H5 and H6 drop no cell. The rest of this paragraph is a post hoc, exploratory reading, made after the verdicts were read; it changes no registered verdict or evidence label. For H1, DKT, SAKT and DTransformer pass on four benchmarks each (on EdNet their S $-$ PG intervals reach below zero), qdktb passes on four (not on ASSISTments 2009), and the CoKT-style model passes on all five in the registered version and has no cell in the verified one. The rule asks each of the five models for at least four, so the missing CoKT-style cells alone decide that the verified version of H1 does not hold. For H4, every one of the 22 registered cells passes and the 20 cells left in the verified version still pass, but H4 is the conjunction over the 22 cells of the original roster (section 12.5), so the two missing CoKT-style cells decide the verified version. Neither change of verdict comes from a smaller gap: the excluded CoKT-style cells have S $-$ PG of $+0.60$ (Algebra 2005) to $+5.74$ points (ASSISTments 2017) and familiar-target S $-$ G of $+1.12$ (NeurIPS 2020 tasks 3–4) and $+5.16$ (ASSISTments 2017), all with 95% intervals above zero. Source: verdicts_v3.json (verified-version fields of H1 and H4) and registration/c12_results.tsv.

#### Fits of the experiments of Addendum v2.3.

Table 54 accounts for the fits of X1–X8 by role. The 248 completed GPU fits were released after a check of the stamped code hashes. The 30 Best-LR+ CPU fits of X1, without output at V2_FREEZE, were rerun after it with the registered command, changed only in the output directory, and their inputs were checked against the hashes of the freeze capture. Under the tiers of Addendum v2.3, X1 is therefore reported as a design registered in advance and completed after the freeze, an exploratory result.

Table 54: Fits of the experiments of Addendum v2.3 by role (X7, whose 20 runs finished on 2026-12-10, is counted with the H5 roster).

| Role | Fits | Credential | Status |
| --- | --- | --- | --- |
| GPU fits of X1–X6 and X8 | 248 | stamped code hashes checked before release | complete before V2_FREEZE |
| Best-LR+ CPU fits of X1 (three re-splits) | 30 | rerun scripts and supplement manifest timestamped | complete after V2_FREEZE (tier B) |
| Smoke tests | 2 | queue records (task files); 2 of 2 with --no_test | 2 of 2 done (moved to done 2026-12-12 16:25:40) |
| Preparation jobs (splits, caches) | 27 | scheduler records (27 jobs submitted 2026-12-12 16:26:14; Addendum v2.3 stamped 2026-12-12 16:25:30) | 27 completed, exit 0:0 (last end 2026-12-12 16:48:53) |

#### Changes after H1–H6 were stated.

Addendum v2 fixed the model sets, the treatment of missing cells, the replicates and the statistical rules of H1–H6 without changing any hypothesis; among the rules are the window rule of H5 (at least 2,000 scored interactions from at least 50 test learners) and the paired-interval rule of H6 (a learner bootstrap with $B=2{,}000$). Addendum v2.1 restricted every contrast that involves PG or a new model to seed 0, as Addendum v2 requires, added checks that stop the analysis when a model lacks an arm or a fold, and recorded one change to the CoKT training code: the assertion that no test learner appears in the retrieval index now applies to the arms other than PG, in which the test learners’ interactions before $T$ are training data by design. No CoKT PG result existed before this change. Addendum v2.1 also registered four secondary analyses.

Addendum v2.2 supplies the code for registered statistics that the registered scripts could not compute, which goes beyond the changes that Addendum v2 allows (its section 2): H4 is computed directly on the familiar targets, replacing the share-weighted mean of the 10–99 and 100+ strata in the “ $\geq$ 10” column of Table S7, with an interval that draws the fold indices once for both arms; the H5 windows are computed without R and pooled over cut-offs; Best-LR+ enters the H3 and H4 analyses; a model whose files fail a check stops the H6 run instead of being dropped; the H6 rule is written with the direction of each interval; the secondary analyses have their own code; and the verdicts are computed from full-precision outputs by analysis/verdicts.py. It also fixed the rosters, the PG variant used by H1, the definition of a first attempt on Junyi 2015, the freeze rule, the rules for the text and the title, and registered 44 secondary analyses. A dated correction of 2026-12-13 adds the recorded SIGIR version of the sparseKT paper (AUC 0.8043 on NeurIPS tasks 3–4) as a second fidelity reference next to the arXiv value 0.7997; where the two give different marks, the text says that the mark depends on the reference. Addendum v2.3 registered X1–X8. Addendum v2.4 adds the pre-freeze checks, the verdict and text-rule code and its fixtures, committed with their SHA-256 before the manifest hash. The results of the first version were frozen on 2026-12-10 at 12:00 EST and those of this version at V2_FREEZE, 2026-12-13 09:52:38 EST.

## Appendix L Registered hypotheses

The first version of this paper [51] stated the hypotheses below before the formal extension analysis of the following outputs: the models DKT, SAKT and DTransformer (pyKT implementations), qDKT with a knowledge-component back-off for unseen items, and CoKT (a re-implementation); the benchmarks Junyi 2015 and Slepemapy; and the cut-offs $q=0.5$ and $0.9$. Short smoke tests of the new models on one fold printed test AUCs; they were not used for any choice. The extension analyses them with the scripts of the first version (SHA-256 prefixes: gt_analyze3.py 67b761f23e13ba78, p1_rank_horizon.py 84a2acc37b45448f, school_summary.py 044fc9289ade2be7), with the lists of models, datasets and cut-offs extended and the changes registered in the addenda. Each hypothesis is reported whether or not it holds. The statements are quoted from arXiv 2612.17303v1:

1. For each new model, the gap S $-$ PG on post- $T$ interactions ( $q=0.7$) is positive with a 95% interval excluding zero on at least four of the five main benchmarks.
2. On Junyi 2015 and Slepemapy, the gap S $-$ G is positive with an interval excluding zero for every model.
3. Across all models and benchmarks, the later-time part $R-G$ exceeds the less-data part $S-R$ in a majority of model–benchmark pairs.
4. Restricted to items with at least ten occurrences in the G arm’s training rows, the gap S $-$ G is positive with an interval excluding zero on ASSISTments 2017 and NeurIPS tasks 3–4 for every model.
5. Pooled over the cut-offs $q=0.5,\dots,0.9$, the gap on interactions in the first seven days after the cut-off is positive with an interval excluding zero on ASSISTments 2017; for the other benchmarks we make no directional prediction and report all.
6. A pair of models counts as flipped only if its paired AUC difference has opposite signs under S and PG and both 95% intervals exclude zero. On NeurIPS tasks 3–4, Best-LR+ is above qDKT under PG by this criterion, and this also holds against qDKT with knowledge-component back-off.

Addendum v2 (committed on 2026-12-10 at 14:41 EST, commit 1619e7e) fixed the model sets of Table 51, reported cells that are not run as missing (CoKT and Best-LR+ on Junyi 2015 and Slepemapy, and any run that still fails after two retries), and stated the statistical rules of Section 4. Addendum v2.1 (15:52 EST, commit 5510ec9) restricted every contrast that involves PG or a new model to seed 0, added checks that stop the analysis when a model lacks an arm or a fold, recorded a change to the CoKT training code made before any CoKT PG result existed, and registered four secondary analyses: the interval of $(R-G)-(S-R)$, clustered intervals, the pyKT fidelity rule and the all-seed analysis. Addendum v2.2 (committed on 2026-12-13 at 07:56:55 EST, commit 29a4b1d) added the code that computes H4, H5 and H6 as registered; fixed the rosters (H3: 106 pairs; H4 and H5: eleven models), the treatment of failed and missing cells, the H4 statistic on familiar targets with its fold-paired interval and the directional wording of H6; and registered 44 secondary analyses, the freeze rule and the rules for the text (Appendix K). Addendum v2.3 registered the experiments X1–X8 (Appendix D). No fit failed under the criteria of Addendum v2.2, section 4.2(a); the 83 reruns that the ledger counts as retries all follow jobs that we cancelled (Table 29).

## Appendix M Registration record

Table 55 gives the timeline of the plan, the registrations and their timestamps. The supplementary record holds the full log, the index of all registered items (Table S2), the first-week windows (Table S3) and the sentences generated by the registered code (Table S4).

Table 55: Timeline of the analysis plan and the registration (US Eastern). Times are file and job times on the compute server, commit times and third-party timestamps (RFC 3161 from a public time-stamping authority; OpenTimestamps on the Bitcoin chain); read times are the first time a result was printed. Unless a date is given, times are on 2026-12-09.

| Time | Event | Label |
| --- | --- | --- |
| 21:53:52 | First plan: one-sided audit of the probe and the rule for the subject of the paper (MD5 b6aa2bda) | registered |
| 22:00 | First results of the one-sided audit read |  |
| 22:36:51 | Second plan: Step 1 controls for the audit; Step 2 arms S and G, cut-offs, scored interactions, benchmarks, models and framing rule (MD5 930b6358) | registered |
| 22:40 | First Step 1 results read |  |
| 22:58 | First S $-$ G results read (some folds missing) |  |
| 22:59 | Amount-matched arm R, first draw | exploratory |
| 23:13–23:14 | Arms P, PG (folds per row) and V; R at $q=0.6$ and $0.8$; three further benchmarks | exploratory |
| 23:25–23:53 | School-grouped split | exploratory |
| 23:32 | Two more R draws; Best-LR+ on the arms | exploratory |
| 23:49 | Two-level bootstrap | method |
| Dec 10, 00:15 | Item-frequency strata | exploratory |
| Dec 10, 02:52–03:30 | Negative control; horizon, decile, cohort and repeat strata; Kendall’s $\tau$ and pairs that change order | exploratory |
| Dec 10, 02:54 | PG rebuilt with folds per learner | exploratory |
| Dec 10, 12:00 | Results of the earlier version frozen |  |
| Dec 10, 13:53:47 | arXiv v1 submitted, stating H1–H6 (first recorded listing 23:14) | registered tests |
| Dec 10, 14:41 | Addendum v2 (commit 1619e7e) |  |
| Dec 10, 15:52 | Addendum v2.1 (commit 5510ec9) |  |
| Dec 12, 16:25–16:47 | Addenda v2.3, v2.3b and v2.3c (X1–X8) stamped on the compute server (SHA-256 and file times) |  |
| Dec 12, 23:07:53 | First sealing pass: 10,997 output files moved unopened |  |
| Dec 13, 07:24:48 | Second sealing pass: 46 deferred logs moved |  |
| Dec 13, 07:56:55 | Addendum v2.2 and the English Addenda v2.3, v2.3b, v2.3c committed (commit 29a4b1d) |  |
| Dec 13, 07:58:53 | First receipt: RFC 3161 timestamp over the receipt manifest (SHA-256 2e0be783…; arXiv v1 source and PDF, the addenda and the 82 committed files); OpenTimestamps proof submitted at 07:59:11, complete in Bitcoin block 979981 |  |
| Dec 13, 08:52:48 | Pre-freeze checks of Addendum v2.4a committed (ffdeaee); RFC 3161 at 08:52:59 |  |
| Dec 13, 09:47:22 | Refit switch and freeze-time fixes of Addendum v2.4a-2 committed (939eab8); RFC 3161 at 09:47:36 |  |
| Dec 13, 09:52:38 | V2_FREEZE: 680 of 680 named cells complete |  |
| Dec 13, 10:04–10:38 | Inputs captured read-only; capture manifest timestamped (RFC 3161, 10:38:03) |  |
| Dec 13, 15:18–15:42 | X1 rerun scripts timestamped (15:18:34, revised 15:23:10); supplement manifest timestamped (15:42:18) | tier B |
| Dec 13 | Frozen registration of the addenda on OSF Registries [50] |  |
| 2026-12-14 01:49:01 | Second receipt over the manifest digest, the first receipt and the registered-analysis manifest |  |
| 2026-12-14 01:50:41, commit 5481b4a9 | Manifest SHA-256 pushed; second receipt verified |  |
| 2026-12-14 02:07:45 | Start of the formal reading procedure and initial submission | registered tests |
| 2026-12-14 13:46:43 | Third timestamp, Addendum v2.6, before the repeated runs | launcher repair |
| 2026-12-14 23:50:46 | Fourth timestamp, Addendum v2.6b, before repeating the paired run | roster repair |

#### Registration before reading.

Before Addendum v2.2 was pushed, 11,043 output files of this version were moved, unopened, outside the analysis path. A search of session transcripts, shell histories, monitoring output and working notes lists 330 hits for H1–H6 cells in the listed sources; the evidence labels of Table 52 take them into account. At V2_FREEZE the inputs were captured read-only (25,448 files), and no file was changed or missing afterwards.

#### Registered runs.

The registered reading started 177 runs. Addendum v2.6 kept 88 of them and specified 89 repeats, with launcher and roster fixes, before the repeated outputs were read, and Addendum v2.6b did the same for the paired run. The input digest, statistical programs, cut-offs and decision rules stayed the same throughout.

#### Coverage.

Of the 72 registered items, 22 trace to a specific output digest, including all six primary decisions. A further 34 were registered by description, with their code committed after the first reading, and 16 have no supplied output.

#### Title.

The title follows a rule fixed on 2026-12-13, before the registered reading (Addendum v2.2, section 7): ASSISTments 2017 and at least six of the ten benchmarks need a positive median S $-$ G. All 10 pass (Table 2).

## Appendix N Use of AI tools

Claude Code (Anthropic) and Codex (OpenAI) were used as tools for writing and running code and for drafting text; the authors reviewed the work and are responsible for all content.

## References

1. Yahya Badran and Christine Preisach. Addressing label leakage in knowledge tracing models. In *Proceedings of the 17th International Conference on Computer Supported Education*, pages 85–95. SCITEPRESS - Science and Technology Publications, 2025. doi: 10.5220/0013275200003932.
2. Haw-Shiuan Chang, Hwai-Jung Hsu, and Kuan-Ta Chen. Modeling exercise relationships in e-learning: A unified approach. In *Proceedings of the 8th International Conference on Educational Data Mining (EDM)*, 2015.
3. Tianqi Chen and Carlos Guestrin. XGBoost: A scalable tree boosting system. In *Proceedings of the 22nd ACM SIGKDD International Conference on Knowledge Discovery and Data Mining*, 2016.
4. Ke Cheng, Linzhi Peng, Pengyang Wang, Junchen Ye, Leilei Sun, and Bowen Du. DyGKT: Dynamic graph learning for knowledge tracing. In *Proceedings of the 30th ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD)*, pages 409–420, 2024. doi: 10.1145/3637528.3671773.
5. Youngduck Choi, Youngnam Lee, Dongmin Shin, Junghyun Cho, Seoyon Park, Seewoo Lee, Jineon Baek, Chan Bae, Byungsoo Kim, and Jaewe Heo. EdNet: A large-scale hierarchical dataset in education. In *Artificial Intelligence in Education (AIED)*, 2020.
6. Tomáš Effenberger and Radek Pelánek. Impact of methodological choices on the evaluation of student models. In *Artificial Intelligence in Education (AIED)*, volume 12163 of *LNCS*, pages 153–164, 2020.
7. Mingyu Feng, Neil Heffernan, and Kenneth Koedinger. Addressing the assessment challenge with an online system that tutors as it assesses. *User Modeling and User-Adapted Interaction*, 19(3):243–266, 2009.
8. Josh Gardner, Yuming Yang, Ryan S. Baker, and Christopher Brooks. Enabling end-to-end machine learning replicability: A case study in educational data mining. 2nd Reproducibility in Machine Learning Workshop at ICML, 2018.
9. Théophile Gervet, Ken Koedinger, Jeff Schneider, and Tom Mitchell. When is deep learning the best approach to knowledge tracing? *Journal of Educational Data Mining*, 12(3):31–54, 2020.
10. Aritra Ghosh, Neil Heffernan, and Andrew S. Lan. Context-aware attentive knowledge tracing. In *Proceedings of the 26th ACM SIGKDD International Conference on Knowledge Discovery and Data Mining*, 2020.
11. Danil Gusak, Anna Volodkevich, Anton Klenitskiy, Alexey Vasilev, and Evgeny Frolov. Time to split: Exploring data splitting strategies for offline evaluation of sequential recommenders. In *Proceedings of the 19th ACM Conference on Recommender Systems*, 2025. arXiv:2507.16289.
12. Shuyan Huang, Zitao Liu, Xiangyu Zhao, Weiqi Luo, and Jian Weng. Towards robust knowledge tracing models via k-sparse attention. In *Proceedings of the 46th International ACM SIGIR Conference on Research and Development in Information Retrieval*, 2023.
13. Youssef Jdidou. Learning the platform, not the learner: Sequencing shortcuts in the offline evaluation of educational recommender systems and LLM rankers, 2026. arXiv:2611.33240.
14. Yitong Ji, Aixin Sun, Jie Zhang, and Chenliang Li. A critical study on data leakage in recommender system offline evaluation. *ACM Transactions on Information Systems*, 41(3), 2023.
15. Lennart Justen, Kilian Müller, Marco Niemann, and Jörg Becker. No time like the present: Effects of language change on automated comment moderation. In *IEEE 24th Conference on Business Informatics (CBI)*, pages 40–50, 2022.
16. Sayash Kapoor and Arvind Narayanan. Leakage and the reproducibility crisis in machine-learning-based science. *Patterns*, 4(9):100804, 2023.
17. Angeliki Lazaridou, Adhiguna Kuncoro, Elena Gribovskaya, Devang Agrawal, Adam Liska, Tayfun Terzi, Mai Gimenez, Cyprien de Masson d’Autume, Tomas Kocisky, Sebastian Ruder, Dani Yogatama, Kris Cao, Susannah Young, and Phil Blunsom. Mind the gap: Assessing temporal generalization in neural language models. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2021.
18. Huy Hoang Le, Yang Liu, Alan Medlar, and Dorota Glowacka. Don’t get ahead of yourself: A critical study on data leakage in offline evaluation of sequential recommenders. In *Proceedings of the 19th ACM Conference on Recommender Systems (RecSys)*, pages 1164–1168, 2025. doi: 10.1145/3705328.3759329.
19. Morgan Lee, Artem Frenk, Eamon Worden, Karish Gupta, Thinh Pham, Ethan Croteau, and Neil Heffernan. Investigating the robustness of knowledge tracing models in the presence of student concept drift, 2025. arXiv:2511.00704.
20. Morgan P. Lee, Ethan Croteau, Ashish Gurung, Anthony F. Botelho, and Neil T. Heffernan. Knowledge tracing over time: A longitudinal analysis. In *Proceedings of the 16th International Conference on Educational Data Mining (EDM)*, pages 296–301, 2023.
21. Hengyu Liu, Yushuai Li, Minghe Yu, Tiancheng Zhang, Ge Yu, Torben Bach Pedersen, Kristian Torp, Christian S. Jensen, and Tianyi Li. Advancing knowledge tracing by exploring follow-up performance trends, 2025. arXiv:2508.08019.
22. Zitao Liu, Qiongqiong Liu, Jiahao Chen, Shuyan Huang, Jiliang Tang, and Weiqi Luo. pyKT: A Python library to benchmark deep learning based knowledge tracing models. In *Advances in Neural Information Processing Systems, Datasets and Benchmarks Track*, 2022.
23. Zitao Liu, Qiongqiong Liu, Jiahao Chen, Shuyan Huang, and Weiqi Luo. simpleKT: A simple but tough-to-beat baseline for knowledge tracing. In *International Conference on Learning Representations*, 2023a.
24. Zitao Liu, Qiongqiong Liu, Teng Guo, Jiahao Chen, Shuyan Huang, Xiangyu Zhao, Jiliang Tang, Weiqi Luo, and Jian Weng. XES3G5M: A knowledge tracing benchmark dataset with auxiliary information. In *Advances in Neural Information Processing Systems 36 (NeurIPS 2023), Datasets and Benchmarks Track*, 2023b. doi: 10.52202/075280-1429.
25. Ting Long, Jiarui Qin, Jian Shen, Weinan Zhang, Wei Xia, Ruiming Tang, Xiuqiang He, and Yong Yu. Improving knowledge tracing with collaborative information. In *Proceedings of the 15th ACM International Conference on Web Search and Data Mining*, 2022.
26. Zaiqiao Meng, Richard McCreadie, Craig Macdonald, and Iadh Ounis. Exploring data splitting strategies for the evaluation of recommendation models. In *Proceedings of the 14th ACM Conference on Recommender Systems (RecSys)*, pages 681–686, 2020. doi: 10.1145/3383313.3418479.
27. Mehrnoush Mohammadi, Kamal Berahmand, Mohammad Morsali, Shazia Sadiq, Wojtek Tomaszewski, and Hassan Khosravi. CaRe-KT: Continuity-aware retrieval-augmented reasoning for knowledge tracing, 2026. arXiv:2611.03744.
28. Jaclyn Ocumpaugh, Ryan S. Baker, Sujith Gowda, Neil Heffernan, and Cristina Heffernan. Population validity for educational data mining models: A case study in affect detection. *British Journal of Educational Technology*, 45(3):487–501, 2014.
29. Chaofan Pan, Yifei Wen, Xiangkun Wang, Xuemei Cao, and Xin Yang. Beyond closed vocabularies: A benchmark for continual knowledge tracing, 2026. arXiv:2612.14457.
30. Shalini Pandey and George Karypis. A self-attentive model for knowledge tracing. In *Proceedings of the 12th International Conference on Educational Data Mining (EDM)*, pages 384–389, 2019. arXiv:1907.06837.
31. Jan Papoušek, Radek Pelánek, and Vít Stanislav. Adaptive geography practice data set. *Journal of Learning Analytics*, 3(2):317–321, 2016. doi: 10.18608/jla.2016.32.17.
32. Zachary A. Pardos, Qing Yang Wang, and Shubhendu Trivedi. The real world significance of performance prediction. In *Proceedings of the 5th International Conference on Educational Data Mining*, pages 192–195, 2012.
33. Thanaporn Patikorn, Neil T. Heffernan, and Ryan S. Baker. ASSISTments longitudinal data mining competition 2017: A preface. In *Proceedings of the Workshop on Scientific Findings from the ASSISTments Longitudinal Data Competition, International Conference on Educational Data Mining*, pages 1–4, 2018.
34. Radek Pelánek. The details matter: Methodological nuances in the evaluation of student models. *User Modeling and User-Adapted Interaction*, 28(3):207–235, 2018. doi: 10.1007/s11257-018-9204-y.
35. Chris Piech, Jonathan Bassen, Jonathan Huang, Surya Ganguli, Mehran Sahami, Leonidas J. Guibas, and Jascha Sohl-Dickstein. Deep knowledge tracing. In *Advances in Neural Information Processing Systems*, 2015.
36. David R. Roberts, Volker Bahn, Simone Ciuti, Mark S. Boyce, Jane Elith, Gurutzeta Guillera-Arroita, Severin Hauenstein, José J. Lahoz-Monfort, Boris Schröder, Wilfried Thuiller, David I. Warton, Brendan A. Wintle, Florian Hartig, and Carsten F. Dormann. Cross-validation strategies for data with temporal, spatial, hierarchical, or phylogenetic structure. *Ecography*, 40(8):913–929, 2017. doi: 10.1111/ecog.02881.
37. Ivan Rubachev, Nikolay Kartashev, Yury Gorishniy, and Artem Babenko. TabReD: Analyzing pitfalls and filling the gaps in tabular deep learning benchmarks. In *International Conference on Learning Representations*, 2025.
38. Devis Wawan Saputra. When knowledge-tracing rankings depend on available history: A source-correction and matched-information audit on ASSISTments 2009 and 2015, 2026. arXiv:2611.32489.
39. Robin Schmucker, Jingbo Wang, Shijia Hu, and Tom Mitchell. Assessing the performance of online students – new data, new approaches, improved accuracy. *Journal of Educational Data Mining*, 14(1):1–45, 2022.
40. Anders Søgaard, Sebastian Ebert, Jasmijn Bastings, and Katja Filippova. We need to talk about random splits. In *Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics (EACL)*, 2021.
41. Shashank Sonkar, Andrew E. Waters, Andrew S. Lan, Phillip J. Grimaldi, and Richard G. Baraniuk. qDKT: Question-centric deep knowledge tracing. In *Proceedings of the 13th International Conference on Educational Data Mining*, 2020.
42. John Stamper, Alexandru Niculescu-Mizil, Steve Ritter, Geoffrey J. Gordon, and Kenneth R. Koedinger. Algebra I 2005-2006 and Bridge to Algebra 2006-2007. Development data sets from KDD Cup 2010 Educational Data Mining Challenge, 2010.
43. Aixin Sun. Take a fresh look at recommender systems from an evaluation standpoint. In *Proceedings of the 46th International ACM SIGIR Conference on Research and Development in Information Retrieval*, pages 2629–2638, 2023. doi: 10.1145/3539618.3591931.
44. Yutao Wang and Joseph E. Beck. Class vs. student in a Bayesian network student model. In *Artificial Intelligence in Education (AIED)*, volume 7926 of *LNCS*, pages 151–160, 2013.
45. Zichao Wang, Angus Lamb, Evgeny Saveliev, Pashmina Cameron, Yordan Zaykov, José Miguel Hernández-Lobato, Richard E. Turner, Richard G. Baraniuk, Craig Barton, Simon Peyton Jones, Simon Woodhead, and Cheng Zhang. Instructions and guide for diagnostic questions: The NeurIPS 2020 education challenge, 2020. arXiv:2007.12061.
46. Jacob Whitehill, Kiran Mohan, Daniel Seaton, Yigal Rosen, and Dustin Tingley. MOOC dropout prediction: How to measure accuracy? In *Proceedings of the Fourth ACM Conference on Learning @ Scale (L@S)*, pages 161–164, 2017.
47. Huaxiu Yao, Caroline Choi, Bochuan Cao, Yoonho Lee, Pang Wei Koh, and Chelsea Finn. Wild-Time: A benchmark of in-the-wild distribution shift over time. In *Advances in Neural Information Processing Systems (NeurIPS), Datasets and Benchmarks Track*, 2022.
48. Yu Yin, Le Dai, Zhenya Huang, Shuanghong Shen, Fei Wang, Qi Liu, Enhong Chen, and Xin Li. Tracing knowledge instead of patterns: Stable knowledge tracing with diagnostic transformer. In *Proceedings of the ACM Web Conference 2023 (WWW ’23)*, pages 855–864. Association for Computing Machinery, 2023. doi: 10.1145/3543507.3583255.
49. Haiwei Yu. kt-global-timeline: code and registration addenda. <https://github.com/USERZEROA/kt-global-timeline>, 2026a.
50. Haiwei Yu. Registration addenda v2–v2.3c: paired audit of knowledge tracing evaluation. Frozen registration, OSF Registries, 2026-12-13, <https://osf.io/dqp6k> (embargoed until 2027-12-31), 2026b.
51. Haiwei Yu. Random splits overstate knowledge tracing. arXiv:2612.17303v1, 2026c.

---
title: "When AI Tutors Speak: Evidence from a Randomized Field Experiment"
authors: ["Shihao Yang", "Marshall Van Alstyne", "Chrysanthos Dellarocas"]
year: 2026
venue: "arXiv preprint (check for a later peer-reviewed version)"
doi: ""
url: "https://arxiv.org/abs/2609.23958"
licence: "CC BY-NC-ND 4.0"
content: full-text
scope: international
theme: 04-personalised-learning-tutoring
source: "arXiv (HTML version)"
retrieved: 2026-12-31
---

# When AI Tutors Speak: Evidence from a Randomized Field Experiment

**Authors:** Shihao Yang, Marshall Van Alstyne, Chrysanthos Dellarocas  
**Year:** 2026  
**Published in:** arXiv preprint (check for a later peer-reviewed version)  
**Link:** <https://arxiv.org/abs/2609.23958>  
**Licence:** CC BY-NC-ND 4.0  
**Content:** Full text. Converted to markdown with images left out.

---

## Abstract

Students increasingly study alongside generative artificial intelligence (AI), yet unguided access to fluent answers invites cognitive offloading, and there is little evidence on which configurations of AI tutoring produce learning. Two design margins are usually bundled together: pedagogical structure (how the tutor teaches) and interaction modality (how students talk to it). We separate them. In a preregistered randomized field experiment in a graduate corporate-finance course of an online MBA, we randomized 86 students between a structured tutor grounded in the course materials and a holdout in which consumer AI remained freely available. Within the tutored arm, each student's channel alternated weekly between voice and text, so the modality effect is identified within student. Structure mattered: tutored students gained 6.63 points more than ability-matched peers (p=.007), and the gain was concentrated in written reasoning, where the share of answers reaching relational quality rose from 8% to 49% in the tutored arm against 8% to 27% in the holdout. Modality did not matter for learning. The instructor's own final, on file for all 86 randomized students, shows the same direction (2.6 points of 100, with no difference on a pre-treatment midterm). Voice nearly doubled conversational interaction and cost 2.8 times as much to deliver, yet it produced weekly mastery statistically equivalent to text, even as students came to prefer it. Pedagogical structure shapes what students practice, and modality shapes how they interact with the tutor. Making an AI more humanlike does not by itself make it more educational.

###### Keywords:

## 1 Introduction

One-on-one tutoring is among the most effective interventions in education and among the least scalable. Online graduate programs feel this constraint acutely. They serve working professionals who study asynchronously, between job and family obligations: the students for whom an always-available personal tutor would matter most, in the setting where human tutoring is least feasible. Large language models have made conversational tutoring deployable at program scale. Since students will study with AI in any case, the open question is which configurations of AI tutoring produce authentic learning.

How students already use AI sharpens that question. Unguided access to a fluent answer engine invites cognitive offloading (the delegation of thinking to an external aid [38, 43, 13]), and the classroom evidence is now causal. In a field experiment in high-school mathematics, unrestricted GPT-4 access improved assisted practice but significantly harmed subsequent unassisted exam performance, while a tutor-configured version with pedagogical guardrails eliminated the harm [5]. At far larger scale, 30 months of records on more than 26,000 Chinese secondary students show that generative-AI adoption raised homework scores while lowering examined performance [44]. Other studies converge on the same pattern: AI assistance that lifts performance while active leaves little behind once removed [10, 14, 20, 19], and consultants who used ChatGPT to complete data-science tasks far beyond their training retained no more technical knowledge than peers who worked unaided, which led the authors to call the tool an exoskeleton [46]. Students will not stop using AI. The design question is therefore whether an AI built as a tutor, one that asks before it answers and makes the student produce rather than consume, converts AI use from offloading into practice. This study uses AI to counter the offloading that AI invites.

Within that agenda, this paper examines the configuration choice about which current evidence says the least: modality. Essentially all field evidence on LLM tutoring concerns typed chat, yet voice AI now sustains natural spoken dialogue, and learning science gives concrete reasons why speaking with a tutor should differ from typing at one. Answering a tutor’s question is retrieval practice rather than passive review [39, 16, 25]; producing the answer aloud adds the distinctive encoding of the production effect [22, 34, 21]; spoken dialogue elicits the self-explanations that drive learning [8, 9]; and voice is among the strongest cues that an artificial agent has a humanlike mind, which invites the social engagement that sustains use [41, 11]. Whether these mechanisms survive contact with a real course (real deadlines, multitasking, exam pressure) is an empirical question that no field experiment has yet answered.

We answer it with a preregistered randomized field experiment embedded in a live module of Boston University Questrom’s Online MBA (MX720, Module 2, Weeks 8–12; $N=86$ consented, with $N=51$ completing both assessment waves; the completed five-week field period is reported end to end). The design has two randomized layers. Between students, we randomize consenting participants to a structured conversational AI tutor grounded in the course materials or to a no-AI holdout. Within the AI condition, each student’s tutor alternates weekly between voice and text, with the starting modality randomized. Every multi-week participant therefore experienced both modalities on new course content, so the voice–text contrast is identified within student, free of selection into modality. Because the setting is quantitative finance, both modes allowed students to request tutorials with visual display of graphs and equations (rendered in LaTeX) on a persistent session blackboard. The platform also instruments the tutoring process itself (turn-level timing, dialogue density, question-asking, engaged time), so we can trace modality effects to the learning behaviors that produce them and relate engagement dose to gains. The instructor’s own midterm, weekly checks, and final are also on file for every randomized student and for the 395 classmates who never enrolled, which lets us check the main result on an instrument we did not design and on a sample that did not attrit.

The paper makes four contributions. *First*, it provides causal field evidence that a pedagogically structured tutor improves learning over the realistic counterfactual of self-study with ambient consumer AI. Under the full preregistered specification, AI-arm students gained 6.6 more points (of 55) than ability-matched holdout peers ( $p=.007$, robust across two scoring panels). The gain was concentrated in the conceptual depth of written answers, where the share reaching relational quality grew sixfold, rather than in ceilinged multiple-choice scores. The instructor’s own final, on the intact randomization of 86 students, shows the same direction (2.6 points of 100, $p=.040$), and his pre-treatment midterm shows no difference between arms. *Second*, it provides, to our knowledge, the first causal within-student field evidence on voice versus text AI tutoring in a live graduate course. Week-level mastery is statistically equivalent between modalities, while the interaction itself changes substantially (roughly twice the dialogue turns per minute and 2.4 $\times$ the question-asking on equal engaged time). Voice is therefore better understood as an engagement and adoption lever than as a per-minute learning advantage. *Third*, it shows that ambient consumer AI did not close the structured-tutor gap. Holdout students used consumer AI freely throughout the study (21–42% in any given week), yet the tutor’s randomized advantage holds over that realistic environment, and removing ambient-AI users from the control group leaves the estimate essentially unchanged. *Fourth*, it provides conversation-level cost accounting from provider billing that prices this configuration choice. Voice’s process transformation carries a 2.8 $\times$ cost premium, so programs can buy engagement with voice, or equivalent measured weekly mastery with text at a third of the cost.

Two measurement frameworks recur throughout the paper, so we fix them at the outset. *Bloom’s taxonomy* [2] orders the cognitive demand of a task, from remembering and understanding through applying and analyzing to evaluating and creating. We use it both to construct assessment items at graded difficulty and to drive the tutor’s questioning upward through those levels. The *SOLO taxonomy* [6] grades the quality of an open-ended *answer* by its structure rather than its correctness: a single relevant point (unistructural), several unconnected points (multistructural), points integrated into a coherent argument (relational), or a principle generalized beyond the prompt (extended abstract). Bloom thus describes what a question demands, and SOLO describes what an answer delivers. Our depth outcomes count answers that reach the relational level or better (Table 1; measurement details in Section 3.7).

Table 1: The two taxonomies as used in this study.

| Level | Bloom (item difficulty) | SOLO (answer quality; score) |
| --- | --- | --- |
| lower | remember / understand | prestructural (0); unistructural (1) |
|  | apply | multistructural (2) |
| higher | analyze / evaluate | relational (3) |
|  | create | extended abstract (4) |

### 1.1 Research Questions and Hypotheses

This study evaluates whether a structured conversational AI tutor improves learning in an authentic graduate course, and in particular whether delivery modality (the axis this design is specifically built to identify) matters for learning.

1. **RQ1 (AI access).** Does access to the AI tutor increase learning gain (pre $\rightarrow$ post) relative to a no-AI holdout? **H1 (primary):** students randomized to AI access exhibit larger gains in total content score than holdout students.
2. **RQ2 (modality).** Among students with AI access, does tutoring modality (voice vs. text) affect learning? **H2 (primary):** within the AI group, mastery is higher in weeks delivered via voice than via text.
3. **RQ3 (cognitive demand).** Does the access effect differ by item cognitive demand? **H3 (secondary):** the effect is larger for higher-order Bloom items (analyze/evaluate/create) than for lower-order items (understand/apply).
4. **RQ4 (dose-response).** Among students with AI access, does learning gain scale with engagement intensity? **H4 (secondary):** gains increase with tutor engagement intensity.
5. **RQ5 (depth).** Does AI access improve deeper learning as measured by SOLO-scored short answers? **H5 (secondary):** the effect on SOLO depth outcomes is at least as large as on MCQ surface performance (its two SOLO outcomes are preregistered co-primary endpoints, reported uncorrected alongside H1).

## 2 Related Work

The study rests on a three-link argument set against a cautionary backdrop. The backdrop is that unguided AI use promotes cognitive offloading, and that pedagogical structure separates AI that harms learning from AI that helps. The three links are that engagement is the binding constraint of educational technology; that voice makes an AI tutor a more humanlike, and therefore more engaging, interlocutor; and that socially engaged interaction is the kind that produces learning. Each link maps onto a preregistered hypothesis.

### 2.1 AI tutoring and the offloading risk

Two bodies of field evidence frame the intervention. On one side, structured AI tutoring works. AI instructional agents increase perceived learner control and learning efficiency relative to self-paced platforms [35], and a randomized crossover experiment in a large undergraduate physics course found that students learned more in less time with a structured AI tutor than in an active-learning class session, with higher engagement and motivation [17]. On the other side, unguided generative AI can undermine the learning it appears to support. The sharpest evidence manipulates exactly this contrast: unrestricted GPT-4 access harmed unassisted exam performance while a guardrailed tutor configuration of the same model did not [5]. AI assistance on a learning platform improved output quality while active but left no gains once withdrawn [10], a reliance pattern also found among knowledge workers, whose confidence in the tool predicts less enacted critical thinking [20]. A workplace experiment separates the two outcomes cleanly: consultants given ChatGPT for data-science tasks outside their skill set scored 18 to 49 percentage points higher than untreated peers, close to the level of professional data scientists on two of three tasks, yet afterwards they answered technical questions without the tool no better than the control group. The authors call the tool an exoskeleton, since it extends what a worker can do without teaching the worker to do it [46]. At much larger scale the pattern is the same. Across 30 months of data on more than 26,000 Chinese secondary students, generative-AI adoption raised homework scores by 18% and cut completion time by 30% but lowered monthly exam performance by 20% and entrance-exam scores by 18% and 24%, with the losses concentrated among the roughly 80% of users whose behavior is consistent with outsourcing homework to the tool [44]. Unguided generative AI can thus raise homework performance and speed while lowering examined learning, which is the pattern that attempt-first, mastery-paced tutoring is designed to guard against. The intervention studied here sits deliberately on the guardrailed side of this divide: a tutor that diagnoses, probes, and makes the student produce, deployed in a cohort where ambient consumer AI is freely available (and measured weekly in the holdout arm). These findings motivate the access hypothesis (H1). The design space these deployments draw on is by now well articulated. Mollick et al. [27] show that assigning generative models distinct pedagogical roles (mentor, role-player, and instructor-facing evaluator) turns a chat interface into scalable simulated practice, and they are explicit that such systems remain prototypes awaiting rigorous testing. This paper addresses that gap between an articulated design space and field evidence. Closest to our own setting, Bapna et al. [4] deploy a no-code agentic analytics tool, in effect a virtual data scientist addressed in natural language, in a core analytics course of a global MBA program, and pair student–agent interaction logs with closed-book final examination scores to ask whether agent use raises learning and how usage varies across students. That study establishes the graduate management classroom as a site where conversational AI can be evaluated against consequential, instructor-administered assessment, and it shares our reliance on interaction telemetry as the process measure. Our design differs in the two respects that motivate this paper: assignment to tutor access is randomized against a holdout rather than observed, and the delivery channel is itself randomized within student. Every tutoring deployment in this literature, including that one, reaches the student through typed chat. Whether the delivery channel itself matters is untested in the field, and that question is this study’s distinctive contribution.

### 2.2 Engagement as the binding constraint

The central failure mode of educational technology is disengagement rather than weak content: completion rates in online courses average 3 to 6 percent [37]. Interventions that move engagement therefore move outcomes at scale. Agrawal et al. [1] show this causally on a learning platform. In an RCT with 7,750 students, personalized recommendations raised section engagement by 60 percent and platform-wide engagement by 14 percent, and the engagement gains persisted and grew under scaled deployment. Engagement also means more than exposure. In a comparison spanning more than 27,000 MOOC learners, the estimated learning benefit of interactive doing was roughly six times that of watching or reading [18]. Most directly for conversational agents, Xu et al. [47] find that dialogic reading with a voice-based agent improved children’s story comprehension through a measured mediation path of increased verbal engagement. Engagement is therefore the mediator to instrument, which is what our dose-response design does (H4).

### 2.3 Voice as a social-engagement technology

Why should voice raise engagement? The media-equation and Computers-Are-Social-Actors programs established that people mindlessly apply human social rules to media that exhibit human cues, voice chief among them [33, 36, 32, 31]. Schroeder and Epley [41] provide the sharpest causal version: adding a voice to machine-generated text makes observers more likely to mistake the machine for a human, while stripping speech down to text makes even humans seem machine-like. Speech likewise conveys thoughtfulness and intellect that identical written content does not [40], and a survey of two decades of agent-voice research concludes that voice plays an essentially social role in human-agent interaction [42]. Anthropomorphism theory supplies the bridge to behavior: humanlike agents satisfy and invite sociality motivation [11]. Consistent with the theory, studies of commercial voice assistants find that perceived humanness and social presence drive engagement and continued use [29, 30, 26, 12, 45], and an early classroom study of a GPT-4o voice tutor observed students spontaneously treating the tutor socially during programming lessons [15].

Social engagement is, finally, the kind of engagement that teaches. Under social agency theory, a human voice and a conversational style prime learners to treat instruction as a conversation, which deepens processing and improves transfer [28, 24, 3]. Human-like embodiment helps most when paired with a human voice [23], and contingent spoken dialogue with a media character improves children’s science learning through verbal engagement [48]. This chain, from voice to perceived humanness to social engagement to learning, generates our modality hypothesis (H2) and raises its stakes: a voice advantage in the field would show that the chain operates in real coursework.

### 2.4 Cognitive production mechanisms

These strands compose into one testable causal chain rather than an omnibus argument. When an identical tutor moves from text to voice, what changes first is the production cost and the social framing of a student turn: speaking is faster than typing, and speech frames the exchange as conversation rather than composition [41, 36]. The first observable consequence should therefore be behavioral: more frequent turns, more questions, and more spontaneous thinking aloud on the same engaged time. The learning-relevant step is the last link. Each additional produced turn is retrieval practice [39, 16], carries the distinctive encoding of production [22, 34], and is often a self-explanation, the highest-leverage activity in the active–constructive–interactive hierarchy [8, 9]. The chain therefore predicts, in order, a process transformation under voice that is observable in telemetry, and downstream of it a learning difference only if the added production is of the kind that teaches. Our design measures the links separately, and Section 4 reports them separately: the process link holds with near-unanimous within-student consistency, while the outcome link is where the equivalence result disciplines the theory. Section 3.9 fixes the vocabulary this chain requires and distinguishes usage, engaged time, interaction intensity, and attention rather than treating them as one “engagement” construct.

### 2.5 Modality–task fit and depth measurement

Task–Technology Fit theory qualifies the prediction. Text persists on screen, so re-reading and side-by-side comparison reduce working-memory load in stepwise analytical work, while voice is sequential and ephemeral [7]. For a quantitative module such as the one studied here, these affordances plausibly favor text. This is a moderating claim that we note but do not test, and it is one reason not to expect the setting to be biased toward voice. On the outcome side, surface mastery and conceptual depth can diverge. Short-answer items scored on the SOLO taxonomy capture the structure of reasoning rather than fluency, and a pre-specified rubric keeps depth outcomes comparable across administrations (H5).

## 3 Methodology

### 3.1 Research Setting

The experiment is embedded in a required quantitative-finance module (MX720, Module 2) of Boston University Questrom’s Online MBA, a fully asynchronous, cohort-based degree program for working professionals who fit coursework around full-time jobs. During the five study weeks (course Weeks 8–12) the module moved from pricing and customer analytics into the core of corporate finance: capital budgeting, financing choice, and cost of capital. This is quantitative, problem-set-driven material in which students compute and interpret net present values, discount rates, and costs of capital and defend the resulting decisions. Each week follows the program’s standard rhythm. Students work through recorded lectures and readings on their own schedule, practice on problem sets, and converge on graded module deliverables due after Week 12. Support comes from discussion boards, periodic live sessions, and instructor office hours. That help is real, but it is scheduled and shared, so most of an asynchronous learner’s study hours pass without access to on-demand explanation.

The tutor entered this environment as an optional weekly practice layer on that week’s material, available around the clock through a standalone web application. A student signs in under verified identity, and the tutor runs a practice session on the week’s learning objectives, grounded only in the module’s own lectures, readings, and problem sets (Section 3.3). It replaced no course component and carried no grade, and it was barred from graded-assessment content. The role it fills is the gap that holdout students’ open responses would later name (Section 4.4): on-demand explanation and practice between office hours. The study is conducted under Boston University IRB Protocol #8506E (approved 6/19/2026). We preregistered the design, hypotheses, outcomes, and analysis plan on OSF before the field period (<https://osf.io/yr8c9>); the field period ran 7/1/2026 through 8/5/2026, and the post-test window closed 8/15/2026.

Incentives were identical across arms. Students earned $4 per completed study week (a completed tutoring session in the AI arm; a brief check-in survey in holdout), rising to a $20 completion payment at four completed weeks plus a $5 bonus for five-for-five; these weekly payments locked in regardless of the post-test. Completing the post-test also entered students into a raffle of $600, $400, and $200 prizes and earned a free e-book authored by program faculty. All $N=86$ participants completed the pre-test; $N=51$ completed the post-test.

### 3.2 Design

The study has two randomized layers.

**Layer 1 (between-student AI access).** We randomize consented students at the student level to one of two groups:

- **AI group:** access to the structured conversational AI tutor each week (plus standard course resources).
- **Holdout group:** standard course resources and a brief weekly survey only; no access to the experimental AI tutor during the study window.

**Layer 2 (within-student rolling modality; AI group only).** For students in the AI group, the tutor alternates weekly between voice and text. Each student’s initial modality (Week 8) is randomized, and modality then alternates across Weeks 8–12. From Week 10 the rotation is completion-based: a missed week’s modality carries forward to the next attempt, which keeps modality exposure balanced under partial attrition.

Of the $N=51$ students who completed both the pre- and post-tests, 14 were AI-arm students who started in voice, 18 were AI-arm students who started in text, and 19 were in the no-AI holdout.

### 3.3 The tutoring platform

**The information system.** The tutor is a purpose-built web application; Figure 3.3 shows the architecture. Sessions run on a cascaded voice pipeline (speech-to-text, LLM, text-to-speech) streamed turn by turn. The tutor brain is GPT-5.4. We chose it on the three criteria the design makes binding: it must follow a long, rule-dense pedagogical prompt reliably (the one-question and attempt-first rules of Section 3.4 must hold on every turn); its streaming latency must be low enough for natural spoken turn-taking; and its structured tool-calling must be dependable, because the tutor writes to the blackboard on nearly every turn. The same model, version-pinned, served both modalities for the entire field period, so the voice–text contrast isolates the delivery channel rather than the model. The LLM is grounded in a course-specific knowledge base (weekly readings, lecture notes, problem sets) and follows a structured tutoring prompt that diagnoses before it explains and pushes the student to produce: answer aloud, work the example, check the result. Alongside the conversation, the tutor keeps a persistent “blackboard” of structured notes (definitions, worked examples, rendered formulas, diagrams), written through tool calls; students can copy or export the blackboard for later study. Figure 3.3 shows the session view as students experience it, with each interface element annotated; Appendix 0.D shows the student progress page and the instructor monitoring dashboard. The platform enforces the weekly modality assignment at session start and for the duration of the session. The assignment is a hard interface lock rather than an instruction. In voice weeks the typed input box is disabled and the composer reads “Audio only — please respond by voice,” so the student can answer only by speaking; in text weeks the microphone is disabled and the session is typed. Students cannot mix channels within a session or opt out of the assigned one, so the modality assigned for a week is also the channel the student actually used. The platform also injects session context at connect (verified identity, study week, session clock, and cross-session memory of prior topics) and meters engaged time with an idle clamp: credit accrues only within five minutes of the student’s last input, with server-side caps, and gates the 20-minute weekly goal. Apart from the channel, the same agent runs in both conditions; pedagogy, knowledge base, and prompts are held constant so the modality contrast isolates delivery. Every session persists a full transcript with per-turn timestamps, blackboard content, and interaction events; from Week 11, typed turns also log think/compose timing and attention paradata, and voice sessions store the full call audio.

| Participants (consented, randomized) | 86 (52 AI / 34 holdout) |
| --- | --- |
| AI start modality | 26 voice-start / 26 text-start |
| Weekly completions, AI arm | 29 / 31 / 28 / 30 / 26 of 52 |
| Weekly check-ins, holdout arm | 20 / 23 / 21 / 22 / 19 of 34 |
| Completed $\geq$ 4 of 5 weeks | 27 AI / 20 holdout |
| Tutor conversations | 256 (298 session rows) |
| Metered voice minutes | 1,880 |
| Student messages | 4,231 (2,526 voice / 1,705 text) |
| AI-arm weekly survey responses | 97 (32 students) |
| Instrumented typed turns (wks 11–12) | 621 |

| Measure | Voice | Text | Favoring | Sign $p$ |
| --- | --- | --- | --- | --- |
| Engaged minutes per completed week | 27.5 | 28.0 | 14 v / 17 t / 1 tie | .72 |
| Student turns per minute | 1.34 | 0.75 | 31 of 32 voice | $<.001$ |
| Questions asked per student | 11.3 | 4.6 | 25 of 32 voice | .002 |
| Words per student message | 23.7 | 16.1 | 28 of 34 voice | $<.001$ |
| Median student reply gap (raw) | 27 s | 54 s | 26 of 27 faster in voice | $<.001$ |
| Sessions per completed week | 1.80 | 1.97 | — | — |

| Hypothesis | Outcome | Estimate | 95% CI | $p$ |
| --- | --- | --- | --- | --- |
| H1 | Total score (of 55), baseline | $+3.56^{*}$ | $[-0.4,\,+7.5]$ | .079 |
| **H1 (primary)** | Total score, + randomization strata | $+6.63^{***}$ | $[+1.95,\,+11.31]$ | .007 |
| H5 | MCQ component (of 30) | $+0.88$ | $[-1.5,\,+3.3]$ | .46 |
| H5 | Short answer (of 25) | $+2.86^{**}$ | $[+0.14,\,+5.6]$ | .040 |
| **Co-primary** | Depth: share SOLO $\geq 3$ | $+0.221^{**}$ | $[+0.02,\,+0.42]$ | .029 |
| **Co-primary** | Depth: mean SOLO level | $+0.391^{**}$ | $[+0.01,\,+0.77]$ | .046 |
| H2 | Week subscore, voice vs. text (of 11) | $-0.01$ | $[-0.62,\,+0.60]$ | .98 |
| H2 | Equivalence, TOST $\pm 0.3$ SD | equivalent<sup>*∗∗*</sup> | .018 |  |
| H3 | AI $\times$ higher-order Bloom | $+0.06$ | $[-0.10,\,+0.21]$ | .48 |
| H4 | Gain per completed week (AI arm) | $+2.00^{**}$ | $[+0.37,\,+3.6]$ | .018 |
| H4 | CACE per engaged week (2SLS) | $+0.87^{*}$ | $[-0.03,\,+1.8]$ | .064 |

| Record | Contrast | Estimate | 95% CI | $p$ |
| --- | --- | --- | --- | --- |
| Final total | AI $-$ holdout (86) | $+2.57^{**}$ | $[+0.12,\,+5.01]$ | .040 |
| Final total | AI $-$ holdout (analysis 46) | $+2.53$ | $[-1.27,\,+6.34]$ | .18 |
| Midterm total | AI $-$ holdout (placebo) | $+1.32$ | $[-1.91,\,+4.55]$ | .42 |
| Check mean | AI $-$ holdout | $+0.91$ | $[-1.46,\,+3.27]$ | .45 |
| Final items | AI $\times$ higher-order, $\theta_{2}$ (H3) | $+8.91^{**}$ | $[+0.97,\,+16.86]$ | .028 |
| Final items | AI, lower-order, $\theta_{1}$ | $+1.83^{*}$ | $[-0.16,\,+3.83]$ | .072 |
| Midterm items | AI $\times$ higher-order (placebo) | $-3.89$ | $[-8.65,\,+0.86]$ | .11 |
| Check items | AI $-$ holdout | $+1.02$ | $[-1.06,\,+3.10]$ | .34 |
| Check items | Voice $-$ text, platform rule (H2) | $-0.14$ | $[-2.24,\,+1.97]$ | .90 |
| Check items | Voice $-$ text, parity coding | $+0.41$ | $[-1.53,\,+2.36]$ | .68 |

|  | Voice | Text |
| --- | --- | --- |
| Billing basis | per minute | per message |
| Measured unit cost | $0.220/min | $0.0165/msg |
| Metered volume | 1,880 min | 9,038 msgs |
| Total spend (5 weeks) | $413.46 | $149.13 |
| Weekly spend ($) | 64/94/91/103/62 | 28/28/37/25/31 |
| Idle-tab cost | meters continuously | none |
| Study total | $562.59 (LLM share $390.88 = 69.5%) |  |
| Per seat / active user / completed wk | $10.82 / $14.81 / $3.91 |  |

| Step | Bloom’s level | Student task | Target SOLO level |
| --- | --- | --- | --- |
| 1 | Remember | Recall the key term / definition | Unistructural |
| 2 | Understand | Explain in own words; give the mechanism | Multistructural |
| 3 | Apply | Use the concept in a familiar course case | Multi. $\rightarrow$ Relational |
| 4 | Analyze | Compare; surface a tradeoff or pitfall | Relational |
| 5 | Evaluate | Judge / justify a decision under conditions | Relational |
| 6 | Create | Generalize to a NEW, unseen situation | Extended Abstract |

## References

1. K. Agrawal, S. Athey, A. Kanodia, S. Nath, and E. Palikot (2026) The economics of algorithmic personalization: evidence from an educational technology platform. Working Paper Technical Report 34950, National Bureau of Economic Research. External Links: [Link](https://www.nber.org/papers/w34950) Cited by: §2.2.
2. L. W. Anderson and D. R. Krathwohl (Eds.) (2001) A taxonomy for learning, teaching, and assessing: a revision of bloom’s taxonomy of educational objectives. Longman, New York. Cited by: §1, §3.7.
3. R. K. Atkinson, R. E. Mayer, and M. M. Merrill (2005) Fostering social agency in multimedia learning: examining the impact of an animated agent’s voice. Contemporary Educational Psychology 30 (1), pp. 117–139. Cited by: §2.3.
4. R. Bapna, S. Bapna, P. Kumar, V. Pamuru, A. Umyarov, and M. Yang (2025) Agentic AI and managers’ analytics capabilities: an exploration. Working Paper Indian School of Business. Note: SSRN Working Paper 5293722 External Links: [Link](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5293722) Cited by: §2.1.
5. H. Bastani, O. Bastani, A. Sungu, H. Ge, Ö. Kabakçı, and R. Mariman (2025) Generative AI without guardrails can harm learning: evidence from high school mathematics. Proceedings of the National Academy of Sciences 122 (26), pp. e2422633122. External Links: [Document](https://dx.doi.org/10.1073/pnas.2422633122) Cited by: §1, §2.1, §3.4, §4.4.
6. J. B. Biggs and K. F. Collis (1982) Evaluating the quality of learning: the SOLO taxonomy (structure of the observed learning outcome). Academic Press, New York. Cited by: §1, §3.7.
7. Q. Chen, Y. Y. Gong, M. Keil, S. Liu, and Y. Lu (2024) Conceptualization and measurement of voice-interaction usability: the development of cooperative principle theory for smart product use. MIS Quarterly 48 (3), pp. 1009–1046. External Links: [Document](https://dx.doi.org/10.25300/MISQ/2023/17525) Cited by: §2.5.
8. M. T. H. Chi, N. de Leeuw, M. Chiu, and C. LaVancher (1994) Eliciting self-explanations improves understanding. Cognitive Science 18 (3), pp. 439–477. External Links: [Document](https://dx.doi.org/10.1207/s15516709cog1803%5F3) Cited by: §1, §2.4.
9. M. T. H. Chi (2009) Active-constructive-interactive: a conceptual framework for differentiating learning activities. Topics in Cognitive Science 1 (1), pp. 73–105. External Links: [Document](https://dx.doi.org/10.1111/j.1756-8765.2008.01005.x) Cited by: §1, §2.4, §3.4.
10. A. Darvishi, H. Khosravi, S. Sadiq, D. Gašević, and G. Siemens (2024) Impact of AI assistance on student agency. Computers & Education 210, pp. 104967. External Links: [Document](https://dx.doi.org/10.1016/j.compedu.2023.104967) Cited by: §1, §2.1, §4.4.
11. N. Epley, A. Waytz, and J. T. Cacioppo (2007) On seeing human: a three-factor theory of anthropomorphism. Psychological Review 114 (4), pp. 864–886. External Links: [Document](https://dx.doi.org/10.1037/0033-295X.114.4.864) Cited by: §1, §2.3.
12. T. Fernandes and E. Oliveira (2021) Understanding consumers’ acceptance of automated technologies in service encounters: drivers of digital voice assistants adoption. Journal of Business Research 122, pp. 180–191. Cited by: §2.3.
13. M. Fisher, M. K. Goddu, and F. C. Keil (2015) Searching for explanations: how the internet inflates estimates of internal knowledge. Journal of Experimental Psychology: General 144 (3), pp. 674–687. External Links: [Document](https://dx.doi.org/10.1037/xge0000070) Cited by: §1.
14. M. Gerlich (2025) AI tools in society: impacts on cognitive offloading and the future of critical thinking. Societies 15 (1), pp. 6. External Links: [Document](https://dx.doi.org/10.3390/soc15010006) Cited by: §1.
15. S. Jacobs and N. Kiesler (2025) GenAI voice mode in programming education. In Proceedings of the 25th Koli Calling International Conference on Computing Education Research, pp. 1–8. External Links: [Document](https://dx.doi.org/10.1145/3769994.3770001) Cited by: §2.3.
16. J. D. Karpicke and J. R. Blunt (2011) Retrieval practice produces more learning than elaborative studying with concept mapping. Science 331 (6018), pp. 772–775. External Links: [Document](https://dx.doi.org/10.1126/science.1199327) Cited by: §1, §2.4.
17. G. Kestin, K. Miller, A. Klales, T. Milbourne, and G. Ponti (2025) AI tutoring outperforms in-class active learning: an RCT introducing a novel research-based design in an authentic educational setting. Scientific Reports 15 (1), pp. 17458. External Links: [Document](https://dx.doi.org/10.1038/s41598-025-97652-6) Cited by: §2.1.
18. K. R. Koedinger, J. Kim, J. Z. Jia, E. A. McLaughlin, and N. L. Bier (2015) Learning is not a spectator sport: doing is better than watching for learning from a MOOC. In Proceedings of the Second ACM Conference on Learning @ Scale (L@S ’15), pp. 111–120. External Links: [Document](https://dx.doi.org/10.1145/2724660.2724681) Cited by: §2.2.
19. N. Kosmyna, E. Hauptmann, Y. T. Yuan, J. Situ, X. Liao, A. V. Beresnitzky, I. Braunstein, and P. Maes (2025) Your brain on ChatGPT: accumulation of cognitive debt when using an AI assistant for essay writing task. Note: arXiv preprint arXiv:2506.08872 External Links: [Link](https://arxiv.org/abs/2506.08872) Cited by: §1.
20. H. (. Lee, A. Sarkar, L. Tankelevitch, I. Drosos, S. Rintel, R. Banks, and N. Wilson (2025) The impact of generative AI on critical thinking: self-reported reductions in cognitive effort and confidence effects from a survey of knowledge workers. In Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems (CHI ’25), External Links: [Document](https://dx.doi.org/10.1145/3706598.3713778) Cited by: §1, §2.1.
21. C. M. MacLeod and G. E. Bodner (2017) The production effect in memory. Current Directions in Psychological Science 26 (4), pp. 390–395. External Links: [Document](https://dx.doi.org/10.1177/0963721417691356) Cited by: §1.
22. C. M. MacLeod, N. Gopie, K. L. Hourihan, K. R. Neary, and J. D. Ozubko (2010) The production effect: delineation of a phenomenon. Journal of Experimental Psychology: Learning, Memory, and Cognition 36 (3), pp. 671–685. External Links: [Document](https://dx.doi.org/10.1037/a0018785) Cited by: §1, §2.4.
23. R. E. Mayer and C. S. DaPra (2012) An embodiment effect in computer-based learning with animated pedagogical agents. Journal of Experimental Psychology: Applied 18 (3), pp. 239–252. External Links: [Document](https://dx.doi.org/10.1037/a0028616) Cited by: §2.3.
24. R. E. Mayer, K. Sobko, and P. D. Mautone (2003) Social cues in multimedia learning: role of speaker’s voice. Journal of Educational Psychology 95 (2), pp. 419–425. External Links: [Document](https://dx.doi.org/10.1037/0022-0663.95.2.419) Cited by: §2.3.
25. K. B. McDermott (2021) Practicing retrieval facilitates learning. Annual Review of Psychology 72, pp. 609–633. External Links: [Document](https://dx.doi.org/10.1146/annurev-psych-010419-051019) Cited by: §1.
26. G. McLean and K. Osei-Frimpong (2019) Hey Alexa…examine the variables influencing the use of artificial intelligent in-home voice assistants. Computers in Human Behavior 99, pp. 28–37. Cited by: §2.3.
27. E. R. Mollick, L. Mollick, N. Bach, L. Ciccarelli, B. Przystanski, and D. Ravipinto (2024) AI agents and education: simulated practice at scale. Note: arXiv preprintAlso circulated as SSRN Working Paper 4871171 External Links: 2407.12796, [Link](https://arxiv.org/abs/2407.12796) Cited by: §2.1.
28. R. Moreno and R. E. Mayer (2000) Engaging students in active learning: the case for personalized multimedia messages. Journal of Educational Psychology 92 (4), pp. 724–733. External Links: [Document](https://dx.doi.org/10.1037/0022-0663.92.4.724) Cited by: §2.3.
29. E. Moriuchi (2019) Okay, Google!: an empirical study on voice assistants on consumer engagement and loyalty. Psychology & Marketing 36 (5), pp. 489–501. Cited by: §2.3.
30. E. Moriuchi (2021) An empirical study on anthropomorphism and engagement with disembodied AIs and consumers’ re-use behavior. Psychology & Marketing 38 (1), pp. 21–42. Cited by: §2.3.
31. C. Nass and S. Brave (2005) Wired for speech: how voice activates and advances the human-computer relationship. MIT Press, Cambridge, MA. Cited by: §2.3.
32. C. Nass and Y. Moon (2000) Machines and mindlessness: social responses to computers. Journal of Social Issues 56 (1), pp. 81–103. External Links: [Document](https://dx.doi.org/10.1111/0022-4537.00153) Cited by: §2.3.
33. C. Nass, J. Steuer, and E. R. Tauber (1994) Computers are social actors. In Proceedings of the SIGCHI Conference on Human Factors in Computing Systems, pp. 72–78. External Links: [Document](https://dx.doi.org/10.1145/191666.191703) Cited by: §2.3.
34. J. D. Ozubko, N. Gopie, and C. M. MacLeod (2012) Production benefits both recollection and familiarity. Memory & Cognition 40 (3), pp. 326–338. External Links: [Document](https://dx.doi.org/10.3758/s13421-011-0165-1) Cited by: §1, §2.4.
35. F. Qin, Z. Hao, J. Yu, Z. Liu, and Y. Zhang (2025) AI instructional agent improves student’s perceived learner control and learning outcome: empirical evidence from a randomized controlled trial. arXiv preprint arXiv:2505.22526. External Links: [Link](https://arxiv.org/abs/2505.22526) Cited by: §2.1.
36. B. Reeves and C. Nass (1996) The media equation: how people treat computers, television, and new media like real people and places. Cambridge University Press, New York. Cited by: §2.3, §2.4.
37. J. Reich and J. A. Ruipérez-Valiente (2019) The MOOC pivot. Science 363 (6423), pp. 130–131. External Links: [Document](https://dx.doi.org/10.1126/science.aav7958) Cited by: §2.2.
38. E. F. Risko and S. J. Gilbert (2016) Cognitive offloading. Trends in Cognitive Sciences 20 (9), pp. 676–688. External Links: [Document](https://dx.doi.org/10.1016/j.tics.2016.07.002) Cited by: §1.
39. H. L. Roediger and J. D. Karpicke (2006) Test-enhanced learning: taking memory tests improves long-term retention. Psychological Science 17 (3), pp. 249–255. External Links: [Document](https://dx.doi.org/10.1111/j.1467-9280.2006.01693.x) Cited by: §1, §2.4.
40. J. Schroeder and N. Epley (2015) The sound of intellect: speech reveals a thoughtful mind, increasing a job candidate’s appeal. Psychological Science 26 (6), pp. 877–891. External Links: [Document](https://dx.doi.org/10.1177/0956797615572906) Cited by: §2.3.
41. J. Schroeder and N. Epley (2016) Mistaking minds and machines: how speech affects dehumanization and anthropomorphism. Journal of Experimental Psychology: General 145 (11), pp. 1427–1437. External Links: [Document](https://dx.doi.org/10.1037/xge0000214) Cited by: §1, §2.3, §2.4.
42. K. Seaborn, N. P. Miyake, P. Pennefather, and M. Otake-Matsuura (2021) Voice in human-agent interaction: a survey. ACM Computing Surveys 54 (4), pp. 81:1–81:43. External Links: [Document](https://dx.doi.org/10.1145/3386867) Cited by: §2.3.
43. B. Sparrow, J. Liu, and D. M. Wegner (2011) Google effects on memory: cognitive consequences of having information at our fingertips. Science 333 (6043), pp. 776–778. External Links: [Document](https://dx.doi.org/10.1126/science.1207745) Cited by: §1.
44. D. Stromberg, V. Lei, and Y. Wu (2026) The generative AI learning penalty: evidence from Chinese secondary education. Working Paper SSRN. External Links: [Document](https://dx.doi.org/10.2139/ssrn.6868618), [Link](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6868618) Cited by: §1, §2.1.
45. K. Wagner, F. Nimmermann, and H. Schramm-Klein (2019) Is it human? the role of anthropomorphism as a driver for the successful acceptance of digital voice assistants. In Proceedings of the 52nd Hawaii International Conference on System Sciences (HICSS), pp. 1386–1395. Cited by: §2.3.
46. E. Wiles, L. Krayer, M. Abbadi, U. Awasthi, R. Kennedy, P. Mishkin, D. Sack, and F. Candelon (2024) GenAI as an exoskeleton: experimental evidence on knowledge workers using GenAI on new skills. Working Paper SSRN. External Links: [Document](https://dx.doi.org/10.2139/ssrn.4944588), [Link](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4944588) Cited by: §1, §2.1, §6.1.
47. Y. Xu, J. Aubele, V. Vigil, A. S. Bustamante, Y. Kim, and M. Warschauer (2022) Dialogue with a conversational agent promotes children’s story comprehension via enhancing engagement. Child Development 93 (2), pp. e149–e167. Cited by: §2.2.
48. Y. Xu, V. Vigil, A. S. Bustamante, and M. Warschauer (2022) Contingent interaction with a television character promotes children’s science learning and engagement. Journal of Applied Developmental Psychology 81, pp. 101439. External Links: [Document](https://dx.doi.org/10.1016/j.appdev.2022.101439) Cited by: §2.3.

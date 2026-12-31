---
title: "Beyond One-Size-Fits-All Exercises: Personalizing Computer Science Worksheets with Large Language Models"
authors: ["Franco Ortiz", "Runlong Ye", "Michael Liut"]
year: 2026
venue: "arXiv preprint (check for a later peer-reviewed version)"
doi: ""
url: "https://arxiv.org/abs/2604.27433"
licence: "CC BY-NC-ND 4.0"
content: full-text
scope: international
theme: 04-personalised-learning-tutoring
source: "arXiv (HTML version)"
retrieved: 2026-12-31
---

# Beyond One-Size-Fits-All Exercises: Personalizing Computer Science Worksheets with Large Language Models

**Authors:** Franco Ortiz, Runlong Ye, Michael Liut  
**Year:** 2026  
**Published in:** arXiv preprint (check for a later peer-reviewed version)  
**Link:** <https://arxiv.org/abs/2604.27433>  
**Licence:** CC BY-NC-ND 4.0  
**Content:** Full text. Converted to markdown with images left out.

---

## Abstract

Large Language Models (LLMs) have been widely applied to student-facing educational tools, this work explores their use in supporting instructors by presenting a practical adaptation of the Framework for Adaptive Content using Educational Technology (FACET) system to generate personalized instructional materials for an Introduction to Computer Programming (CS1) course. We conducted a mixed-methods study with 409 first-year computer science (CS) students, focusing on regular expressions (RegEx). Students were assessed on their knowledge and motivation, classified into one of four learner profiles, and assigned either LLM-personalized (treatment) or standard non-adaptive (control) exercises. Personalized materials varied in scaffolding, instructional explicitness, and tone based on learner profiles grounded in Bloom's Taxonomy and Self-Determination Theory. Quantitative analysis reveals that standard exercises resulted in task incompletion among low-knowledge learners, with approximately 25-30% incompletion, whereas personalized materials sustained near-universal completion (>99%) across all profiles. While high-performing students experienced ceiling effects, Low Knowledge/Low Motivation students achieved significantly higher correctness (+18.2%) with personalized support. Survey data indicate that students prioritize structural scaffolding (logical sequence, difficulty pacing) over motivational tone and perceive the adaptive tasks as equally challenging as standard exercises. These findings suggest that learner-profile-driven LLM personalization primarily serves as a retention scaffold, preventing task abandonment among at-risk students without diminishing the task's "desirable difficulty". The results demonstrate that instructor-facing LLM systems can effectively close engagement gaps in CS1 by tailoring instructional explicitness to student needs.

###### Keywords:

## 1. Introduction

The increasing heterogeneity of student populations in introductory computer science (CS1) courses poses a significant pedagogical challenge. Students enter with diverse cognitive abilities and motivational dispositions, yet traditional “one-size-fits-all” materials often fail to address these varying needs. While educational psychology emphasizes the importance of differentiating instruction based on cognitive load (Duran et al., 2022) and motivational drivers (Deci and Ryan, 2008; Ryan and Deci, 2020), creating personalized content at scale remains resource-prohibitive for most instructors. Large Language Models (LLMs) offer a potential solution; however, current research predominantly focuses on student-facing tools (e.g., chatbots) rather than instructor-facing systems that rigorously integrate pedagogical frameworks.

This study addresses this gap by presenting a practical operationalization of the Framework for Adaptive Content using Educational Technology (FACET) (Gonnermann-Müller et al., 2025). We developed an LLM system to generate personalized laboratory worksheets for a CS1 Regular Expressions module. By classifying 409 students into four profiles based on Bloom’s Taxonomy (Anderson and Krathwohl, 2001) and Self-Determination Theory (Deci and Ryan, 2008), our system adapted task scaffolding, tone, and explicitness to individual learner needs. We conducted a mixed-methods experiment comparing these personalized materials against standard exercises. Our results indicate that while high-performing students succeed regardless of the medium, profile-driven personalization significantly boosts task completion for all low-knowledge learners, and improves correctness specifically for those with low knowledge and low motivation. This work highlights the feasibility of using LLMs not just as content generators, but as pedagogically grounded aids for instructional design.

Our research questions (RQs) are:

1. How does LLM-generated, learner profile-aligned, instructional guidance affect students’ engagement and performance compared to non-adaptive exercises?
2. How do students with different knowledge and motivation profiles experience and perceive LLM-personalized exercises?

## 2. Related Work

The increasing heterogeneity of student populations in computer science poses significant challenges for instructors, particularly in foundational CS1 courses where students exhibit diverse cognitive abilities, motivational dispositions, and prior knowledge. While educational theory has long emphasized the importance of personalized, differentiated instruction that addresses both cognitive and affective learner dimensions, translating these principles into scalable classroom practice remains an enduring challenge.

### 2.1. Pedagogically Adaptive Content

Research in educational psychology has emphasized that effective instruction must account for cognitive and motivational differences among learners. Self-Determination Theory (SDT) distinguishes autonomous and controlled forms of motivation and identifies autonomy, competence, and relatedness as key drivers of sustained engagement and performance in educational contexts (Deci and Ryan, 2008; Ryan and Deci, 2020).

In computer science education, recent work has highlighted the importance of measuring motivational constructs alongside cognitive outcomes. Lakanen and Isomöttönen (2023) demonstrate that motivation, engagement, and self-efficacy are significant predictors of student success in CS1 courses, while Duran et al. (2022) argue that cognitive load measures should be complemented with motivational variables to better explain learning outcomes.

From an instructional design perspective, Bloom’s Taxonomy (Anderson and Krathwohl, 2001) provides a widely adopted framework for aligning task complexity with learner readiness, enabling systematic scaffolding from lower- to higher-order cognitive skills. When combined with motivational considerations, these frameworks support the design of learning experiences that are both cognitively appropriate and supportive of learner engagement.

### 2.2. LLM as Educational Support

The integration of large language models (LLMs) into educational technology has expanded the feasibility of delivering personalized learning at scale (Sharma et al., 2025). Prior approaches to adaptive instruction, including Intelligent Tutoring Systems (ITS) (Alrakhawi et al., 2023) and Computer-Aided Instruction (CAI) (Suson and Ermac, 2020), have demonstrated effectiveness in supporting learners but typically require extensive expert authoring and rule-based design, limiting their scalability.

LLMs introduce new capabilities for educational content generation, personalized feedback, and adaptive instruction. Unlike traditional systems, LLMs can generate contextually appropriate explanations, create novel exercises, and adapt their communication style to individual learners without requiring explicit programming of pedagogical rules (Logacheva et al., 2024). These affordances have led to the rapid adoption of LLMs across educational contexts.

Existing applications of LLMs in education can be broadly categorized into student-facing and teacher-facing tools (Gonnermann-Müller et al., 2025). Student-facing systems, such as conversational tutors, homework assistants, and code explanation tools, are now widely used (Kazemitabaar et al., 2024; Vadaparty et al., 2024a). In contrast, comparatively little work has focused on teacher-facing applications that support instructional design and material preparation. As a result, many current systems lack systematic integration of pedagogical frameworks, explicit learner modelling, and quality assurance mechanisms.

The FACET framework (Gonnermann-Müller et al., 2025) addresses this gap through a teacher-centred architecture. FACET employs learner agents that represent diverse student profiles across cognitive and motivational dimensions, a teacher agent that generates instructional materials grounded in didactical principles, and an evaluator agent that assesses output quality. This design offers advantages over single-LLM approaches, including improved output stability, reusable learner profiles, and explicit inclusion of pedagogical reasoning.

Recent work in learning analytics further highlights the challenges of deploying adaptive systems in authentic educational settings. Musabirov et al. (2025) report lessons learned from large-scale, platform-based adaptive experimentation, emphasizing the complexity of decision-making, the need for instructor-centered tools, and the difficulty of operationalizing personalization while balancing fairness, scalability, and pedagogical intent. Their findings underscore the importance of structured, tool-supported approaches for enabling instructors to design, deploy, and evaluate adaptive interventions in real classrooms.

### 2.3. Student Modelling and Learner Profiling

Effective personalization depends on accurate models of learner characteristics (Chen et al., 2024). Traditional student modelling has focused primarily on cognitive dimensions, such as knowledge acquisition and skill mastery, often operationalized through knowledge tracing or taxonomy-based stratification of learner readiness (Anderson and Krathwohl, 2001).

However, cognitive modelling alone provides an incomplete picture of learner needs. Prior work emphasizes the importance of incorporating affective and motivational dimensions into learner models, as these factors influence engagement and learning behaviours. The Intrinsic Motivation Inventory (IMI) (Ryan, 1982) offers a validated instrument for measuring intrinsic motivation, enabling more nuanced learner profiles when combined with cognitive assessments.

Recent empirical studies of learner–LLM interaction underscore this limitation. Kumar et al. (2024b) shows that instructional guidance shapes learners’ interaction patterns, confidence, and trust when working with LLM-based tutors, highlighting the role of motivational and metacognitive states beyond cognitive proficiency alone.

The case for multi-dimensional learner modelling is reinforced by links between cognitive load and motivation. As (Ryan and Deci, 2020) argues, cognitive measures should be accompanied by complementary motivational constructs, an approach adopted in this study. Building on this line of work, we operationalize a two-dimensional learner profile combining knowledge and motivation within an instructor-facing LLM system, inspired by the FACET framework (Gonnermann-Müller et al., 2025).

## 3. Methods

In this section, we detail the design, participants, materials, procedures, and analytical methods of our study. This was conducted in a large undergraduate introductory programming course (CS1) at a research university in North America. CS1 employs an inverted classroom (Lage et al., 2000) 12-week format, uses Python as the instructional programming language, and the content is aligned with CS2023 curricular recommendations (Garcia and Craig, 2025; Kumar et al., 2024a).

In this CS1 classroom, students completed one in-person term test (20%), a final exam (35%), eleven weekly labs (3% each), and preparatory/practice exercises with videos (12%) using our in-house learning management system. Completing both the start- and end-of-term surveys earned a 2% bonus. A total of 1,050 students were enrolled in the course. Most students were first-year undergraduates intending to pursue the computer science major and learned the same content at the same pace.

### 3.1. Study Context and Design

The study was divided into three phases: pre-test assessment for student profile modelling, personalized task allocation, and post-assignment evaluation. All components were integrated into an educational AI platform (QuickTA (Kumar et al., 2023)) that enabled automated profile classification through real-time scoring and threshold-based categorization, dynamic content allocation based on randomization, and immediate delivery of the post-assignment evaluation upon task completion. This integrated technical architecture ensured standardized administration, eliminated manual scoring errors, and preserved experimental integrity. This stage process is illustrated in Figure 1. The complete study materials, including the pre-test assessment, cognitive and motivation items, worksheet examples, and post-exercise evaluation instrument, are available on OSF.

### 3.2. Phase 1: Pre-Test Profiling

To ensure each student received instructional materials tailored to their individual profile, we conducted a comprehensive pre-test measuring two dimensions: cognitive ability & intrinsic motivation.

#### 3.2.1. Cognitive Assessment

The cognitive assessment consisted of six questions designed following Bloom’s taxonomy (Anderson and Krathwohl, 2001), progressing from general computer science knowledge to specific regular expression concepts. This stratification allowed us to directly evaluate students’ cognitive capacity across various levels of complexity. Questions were weighted differentially based on cognitive demand: foundational questions (Questions 1–2) were worth 1 point each, application questions (Questions 3–4) were worth 2 points each, an analysis question (Question 5) was worth 3 points, and a synthesis question (Question 6) was worth 4 points, yielding a maximum possible score of 13 points.

#### 3.2.2. Motivation Assessment

Intrinsic motivation was measured using a 4-item questionnaire adapted from the Intrinsic Motivation Inventory (IMI) (Ryan and Deci, 2020). Students responded to items reflecting interest/enjoyment, perceived competence, perceived choice, and autonomy using a 5-point Likert scale. Each item was weighted equally at 25%, and responses were aggregated to produce an average motivation score ranging from 1 to 5.

Given the survey-length constraints of an in-class deployment, we selected one item from three relevant IMI sub-scales (out of seven) to obtain a broad motivational snapshot while minimizing respondent burden: *Interest/Enjoyment* (1 Question), *Perceived Competence* (1 Question), and *Pressure/Tension* (2 Questions)(Ryan, 1982). Items were selected to tap distinct motivational dimensions relevant to the RegEx task context. Because single-item sub-scale scores preclude standard reliability estimation, we treat responses at the item level and aggregate them into a composite motivation score.

### 3.3. Profile Classification

Students were categorized into *four distinct learner profiles* based on threshold-based classification: $\geq$ 10/13 points (77%) for knowledge and $\geq$ 3/5 points (60%) for motivation; defined as follows:

1. **L/L**: Low Knowledge/Low Motivation
2. **L/H**: Low Knowledge/High Motivation
3. **H/L**: High Knowledge/Low Motivation
4. **H/H**: High Knowledge/High Motivation

#### 3.3.1. Knowledge Classification

Students scoring $\geq$ 10/13 points (77%) were classified as high knowledge, consistent with mastery learning benchmarks commonly used in CS education (Stockman et al., 2004; University of Nebraska Center for Transformative Teaching, 2020), while those below this threshold were classified as low knowledge.

#### 3.3.2. Motivation Classification

Students scoring $\geq$ 3/5 points (60%) were classified as high motivation. This midpoint-plus-margin classification distinguishes students whose intrinsic motivation sustains engagement through demanding tasks from those requiring additional support, consistent with prior CS1 research linking higher intrinsic motivation to better academic outcomes (Rutherford et al., 2026).

#### 3.3.3. Final Sample Distribution by Profile

Table 1presents the descriptive statistics for each learner profile, demonstrating successful differentiation along both dimensions.

Table 1. Descriptive Statistics by Learner Profile ( $N=409$)

| **Profile** | $N$ **(%)** | **Knowledge** | **Motivation** |
| --- | --- | --- | --- |
| $M$ **( $SD$)** | $M$ **( $SD$)** |  |  |
| L/L | 107 (26.2%) | 6.11 (2.50) | 2.69 (0.64) |
| L/H | 72 (17.6%) | 6.46 (2.13) | 3.62 (0.48) |
| H/L | 118 (28.9%) | 11.44 (1.22) | 2.83 (0.59) |
| H/H | 112 (27.4%) | 11.50 (1.38) | 3.70 (0.62) |

### 3.4. Phase 2: Personalized Exercise

#### 3.4.1. Randomized Assignment

After profile classification, students were randomly assigned (approximately 50/50 split) to one of two conditions: students in the LLM-personalized condition received exercises adapted to their specific learner profile, while students in the control condition received neutral, non-adapted baseline exercises. Students were blind to their assigned condition and were not informed whether they received LLM-generated or standard materials, reducing potential placebo effects and response bias. The core learning objectives and fundamental task structure remained constant across all versions to ensure valid comparison.

#### 3.4.2. Adaptation Framework

The personalized exercises were adapted along three instructional dimensions, inspired by FACET (Gonnermann-Müller et al., 2025):

1. **Scaffolding level:** High scaffolding (progressive hints, worked examples of input and/or output) for low-knowledge learners; minimal scaffolding for high-knowledge learners
2. **Instructional tone:** Motivational and encouraging tone with real-world contexts for low-motivation students; neutral-professional tone for high-motivation students
3. **Instruction explicitness:** Explicit, detailed step-by-step guidance for low-knowledge students; implicit, challenge-oriented instructions for high-knowledge students

Note that the control worksheet contained two regular expression (RegEx) tasks without any instructional adaptations.

#### 3.4.3. Content Generation via LLM-Based System

Personalized worksheets were generated using Claude Sonnet 4.5 (Anthropic, 2025) through a carefully engineered prompt designed to implement the adaptation framework systematically. The prompt incorporated student profile information (knowledge and motivation levels), Bloom’s taxonomy alignment for task difficulty selection, and explicit instructions for personalization along the three adaptation dimensions.

The system prompt instructed the LLM to present a clear assessment of the student’s learning situation based on pre-test results, and to adapt tasks aligned with Bloom’s taxonomy, selecting scaffolding and instructional elements appropriate to the student’s knowledge level, and providing hints and tone appropriate to the student’s motivation level.

#### 3.4.4. Material Selection

This study focused specifically on regular expression instruction, a fundamental yet challenging topic in CS1 curricula (Michael et al., 2019). The LLM personalized the content based on students’ knowledge and motivation profiles. From the LLM-generated materials, four worksheets were selected, one for each learner profile, through expert review by CS1 instructors to ensure pedagogical quality, accurate regular expression content, and appropriate difficulty calibration. This research was approved by the University of Toronto’s Research Ethics Protocols #38966 and #43701.

#### 3.4.5. Sample Characteristics

The final sample consisted of 409 CS1 students, with 233 students (57.0%) in the LLM-personalized condition and 176 students (43.0%) in the control condition. High-knowledge students scored around 11 points on the pre-test, while low-knowledge students scored around 6 points. High motivation students scored around 3.6-3.7 on the motivation scale, while low motivation students scored around 2.6-2.9. This distribution provided sufficient cell sizes for comparisons between the LLM-personalized and control groups.

### 3.5. Phase 3: Post-Exercise Evaluation

All students completed a post-exercise survey with three common items assessing perceived difficulty, understanding of regular expressions, and usefulness of instructional elements (worked examples, hints, real-world context, difficulty progression, and instruction clarity). Students in the LLM-personalized condition received five additional items evaluating their perceptions of personalization, including overall personalization quality, specific aspects noticed, cognitive adaptation, and motivational impact.

Figure 1. Study workflow: 1. Pre-Test Profiling, 2. Personalized Assignment Allocation, and 3. Post-Exercise Evaluation. *(image not included; see the original paper)*

## 4. Results

### 4.1. Completion Rates

Prior to data cleaning and filtering, we analyzed initial task completion rates to assess participant engagement differences between conditions. Group sizes were unequal (control: 289, LLM-personalized: 234) as a natural outcome of random assignment, not by design. Students who abandoned the study did so before starting the RegEx tasks, with no incompletion occurring during task completion or the post-survey phase.

81.3% (235 out of 289 students) of students from the control group completed the exercise, whereas 99.5% (233 out of 234 students) of the LLM-personalized group completed the exercise (including those who failed attention checks).

A notable contrast in engagement emerged between the two conditions. While the LLM-personalized group achieved near-perfect completion rates, the control group exhibited significant task incompletion that varied by learner profile ( $\chi^{2}(3)=18.38,p<.001$). In Figure 2, the personalized intervention effectively closed the engagement gap: LLM participants maintained completion rates between 98.5% and 100% regardless of their profile. Conversely, control participants with low knowledge struggled significantly, with completion plummeting to 75.3% for the L/L profile and 70.1% for the L/H profile, roughly 20 percentage points lower than their high-knowledge peers (H/H: 91.7%, H/L: 92.4%) and nearly 30 points lower than their counterparts in the LLM condition.

Figure 2. Task Completion by Learner Profile and Experiment Condition. Error bars represent standard error. *Significant difference at p <.05. Learner Profile formatted in Knowledge-level/Motivation-level (see subsection 3.3). *(image not included; see the original paper)*

### 4.2. Performance Evaluation

To assess performance, we evaluated student responses using functional matching tests for each task. A response was marked as correct if the submitted answer produced the expected output. To account for equivalent but syntactically different solutions, we implemented a robust multi-tiered evaluation framework that recognizes valid variations of the correct solution.

Within the control group, performance varied significantly across profiles (Kruskal-Wallis H=8.229, p=.042), ranging from 54.4% (L/L) to 71.9% (H/H). In contrast, the LLM-personalized group showed no significant performance differences across profiles (H=4.242, p=.237), with correctness ranging from 60.8% (H/L) to 72.6% (L/L), as shown in Figure 3.

Direct comparisons between LLM-personalized and control conditions within each profile revealed that Low Knowledge/Low Motivation students performed significantly better with personalized tasks (72.6%) compared to standard (Control) tasks (54.4%; U=1807.0, p=.006). No significant differences emerged for H/H (p=.413), H/L (p=.397), or L/H profiles (p=.491). Figure 3 illustrates these performance differences across learner profiles and conditions.

Figure 3. Student Performance by Learner Profile and Experiment Condition. Error bars represent standard error. *Significant difference at p <.05. Learner Profile formatted in Knowledge-level/Motivation-level (see subsection 3.3). *(image not included; see the original paper)*

### 4.3. Perceived Difficulty and Understanding

Students in both conditions reported similar perceptions of task difficulty and understanding of regular expressions in the post-survey. Perceived difficulty scores were comparable between the LLM-personalized group (M = 3.89, Mdn = 4.0) and the control group (M = 3.97, Mdn = 4.00; U = 19420.0, p =.389). Self-reported understanding of regular expressions showed no significant difference across conditions (LLM-personalized: M = 3.17, Mdn = 3.0; Control: M = 3.29, Mdn = 3.00; U = 18946.5, p =.199).

Students also rated the usefulness of five learning elements on a 5-point scale (1 = Very useful, 5 = Not present). Responses were similar across conditions for all elements, including step-by-step worked examples, hints/clues in the tasks, real-world context/applications, gradual progression of difficulty, and clear instructions (all p >.05).

### 4.4. Perceptions of Personalization (LLM-Personalized Group Only)

Students in the LLM-personalized group rated their perceptions of personalization, cognitive adaptation, and motivational effects on 6-point scale. While all three measures showed statistically significant differences across learner profiles (perception of personalization: H statistic = 9.32, p =.025; cognitive adaptation: H statistic = 13.03, p =.005; motivation effect: H statistic = 10.11, p =.018), effect sizes were small ( $\eta^{2}$ = 0.040–0.056). As shown in Table 2, high motivation students (L/H, H/H) reported significantly higher scores than low motivation students (L/L, H/L) across all three measures.

Table 2. Personalization Perceptions by Motivation Level

| **Measure** | Mean, **Low** | Mean, **High** | **p-value** |
| --- | --- | --- | --- |
| **Motivation** | **Motivation** |  |  |
| Motivation effect | 3.37 | 3.71 | .003* |
| Cognitive adaptation | 3.32 | 3.80 | .001* |
| Perception of personalization | 3.31 | 3.71 | .003* |
| *Significant at p <.05 |  |  |  |

Students identified aspects of personalization they noticed through a multiple-select question. “Difficulty level appropriate” was most frequently noticed (51.7%), followed by “Logical sequence of tasks” (47.9%) and “Examples relevant to interests” (42.3%). “Adequate scaffolding/support” (39.7%) and “Motivational tone” (26.4%) were the least frequently identified aspects.

Student responses to personalized exercises were positive, with appreciation for key design elements. Students valued the learner-controlled hint system that promoted active learning rather than providing direct answers, and the structured progression of difficulty that helped build understanding. Students found the exercises engaging and effective for developing RegEx skills, with comments including “I can finally form RegEx confidently” and “this lab helped me exercise my skills and allowed me to see the areas of RegEx I need to improve in.” However, feedback revealed desires for immediate correctness feedback and a clearer indication of task length.

## 5. Discussion

### 5.1. RQ1: Reducing Task Incompletion and Supporting At-Risk Learners

The most immediate impact of the personalized intervention was on task completion. In the control condition, students with low prior knowledge had high incompletion rates, with completion falling to 75.3% for Low-Knowledge/Low-Motivation (L/L) students and 70.1% for Low-Knowledge/High-Motivation (L/H) students. This aligns with prior CS education research showing that initial friction often causes novice programmers to disengage (Kinnunen and Malmi, 2006; Beaubouef and Mason, 2005). In contrast, the LLM-personalized condition achieved near-total completion ( $\approx 99\%$) across all profiles. By adjusting the instructional explicitness and tone, the system appeared to lower the effective barrier to entry. This scaffolding likely satisfied the students’ psychological need for competence, a key aspect of engagement in Self-Determination Theory (Deci and Ryan, 2008), allowing them to persist through the task where they otherwise would have quit. This aligns with recent findings by Abolnejadian et al. (2024), who demonstrated that LLM-powered adaptive instruction in CS1 contexts improved student engagement, suggesting that personalized scaffolding addresses structural gaps in one-size-fits-all instruction.

Beyond retention, the personalization significantly improved performance for the most vulnerable demographic. The L/L students in the personalized group achieved a correctness rate of 72.6%, compared to just 54.4% in the control group, an 18.2 percentage point increase. It is important to note that the control group’s performance data likely overestimates their true proficiency due to “survivor bias”: the weakest control students did not complete it, meaning we are comparing the entire personalized cohort against only the most persistent control students.

However, the results for the L/H (Low Knowledge/High Motivation) profile highlight a distinction between *behavioural completion* and *cognitive proficiency*. While the system ensured these students finished the work (99.7%), their final scores were not significantly higher than the control group. This suggests that while personalization can provide the motivational support to keep students on task, resolving deep knowledge gaps may require iterative practice beyond a single assignment. This distinction echoes findings from CS1 contexts where LLM assistance improved task completion but did not always translate into independent mastery of programming concepts (Vadaparty et al., 2024b), underscoring the need for iterative rather than single-intervention designs.

### 5.2. RQ2: Preference for Structural Support and Desirable Difficulty

Student feedback suggests that learners adopt a utilitarian mindset when working with AI tools. Although the system explicitly adapted the “motivational tone” (e.g., encouraging vs. professional), students were far more likely to notice structural adaptations. Survey results show that students identified the “Logical sequence of tasks” (47.9%) and “Difficulty level” (51.7%) as key features, while only 26.4% noticed the motivational tone. This aligns with Cognitive Load Theory (Sweller, 1988): when novices struggle with complex material such as regular expressions, they prioritize instructional clarity that reduces extraneous load rather than emotional support.

Crucially, the personalized exercises were not perceived as “easier.” Students in both groups reported nearly identical levels of perceived difficulty ( $M=3.89$ for Personalized vs. $M=3.97$ for Control). This indicates that the system maintained “desirable difficulty” (Bjork, 1994) and provided enough support to make the task achievable without removing the challenge necessary for learning.

Finally, we observed a metacognitive gap in how personalization was experienced. High-motivation students were significantly more likely to notice the specific adaptations than their low-motivation peers. This creates a paradox: the students who benefited most from the scaffolding (L/L) were the least likely to recognize it. It appears that struggling learners were so consumed by the cognitive demands of the problem-solving process that they lacked the bandwidth to reflect on the instructional design. They utilized the support to survive the task, while high-performing students had the surplus cognitive capacity to analyze the tool itself. This finding is consistent with Kumar et al. (2024b) and Ramirez Osorio et al. (2025); Ramirez Osorio et al. (2026) showing that struggling learners tend to interact with AI tools instrumentally rather than reflectively, prioritizing task completion over engagement with the adaptive features themselves.

### 5.3. Limitations and Future Work

Several limitations warrant consideration: measurement validity and experimental design. Due to strict in-class time constraints, we used an ad hoc cognitive assessment and a shortened four-item adaptation of Intrinsic Motivation, without formal psychometric validation. Consequently, our evaluation relies heavily on self-reported perceptions, making the findings susceptible to Hawthorne effects and response bias. Furthermore, to provide appropriate scaffolding, the number of sub-tasks was deliberately varied across profiles in the personalized condition. While pedagogically justified, this introduces an experimental confound between the type of personalization and the volume of practice. Future work should employ fully validated psychometric scales and complement self-reports with objective behavioural data (e.g., time-on-task, help-seeking patterns) to strengthen construct validity.

Second, this intervention was limited to a single, high-friction topic (RegEx). While this context highlighted attrition patterns, we cannot assume these retention and performance gains will generalize uniformly across the CS1 curriculum. Future longitudinal research should evaluate LLM-driven personalization across multiple foundational concepts to determine if short-term engagement translates into sustained learning gains. Finally, our methodology relied on expert human-in-the-loop selection of the LLM-generated worksheets to ensure pedagogical quality. Transitioning to a fully automated deployment pipeline, potentially leveraging evaluator agents for rigorous quality assurance, remains a critical next step for scaling this instructor-facing approach.

Additionally, a promising direction is integrating small language models (SLMs) to deliver adaptive feedback in the moment of struggle, detect misconceptions as students work, and extend the present retention scaffold into a tighter feedback loop that may help convert sustained engagement into long-lasting learning gains.

## 6. Conclusion

This study offers initial evidence that LLM-generated personalization can effectively mitigate student disengagement in CS1. While standard “one-size-fits-all” exercises led to high task incompletion among low-knowledge learners, profile-driven personalization served as a critical retention scaffold. It sustained near-perfect completion rates and significantly improved short-term performance for the most vulnerable students (Low Knowledge/Low Motivation). Importantly, students viewed these adapted materials as structural supports rather than shortcuts, indicating that targeted scaffolding lowers entry barriers while preserving the “desirable difficulty” necessary for learning. This work highlights the potential of instructor-facing AI to democratize differentiated instruction, providing educators with a personalizable and scalable tool to close the engagement gap and promote persistence in early computer science education.

###### Acknowledgements.

## References

1. M. Abolnejadian, S. Alipour, and K. Taeb Leveraging chatgpt for adaptive learning through personalized prompt-based instruction: a cs1 education case study. In Extended abstracts of the CHI conference on human factors in computing systems, pp. 1–8. Cited by: §5.1.
2. H. A. Alrakhawi, N. Jamiat, and S. S. Abu-Naser Intelligent tutoring systems in education: a systematic review of usage, tools, effects and evaluation. Journal of Theoretical and Applied Information Technology 101 (4), pp. 1205–1226. Cited by: §2.2.
3. L. W. Anderson and D. R. Krathwohl (Eds.) A taxonomy for learning, teaching, and assessing: a revision of bloom’s taxonomy of educational objectives. Complete Edition edition, Longman, New York. Cited by: §1, §2.1, §2.3, §3.2.1.
4. Anthropic Introducing claude sonnet 4.5. Note: <https://www.anthropic.com/news/claude-sonnet-4-5>Accessed: 2026-01-19 Cited by: §3.4.3.
5. T. Beaubouef and J. Mason Why the high attrition rate for computer science students: some thoughts and observations. ACM SIGCSE Bulletin 37 (2), pp. 103–106. Cited by: §5.1.
6. R. A. Bjork Memory and metamemory considerations in the training of human beings. Metacognition: Knowing about knowing 185 (7.2), pp. 185–205. Cited by: §5.2.
7. J. Chen, Z. Liu, X. Huang, C. Wu, Q. Liu, G. Jiang, Y. Pu, Y. Lei, X. Chen, X. Wang, et al. When large language models meet personalization: perspectives of challenges and opportunities. World Wide Web 27 (4), pp. 42. Cited by: §2.3.
8. E. L. Deci and R. M. Ryan Self-determination theory: a macrotheory of human motivation, development, and health.. Canadian psychology/Psychologie canadienne 49 (3), pp. 182. Cited by: §1, §1, §2.1, §5.1.
9. R. Duran, A. Zavgorodniaia, and J. Sorva Cognitive load theory in computing education research: a review. ACM Transactions on Computing Education (TOCE) 22 (4), pp. 1–27. Cited by: §1, §2.1.
10. R. Garcia and M. Craig 20 years later: a replication study on teaching cs1 concepts. ACM Transactions on Computing Education 25 (2), pp. 1–33. Cited by: §3.
11. J. Gonnermann-Müller, J. Haase, K. Fackeldey, and S. Pokutta FACET: teacher-centred llm-based multi-agent systems-towards personalized educational worksheets. External Links: 2508.11401 Cited by: §1, §2.2, §2.2, §2.3, §3.4.2.
12. M. Kazemitabaar, R. Ye, X. Wang, A. Z. Henley, P. Denny, M. Craig, and T. Grossman Codeaid: evaluating a classroom deployment of an llm-based programming assistant that balances student and educator needs. In Proceedings of the 2024 chi conference on human factors in computing systems, pp. 1–20. Cited by: §2.2.
13. P. Kinnunen and L. Malmi Why students drop out cs1 course?. In Proceedings of the second international workshop on Computing education research, pp. 97–108. Cited by: §5.1.
14. A. N. Kumar, R. K. Raj, S. G. Aly, M. D. Anderson, B. A. Becker, R. L. Blumenthal, E. Eaton, S. L. Epstein, M. Goldweber, P. Jalote, et al. Computer science curricula 2023. ACM. Cited by: §3.
15. H. Kumar, I. Musabirov, M. Reza, J. Shi, X. Wang, J. J. Williams, A. Kuzminykh, and M. Liut Guiding students in using llms in supported learning environments: effects on interaction dynamics, learner performance, confidence, and trust. Proceedings of the ACM on Human-Computer Interaction 8 (CSCW2), pp. 1–30. Cited by: §2.3, §5.2.
16. H. Kumar, I. Musabirov, J. J. Williams, and M. Liut Quickta: exploring the design space of using large language models to provide support to students. Cited by: §3.1.
17. M. J. Lage, G. J. Platt, and M. Treglia Inverting the classroom: a gateway to creating an inclusive learning environment. The journal of economic education 31 (1), pp. 30–43. Cited by: §3.
18. A. Lakanen and V. Isomöttönen CS1: intrinsic motivation, self-efficacy, and effort. Informatics in Education 22 (4), pp. 651–670. Cited by: §2.1.
19. E. Logacheva, A. Hellas, J. Prather, S. Sarsa, and J. Leinonen Evaluating contextually personalized programming exercises created with generative ai. In Proceedings of the 2024 ACM Conference on International Computing Education Research - Volume 1, ICER ’24, pp. 95–113. External Links: ISBN 9798400704758 Cited by: §2.2.
20. L. G. Michael, J. Donohue, J. C. Davis, D. Lee, and F. Servant Regexes are hard: decision-making, difficulties, and risks in programming regular expressions. In 2019 34th IEEE/ACM International Conference on Automated Software Engineering (ASE), pp. 415–426. Cited by: §3.4.4.
21. I. Musabirov, M. Reza, H. Song, S. Moore, P. Chen, H. Kumar, T. Li, J. Stamper, N. Bier, A. Rafferty, T. Price, N. Deliu, A. Durand, M. Liut, and J. J. Williams Platform-based adaptive experimental research in education: lessons learned from the digital learning challenge. In Proceedings of the 15th International Learning Analytics and Knowledge Conference, LAK ’25, pp. 13–23. External Links: ISBN 9798400707018, [Link](https://doi.org/10.1145/3706468.3706471), [Document](https://dx.doi.org/10.1145/3706468.3706471) Cited by: §2.2.
22. V. Ramirez Osorio, I. Ben Haim, A. Ashraf, M. Mahmoud, P. Dixon, B. Simion, M. Liut, and A. Zavaleta Bernuy Investigating the impact of student usage of generative ai tools in computing courses. In Proceedings of the 31st ACM Conference on Innovation and Technology in Computer Science Education V. 1, Cited by: §5.2.
23. V. Ramirez Osorio, A. Zavaleta Bernuy, B. Simion, and M. Liut Understanding the impact of using generative ai tools in a database course. In Proceedings of the 56th ACM Technical Symposium on Computer Science Education V. 1, pp. 959–965. Cited by: §5.2.
24. T. Rutherford, H. R. Lee, A. C. Bart, A. Rodrigues, and M. Englert How self-beliefs, values, and belonging change and relate with performance during introductory computer science. Computer Science Education 36 (1), pp. 166–202. Cited by: §3.3.2.
25. R. M. Ryan and E. L. Deci Intrinsic and extrinsic motivation from a self-determination theory perspective: definitions, theory, practices, and future directions. Contemporary educational psychology 61, pp. 101860. Cited by: §1, §2.1, §2.3, §3.2.2.
26. R. M. Ryan Control and information in the intrapersonal sphere: an extension of cognitive evaluation theory. Journal of Personality and Social Psychology 43 (3), pp. 450–461. Cited by: §2.3, §3.2.2.
27. S. Sharma, P. Mittal, M. Kumar, and V. Bhardwaj The role of large language models in personalized learning: a systematic review of educational impact. Discover Sustainability 6 (1), pp. 1–24. Cited by: §2.2.
28. G. Stockman, P. Albee, L. Dillon, and J. Oleszkiewicz CS1 and cs2 programming exams for assessing learning and teaching. In 2004 Annual Conference, pp. 9–358. Cited by: §3.3.1.
29. R. Suson and E. A. Ermac Computer aided instruction to teach concepts in education. International Journal on Emerging Technologies. Cited by: §2.2.
30. J. Sweller Cognitive load during problem solving: effects on learning. Cognitive science 12 (2), pp. 257–285. Cited by: §5.2.
31. University of Nebraska Center for Transformative Teaching What is mastery grading?. Note: Accessed: 2025-01-16 External Links: [Link](https://teaching.unl.edu/resources/alternative-grading/mastery-grading/) Cited by: §3.3.1.
32. A. Vadaparty, D. Zingaro, D. H. Smith IV, M. Padala, C. Alvarado, J. Gorson Benario, and L. Porter Cs1-llm: integrating llms into cs1 instruction. In Proceedings of the 2024 on Innovation and Technology in Computer Science Education v. 1, pp. 297–303. Cited by: §2.2.
33. A. Vadaparty, D. Zingaro, D. H. Smith IV, M. Padala, C. Alvarado, J. Gorson Benario, and L. Porter CS1-llm: integrating llms into cs1 instruction. ITiCSE 2024, pp. 297–303. External Links: ISBN 9798400706004 Cited by: §5.1.

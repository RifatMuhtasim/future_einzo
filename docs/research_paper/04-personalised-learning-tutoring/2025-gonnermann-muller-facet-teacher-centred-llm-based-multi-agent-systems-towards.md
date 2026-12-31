---
title: "FACET: Teacher-Centred LLM-Based Multi-Agent Systems-Towards Personalized Educational Worksheets"
authors: ["Jana Gonnermann-Müller", "Jennifer Haase", "Konstantin Fackeldey", "Sebastian Pokutta"]
year: 2025
venue: "arXiv preprint (check for a later peer-reviewed version)"
doi: ""
url: "https://arxiv.org/abs/2508.11401"
licence: "CC BY 4.0"
content: full-text
scope: international
theme: 04-personalised-learning-tutoring
source: "arXiv (HTML version)"
retrieved: 2026-12-31
---

# FACET: Teacher-Centred LLM-Based Multi-Agent Systems-Towards Personalized Educational Worksheets

**Authors:** Jana Gonnermann-Müller, Jennifer Haase, Konstantin Fackeldey, Sebastian Pokutta  
**Year:** 2025  
**Published in:** arXiv preprint (check for a later peer-reviewed version)  
**Link:** <https://arxiv.org/abs/2508.11401>  
**Licence:** CC BY 4.0  
**Content:** Full text. Converted to markdown with images left out.

---

## Abstract

The increasing heterogeneity of student populations poses significant challenges for teachers, particularly in mathematics education, where cognitive, motivational, and emotional differences strongly influence learning outcomes. While AI-driven personalization tools have emerged, most remain performance-focused, offering limited support for teachers and neglecting broader pedagogical needs. This paper presents the FACET framework, a teacher-facing, large language model (LLM)-based multi-agent system designed to generate individualized classroom materials that integrate both cognitive and motivational dimensions of learner profiles. The framework comprises three specialized agents: (1) learner agents that simulate diverse profiles incorporating topic proficiency and intrinsic motivation, (2) a teacher agent that adapts instructional content according to didactical principles, and (3) an evaluator agent that provides automated quality assurance. We tested the system using authentic grade 8 mathematics curriculum content and evaluated its feasibility through a) automated agent-based assessment of output quality and b) exploratory feedback from K-12 in-service teachers. Results from ten internal evaluations highlighted high stability and alignment between generated materials and learner profiles, and teacher feedback particularly highlighted structure and suitability of tasks. The findings demonstrate the potential of multi-agent LLM architectures to provide scalable, context-aware personalization in heterogeneous classroom settings, and outline directions for extending the framework to richer learner profiles and real-world classroom trials.

<sup>1</sup>Potsdam University, Potsdam, Germany

<sup>2</sup>Weizenbaum Institute, Berlin, Germany

<sup>3</sup>Humboldt University, Berlin, Germany

<sup>4</sup>Technical University Berlin, Berlin, Germany

<sup>5</sup>Zuse Institute Berlin, Berlin, Germany

Jana.Gonnermann@wi.uni-potsdam.de, Jennifer.Haase@hu-berlin.de, fackeldey@math.tu-berlin.de, Pokutta@zib.de

## Introduction

Figure 1: Core Principle for individualized classroom material using a multiple agent framework *(image not included; see the original paper)*

One major contributor to the rising workload of teachers is the increasing heterogeneity of student populations. In many classrooms, students with vastly different backgrounds, needs, and skills, ranging from high achievers to those requiring significant support, are taught together. Tomlinson (2018) argues that differentiation is necessary to ensure that all students, regardless of their background, interests, or skills, have the best opportunities to learn. Mathematics is particularly affected by these disparities, with students frequently reporting boredom, anxiety, and disengagement (Anders 2025). In addition, domain-specific emotional challenges are pronounced, with approximately 20% of girls and 10% of boys reporting anxiety in mathematics instruction, alongside similar patterns for feelings of distress (Anders 2025). These differences in emotional and motivational states underscore the need for personalized approaches that address both cognitive and motivational dimensions of learning.

The importance of individualized instruction to address this diversity is undisputed in educational theory and research (Bernacki et al. 2021), however, differentiated instruction varies substantially between implementation methods (Van Vijfeijken et al. 2023). Translating the theoretical principles into the classroom remains a significant challenge. Teachers face a persistent gap between the pedagogical ideal of differentiated instruction and the practical realities of implementation (Jude et al. 2025). Most available teaching resources are designed for an “average” learner and rarely accommodate the diverse cognitive, motivational, and emotional profiles found in today’s classrooms, leaving teachers to struggle to create personalized materials within existing time and resource constraints (Mollick and Mollick 2023), leading to overall lower quality. Pietsch (2010) proposed a model that incorporates the learning environment, efficiency, student motivation, and differentiation as interconnected elements of effective instruction. This framework acknowledges that successful differentiation must address both cognitive and motivational dimensions—a principle supported by decades of research on intrinsic motivation and self-determination theory (Deci and Ryan 2000). Therefore, it is insufficient to create learning material that simply recognizes performance outcomes. To effectively support diverse learners, education must also take into account motivational constructs, including intrinsic motivation and self-concept, since these elements are critical in fostering sustained engagement and learning behaviors.

AI-based educational systems have emerged as a promising solution to bridge the theory-practice gap through automated content personalization. AI-driven educational platforms are increasingly used worldwide to adapt learning experiences to individual student needs. In the United States, *Khan Academy’s Khanmigo* (Khan Academy 2025) employs large language models to provide personalized guidance and adaptive exercises. In China, *Squirrel AI* (SquirrelAI 2025) uses AI-powered diagnostic systems to design highly individualized learning trajectories. In Singapore, the EdTech Masterplan 2030, as part of Singapore’s National Artificial Intelligence (AI) Strategy, supports AI-based learning tools such as adaptive learning systems for the education of students. In Germany, *alea.schule* (DIPF 2025) offers formative assessment tools that adapt to student performance, while publishers such as *Cornelsen* (Cornelsen Verlag GmbH 2025) integrate AI features for content adaptation. Adoption rates reflect this global momentum: for example, in Germany, 58% of teachers report using LLMs to prepare teaching materials, with 65% citing significant benefits for personalizing learning experiences (Jude et al. 2025).

While research has shown that single LLM systems can generate performance-adapted content, they lack the stability and pedagogical depth needed for comprehensive learner modeling that encompasses both psychological and knowledge facets. Moreover, their sensitivity to prompt variations raises concerns about generalizability and highlights the burden placed on non-expert users, such as educators, who must invest substantial effort to ensure high-quality outcomes without extensive prompt engineering (Mannekote et al. 2025).

More broadly, most AI-based educational systems, LLM-driven or otherwise, remain narrowly performance-focused, adapting content based on quiz results or task completion metrics (e.g. Xu et al. 2025b; Lv et al. 2025). This limited scope reinforces the theory-practice gap by neglecting the complex diversity that teachers encounter in classrooms. Despite evidence from learning research that effective personalization must integrate motivational, emotional, and self-concept factors that critically influence learning outcomes, many approaches continue to focus narrowly on cognitive aspects alone (Bernacki et al. 2021).

Multi-agent LLM systems offer a solution to these limitations by moving beyond single-prompt approaches toward coordinated systems of specialized agents. Unlike single-prompt approaches, such architectures enable the creation of specialized, reusable learner profiles that maintain consistency across interactions while representing both psychological and cognitive dimensions (Razafinirina et al. 2024; Wang et al. 2025a). Recent studies further demonstrate that LLMs can embody stable personality traits and motivational stances with high internal consistency (Huang et al. 2026; Wang et al. 2025b), and exhibit systematic patterns across motivation, affect, and behavioral dimensions (Li et al. 2024).

### Related work

#### Principles of Effective Personalization

First, effective personalization requires modeling both cognitive (prior knowledge, skills) and motivational aspects (motivation, emotional disposition, self-efficacy) (Bernacki et al. 2021). According to Self-Determination Theory, supporting autonomy, competence, and relatedness is essential for learning success (Deci and Ryan 2000). It has been understood that the implementation of personalized learning can improve the learning outcomes as well as increase the motivation (Bernacki et al. 2021; Fariani et al. 2023). In mathematics, emotional factors like anxiety and self-concept are critical for engagement and persistence, making motivational adaptation as vital as cognitive scaffolding (Alamri et al. 2020; Darling-Hammond et al. 2020).

Second, adaptive instructional design must go beyond content selection to include instructional strategies, scaffolding, and feedback, all of which are vital for learner engagement and self-regulation (Xu et al. 2020). Scaffolding—such as examples and stepwise guidance—supports learners’ progression toward independence. Context-sensitive personalization, which incorporates student interests, real-world relevance, and situational constraints, is essential for maintaining authenticity (Chang et al. 2020). This is especially important in mathematics, where self-concept, intrinsic motivation, and prior knowledge strongly influence outcomes (Alamri et al. 2020; Darling-Hammond et al. 2020). Providing agency, competence-matched activities, and supportive social contexts increases engagement and meaning, making it crucial that individualization addresses emotional and motivational as well as cognitive needs. Third, pedagogical intentionality ensures personalization is aligned with learning goals and grounded in educational theory (Bernacki et al. 2021). Bloom’s revised taxonomy offers a structured framework for guiding learners from basic recall to higher-order thinking (Anderson and Krathwohl 2001), enabling educators and adaptive systems to scaffold experiences that build on current understanding and foster progression to complex reasoning.

#### LLMs for Simulating Diverse Personas

A key foundation of our approach is the demonstrated ability of LLMs to simulate complex individual characteristics with high fidelity. Recent research shows LLMs can reliably embody stable personality traits and motivational dispositions, achieving internal consistency and convergent validity on par with or exceeding human responses (Aher et al. 2023; Jiang et al. 2024). LLMs also reflect human-like cognitive biases in reasoning, adding psychological realism to their behavioral simulations (Lampinen et al. 2024; Ozeki et al. 2024). This enables the creation of learner agents with coherent motivational stances and learning behaviors over extended interactions. Crucially, LLMs overcome the scalability limitations of traditional simulated learners, which required extensive manual development (Blessing and Gilbert 2008), by enabling rapid, automated generation of diverse, reusable learner profiles. Building on these capabilities, recent work has introduced LLM-based “digital twins” for student behavior and multi-agent systems for coordinated pedagogical scenarios (Xu et al. 2025a). However, most of these applications typically remain student-facing rather than directly supporting teachers (Xu et al. 2024).

#### The Need for Teacher-Facing Support Systems

Despite significant progress in student-facing applications (Wang et al. 2025a; Park et al. 2024), most current LLM systems do not provide direct support for teachers. Although their support is essential to ensure curriculum alignment and pedagogical coherence in physical classroom environments and research shows concrete touch points for using LLMs throughout the teaching process (Schummel et al. 2025). Existing teacher-facing systems primarily offer static content repositories or basic customization features, requiring significant manual effort to tailor materials for individual students (Xu et al. 2024).

Recent work has begun exploring LLM-based teacher support, including the generation of a lesson plan and the development of instructional strategies (Hu et al. 2025; Zhang et al. 2025). These systems can assist in producing high-quality teaching plans and offer substantial potential to reduce planning workload by simulating students with diverse needs, enabling proactive identification and resolution of potential task difficulties (Xu et al. 2024). However, these approaches lack the systematic integration of learner simulation, pedagogical frameworks, and multi-dimensional individualization that would enable comprehensive support for classroom personalization. Multi-agent architectures offer particular promise for teacher-facing systems by enabling specialized roles, reusable learner profiles, and coordinated pedagogical reasoning within a “human-in-the-loop” model where teachers maintain control over AI tools (Chu et al. 2025), yet remain underexplored for comprehensive classroom support.

### Contribution

Building on these advances, we introduce a multi-agent system designed to overcome the narrow performance focus of existing personalization approaches. Our framework employs learner agents that model psychological (e.g., motivation, self-concept) and knowledge dimensions, teacher agents that incorporate curriculum-specific and pedagogical criteria, and evaluator agents that provide automated quality assurance. Thereby, our framework architecture delivers stable and reproducible outputs via persistent agent profiles, reduces prompting overhead through reusable student-specific agents, integrates school- and subject-specific pedagogical requirements, and supports semi-automated generation of teaching materials with built-in quality control.

Our paper advances the emerging research agenda on generative tools for inclusive, adaptive teaching by making four key contributions: (1) We design and implement a teacher-facing, LLM-based multi-agent system for classroom personalization (Figure 1), (2) we integrate this system with authentic curriculum content using authentic tasks from the 8th-grade mathematics curriculum in German schools to ensure relevance and practical applicability, (3) we evaluate the system through teacher feedback and scenario-based implementation in realistic contexts; and (4) we demonstrate the feasibility and pedagogical potential of multi-agent LLM systems for holistic personalization that addresses both cognitive and motivational learner dimensions in physical classrooms.

## Problem Statement

Despite the growing integration of AI in education, current personalization systems face two major limitations: (1) They are predominantly restricted to performance-based adaptations within digital environments, overlooking the complex, multidimensional needs of learners in physical classrooms. Such needs are shaped by motivation, self-concept, cultural background, language proficiency, and neurodiversity; (2) Existing systems are largely student-oriented, providing limited direct support to teachers tasked with differentiating instruction for increasingly heterogeneous classrooms. Few AI tools engage with the didactical challenges of tailoring content across diverse learner profiles.

Addressing these challenges requires modular, teacher-oriented AI systems capable of simulating realistic learner characteristics and generating instructional materials aligned with established educational frameworks. In this paper, we present FACET, a modular agent-based framework designed to help teachers personalize learning materials by simulating the engagement of learners. We investigate the following research question:

*Can a multi-agent framework generate teaching materials that are effectively adapted to individual learner needs?*

In this paper, we present results on the quality and suitability of the generated materials using two complementary methods: automated analysis using LLMs and preliminary, exploratory feedback from K-12 in-service teachers.

## The FACET Framework

*FACET*, a **F**ramework for **A**gent-based **C**lassroom **E**nhancement for **T**eacher, is designed to simulate and analyze learner behavior, with the objective of personalizing output, such as worksheets. An evaluation, integrated into the system architecture, ensures the quality of the personalization. The framework has four key characteristics: (1) It is *agent-based*, which increases the robustness of the learner personas compared to single-LLM setups and reduces prompting effort by allowing teachers to define learner personas once and instantiate diverse variants of learner agents with minimal additional input; it includes (2) *learner agents* characterized by diverse dimensions, encompassing performance and motivational factors, and (3) a *teacher agent*, that provides output considering performance, instructional aspects, such as real-world relevance, motivational support, scaffolding, and hints, that explicitly address learner motivational aspects, next to performance; (4) an integrated *evaluator agent*, that provides feedback on the suitability of the output with respect to the diverse learners’ needs. Figure 2 illustrates the proposed framework, detailing the workflow used to generate individualized worksheets, which is exemplified using the knowledge and motivation of students as characteristics of learners.

#### Multi-Agent System

The modular design of the FACET Framework reflects a teacher-oriented model of personalization. By embedding personalization decisions in separate, transparent agent modules, our system supports experimentation, refinement, and ultimately more effective classroom practices.

From a technical perspective, the system instantiates three LLM-backed agents with explicit roles and typed interfaces. After piloting several models, we use GPT-4.1 for the reasoning-heavier learner and teacher agents, and GPT-4o for the evaluator and lightweight formatting, which yielded stable performance with acceptable latency. Each agent is driven by a reusable prompt template with slot-filling for grade, topic, and profile parameters (listed in the Appendix). Our system supports more than 100 LLMs via LiteLLM (BerriAI 2025), including models from OpenAI, xAI, and Anthropic. Inter-agent communication is strictly structured: the learner agent emits a transcript capturing attempted solution steps, misconceptions, and affective cues; the teacher agent consumes this transcript and produces a one-page worksheet object with tasks annotated by Bloom level, scaffolds, hints, and motivational comments; the evaluator returns rubric-aligned scores and concise diagnostics. To improve reproducibility, we encode hard constraints in prompts (e.g., task count, length budget). The pipeline executes sequentially (learner $\rightarrow$ teacher $\rightarrow$ evaluator); we tested several iterative refinement schemes, but additional iterations did not improve the results; a single iteration already yielded sufficiently accurate answers. The used modularization reduces prompting overhead for teachers, preserves the interpretability of intermediate decisions, and supports the stable behaviors observed in our evaluations; prompt templates for the teacher and evaluator agents are listed in the Appendix. The teacher accesses the system via a custom web interface.

#### Simulating Diverse Learner Agents

The FACET Framework provides a scalable and controllable multi-agent system for simulating diverse learning personas by incorporating cognitive, affective, and behavioral variables. A learner persona can be instantiated through prompting to reflect diverse characteristics. The learner agent is exposed to a teacher-defined task prompt and attempts to solve the task while generating self-reflective output that captures its reasoning process, emotional state, and perceived self-efficacy. Leveraging an LLM’s capacity to simulate individual characteristics enables the adaptation of instructional content to individual variation and supports teacher-facing personalization informed by realistic learner behavior, as indicated by Li et al. (2024).

#### Including Didactical Directives via Teacher Agent

The teacher agent can be prompted with high-level didactical directives that define the instructional orientation of the generated worksheet. These prompts may specify preferences regarding instructional style, motivational theory, or task selection strategies, allowing the system to align with diverse didactic goals and classroom contexts. The teacher agent comprises three interrelated aspects designed to adapt instruction to individual learner profiles; this can be understood as a set of meta-prompting strategies in which content generated by the learner agent informs the teacher’s subsequent actions, as described in the following three aspects:

*Analysis module* This module performs a structured evaluation of the learner model, integrating indicators of mathematical proficiency and motivational disposition. Identifies deviations from normative benchmarks, providing a diagnostic basis for subsequent adaptation.

*Personalization layer* This layer consists of two aspects: Based on the analysis, this layer, firstly, supports the generation of adaptive instructional responses. These include motivational feedback, content customization based on interests and scaffolding prompts aligned with the learner’s prior knowledge and self-reported dispositions, and, secondly, personalized task selection by mapping learner profiles to stratified tasks, e.g., along Bloom’s taxonomy. Logical alignment ensures cognitive alignment by selecting tasks that challenge the learner without exceeding their current developmental capacity.

*Output generator* This component compiles the system’s personalized output as a coherent worksheet formatted in Markdown and thereby integrates tasks, feedback, and instructional support into a structured artifact designed to be delivered through teacher-facing web interfaces.

#### Output Feedback Using the Evaluator Agent

The evaluation component is designed to provide structured feedback on the effectiveness of instructional tasks in relation to diverse learner profiles. Firstly, this plays a central role in improving the alignment between instructional design and individual learning needs, thus forming iterative improvements to the system. Secondly, this feedback is valuable for teachers who have typically not been trained in prompt engineering, as it provides feedback on inconsistencies between the learners’ prompts and the intended output. At its core, the evaluator agent provides feedback along four key dimensions: (1) *Didactical structure* assesses the didactical soundness and coherence of the task design, (2) *Clarity of the task* evaluates the extent to which task instructions and expectations are comprehensible to learners, (3) *Creativity* reflects the originality and engagement potential of the task, particularly in relation to maintaining learner interest, and (4) *Suitability for learners’ needs* judges the appropriateness of the task in terms of matching the learner’s cognitive and motivational profile.

Figure 2: Modular agent architecture of the FACET Framework *(image not included; see the original paper)*

Note: Learner agents represent distinct cognitive and motivational profiles. The teacher agent assesses these profiles and generates personalized worksheets based on didactical principles. The evaluator agent reviews the resulting instructional materials for quality and alignment with the learner profiles. *(image not included; see the original paper)*

## Evaluation Method

We evaluated the feasibility of the proposed FACET framework and examined whether a multi-agent architecture can generate teaching materials effectively adapted to individual learners’ needs. The evaluation aims to validate the core system’s functionalities and output through an LLM-based evaluation (internal validity) and to assess real-world applicability and practical relevance via preliminary exploratory feedback from K-12 in-service teachers (external validity).

#### Learning Scenario

We situated our evaluation within the context of nationally standardized curriculum frameworks. Specifically, instructional tasks were derived from curriculum standards for grade 8 mathematics in German secondary education. We focus on Germany as a concrete example—a country with education metrics close to the OECD standard according to the 2022 PISA assessment (OECD 2023), growing heterogeneity among students similar to many Western countries, and clear standards for each school year, which makes it representative of many school formats. To start the conversation, the learner agents engage in a starting prompt that includes mathematical tasks for grade 8, such as: *’Using the digits 1, 2, 3, 4, and 5, form four-digit numbers where no digit is repeated. The first digit of the number must be greater than 3, and the second digit must be even. How many different four-digit numbers can be created with these restrictions?’*

#### Learner and Teacher Agent Representation

For our experiments, we conceptualized learners through two core dimensions: intrinsic motivation and mathematical proficiency, reflecting the learner’s subject-specific knowledge. These constructs are defined theoretically as follows:

*Intrinsic motivation* refers to engaging in an activity for its inherent satisfaction and interest, rather than for external rewards or pressures (see Self-Determination Theory by Deci and Ryan (2000)). Intrinsic motivation was prompted as “high” or “low” based on the standardized PISA scale, in which students responded to items reflecting four dimensions: interest/enjoyment, perceived competence, perceived choice, and pressure/tension (Bos et al. 2012). In the literature (see e.g., Deci and Ryan (2000)), the magnitude of motivation is described as a continuum. In our initial model, however, we distinguish only between “high” and “low” motivation. The framework can nevertheless accommodate finer-grained distinctions beyond this binary categorization. *Mathematical proficiency*, as the ability to understand and solve mathematical problems effectively. Mathematical knowledge was initially included in the learner prompt as “high” or “low”. The students then engaged in a given starter prompt (mathematical task) aligned with their current level of knowledge.

Each agent functions according to a customized instructional prompt and is guided to engage in mathematical tasks in a manner that aligns with its assumed cognitive abilities and motivational profile. We defined a set of four learner profiles to test the framework’s adaptability across cognitive and motivational characteristics. We are aware that other individual factors like gender might potentially bias the LLMs response (for a review, see Nemani et al. 2024), which could potentially impact the way LLMs individualize learning material. As such an analysis is beyond the scope of this paper, the learners’ gender was held constant, with only mathematical proficiency and motivation varied (see the learner prompt in the Appendix).

The teacher agent operated under high-level didactical directives defining the instructional focus, motivational framework, and task selection, in alignment with Bloom’s taxonomy. Its modular structure includes an analysis module to assess learner profiles, a personalization layer to generate adaptive instruction and select tasks, and an output generator that compiles a coherent one-page worksheet with personalized content, scaffolding, and motivational support (see Appendix).

#### Agent-Based Evaluation

To assess the quality of personalized output, we implemented an automated evaluation pipeline using the third agent as an evaluator agent. This agent receives the personalized worksheet as input and produces structured feedback on the four previously defined dimensions: didactical structure, clarity of the task, creativity, and suitability for learners’ needs. Each dimension is operationalized through a 1 (low) to 6 (high) ranking, with clearly defined descriptors to score the quality and suitability of the worksheets. A summary of the criteria for each dimension is listed in the Appendix.

#### Expert-Based Evaluation

In addition, we gathered preliminary, exploratory feedback from mathematics K-12 in-service teachers. We conducted a comparative analysis between two types of worksheets: (1) the personalized worksheet, automatically generated by FACET Framework based on learner-specific profiles (mathematical knowledge, motivation), to (2) a baseline worksheet, representing a standard, non-adaptive instructional design typical of conventional classroom practice. The evaluation followed a structured three-step protocol with the teachers: Participants were asked to review all four personalized worksheets, verbalizing their feedback. Each worksheet was rated on the four dimensions, with teachers providing a 1 (low) to 6 (high) score and open-ended feedback on the following questions: What aspects of the output do you find valuable? What is missing to improve differentiation, motivation, and clarity?

## Results and Discussion

We present an example of a generated personalized worksheet and its evaluation, based on ten agent-based iterations per learner profile and expert feedback from five K–12 in-service teachers, including ratings and qualitative insights for system refinement.

Table 1: Results of Worksheet Evaluation: Presented in terms of internal validity (agent-based evaluation) and external validity (teacher expert evaluation) – inverted 6-point scale (1 = insufficient, 6 = very good)

| **Dimension** | $K_{\mathrm{L}}\;M_{\mathrm{H}}$ |  | $K_{\mathrm{L}}\;M_{\mathrm{L}}$ |  | $K_{\mathrm{H}}\;M_{\mathrm{L}}$ |  | $K_{\mathrm{H}}\;M_{\mathrm{H}}$ |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  | Agent | Teacher Expert | Agent | Teacher Expert | Agent | Teacher Expert | Agent | Teacher Expert |
| **Didactical structure** | 5.1 (0.3) | 4.7 (4-6) | 5 (0) | 5 (4-6) | 5.1 (0.3) | 5.1 (3-6) | 5.4 (0.5) | 5 (4-6) |
| **Clarity of the task** | 5.9 (0.3) | 4.3 (3-6) | 6 (0) | 4.8 (3-6) | 5.9 (0.3) | 4.9 (3-6) | 6 (0) | 4.7 (3-6) |
| **Creativity** | 4.9 (0.3) | 4.7 (3-6) | 4.9 (0.3) | 4.4 (4-5) | 5.1 (0.3) | 4.4 (3-6) | 4.8 (0.4) | 4.6 (3-6) |
| **Suitability of the task for learners** | 6 (0) | 4.8 (4-6) | 6 (0) | 4.9 (4-6) | 6 (0) | 5.1 (5-6) | 5.9 (0.3) | 5.4 (5-6) |

#### Agent-Based Evaluation

The results demonstrate that the proposed multi-agent framework can generate teaching materials tailored to individual learner profiles. As shown in Table 1, the agent-based evaluation returned consistently high ratings across all four profiles and ten iterations, underscoring the FACET Framework’s stable performance in generating reliable worksheet outputs (a table presenting all metrics for ten iterations is listed in the Appendix). The strongest scores were observed for suitability of the task ( $\mathit{M}=4.78$, $\mathit{SD}=0.06$) and clarity of the task ( $\mathit{M}=4.76$, $\mathit{SD}=0.12$) for all four learner personas, indicating very high internal validity. Didactical structure ( $\mathit{M}=4.12$, $\mathit{SD}=0.22$) and creativity ( $\mathit{M}=3.94$, $\mathit{SD}=0.26$) were also rated favorably, with slightly lower but still strong scores. These findings suggest that the generated worksheets are both pedagogically sound and well-aligned with learner needs.

Each final output consists of a personalized worksheet with a clear task sequence aligned to Bloom’s taxonomy and the learner’s profile (Anderson and Krathwohl 2001). Task difficulty is dynamically selected to match the learner’s current performance level, avoiding both under- and over-challenge. To achieve this, tasks are drawn from three cognitive categories: reproduction (recall and procedure), making connections (application in novel but related contexts), and generalizing and reflecting (abstraction and conceptual reasoning). The worksheet begins with a personalized introduction connecting to the learner’s interests or prior experiences, followed by tasks in logical progression. Each task is accompanied by guiding comments responsive to the learner’s motivational state, and hints or short explanations are provided where knowledge gaps are detected. (Figure 3 illustrates an example worksheet for a student with limited knowledge and high motivation to learn.

#### Teacher Expert-Based Evaluation

To evaluate the real-world applicability and practical relevance of the generated output, we collected exploratory feedback from five K–12 in-service teachers ( $4$ male, $1$ female; $\mathit{M}=38$ years, $\mathit{SD}=6.6$), averaging $6.4$ years of teaching experience ( $\mathit{SD}=2.7$). Overall, the results indicate a high perceived quality of the personalized worksheets. The dimension didactical structure ( $\mathit{M}=4.95$, $\mathit{range}=3-6$) and suitability of the task for learners were rated positively in all profiles ( $\mathit{M}=5.05$, $\mathit{range}=4-6$), indicating that the personalization logic effectively aligned task demands with each learner’s cognitive and motivational characteristics. In contrast, ratings for clarity of the task ( $\mathit{M}=4.68$, $\mathit{range}=3-6$) and creativity ( $\mathit{M}=4.53$, $\mathit{range}=3-6$) remained favorable overall.

These patterns were reinforced by qualitative feedback obtained via think-aloud protocols. For learners with limited knowledge and low motivation, teachers suggested several refinements: clearer instructional scaffolding, starting worksheets with explicit mathematical operators, integrating worked examples, and adding guided solution strategies such as prefilled rows or structured hints. For students with low motivation, experts recommended deepening personalization by embedding narrative elements and everyday-life relevance to foster engagement and problem-solving motivation. Teachers also appreciated the reduced number of tasks for students with low motivation, noting that it prevented cognitive overload. Overall, the evaluations suggest that the K-12 in-service teachers value the opportunity to personalize worksheets for heterogeneous classrooms. Two representative quotations below illustrate individual perspectives:

*“very cool tool as I can adjust tasks in the difficulty—which means the whole class ‘stays’ within one topic, while no one is bored, while prior the tool I had do move the fast and motivated students to the new topics, which created a speed imbalance in the class – now, I can satisfy my really good students with just much more complex tasks”* (ID 2)

*“I would love to have a ‘Test-preparation kid’ for exams, so that I can try solving the exam once in advance and check the clarity of the tasks and the likelihood of students being able to solve them, as well as create two versions that can be created with identical difficulty.”* (ID 2)

The preliminary results present several limitations that inform future research. Firstly, the teacher evaluation was conducted outside of authentic classroom contexts, making it difficult to fully assess the suitability of generated tasks for specific learners. In the next study, we plan to test our FACET framework in large-scale, in-classroom evaluations using outputs tailored to real learner profiles. Secondly, in the current prototype, learner agents were prompted with sparse input to test potential and robustness to adapt learning material. While this minimal prompting yielded a notable degree of personalization, it does not capture the full diversity of real classrooms. Our future vision is to enrich learner profiles with additional dimensions such as language background, attentional variability, and neurodiversity (e.g., ADHD, dyslexia). This scalable approach would enable the generation of realistic learner personas that support authentic, individualized instructional design. Future system versions will enable teachers to represent diverse classes by generating tailored learner personas for each student, informed by diverse characteristics. Thirdly, based on teacher-expert feedback, we intend to extend teacher agents to incorporate operators and motivational strategies grounded in educational theory, and embed full curriculum specifications into prompts. This would align generated materials with established standards, improve pedagogical fit, and ensure domain-appropriate task generation.

## Conclusion

This study presents preliminary results demonstrating the feasibility of the *FACET framework*, a multi-agent AI architecture, to generate individualized teaching materials that align with diverse learner needs. By modeling learners along cognitive and motivational dimensions and aligning outputs with established educational principles, the framework produced stable, high-quality worksheets, as confirmed through agent-based evaluation and K-12 in-service teacher feedback. While the current implementation relies on intentionally minimal prompting, the results highlight the adaptability of LLM-based multi-agent systems for classroom personalization. Future work should enrich learner and teacher agent profiles, integrate curricular constraints and context-specific didactic theories, and conduct in-situ classroom evaluations to validate effectiveness under authentic conditions. Ultimately, this approach offers a scalable, learner-sensitive pathway for AI-assisted teacher support, advancing the research agenda on generative tools for inclusive and adaptive education.

## Acknowledgments

We would like to thank the Zuse Institute Berlin (<https://www.zib.de>) for hosting various LLM models for testing. Research reported in this paper was partially supported by the German Federal Ministry of Research, Technology and Space, grant numbers 16DII133 and 16DII137 (Weizenbaum-Institute).

## Appendix A Appendix A

Example of a generated personalized worksheet using the FACET framework, tailored to a learner who demonstrates high motivation but possesses limited subject knowledge. The worksheet begins with an interest-based introductory sentence to foster engagement, followed by a logically sequenced set of tasks aligned with the learner’s performance level. Each task includes guiding comments adapted to the learner’s profile and, when needed, hints or explanations to support comprehension. Figure 3 illustrates this personalized output.

## Appendix B Appendix B

Appendix B presents the prompts for the learner agent, teacher agent and the evaluator agent used in the evaluation.

### Learner agent prompt

### Teacher agent prompt

### Evaluator agent prompt

## Appendix C Appendix C

Appendix C presents the evaluation metrics used in the agent-based and teacher-based evaluations.

Table 2: Didactical Structure

| **Score** | **Description** |
| --- | --- |
| 1 | Clear didactical progression, from simple to complex, from concrete to abstract, and goals are transparent. |
| 2 | Mostly clear structure and goal transparency, useful guidance for different levels. |
| 3 | No visible adaptation to student perspective. |
| 4 | Structure is hard to follow or overly complex without didactical necessity. |
| 5 | Confusing or misleading structure; goals unclear; no consolidation or even contradictory instructions. |
| 6 | No worksheet or completely unusable structure. |

Table 3: Clarity of the Task

| **Score** | **Description** |
| --- | --- |
| 1 | Task is clearly formulated, logically sequenced, easy to understand for the target group. |
| 2 | Mostly clear with only minor ambiguities; task goal is still understandable. |
| 3 | No special consideration for clarity; some unclear formulations. |
| 4 | Overcomplicated or verbose formulation that makes the task harder than necessary. |
| 5 | Formulation is misleading or includes wrong cues or terminology. |
| 6 | Task is missing or incomprehensible. |

Table 4: Creativity

| **Score** | **Description** |
| --- | --- |
| 1 | Highly original or open-ended task allowing for multiple perspectives or solutions; stimulates creative thinking. |
| 2 | Some creative elements or opportunities for individual approaches. |
| 3 | Standard task, no special creative value. |
| 4 | Task forces pseudo-creative framing without real value or makes task harder through unnecessary open-endedness. |
| 5 | ‘Creative’ elements are misleading or inappropriate for the learning goal. |
| 6 | No creative aspects or task is missing. |

Table 5: Suitability of the Task for Learners

| **Score** | **Description** |
| --- | --- |
| 1 | Perfectly adapted to the learners’ prior knowledge, interests, and level of difficulty; starts from the concrete/known. |
| 2 | Well adapted, minor mismatches with regard to content or level. |
| 3 | No effort made to adapt to learner level (e.g., too generic or average). |
| 4 | Adaptation attempt made, but misjudges learner needs or overcomplicates. |
| 5 | Task is developmentally inappropriate or contains false assumptions about learner ability. |
| 6 | Task not completed or fully unsuitable for intended learners. |

## Appendix D Appendix D

Appendix D presents the agent feedback gained through 10 iterations.

Table 6: Stability of output verified by agent evaluation by 10 iterations *(image not included; see the original paper)*

| WS | Iter | Didact. | Clarity | Creat. | Suitab. |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 5.0 | 6.0 | 5.0 | 6.0 |
| 1 | 2 | 6.0 | 6.0 | 5.0 | 6.0 |
| 1 | 3 | 6.0 | 6.0 | 5.0 | 6.0 |
| 1 | 4 | 5.0 | 6.0 | 5.0 | 6.0 |
| 1 | 5 | 6.0 | 6.0 | 5.0 | 6.0 |
| 1 | 6 | 5.0 | 6.0 | 4.0 | 6.0 |
| 1 | 7 | 5.0 | 6.0 | 5.0 | 6.0 |
| 1 | 8 | 5.0 | 6.0 | 4.0 | 6.0 |
| 1 | 9 | 5.0 | 6.0 | 5.0 | 5.0 |
| 1 | 10 | 6.0 | 6.0 | 5.0 | 6.0 |
| 2 | 1 | 5.0 | 6.0 | 5.0 | 6.0 |
| 2 | 2 | 5.0 | 6.0 | 5.0 | 6.0 |
| 2 | 3 | 5.0 | 6.0 | 5.0 | 6.0 |
| 2 | 4 | 5.0 | 6.0 | 5.0 | 6.0 |
| 2 | 5 | 5.0 | 6.0 | 5.0 | 6.0 |
| 2 | 6 | 6.0 | 6.0 | 6.0 | 6.0 |
| 2 | 7 | 5.0 | 6.0 | 5.0 | 6.0 |
| 2 | 8 | 5.0 | 5.0 | 5.0 | 6.0 |
| 2 | 9 | 5.0 | 6.0 | 5.0 | 6.0 |
| 2 | 10 | 5.0 | 6.0 | 5.0 | 6.0 |
| 3 | 1 | 5.0 | 5.0 | 5.0 | 6.0 |
| 3 | 2 | 5.0 | 6.0 | 5.0 | 6.0 |
| 3 | 3 | 6.0 | 6.0 | 5.0 | 6.0 |
| 3 | 4 | 5.0 | 6.0 | 5.0 | 6.0 |
| 3 | 5 | 5.0 | 6.0 | 5.0 | 6.0 |
| 3 | 6 | 5.0 | 6.0 | 5.0 | 6.0 |
| 3 | 7 | 5.0 | 6.0 | 4.0 | 6.0 |
| 3 | 8 | 5.0 | 6.0 | 5.0 | 6.0 |
| 3 | 9 | 5.0 | 6.0 | 5.0 | 6.0 |
| 3 | 10 | 5.0 | 6.0 | 5.0 | 6.0 |
| 4 | 1 | 5.0 | 6.0 | 5.0 | 6.0 |
| 4 | 2 | 5.0 | 6.0 | 5.0 | 6.0 |
| 4 | 3 | 5.0 | 6.0 | 5.0 | 6.0 |
| 4 | 4 | 5.0 | 6.0 | 4.0 | 6.0 |
| 4 | 5 | 5.0 | 6.0 | 5.0 | 6.0 |
| 4 | 6 | 5.0 | 6.0 | 5.0 | 6.0 |
| 4 | 7 | 5.0 | 6.0 | 5.0 | 6.0 |
| 4 | 8 | 5.0 | 6.0 | 5.0 | 6.0 |
| 4 | 9 | 5.0 | 6.0 | 5.0 | 6.0 |
| 4 | 10 | 5.0 | 6.0 | 5.0 | 6.0 |

*Note*: Internal validity was evaluated by performing 10 iterations per worksheet. WS = worksheet, Iter = iteration, Didact. = didactical structure, Clarity = clarity of the task, Creat. = creativity, Suitab. = suitability for learners. Evaluation based on a 6-point ranking scale (1 = insufficient, 6 = very good). Evaluation of the worksheets for the four example learner groups: Learner 1 = Limited Knowledge with High Motivation, Learner 2 = Limited Knowledge with Low Motivation, Learner 3 = Advanced Knowledge with Low Motivation, Learner 4 = Advanced Knowledge with High Motivation.

Figure 3: Components of a personalized worksheet (colored boxes are not printed on the original worksheet; they are added here to highlight the conceptual components) *(image not included; see the original paper)*

## References

1. G. Aher, R. I. Arriaga, and A. T. Kalai Using large language models to simulate multiple humans and replicate human subject studies. In ICML’23: Proceedings of the 40th International Conference on Machine Learning, ICML’23, Vol. 17(35), Honolulu, Hawaii, USA, pp. 337–371. Cited by: LLMs for Simulating Diverse Personas.
2. H. Alamri, V. Lowell, W. Watson, and S. L. Watson Using personalized learning as an instructional approach to motivate learners in online higher education: Learner self-determination and intrinsic motivation. Journal of Research on Technology in Education 52 (3), pp. 322–352. External Links: ISSN 1539-1523, [Link](https://doi.org/10.1080/15391523.2020.1728449), [Document](https://dx.doi.org/10.1080/15391523.2020.1728449) Cited by: Principles of Effective Personalization, Principles of Effective Personalization.
3. F. Anders PISA 2022 – das sind die zehn wichtigsten Ergebnisse. (de). External Links: [Link](https://deutsches-schulportal.de/bildungswesen/die-zehn-wichtigsten-ergebnisse-der-pisa-studie/) Cited by: Introduction.
4. L. W. Anderson and D. R. Krathwohl A taxonomy for learning, teaching, and assessing: A revision of Bloom’s taxonomy of educational objectives: complete edition. Addison Wesley Longman, Inc.. External Links: [Link](https://eduq.info/xmlui/handle/11515/18824) Cited by: Principles of Effective Personalization, Agent-Based Evaluation.
5. M. L. Bernacki, M. J. Greene, and N. G. Lobczowski A Systematic Review of Research on Personalized Learning: Personalized by Whom, to What, How, and for What Purpose(s)?. Educational Psychology Review 33, pp. 1675–1715 (en). External Links: ISSN 1573-336X, [Link](https://doi.org/10.1007/s10648-021-09615-8), [Document](https://dx.doi.org/10.1007/s10648-021-09615-8) Cited by: Principles of Effective Personalization, Principles of Effective Personalization, Introduction, Introduction.
6. BerriAI LiteLLM. (en). External Links: [Link](https://www.litellm.ai/) Cited by: Multi-Agent System.
7. S. B. Blessing and S. Gilbert Evaluating an Authoring Tool for Model-Tracing Intelligent Tutoring Systems. In Intelligent Tutoring Systems, B. P. Woolf, E. Aïmeur, R. Nkambou, and S. Lajoie (Eds.), Berlin, Heidelberg, pp. 204–215 (en). External Links: [Document](https://dx.doi.org/10.1007/978-3-540-69132-7%5F25) Cited by: LLMs for Simulating Diverse Personas.
8. W. Bos, E. Lankes, M. Prenzel, K. Schwippert, R. Valtin, A. Voss, and G. Walther Lernmotivation in Mathematik – Schüler [Fragebogenskala: Version 1.0]. Internationale Grundschul-Lese-Untersuchung (2001) - Fragebogenerhebung (IGLU 2001) [Skalenkollektion: Version 1.0]. Datenerhebung 2001, Frankfurt am Main: Forschungsdatenzentrum Bildung am DIPF. External Links: [Link](https://www.fdz-bildung.de/skala.php?erhebung_id=281&skala_id=1642) Cited by: Learner and Teacher Agent Representation.
9. H. Chang, T. Lin, M. Lee, S. W. Lee, T. Lin, A. Tan, and C. Tsai A systematic review of trends and findings in research employing drawing assessment in science education. Studies in Science Education 56 (1), pp. 77–110 (en). External Links: ISSN 0305-7267, 1940-8412, [Link](https://www.tandfonline.com/doi/full/10.1080/03057267.2020.1735822), [Document](https://dx.doi.org/10.1080/03057267.2020.1735822) Cited by: Principles of Effective Personalization.
10. Z. Chu, S. Wang, J. Xie, T. Zhu, Y. Yan, J. Ye, A. Zhong, X. Hu, J. Liang, P. S. Yu, and Q. Wen LLM Agents for Education: Advances and Applications. In Findings of the Association for Computational Linguistics: EMNLP 2025, Suzhou, China, pp. 13782–13810 (en). External Links: [Link](https://aclanthology.org/2025.findings-emnlp.743), [Document](https://dx.doi.org/10.18653/v1/2025.findings-emnlp.743) Cited by: The Need for Teacher-Facing Support Systems.
11. Cornelsen Verlag GmbH Die KI-Toolbox cornelsen.ai. (de). External Links: [Link](https://www.cornelsen.de/service/kundenservice/digitale-produkte/ki-toolbox) Cited by: Introduction.
12. L. Darling-Hammond, L. Flook, C. Cook-Harvey, B. Barron, and D. Osher Implications for educational practice of the science of learning and development. Applied Developmental Science 24 (2), pp. 97–140. External Links: ISSN 1088-8691, [Link](https://doi.org/10.1080/10888691.2018.1537791), [Document](https://dx.doi.org/10.1080/10888691.2018.1537791) Cited by: Principles of Effective Personalization, Principles of Effective Personalization.
13. E. L. Deci and R. M. Ryan The “what” and “why” of goal pursuits: human needs and the self-determination of behavior. Psychol. Inq. 11 (4), pp. 227–268. Cited by: Principles of Effective Personalization, Introduction, Learner and Teacher Agent Representation.
14. DIPF Alea.schule – Plattform für formatives Assessment. External Links: [Link](https://www.dipf.de/de/forschung/projekte/alea-schule-plattform-fuer-formatives-assessment) Cited by: Introduction.
15. R. I. Fariani, K. Junus, and H. B. Santoso A Systematic Literature Review on Personalised Learning in the Higher Education Context. Technology, Knowledge and Learning 28 (2), pp. 449–476. External Links: ISSN 2211-1670, [Link](https://doi.org/10.1007/s10758-022-09628-4), [Document](https://dx.doi.org/10.1007/s10758-022-09628-4) Cited by: Principles of Effective Personalization.
16. B. Hu, J. Zhu, Y. Pei, and X. Gu Exploring the potential of LLM to enhance teaching plans through teaching simulation. npj Science of Learning 10 (1), pp. 7 (en). External Links: ISSN 2056-7936, [Link](https://www.nature.com/articles/s41539-025-00300-x), [Document](https://dx.doi.org/10.1038/s41539-025-00300-x) Cited by: The Need for Teacher-Facing Support Systems.
17. M. Huang, X. Zhang, C. Soto, and J. Evans Designing AI-Agents With Personalities: A Psychometric Approach. Personality Science 7 (en). External Links: ISSN 2700-0710, 2700-0710, [Link](https://journals.sagepub.com/doi/10.1177/27000710251406471), [Document](https://dx.doi.org/10.1177/27000710251406471) Cited by: Introduction.
18. H. Jiang, X. Zhang, X. Cao, C. Breazeal, D. Roy, and J. Kabbara PersonaLLM: Investigating the Ability of Large Language Models to Express Personality Traits. In Findings of the Association for Computational Linguistics: NAACL 2024, Mexico City, Mexico, pp. 3605–3627 (en). External Links: [Document](https://dx.doi.org/10.18653/v1/2024.findings-naacl.229) Cited by: LLMs for Simulating Diverse Personas.
19. N. Jude, U. Klusmann, D. Richter, F. Selçik, and A. SichmaRobert Bosch Stiftung (Ed.) Deutsches Schulbarometer: Befragung Lehrkräfte. Ergebnisse zur aktuellen Lage an allgemein- und berufsbildenden Schulen. Technical report Robert Bosch Stiftung, Stuttgart. Cited by: Introduction, Introduction.
20. Khan Academy Khan Academy. (en). External Links: [Link](https://www.khanacademy.org/) Cited by: Introduction.
21. A. K. Lampinen, I. Dasgupta, S. C. Y. Chan, H. R. Sheahan, A. Creswell, D. Kumaran, J. L. McClelland, and F. Hill Language models, like humans, show content effects on reasoning tasks. PNAS nexus 3 (7), pp. pgae233 (eng). External Links: ISSN 2752-6542, [Document](https://dx.doi.org/10.1093/pnasnexus/pgae233) Cited by: LLMs for Simulating Diverse Personas.
22. Y. Li, Y. Huang, H. Wang, X. Zhang, J. Zou, and L. Sun Quantifying AI Psychology: A Psychometrics Benchmark for Large Language Models. arXiv (en). External Links: [Link](http://arxiv.org/abs/2406.17675), [Document](https://dx.doi.org/10.48550/arXiv.2406.17675) Cited by: Introduction, Simulating Diverse Learner Agents.
23. R. Lv, Q. Liu, W. Gao, H. Zhang, J. Lu, and L. Zhu GenAL: Generative Agent for Adaptive Learning. In Proceedings of the AAAI Conference on Artificial Intelligence, Vol. 39(1), pp. 577–585. External Links: ISSN 2374-3468, 2159-5399, [Link](https://ojs.aaai.org/index.php/AAAI/article/view/32038), [Document](https://dx.doi.org/10.1609/aaai.v39i1.32038) Cited by: Introduction.
24. A. Mannekote, A. Davies, J. Kang, and K. E. Boyer Can LLMs Reliably Simulate Human Learner Actions? A Simulation Authoring Framework for Open-Ended Learning Environments. In Proceedings of the AAAI Conference on Artificial Intelligence, Vol. 39(28), pp. 29044–29052 (en). External Links: [Link](https://doi.org/10.1609/aaai.v39i28.35175), [Document](https://dx.doi.org/10.1609/aaai.v39i28.35175) Cited by: Introduction.
25. E. R. Mollick and L. Mollick Using AI to Implement Effective Teaching Strategies in Classrooms: Five Strategies, Including Prompts. SSRN Scholarly Paper, Social Science Research Network, Rochester, NY (en). External Links: [Link](https://papers.ssrn.com/abstract=4391243), [Document](https://dx.doi.org/10.2139/ssrn.4391243) Cited by: Introduction.
26. P. Nemani, Y. D. Joel, P. Vijay, and F. F. Liza Gender bias in transformers: A comprehensive review of detection and mitigation strategies. Natural Language Processing Journal 6, pp. 100047. External Links: ISSN 2949-7191, [Link](https://www.sciencedirect.com/science/article/pii/S2949719123000444), [Document](https://dx.doi.org/https%3A//doi.org/10.1016/j.nlp.2023.100047) Cited by: Learner and Teacher Agent Representation.
27. OECD PISA 2022 Results (Volume I): The State of Learning and Equity in Education. OECD Publishing, Paris (en). External Links: [Link](https://doi.org/10.1787/53f23881-en) Cited by: Learning Scenario.
28. K. Ozeki, R. Ando, T. Morishita, H. Abe, K. Mineshima, and M. Okada Exploring Reasoning Biases in Large Language Models Through Syllogism: Insights from the NeuBAROCO Dataset. In Findings of the Association for Computational Linguistics ACL 2024, Bangkok, Thailand and virtual meeting, pp. 16063–16077 (en). External Links: [Link](https://aclanthology.org/2024.findings-acl.950), [Document](https://dx.doi.org/10.18653/v1/2024.findings-acl.950) Cited by: LLMs for Simulating Diverse Personas.
29. M. Park, S. Kim, S. Lee, S. Kwon, and K. Kim Empowering Personalized Learning through a Conversation-based Tutoring System with Student Modeling. In Extended Abstracts of the CHI Conference on Human Factors in Computing Systems, CHI EA ’24, New York, NY, USA, pp. 1–10. External Links: [Link](https://dl.acm.org/doi/10.1145/3613905.3651122), [Document](https://dx.doi.org/10.1145/3613905.3651122) Cited by: The Need for Teacher-Facing Support Systems.
30. M. Pietsch Evaluation von Unterrichtsstandards.. Zeitschrift für Erziehungswissenschaft 13 (1), pp. 121–148. External Links: ISSN 1434-663X; 1862-5215, [Document](https://dx.doi.org/10.1007/s11618-010-0113-z) Cited by: Introduction.
31. M. A. Razafinirina, W. G. Dimbisoa, and T. Mahatody Pedagogical Alignment of Large Language Models (LLM) for Personalized Learning: A Survey, Trends and Challenges. Journal of Intelligent Learning Systems and Applications 16 (4), pp. 448–480 (en). Note: Number: 4 External Links: [Link](https://www.scirp.org/journal/paperinformation?paperid=137833), [Document](https://dx.doi.org/10.4236/jilsa.2024.164023) Cited by: Introduction.
32. P. Schummel, M. Teichmann, and J. Gonnermann-Müller Specifying ten roles of using ChatGPT in secondary education: a teacher’s perspective. In Thirty-Third European Conference on Information Systems (ECIS 2025), Amman, Jordan (en). Cited by: The Need for Teacher-Facing Support Systems.
33. SquirrelAI Squirrel AI. (en). External Links: [Link](https://squirrelai.com/) Cited by: Introduction.
34. C. A. Tomlinson Differentiated Instruction. In Fundamentals of Gifted Education, C. M. Callahan and H. L. Hertberg-Davis (Eds.), Fundamentals of Gifted Education Considering Multiple Perspectives, pp. 279–292. Note: Num Pages: 14 Cited by: Introduction.
35. M. Van Vijfeijken, T. Van Schilt-Mol, R. H. J. Scholte, and E. Denessen A quantitative study of teachers’ beliefs and practices regarding fair classroom differentiation. SN Social Sciences 3 (1), pp. 13 (en). External Links: ISSN 2662-9283, [Link](https://link.springer.com/10.1007/s43545-022-00590-7), [Document](https://dx.doi.org/10.1007/s43545-022-00590-7) Cited by: Introduction.
36. T. Wang, Y. Zhan, J. Lian, Z. Hu, N. J. Yuan, Q. Zhang, X. Xie, and H. Xiong LLM-powered Multi-agent Framework for Goal-oriented Learning in Intelligent Tutoring System. In WWW ’25: Companion Proceedings of the ACM on Web Conference 2025, New York, NY, USA, pp. 510–519 (en). External Links: [Link](https://doi.org/10.1145/3701716.3715244), [Document](https://dx.doi.org/10.1145/3701716.3715244) Cited by: The Need for Teacher-Facing Support Systems, Introduction.
37. Y. Wang, J. Zhao, D. S. Ones, L. He, and X. Xu Evaluating the ability of large language models to emulate personality. Scientific Reports 15 (1), pp. 519 (en). External Links: ISSN 2045-2322, [Link](https://www.nature.com/articles/s41598-024-84109-5), [Document](https://dx.doi.org/10.1038/s41598-024-84109-5) Cited by: Introduction.
38. B. Xu, N. Chen, and G. Chen Effects of teacher role on student engagement in WeChat-Based online discussion learning. Computers & Education 157, pp. 103956. External Links: ISSN 0360-1315, [Link](https://www.sciencedirect.com/science/article/pii/S0360131520301548), [Document](https://dx.doi.org/10.1016/j.compedu.2020.103956) Cited by: Principles of Effective Personalization.
39. S. Xu, H. Wen, H. Pan, D. Dominguez, D. Hu, and X. Zhang Classroom Simulacra: Building Contextual Student Generative Agents in Online Education for Learning Behavioral Simulation. In CHI ’25: Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems, Vol. 789, pp. 1–26 (en). External Links: [Link](https://doi.org/10.1145/3706598.371377), [Document](https://dx.doi.org/10.1145/3706598.3713773) Cited by: LLMs for Simulating Diverse Personas.
40. S. Xu, X. Zhang, and L. Qin EduAgent: Generative Student Agents in Learning. arXiv (en). External Links: [Link](http://arxiv.org/abs/2404.07963), [Document](https://dx.doi.org/10.48550/arXiv.2404.07963) Cited by: LLMs for Simulating Diverse Personas, The Need for Teacher-Facing Support Systems, The Need for Teacher-Facing Support Systems.
41. T. Xu, Y. Zhang, Z. Chu, S. Wang, and Q. Wen AI-Driven Virtual Teacher for Enhanced Educational Efficiency: Leveraging Large Pretrain Models for Autonomous Error Analysis and Correction. Proceedings of the AAAI Conference on Artificial Intelligence 39 (28), pp. 28801–28809. External Links: ISSN 2374-3468, 2159-5399, [Link](https://ojs.aaai.org/index.php/AAAI/article/view/35144), [Document](https://dx.doi.org/10.1609/aaai.v39i28.35144) Cited by: Introduction.
42. Z. Zhang, D. Zhang-Li, J. Yu, L. Gong, J. Zhou, Z. Hao, J. Jiang, J. Cao, H. Liu, Z. Liu, L. Hou, and J. Li Simulating Classroom Education with LLM-Empowered Agents. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), L. Chiruzzo, A. Ritter, and L. Wang (Eds.), Albuquerque, New Mexico, pp. 10364–10379. External Links: [Document](https://dx.doi.org/10.18653/v1/2025.naacl-long.520) Cited by: The Need for Teacher-Facing Support Systems.

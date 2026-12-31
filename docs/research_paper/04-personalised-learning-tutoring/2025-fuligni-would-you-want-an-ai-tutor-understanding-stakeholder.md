---
title: "\"Would You Want an AI Tutor?\" Understanding Stakeholder Perceptions of LLM-based Systems in the Classroom"
authors: ["Caterina Fuligni", "Daniel Dominguez Figaredo", "Armanda Lewis", "Julia Stoyanovich"]
year: 2025
venue: "arXiv preprint (check for a later peer-reviewed version)"
doi: ""
url: "https://arxiv.org/abs/2503.02885"
licence: "CC BY-SA 4.0"
content: full-text
scope: international
theme: 04-personalised-learning-tutoring
source: "arXiv (HTML version)"
retrieved: 2026-12-31
---

# "Would You Want an AI Tutor?" Understanding Stakeholder Perceptions of LLM-based Systems in the Classroom

**Authors:** Caterina Fuligni, Daniel Dominguez Figaredo, Armanda Lewis, Julia Stoyanovich  
**Year:** 2025  
**Published in:** arXiv preprint (check for a later peer-reviewed version)  
**Link:** <https://arxiv.org/abs/2503.02885>  
**Licence:** CC BY-SA 4.0  
**Content:** Full text. Converted to markdown with images left out.

---

## Abstract

Large Language Models (LLMs) have gained traction in educational settings, often framed as virtual tutors or teaching assistants. Following early skepticism and bans, many schools and universities have begun integrating these systems into curricula. Yet decisions about whether and how to deploy LLM-based tools are frequently made without systematic engagement with the full range of stakeholders they affect. In this paper, we argue that understanding stakeholder perceptions of LLM-based systems in the classroom is not a matter of measuring approval or acceptance, but of identifying whose concerns are surfaced, in which contexts, and with what implications for responsible design and governance. We introduce Contextualized Perceptions for the Adoption of LLMs in Education (Co-PALE), a stakeholder-first framework that connects educational context, responsible AI principles, and categories of perception to support more deliberate decision-making about the adoption of LLM-based tools. We ground Co-PALE through a targeted analysis of prior work to diagnose recurring gaps in how stakeholder perceptions are studied, and through contextually distinct educational scenarios that illustrate how the same technology raises different concerns for different stakeholders. We further examine how university faculty and K--12 parents make sense of the framework through focus groups, using their reflections to surface tensions and uncertainties. Co-PALE supports more systematic reasoning about whether, where, and for whom LLM-based tools should be deployed in education.

<sup>1</sup>New York University, New York City, New York, USA

<sup>2</sup>Universidad Nacional de Educación a Distancia, Madrid, Spain

cf3181@nyu.edu, ddominguez@edu.uned.es, al861@nyu.edu, stoyanovich@nyu.edu

## 1 Introduction

Large language models (LLMs) have spread rapidly across many sectors, including education. Trained on large-scale text corpora, LLMs can generate fluent natural language and exhibit contextual sensitivity, making them appealing across a range of educational uses (Watson and Romic 2024).

LLM-powered tools present both opportunities and challenges for educational institutions, prompting schools and universities to take positions on their use (Woodruff et al. 2023). In the United States, school districts initially responded to the release of ChatGPT with bans that were later reversed (Rosenblatt 2023). Since then, LLM-based tools have increasingly been integrated into curricula. For example, in 2023 more than 40 districts and 28,000 students and teachers piloted Khanmigo, Khan Academy’s LLM-powered tutoring and teaching assistant system (Yamkovenko 2024). Higher education institutions have likewise adopted AI tools to support instructional design, personalized learning, and administrative decision-making (Khairullah et al. 2025; Ozfidan et al. 2024; Rahiman and Kodikal 2024). While some have embraced these technologies with enthusiasm, at times likening ChatGPT to the introduction of calculators or personal computers (Shoufan 2023), their adoption has also elicited concern and ambivalence, particularly among students and teachers (Engle 2023; Ravaglia 2024).

### 1.1 Motivating example

In early 2023, OpenAI released GPT-4. As a launch partner, Khan Academy gained early access to the model and soon introduced Khanmigo, a GPT-4-powered tutoring and teaching assistant, through a limited pilot. Newark Public Schools was among the first U.S. districts to test the tool in classrooms (Yamkovenko 2024).

Similar initiatives soon followed in New York City. The NYC Department of Education (DOE) partnered with Microsoft to pilot a custom AI-powered teaching assistant designed to answer students’ questions and provide real-time feedback, initially in high school computer science courses. The tool was later extended with Microsoft’s Math Solver and deployed in 15 public schools (Donaldson 2023). At the same time, teachers in Northern Brooklyn were trained to use YourWai, an AI teaching assistant developed by Learning Innovation Catalyst, which was later criticized for displaying fabricated reviews on its website (Bardolf and Edelman 2023). In 2024, NYC schools withdrew a $1.9 million proposal for an AI-based reading tutor, Amira, following intervention by the city Comptroller over unresolved concerns regarding student privacy and governance. The tool had reportedly been used by more than 46,000 students across 162 NYC public schools (Zimmerman 2024).

These deployments unfolded amid limited public discussion of whether, how, and for whom such tools should be used. In an article titled “Would You Want an A.I. Tutor?”, *The New York Times* invited students to comment on their experiences with Khanmigo (Engle 2023). Student responses revealed divergent perceptions. Some expressed concern about diminished human interaction, over-reliance on automated assistance, and uncertainty about accuracy, while others emphasized the system’s accessibility, breadth of knowledge, and potential for personalized support.

Recent institutional guidance illustrates the limits of current approaches. The NYC Department of Education’s March 2026 AI guidance adopts a categorical “traffic light” framework—green, yellow, and red use cases—that applies uniform rules across educational levels, disciplines, and stakeholder groups, without differentiating by who is affected or in what context (New York City Department of Education 2026). Stakeholder perceptions are not treated as structured inputs to policy design; critics have noted that the guidance makes “no attempt to address many of the most serious concerns that parents and educators have” (Parent Coalition for Student Privacy 2026). Even as institutional guidance evolves, it remains inattentive to the diversity of stakeholders, contexts, and perceptions at stake.

Related tensions have also emerged in higher education. As universities increasingly integrate generative AI into teaching practices, debates have intensified over transparency, academic integrity, and the boundaries of acceptable use. A May 2025 report describes a case in which a student at Northeastern University filed a formal complaint after discovering that course materials appeared to have been generated using ChatGPT, despite a syllabus prohibiting unauthorized AI use (Hill 2025). The student argued that she was paying for instruction from human educators rather than algorithmically generated content; the complaint was ultimately denied.

Together, these cases illustrate a recurring pattern: LLM-based tools are introduced across educational contexts through pilot programs, partnerships, and procurement decisions, while the perceptions and concerns of affected stakeholders—students, families, educators, and administrators—are surfaced only informally, if at all, and often after deployment.

The position we take in this paper is that *stakeholders*—individuals or groups directly or indirectly affected by the adoption of technology—should play an integral role in the design, development, implementation, and oversight of AI in socially salient contexts. Concerns about limited stakeholder involvement in educational AI decisions have been raised repeatedly (Zeide 2019): school procurement and implementation are rarely part of public discussion, leaving students, families, and educators with little visibility into decisions that shape educational outcomes. A growing body of work calls for stakeholder-first approaches to AI development and governance, alongside stronger roles for civil society in establishing accountability mechanisms (Fukuda-Parr and Gibbons 2021; Bell et al. 2023).

Figure 1: *Contextualized Perceptions for the Adoption of LLMs in Education* (*Co-PALE*) framework for assessing stakeholder perceptions of LLM-based systems. *Co-PALE* comprises four components: Stakeholders, Context, Goals, and Perceptions. Components should be considered sequentially, starting at the top and proceeding layer by layer. The Perceptions component can be used as a checklist to assess relevant perceptions, refine them, and add any that may be missing. *(image not included; see the original paper)*

### 1.2 Contributions

This paper makes the following contributions toward a stakeholder-first, context-sensitive understanding of perceptions of LLM-based systems in educational settings.

**: We introduce the *Contextualized Perceptions for the Adoption of LLMs in Education* (*Co-PALE*) framework** for reasoning systematically about stakeholder perceptions in relation to educational context and responsible AI goals. *Co-PALE* connects four elements: stakeholders, context, goals, and a structured taxonomy of perception categories. The framework contextualizes perceptions by making explicit how concerns and priorities depend on who is affected and in what educational setting. *Co-PALE* is summarized in Figure 1 and described in Section 3.

**: We demonstrate how *Co-PALE* can be applied across distinct educational settings through contextually grounded scenarios.** These applications show how the same class of LLM-based tools can raise different and sometimes competing concerns for stakeholders depending on educational level, discipline, and instructional function. By foregrounding these contrasts, the scenarios illustrate how *Co-PALE* can support more deliberate design, deployment, and governance decisions prior to and during adoption. Applications are presented in Section 4.

**: We examine how two stakeholder groups, university faculty and K–12 parents, engage with *Co-PALE* in practice through focus groups conducted across three international universities and the United States.** We conducted five in-person focus groups with faculty ( $N=27$) and three online focus groups with parents ( $N=24$). This empirical material is not intended as a comprehensive validation of the framework. Instead, it serves as a stress test that reveals how diverse stakeholders reason about perceptions under conditions of uncertainty, institutional constraint, and evolving norms around AI use in education. The focus group study and findings are reported in Section 5.

## 2 Related Work

### 2.1 Stakeholder perceptions of LLM-based tools in education

A growing body of work examines perceptions of LLM-based chatbots and tutors in educational settings using surveys, interviews, social media analysis, and related qualitative methods. Across studies, researchers document a mix of perceived opportunities and concerns, including effects on learning, productivity, academic integrity, and social interaction. At the same time, variation in stakeholder focus, educational context, and conceptualization of perceptions complicates synthesis and limits the applicability of these findings to concrete deployment decisions.

Early large-scale analyses illustrate this ambivalence. Leiter et al. (2024) analyzed over 300,000 tweets and more than 150 scientific papers published shortly after ChatGPT’s release, finding a roughly balanced framing of the technology as both an educational opportunity and a potential threat, particularly with respect to academic integrity. Similarly, Mogavi et al. (2024) examined early user discussions across multiple social media platforms, documenting widespread use across higher education, K–12, and practical skills training, alongside tensions between perceived benefits such as productivity and motivation and concerns about overreliance and shallow learning.

Figure 2: Breakdown of the analyzed articles ( $N=38$) by geography, educational contexts, and stakeholder groups. *(image not included; see the original paper)*

More focused empirical studies report similar patterns within narrower settings. Dube et al. (2024) examined university students’ perceptions of ChatGPT in academic activities, identifying both perceived learning benefits and concerns related to creativity, trust, privacy, and academic misconduct. Lo (2023) analyzed ChatGPT’s use across educational functions, finding variable performance across subjects and tasks and recurring concerns about accuracy, reliability, and plagiarism, even when the system was used for lesson preparation, assessment support, or tutoring. Work centered on K–12 education reflects similar ambivalence from the perspective of educators. Kashif et al. (2025) conducted a systematic review of teachers’ views on AI integration in K–12 settings, finding optimism about potential instructional benefits and caution regarding associated risks.

Taken together, this literature offers valuable insight into early perceptions of LLM-based tools in education, while also suggesting areas of tension and inconsistency. Across studies, attention is concentrated on a narrow set of stakeholders, most often university students; educational contexts are described at a high level; and perceptions are measured using diverse frameworks and terminologies.

To examine whether and how these patterns hold at scale, we conducted a *targeted diagnostic* review of this literature—not a systematic review—using Google Scholar. The review was scoped to surface recurring gaps in stakeholder representation, contextual specificity, and perception assessment that would directly inform our framework’s design, guided by two research questions: *Who are the key stakeholders and what are their perceptions as identified in the literature? How are these perceptions contextualized?* We included empirical studies that (i) report data on stakeholder perceptions of LLM-based tools in education, (ii) are situated in a formal educational context, (iii) are available as full-text, peer-reviewed publications, and (iv) are written in English. We excluded non-empirical work, position papers, and studies focused primarily on tool performance rather than stakeholder response. Applying these criteria, we selected 38 articles for analysis. We developed a codebook through iterative readings, combining deductive and inductive approaches to code perceptions by sentiment (positive, negative, neutral), frequency, and stakeholder group; full search and coding details are provided in the Appendix.

Figure 2 gives the breakdown of the analyzed articles by geographic distribution, educational contexts, and stakeholder groups. Most studies included participants from Asia, Europe, and North America, with some drawing from multiple continents; when participant location was unspecified, we used the authors’ institutional affiliation as a proxy. The most common educational context was STEM (50%), followed by English as a foreign language (EFL) and Humanities, while over a third of the studies did not specify a context. As shown in Figure 2 (right), students were the most studied group (82% of studies), followed by teachers (32%), while groups such as parents or administrators were absent. We identified positive, negative, and neutral perceptions across four categories: *Attributes*, *Impact on Processes or Outcomes*, *User Experience*, and *Ethical and Societal Implications* (see Figure 3 in the Appendix). Student perceptions were predominantly positive (56%), teacher perceptions were more often negative (52%), and both groups expressed ethical concerns.

Our diagnostic analysis identified **three systematic gaps**, each of which directly shaped a core dimension of our framework (Section 3). **First**, stakeholders other than students and teachers (e.g., parents, school staff) are not represented in the literature; this motivated our expanded stakeholder taxonomy, which explicitly includes indirect actors such as parents, school administrators, and ed-tech professionals. **Second**, educational contexts are narrow, with a strong focus on university-level STEM and limited attention to K–12, where students have less agency over technology use and thus require distinct consideration; this motivated our framework’s context dimension, which distinguishes educational level, discipline, and instructional function. **Third**, assessment of stakeholder perceptions lacks consistency, with studies employing varied theoretical frameworks, terminologies, and measurement scales; this motivated our structured perception taxonomy—Attributes, User Experience, Impact on Processes/Outcomes, and Ethical and Societal Implications—as a unifying classification intended to support comparability across settings.

### 2.2 Stakeholder-centered approaches to AI in education

Several studies have examined the role of stakeholders in the development and implementation of AI-powered tools in educational settings. Chaudhry et al. (2022) mapped transparency requirements for AI-based ed-tech tools by engaging educators, parents, ed-tech experts, and AI practitioners. They showed that transparency needs vary across stakeholder groups and evolve over time, and co-designed a Transparency Index, which they applied and iteratively refined in a real-world setting involving AI-powered educational tools developed for a training organization.

Luckin et al. (2022) proposed a seven-step AI readiness framework for the education and training sector. They argue that individuals and organizations achieve AI readiness by identifying organizational challenges best addressed by data and AI, the context for effective AI application, the goals of AI-based tools, and the stakeholders involved. The framework emphasizes participatory processes that support educators and institutions in engaging with AI technologies.

Garcia-Mendez et al. (2024) conducted a literature review of LLM-based solutions for generating and evaluating educational materials that involved students or teachers in their design or evaluation. They focused on promoting collaboration between researchers, developers, and end users, and found that LLM-based systems were most commonly used as virtual assistants for tasks such as question generation, answer grading, and code correction or explanation.

These studies illustrate a range of approaches to incorporating stakeholder considerations into the design and deployment of AI-based systems in education, differing in scope, stakeholder focus, and degree of contextualization. While they provide important foundations, none fully accounts for the diversity of educational contexts, instructional functions, and stakeholder perceptions associated with LLM-based tools—the gaps identified in Section 2.1 that our framework is designed to address.

## 3 Framework Design

### 3.1 Design rationale

A growing body of work at the intersection of responsible AI and education advocates for human-centered and stakeholder-aware approaches to the design and governance of AI systems. Table 1 summarizes several such frameworks that inform the design of *Co-PALE*, spanning user-centered explainable AI (Meske et al. 2022), ethical governance practices (Wang et al. 2020), and human-centered documentation methodologies (Richards et al. 2021).

Several frameworks explicitly adopt a stakeholder-first orientation. Bell et al. (2023) propose a stakeholder-first approach to address limitations of AI governance documents that specify high-level transparency requirements without operational guidance. Their framework begins by identifying relevant stakeholders and supports the design of transparent and compliant systems through iterative refinement. In the context of AI literacy, Domínguez Figaredo and Stoyanovich (2023) similarly argue that centering initiatives on intended stakeholders and tailoring content to their needs is essential for enabling critical engagement with algorithmic systems. Baber et al. (2025) emphasize collaboration among professionals, affected individuals, and policymakers to support ethical AI use, an approach that can be extended to education.

Table 1: Comparative analysis of stakeholder-centered frameworks for responsible AI (RAI)

| **Framework** | **Who** | **What** | **How** |
| --- | --- | --- | --- |
| Explainable AI framework for transparency and trust (Meske et al., 2020) | Developers, Decision-makers, Consumers, Regulators | Transparency, Trust, Accountability through explainability | User-centric explainable models, enabling scrutiny, stakeholder collaboration |
| A framework for RAI practices in companies (Wang et al., 2020) | Corporate stakeholders, Employees, End-users | Data governance, ethical design solutions, human-centered oversight, training and education | Stakeholder involvement, policy implementation, risk assessment and mitigation |
| Human-centered methodology for creating AI FactSheets (Richards et al., 2021) | AI developers, End-users, Auditors | Transparency, accountability, user understanding of AI systems | Iterative human-centered design, stakeholder feedback, structured documentation |
| A stakeholder-first approach framework for creating transparent ADS (Bell et al., 2023) | Technologists, Policymakers, Auditors, Regulators, Humans-in-the-loop, Affected individuals | RAI principles (e.g., trust, fairness, privacy), transparency goals, developers’ purposes | Methods for designing compliant systems, stakeholder consultation, iterative refinement |
| A stakeholder-first approach framework for designing AI literacy practices (Domínguez & Stoyanovich, 2023) | System owners, public entities, civil society. | Include the term/principles of “responsibility” throughout the content design cycle | Tailored learning resources: adapted to different levels of difficulty and learning situations; customized strategies by audience; contextual adaptation |
| RAI framework for innovation in medicine (Baber et al., 2025) | Healthcare professionals, Patients, Policy makers, Developers | Ethical AI use, fairness, accountability, risk minimization | Collaboration, ethical guidelines, continuous monitoring |

While these approaches provide important foundations, they do not fully account for the diversity of educational contexts, instructional functions, or stakeholder perceptions associated with LLM-based tools. *Co-PALE* builds on this work by integrating three considerations central to educational AI adoption: identifying direct and indirect stakeholders, specifying educational context, and supporting structured reasoning about stakeholder perceptions in relation to responsible AI principles and educational goals. *Co-PALE* identifies relevant stakeholders and context, including educational setting, discipline, and intended function, and supports the systematic assessment of salient perceptions through a structured workflow for reasoning about design, deployment, and governance decisions (Figure 1).

Unlike prevailing educational AI governance approaches, which often function as retrospective compliance checklists or pass-fail capability assessments rather than forward-looking deliberative tools (Yin et al. 2025; Kallina et al. 2025), *Co-PALE* is designed as a procedural workflow. Rather than auditing systems against abstract benchmarks after deployment, it guides structured reasoning about stakeholder perceptions before and during adoption decisions.

### 3.2 Structure and layers

*Co-PALE* provides a structured system for integrating stakeholder perceptions into decisions about the design, deployment, and governance of LLM-based technologies in educational settings. The framework’s elements are intentionally open, allowing users to adapt and extend them to match specific application contexts. *Co-PALE* comprises four dimensions: *stakeholders*, *context*, *goals*, and *taxonomy of perceptions*. Starting at the top, elements of each dimension must be considered before moving on to the next one. First, the framework identifies the stakeholders who may interact with the AI systems. Then, it outlines a workflow that incorporates the key elements needed to identify perceptions within specific learning contexts. The final dimension focuses on perceptions, and offers scales and rubrics for assessing them.

**Stakeholders.** We highlighted how the introduction of LLM-based tools, such as Khanmigo, in the classroom has followed a top-down decision-making process, where partnerships between private companies and governmental institutions or school districts often make decisions on behalf of direct stakeholders, such as teachers and students, or indirect stakeholders, such as parents and school staff. This echoes a concern already highlighted in the literature regarding how private companies, more often than community members and public servants, set pedagogy and policy in practice (Zeide 2019). To counteract this, our framework prioritizes educational stakeholders: we identified students and teachers as the most recurring stakeholders in the literature; however, as shown in Section 2.1, existing empirical work largely omits other key stakeholders, such as parents, school staff, ed-tech professionals, and government agencies.

**Context.** As discussed in Section 2.1, most studies in the literature focus on higher education. *Co-PALE* therefore distinguishes educational levels, including contexts involving younger students who may have limited autonomy over technology use. The literature also shows a strong emphasis on STEM, with many studies leaving application areas unspecified, motivating explicit differentiation among disciplines. This section considers three levels of specificity: the *educational setting* (i.e., educational level), the *discipline* (e.g., STEM, language learning, humanities), and the *educational function* for which the tool is used (e.g., assignment generation, tutoring, assessment).

**Goals.** *Co-PALE* draws on two types of goals. *Responsible AI goals* include fairness, explainability, transparency, safety, robustness, privacy, accountability, and human agency (Bell et al. 2023; Chaudhry et al. 2022; Murad 2022). *Pedagogical goals* focus on embedding these principles in educational practice and linking them to specific learning outcomes (Domínguez Figaredo 2020; Fu and Weng 2024), for example through adaptive feedback and grounded materials (Jurenka et al. 2024), and participatory design that supports learner ownership (Louie et al. 2022).

**Perceptions.** To support more consistent reasoning about stakeholder perceptions, *Co-PALE* proposes a high-level, open-ended categorization of perception types, intended as a checklist for practitioners and researchers reasoning about AI-based tool adoption in education. Perception types are grouped into four categories: Attributes, User Experience, Impact on Processes/Outcomes, and Ethical and Societal Implications. The taxonomy aims to unify terminology across the literature and is designed to be refined through practical application.

## 4 Putting *Co-PALE* into practical use

We illustrate how to apply *Co-PALE* by operationalizing the framework through an iterative, three-step workflow inspired by Homewood et al. (2025). **First**, practitioners must understand the unique contours of their educational setting to logically evaluate vulnerabilities and formulate governance guidelines. **Second**, we provide a rubric listing all cases contained in *Co-PALE* resulting from the intersection of stakeholders and perceptions. Each case is labeled as high, medium, or low importance. **Third**, users refer to the labeled map when making decisions about the AI tool deployed in their educational setting. A wide range of educational stakeholders, whether directly or indirectly involved in using LLM-based tools, can apply the framework and use the rubric to label their perceptions on the resulting map.

### 4.1 Mapping the learning situation

The initial mapping phase establishes the contextual baseline necessary for any granular evaluation. The workflow begins with users identifying the contextual parameters specific to their educational situation. Table 2 provides a standardized template for this phase, guiding users to map the boundaries of a proposed AI deployment along three descriptive axes representing the “who,” “where,” and “why” of the learning scenario. First, users identify the stakeholders, documenting direct participants, such as students and teachers, as well as critical indirect actors, including parents, school administrators, and ed-tech professionals, whose roles may change with tool adoption. Next, users establish the institutional and situational context by defining parameters such as the educational level, academic discipline, and the tool’s precise functional role within the classroom. Finally, users articulate their primary objectives, balancing pedagogical goals with responsible AI principles.

Table 2: *Co-PALE* mapping template

| **Stakeholder** | **Context** | **R-AI Goals** | **Educational Goals** |
| --- | --- | --- | --- |

| Identify the direct and indirect stakeholders. | Identify the learning context. | Identify the main responsible AI principles. | Identify the educational goals. |
| --- | --- | --- | --- |

| **Perceptions** |
| --- |

| Attributes | User Experience | Impact on Process / Outcome | Ethical & Societal Implications |
| --- | --- | --- | --- |

### 4.2 Prioritizing perceptions via evaluation rubric

After mapping the learning environment, the workflow transitions to evaluating the relevance of stakeholder perceptions. In responsible AI, rubrics or matrices are commonly used to operationalize abstract framework elements (Homewood et al. 2025; Wang and Blok 2025). In *Co-PALE*, this phase is supported by a comprehensive baseline rubric summarized in Table 3. This rubric intersects nine distinct stakeholder groups with four core categories from our perception taxonomy: Attributes, User Experience, Impact on Processes/Outcomes, and Ethical and Societal Implications.

Each intersection within the matrix is evaluated as having high, medium, or low relevance based on a synthesized review of standard responsible AI literature and operational field realities. Direct classroom participants, such as students and teachers, naturally score highest across these dimensions due to their proximity to the models, whereas policymakers score lower, with relevance concentrated primarily in ethical implications. By cross-referencing their initial situational map with this reference rubric, users can bypass exhaustive, generalized lists of AI concerns and instantly identify the cognitive or ethical friction points that require immediate attention.

Table 3: Summary of stakeholder perceptions across four rubrics

| **Stakeholder** | **Attributes** | **User Experience** | **Impact on Process / Outcome** | **Ethical and Societal Implications** |
| --- | --- | --- | --- | --- |
| Students | **High. Accuracy and technical specifications ensure AI tools support learning effectively.** | **High. Ease of use and perceived usefulness are critical for student engagement.** | **High. Critical thinking and student motivation directly shape learning outcomes.** | **High. Privacy and academic integrity are vital due to students’ direct interaction with AI.** |
| Teachers | **High. Accuracy and knowledge base are essential for reliable classroom support.** | **High. Ease of use enhances teachers’ ability to integrate AI into teaching.** | **High. Efficiency and critical thinking skills improve teaching and learning quality.** | **High. Fairness and job replacement concerns impact teachers’ adoption of AI tools.** |
| Parents | **Medium. Parents value convenience but are less focused on technical details.** | **High. Perceived usefulness drives parents’ trust in AI tools for their children.** | **Medium. Parents care about student motivation but are less involved in daily outcomes.** | **High. Privacy and social justice are key to ensure equitable benefits for their children.** |
| School Administrators | **Medium. Administrators prioritize functionality over specific technical attributes.** | **Medium. Perceived usefulness ensures AI aligns with school-wide goals.** | **High. Cost-effectiveness and student performance justify AI adoption at scale.** | **High. Social justice ensures equitable implementation across diverse student populations.** |
| System Owners | **Medium. Owners ensure basic functionality but leave detailed specs to developers.** | **Medium. Perceived usefulness gauges overall adoption success in educational systems.** | **High. Efficiency and cost-effectiveness drive scalability of AI solutions.** | **High. Ethical concerns like privacy are prioritized to meet regulatory standards.** |
| Ed-tech Professionals | **High. Knowledge base and accuracy are crucial for designing effective AI tools.** | **Medium. Ease of use supports deployment, but their focus is on technical integration.** | **Medium. Efficiency in implementation is relevant, though outcomes are less direct.** | **Medium. Privacy is noted, but their role emphasizes technical compliance over ethics.** |
| AI Developers | **High. Accuracy and technical specs ensure AI tools meet educational needs.** | **Medium. Developers consider ease of use but prioritize functionality over experience.** | **Medium. Performance expectancy validates the tool’s impact on educational goals.** | **Medium. Developers address fairness but focus less on broader societal implications.** |
| Policy Makers | **Low. Policy makers are detached from specific technical attributes of AI tools.** | **Low. They focus on policy alignment rather than daily user experience.** | **Medium. Performance expectancy shapes policies on AI’s role in education.** | **High. Privacy and fairness are critical to develop equitable AI regulations.** |

### 4.3 Application of the framework

In the final step, the fully mapped and labeled matrix transforms into an active decision artifact that guides the responsible integration of LLM-based tools. To demonstrate this application stage, we examine two case studies.

**Case 1: AI teaching assistant and tutoring pilot in elementary school.** This scenario describes an active pilot program involving an LLM-based teaching assistant and tutoring system in an elementary school setting managed by the New York City Department of Education.

The implementation team initiated the *Co-PALE* workflow by mapping the learning situation, summarized for a subset of stakeholders in Table 4. The team identified K–5 students and teachers as direct stakeholders, parents as critical indirect guardians, and the context as primary school STEM tutoring, aiming to ease extreme teacher workloads.

Next, the team applied the reference rubric to prioritize perceptions across these groups, flagging child-appropriate user experience constraints and the risk of automated overreliance as high-relevance vulnerabilities for students while marking data privacy and algorithmic transparency as high-priority ethical concerns for parents. This step surfaced a *structural tension* that a top-down adoption process would likely have obscured: the institutional goal of reducing teacher workload pulls toward broad, unsupervised AI access, while the high-relevance overreliance risk for K–5 students pulls in the opposite direction. A procurement-driven process centered on the NYC DOE and the ed-tech vendor would have optimized for the former, with student and parental concerns surfacing only after deployment, if at all.

In the final phase, this prioritized assessment directly guided institutional policy: the NYC DOE restricted the LLM to synchronous classroom hours under direct teacher supervision to mitigate student overreliance and enforced strict data-minimization mandates on the edtech vendor to address parental privacy concerns.

Table 4: *Co-PALE* mapping for Case 1: AI Teaching Assistant and Tutoring Pilot in Elementary School

| **Stakeholder** | **Context** | **R-AI Goals** | **Educational Goals** |
| --- | --- | --- | --- |

| **Teachers** | Daily classroom use of AI assistant in K-5 education | Fairness, accountability, transparency; data privacy | Reduce workload; improve learning outcomes |
| --- | --- | --- | --- |

| **Perceptions** | **Attributes. Reliability and accuracy critical for trust.** | **User Experience. Usability impacts integration into teaching.** | **Impact on Process / Outcome. Affects instructional time and management.** | **Ethical and Societal Implications. Concerns about fairness and data use.** |
| --- | --- | --- | --- | --- |

| **Students** | Direct recipients of AI tutoring and support in math | Privacy and autonomy; fairness in algorithmic support | Personalized learning; improve comprehension and confidence |
| --- | --- | --- | --- |

| **Perceptions** | **Attributes. Accuracy and adaptability matter.** | **User Experience. Child-appropriate interface needed.** | **Impact on Process / Outcome. Direct influence on motivation and outcomes.** | **Ethical and Societal Implications. Privacy and academic integrity key.** |
| --- | --- | --- | --- | --- |

| **Parents** | Indirect representatives of children’s interests in school decisions | Privacy protection; transparency in algorithm use | Ensure effective, equitable learning and protect student well-being |
| --- | --- | --- | --- |

| **Perceptions** | **Attributes. Expect baseline quality.** | **User Experience. Trust shaped by clarity of purpose.** | **Impact on Process / Outcome. Interest in support for learning gaps.** | **Ethical and Societal Implications. Strong concerns about data use and fairness.** |
| --- | --- | --- | --- | --- |

| **School Admins** | Oversight of ed-tech implementation across K–5 classrooms | Compliance, equity, transparency, and accountability | Achieve system-wide improvements in efficiency and student performance |
| --- | --- | --- | --- |

| **Perceptions** | **Attributes. Focus on scalable functionality.** | **User Experience. Concerned with operational usability.** | **Impact on Process / Outcome. Impacts teaching models, resource allocation.** | **Ethical and Societal Implications. Responsible use across diverse populations.** |
| --- | --- | --- | --- | --- |

**Case 2: AI curriculum support tool in higher education.** A similar trajectory emerges when applying the workflow to a higher education scenario involving an AI-driven curriculum support tool used by a social studies professor in Chicago. As shown in Table 7, the instructor began by documenting the situational parameters and identifying adult college students and university faculty members as the primary stakeholders operating within a humanities setting to maximize instructional efficiency and generate differentiated course materials.

In the prioritization stage, the instructor used the rubric to surface tensions: grading accuracy and perceived fairness of automated evaluations were students’ primary concerns, while faculty prioritized technical reliability and academic integrity. This revealed *a tension a conventional top-down process would have suppressed*: the capabilities that maximize instructional efficiency for faculty (e.g., automated rubric generation, formative feedback) register as fairness and accuracy concerns for the students receiving evaluations. In a humanities context where evaluation is inherently interpretive, a faculty-led adoption decision without structured stakeholder mapping would likely have treated student concerns as an afterthought.

The final application step transformed this structured mapping into an explicit classroom syllabus: the AI tool was authorized to generate formative task outlines and peer-review scaffolding to maximize instructional efficiency; however, all summative evaluations remained manual, and students were fully transparent about how models were used to generate course prompts to preserve academic integrity.

## 5 Exploring stakeholders sensemaking

This section explores how two stakeholder groups, university faculty and K-12 parents, make sense of *Co-PALE* in practice. Rather than providing empirical validation or representative claims about stakeholder perceptions, the goal is to illustrate how the framework surfaces questions, tensions, and possible extensions when applied under conditions of uncertainty and evolving norms around AI use in education.

### 5.1 Methods

We secured IRB approval and conducted five in-person focus groups with university faculty ( $N=27$) across three large universities in North America and Europe, and three online focus groups with K-12 parents ( $N=24$) across the United States; all sessions were approved by the ethical review boards of our respective institutions. Both groups followed the same protocol: participants completed a brief background questionnaire on their familiarity with AI and responsible AI concepts, viewed a short video introducing *Co-PALE*, and engaged in structured discussion about their experiences with AI in educational settings and their reflections on the framework’s usefulness, limitations, and implications. Sessions lasted about one hour and were audio-recorded following informed consent; recordings were transcribed and analyzed using qualitative content analysis with an iterative codebook combining deductive codes informed by *Co-PALE* dimensions and inductive codes that emerged from the data. See Appendix E for details.

### 5.2 Findings

Faculty and parents raised remarkably similar concerns related to stakeholder boundaries, contextual complexity, and policy fragmentation, alongside group-specific insights that reflect each group’s distinct relationship to AI adoption in schools. The themes below illustrate how applying *Co-PALE* surfaces tensions, blind spots, and value conflicts that are difficult to anticipate from abstract principles alone, and are not intended to generalize across educational contexts.

**Expanding the boundaries of relevant stakeholders.** Both faculty and parents reasoned about stakeholders whose interests are indirectly affected by classroom AI use but are rarely represented in formal decision-making. Faculty participants raised concerns about individuals whose personal information might be inadvertently shared with LLMs, as well as employers who shape curricular expectations: *“I’m thinking about those kind of stakeholders, which aren’t in the room, they’re not even in the conversation, but they might be your roommates, because you’ve entered your address onto your CV, maybe accidentally [P4].”* Parents similarly emphasized overlooked groups, particularly children with developmental disabilities: *“Children who have disabilities are kind of being left out [P22].”* Both groups also pointed to the broader community as a stakeholder whose interests extend beyond immediate educational outcomes. These reflections illustrate how applying *Co-PALE* prompts consideration of indirect stakeholders whose perspectives may otherwise remain unexamined.

**Context extends beyond the classroom.** Participants in both groups emphasized that the context of AI use cannot be reduced to discipline or educational level alone. Faculty pointed to institutional factors such as course size, whether a course is required or elective, and the broader messaging students receive about AI: *“It’s not just about what happens in the classroom. It’s about orientation, advising, and what students are being told this technology is for [P17].”* Parents highlighted teacher-related contextual factors, including teachers’ readiness to adopt technology and their capacity to provide emotional and instructional support, as well as the differential needs of students with disabilities. These observations suggest that effective use of *Co-PALE* requires attending to the full ecology of an educational setting, not only its formal instructional parameters.

**Policy fragmentation and inconsistent guidance.** Faculty and parents alike described navigating inconsistent guidance on AI use. Faculty reported that approaches within the same program ranged from outright prohibition to full allowance: *“We have some courses saying you use it because of the topic, and others saying absolutely do not use this, or it counts as plagiarism. No wonder students are confused when there’s no unified policy [P12].”* Parents echoed this concern from outside the institution, with many reporting being informed of AI adoption decisions only after the fact, or not at all: *“I think the decision has been made already before onboarding the parents [P9].”* These reflections reinforce the need for tools that support structured, context-aware reasoning rather than prescriptive rules.

**Difficulty operationalizing responsible AI principles.** Faculty expressed particular uncertainty about how to operationalize responsible AI principles such as fairness, accountability, and privacy in everyday teaching practice. Challenges were most acute around grading and assessment: *“Things that I find myself struggling with are fairness and accountability, especially around grading. Sometimes people that use the LLM will have a better outcome. How do I ensure that’s fair, or distinguish between different kinds of AI use [P9]?”* These reflections suggest that the value of *Co-PALE* lies not in prescribing solutions, but in supporting structured reasoning about trade-offs and constraints that practitioners already face.

**Educational goals and employability pressure.** Faculty discussions surfaced a recurring tension between preparing students for the labor market and preserving the pedagogical integrity of higher education. Some viewed AI-related skills as essential, while others resisted framing education primarily around employability: *“Software development is not going to look the same anymore. Employers will expect students to know how to work with these systems [P7]”* versus *“I want to teach critical thinking skills. I don’t want to teach how to use AI systems [P10].”* Participants also noted broader pressures—including accreditation requirements and efficiency-driven institutional priorities—that can crowd out deeper learning objectives. These tensions surfaced limitations in how the framework’s goals dimension was initially interpreted, motivating clearer distinctions between institutional motivations and pedagogical objectives.

**Parental inclusion and decision-making.** A distinctive theme from the parent focus groups was the wide variation in parental involvement during AI tool implementation in schools, ranging from complete exclusion to active partnership: *“My consent was also asked. And I gave my full consent, and I was carried along through the whole process of implementing [P21].”* Many parents, however, reported learning about AI adoption incidentally or after decisions had been finalized. Several called for a structural shift in how frameworks like *Co-PALE* are deployed: *“I feel parents should actually be moved from being informed after AI decisions have been made to being active partners in shaping how AI is actually used in school [P10].”* These findings highlight parental engagement as a process requirement, not an afterthought.

**Need for structured dialogue and parent training.** Parents expressed a clear desire for training on LLM-based tools and for structured opportunities to discuss them—both to become more informed and to influence policy. Participants also reported that the focus group discussions themselves shifted their views, suggesting that *Co-PALE* can serve not only as a diagnostic instrument but also as a facilitation tool for structured stakeholder dialogue. A few participants offered direct feedback on the framework’s design, noting that a categorized structure would be more usable than a flat list of considerations—feedback that aligns with the rubric-based approach developed in Section 4. Additional quotes and observations from parent participants are provided in Appendix E.

## 6 Conclusion, Limitations, and Future Work

LLM-based systems are increasingly piloted in educational settings through partnerships between private companies and school districts, yet structured engagement with affected stakeholders remains limited. We introduced *Co-PALE*, a stakeholder-first, context-sensitive framework for reasoning about perceptions of LLM-based tools in education, grounded in a diagnostic analysis of prior work, illustrated through contextually distinct scenarios, and examined through focus groups with university faculty and K–12 parents. These contributions support more deliberate decision-making about whether, where, and how LLM-based systems should be adopted in alignment with responsible AI principles and educational goals.

**Limitations.** First, stakeholder perception categories were derived from qualitative content analysis guided by researcher judgment and a targeted rather than systematic literature review; selection and coding decisions may shape the resulting taxonomy. This is consistent with exploratory synthesis of heterogeneous literatures, and *Co-PALE* was designed to be iterative, allowing categories to evolve over time. Second, the focus groups in Section 5 are not intended as empirical validation of *Co-PALE* or to generalize across contexts or populations. Instead, they offer insight into how university faculty and K–12 parents reason about the framework under uncertainty, limited institutional guidance, and evolving norms around AI use in education. Tensions raised by both groups, and concerns around governance, accountability, and equity, point to directions for refinement.

**Future work.** Applying *Co-PALE* with additional stakeholder groups, including students, administrators, and policymakers, would surface perspectives currently underrepresented in the literature. A shared repository of cross-context findings could support institutional learning and inform policy. Longitudinal work could track how perceptions shift as LLM-based tools become more embedded in practice, and the open design of *Co-PALE* invites continued refinement as educational technologies and governance structures evolve. Beyond the research agenda, we intend to bring *Co-PALE* and its findings into the policy conversations unfolding today in higher education and K–12, where decisions about AI adoption are actively being made, and where structured stakeholder engagement is most urgently needed.

## Ethical Considerations Statement

This work examines stakeholder perceptions of LLM-based systems in educational settings and proposes a framework to support responsible reasoning about their adoption. Ethical considerations were addressed at multiple stages of the research. The diagnostic literature analysis relied exclusively on previously published studies and did not involve new data collection from human subjects.

The faculty focus groups were conducted with informed consent, and participation was voluntary. To protect participants’ privacy and reduce the risk of identification, institutional affiliations and other potentially identifying details have been anonymized, and quotations are reported without attribution beyond participant identifiers. The focus groups were designed to elicit reflections on framework applicability rather than to evaluate individual practices or institutional policies.

The *Co-PALE* framework is intended as a deliberative and supportive tool, not as a prescriptive or automated decision-making system. It does not produce recommendations, rankings, or judgments about stakeholders, institutions, or technologies. Instead, it is designed to surface perspectives, tensions, and considerations that may otherwise be overlooked. We acknowledge the risk that frameworks of this kind could be misused to legitimize predetermined decisions or to create the appearance of stakeholder engagement without meaningful participation. We therefore emphasize that *Co-PALE* should be applied transparently, iteratively, and in conjunction with genuine stakeholder involvement and institutional accountability mechanisms.

## Supplementary Materials

## Appendix A Diagnostic Literature Review

This literature review supports the diagnostic analysis in Section 2.1 and informs the taxonomy of perceptions used in the *Co-PALE* framework. We reviewed scholarly studies of stakeholder perceptions of AI-based systems in educational settings, focusing on identifying prevalent perceptions across key stakeholder groups, such as students, teachers, parents, and administrators. We addressed the following question: **RQ:** Who are the key stakeholders and what are their perceptions as identified in the literature?

### A.1 Methods

#### Selection procedure

The literature review is expected to provide a foundation for understanding existing perceptions and addressing gaps in the literature. Therefore, instead of a systematic review, we used Google Scholar as a data set, searching for scientific articles containing the search strings (“Large language models” OR “LLMs” OR “LLM-based tutor” OR “LLM-powered chatbot” OR “ChatGPT”) AND (“perceptions” OR “perspectives” OR “attitudes”) in their title, abstract, keywords, or introduction. For the selection procedure, we limited the number of results to the first 100 articles, using Google Scholar’s relevance sort order.

Articles were included if they met the following criteria: (1) discussed LLM-powered systems in education; (2) addressed perceptions of education stakeholders, such as students, teachers, parents, school staff, or education-related professionals; (3) were based on experimental, quasi-experimental, pre-experimental, or non-experimental research (excluding commentaries, secondary data analyses, and literature reviews); and (4) were written in English. Finally, the study must involve LLM-powered chatbots. Studies that only mentioned “AI tool” without specifying whether they referred to large language model-based technology or rule-based systems were excluded. This resulted in the selection of $N=38$ full-text articles for analysis.

#### Content analysis

After an initial reading of the articles, we identified recurring patterns or themes and developed a codebook to capture them. The codebook was developed combining codes taken from articles that employed existing theoretical frameworks (deductive) and codes that emerged from the articles without available codebooks or that did not develop one (inductive). In the latter cases, we annotated the results and discussion sections of the articles. As for the level of implication allowed, we included both explicit references to concepts and those implied by words or phrases. We allowed for flexibility by adding codes throughout the iterative readings.

Hence, we coded for the frequency, that is, we examined the presence of a selected code in the articles. We identified whether each code or concept reflected negative perceptions or concerns, positive perceptions or opportunities, or neutral perceptions. Additionally, we identified the specific stakeholder group(s) from which each code or concept originated. The validity of the coding process was ensured through multiple rounds of coding, allowing for refinement and consistency across the analysis.

### A.2 Findings

We now summarize the basic break-down of the $N=38$ articles included in our analysis. As shown in Figure 2 (left), the majority of the included articles had samples from Asia ( $N=21$), followed by Europe ( $N=20$), North America ( $N=18$), Oceania ( $N=5$), Latin America ( $N=4$), and Africa ( $N=4$). (Note that several articles included samples from multiple continents.) When the location of the participants was not specified, the location of the authors’ university was selected as a proxy. Despite this geographic diversity, the literature largely converges on a narrow set of stakeholders and contexts, motivating the cross-context analysis in the body of the paper.

Regarding the contexts of application of the LLM-based chatbots, Figure 2 (center) illustrates that the most frequent educational context of the studies was STEM ( $N=19$, 50%), followed by English-as-foreign-language (EFL) ( $N=5$, 13%) and Humanities ( $N=1$). A considerable number of studies did not specify the educational context ( $N=13$, 34%).

Table 5 presents a break-down by type of study design. Most of the articles employed non-experimental study designs. 13 studies used interviews or surveys with exclusively open-ended questions, most of which were semi-structured. 12 studies used mixed methods, including surveys with both open- and closed-ended questions, as well as less common methodologies, such as having participants draw a visual representation of their perception of ChatGPT followed by a survey (Ding et al. 2023). Three studies used quantitative questionnaires. Three articles used quasi-experimental research designs, two of which used pre- and post-test methodology, and one, mixed methods. One study was pre-experimental, using a one-shot case study design. Among the experimental designs, the most common was mixed methods, followed by randomized controlled trials (RCT) and multi-arm randomized trials.

Consistent with the framing in the body of the paper, this analysis is diagnostic rather than evaluative and is not intended to constitute a systematic review.

Table 5: Number of papers per type of study design

| **Study type** |  | **# studies** |
| --- | --- | --- |
| Non-experimental | Interviews or open-ended questions surveys | 13 |
| Mixed-methods | 12 |  |
| Questionnaires | 3 |  |
| Quasi-experimental | Pre-test/Post-test | 2 |
| Mixed-methods | 1 |  |
| Pre-Experimental | One-shot case study | 1 |
| Experimental | Mixed-methods | 3 |
| Randomized controlled trial | 2 |  |
| Multi-arm randomized trial | 1 |  |

#### **RQ:** Key stakeholders and their perceptions

As shown in Figure 2 (right), students were the most studied stakeholder group, appearing in 31 of the 38 (82%) studies, 27 of which involved University-level students and 4 involved K-12 students. Teacher perceptions were analyzed in 12 (32%) studies. Additionally, perceptions of industry professionals were considered in 1 study, albeit without explicitly specifying whether these were ed-tech professionals or learners. No studies included any other stakeholders, such as parents or school administrators.

We identified different types of perceptions: positive (opportunities/benefits), negative (concerns), and neutral. We organized these perceptions into four categories: *Attributes*, *Impact on Processes or Outcomes*, *User Experience*, and *Ethical and Societal Implications*.

Figure 3 summarizes results of our analysis, showing the total number of mentions of perceptions in each category separately for two stakeholder groups, Students (Figure 3(a)) and Teachers (Figure 3(b)). We present additional details about each perception category in the remainder of this section. Note that, while we do not provide quantitative details about industry professionals as a stakeholder group, because they were only covered in one article, we do include them when discussing qualitative findings.

Overall, the perceptions of students were more frequently positive than either negative or neutral, whereas teachers’ were slightly more frequently negative: 56% of all perceptions were positive and 38% were negative for students vs. 43% positive and 52% negative for teachers. Additionally, while both students’ and teachers’ perceptions focused heavily on the ethics of LLM-based systems, particularly in a negative or concerned light, students also expressed multiple views on UX, particularly emphasizing opportunities and positive aspects. In contrast, teachers expressed fewer opinions on UX as well as on other dimensions.

##### Attributes.

This category refers to perceptions of the characteristics of LLM-based chatbots. The papers we surveyed discussed the perceptions of students, teachers, and industry professionals regarding these attributes. The key attributes identified included: Convenience (also referred to as “accessibility”, “responsiveness” or “speed”), Accuracy (also referred to as “confidence and trust in LLMs”), Knowledge base, Anthropomorphism (also referred to as “human-like qualities”, “perceived humanness” and “Natural Language Processing (NLP) capabilities”), and various other, less popular technical specifications, such as character limit and code editing. Perceptions of these attributes were mixed, with each being viewed both positively and negatively, except for Convenience, which was consistently seen as an advantage. Additionally, no neutral perceptions were found regarding these attributes.

The most frequent positive perception among students and teachers is Convenience. For example, students in Kazemitabaar et al. (2024) appreciated CodeAid’s “24/7 availability”, whereas teachers in Mohamed (2024) highlighted the bot’s “real-time interaction and feedback”.

In contrast, the most recurring concern for students, teachers, and industry professionals is Accuracy. For example, students in Weber et al. (2024) were concerned with the accuracy of answers provided by LLMs, while teachers in Ghimire et al. (2024) stated that generative AI can produce “incorrect or fabricated results.” However, an industry professional in Chen et al. (2024) expressed that although she had “low trust in ChatGPT”, she felt more confident after using it, as it helped her understand what she needed to figure out and made her in general faster.

##### Impact on Processes and Outcomes.

This category refers to perceptions related to teaching and learning processes and their results. These perceptions were most commonly expressed by students and teachers, and include: Efficiency, Student motivation, Performance expectancy (a concept from UTAUT (Venkatesh et al. 2003) and UTAUT2 (Acosta-Enriquez et al. 2024), referring to improved student learning and outcomes, Cost-effectiveness, as well as Critical thinking and problem solving skills. Among these, Performance expectancy, Cost-effectiveness, and Critical thinking and problem solving skills generated mixed perceptions. No neutral perceptions were found regarding these impacts.

Efficiency was the most commonly cited positive perception among students, teachers, and industry professionals. For example, students in Kazemitabaar et al. (2024) stated that AI “helps them work more efficiently,” while teachers in Jansson et al. (2024) reported that “not having to calculate the problem themselves may free up time and make them more efficient as coaches, enabling them to help more students.” Similarly, industry professionals in Chen et al. (2024) noted that “with LLMs, human time and energy could be liberated for more high-level tasks.”

The most common negative perception across students and teachers was the impact on Critical thinking and problem solving skills. For example, a student in Woithe and Filipec (2023) noted that while ChatGPT “is a tool that’s very useful when learning,” they were “still a bit scared [that] I’ll become incompetent to think on my own.” Teachers in Ghimire et al. (2024) also expressed concern, stating that LLMs “decrease critical thinking.”

(a) students *(image not included; see the original paper)*

(b) teachers *(image not included; see the original paper)*

Figure 3: [Summary of perceptions of two major stakeholders, students (3(a)) and teachers (3(b)), reported in the articles in our literature review. Here, *Impact* refers to “Impacts on Processes and Outcomes,” *UX* refers to “User Experience,” and *Ethics* refers to “Ethical and Societal Implications.” See Appendix B for a detailed break-down. *(image not included; see the original paper)*

##### User Experience (UX)

This category of perceptions relates to how individuals feel about interacting with LLM-powered systems. It includes concepts such as perceived Usefulness, Ease of use, Intention to use, Hedonic motivation, Well-being, Perceived importance, and Human interaction loss. Many of these—like Usefulness, Ease of use, Intention to use, and Hedonic motivation—originated in the Technology Acceptance Model (TAM) (Davis 1989) and evolved in the Unified Theory of Acceptance and Use of Technology (UTAUT) (Venkatesh et al. 2003) and UTAUT2 (Acosta-Enriquez et al. 2024), often with different names. For instance, perceived Usefulness in TAM is called Performance expectancy in UTAUT (Sair and Danish 2018), but we retained the term perceived Usefulness due to its use in studies beyond these frameworks. Similarly, TAM’s Ease of use evolved into UTAUT’s Effort expectancy, reflecting the role of technical skills in technology acceptance (Venkatesh et al. 2003). Except for Human interaction loss, which is perceived only negatively, and Hedonic motivation, viewed positively, negatively, and neutrally, all other concepts are perceived both positively and negatively.

The most commonly reported positive perception among students was perceived Usefulness. Findings in Elkhodr et al. (2023) show “a positive perception of ChatGPT as useful”, while Lee et al. (2023) state that “Learners’ perception of the AI Teaching Assistant (TA) is on par with that of human TAs in terms of […] helpfulness.” The most positive perception among teachers was Ease of use. For example, Jansson et al. (2024) reports that “The coaches expressed surprise about how friendly and supportive the AI bot was,” while teachers in Iqbal et al. (2022) mentioned that ChatGPT is “extremely user-friendly.” Industry professionals reported positive perceptions of both Usefulness and Intention to use (Chen et al. 2024).

The most common concern among both students and teachers is Human interaction loss. For example, a student in Ogbo-Gebhardt and Ogbo (2024) disclosed that “she felt a bit of anxiety considering how increased adoption of LLM tools could lead to increased social isolation,” while Chan and Hu (2023) reported that “in academic institutions and education, some were concerned that the widespread use of AI might affect the student–teacher relationship, as students may be ’disappointed and lose respect for teachers.”’ Teachers also expressed concerns about the “lack of human connection” (Mohamed 2024). Interestingly, Ease of use was equally as concerning as Human interaction loss among teachers, with some mentioning that “they found it difficult to use” (Iqbal et al. 2022) when discussing ChatGPT.

The only neutral UX perception in the literature is Hedonic motivation, a UTAUT2 concept referring to the fun or pleasure of using a technology. For instance, Lieb and Goel (2024) observed that “the neutral hedonic evaluation indicates that users had more neutral feelings about how interesting or exciting it was to use NewtBot.”

##### Ethical and Societal Implications.

This category covers the anticipated impact of introducing LLM-based tools in schools, including Social justice, Job replacement, Reliance, Ethical and privacy concerns, Academic integrity, Social influence (a construct from UTAUT that captures the impact of family and friends on technology acceptance), Workplace changes, and Learning changes. While all were viewed positively and negatively, the last four additionally had neutral perceptions.

The most frequently mentioned positive perception among students is Reliance on LLM-based bots. For instance, Smith et al. (2024) noted that “few students described behaviors that appeared to be intentional cheating (i.e.,’generating complete answers’),” demonstrating a healthy level of reliance on LLMs. Similarly, Kazemitabaar et al. (2024) reported that “although some students, like S14, felt that they ’over-relied on it too much rather than thinking,’ many students displayed signs of self-regulation.” This positive perception is also evident among industry professionals. A participant in Chen et al. (2024) compared ChatGPT (GPT-4) and NetLogo, commenting that ChatGPT “assumed what I wanted it to do, whereas this one makes you specify your assumptions.” They preferred NetLogo Chat’s approach because “it makes you think about the code more.” For teachers, the most common positive perception was social justice, encompassing “equity,” “accessibility,” and “cultural understanding.” Teachers in Mohamed (2024) noted that ChatGPT could become a “tool for enhancing language exposure and cultural understanding […] and a tool for enhancing language accessibility and equity.” Similarly, teachers in Lau and Guo (2023) stated that “AI may improve equity and access.”

The most frequent concern among students was also related to Reliance, which, in this case, takes the shape of overreliance. This concern is reflected in statements such as, “I feel that everyone might gradually lose their ability to think, as people won’t be willing to think anymore. They’ll just rely on machines to do the thinking for them” (Zhang et al. 2024), or “While students are specifically informed that AI can make mistakes and the exam keys are even provided, almost half of the students still agree with all the answers provided by ChatGPT, regardless of whether the answers are correct or incorrect” (Ding et al. 2023). Similar concerns about Reliance were also shared by industry professionals. The most common concern among teachers is Academic integrity, often framed as “plagiarism” or “AI-assisted cheating.” For example, teachers in (Ghimire et al. 2024) expressed concern about “focus on product over process,” while Iqbal et al. report that most teachers surveyed “found ChatGPT would be used by students for cheating, and it will make them lazy.”

Finally, the most common neutral perceptions regarding the Ethical and Societal Implications of LLM-powered tools were related to Changes in the workplace for students and both Changes in the workplace and Changes in learning for teachers. Regarding the former, Rogers et al. (2024) found that “Almost all students agreed that ChatGPT will be integral to their careers,” while Bernabei et al. reported that “students recognized the practical relevance of using such tools in a university context, as they believed it would better prepare them for the future working world, where AI is anticipated to play a prominent role.” As for the latter, a teacher in (Mohamed 2024) stated, “I see ChatGPT playing an increasingly central role in EFL education in the future.”

### A.3 Supplementary evidence for diagnostic gaps

This section provides additional evidence supporting the diagnostic gaps identified in Section 2.1. After reviewing relevant academic work on stakeholder perceptions of AI-based systems in education, we identified the following gaps:

##### Stakeholder representation.

Our literature review highlighted a lack of representation of stakeholders beyond students and teachers, such as parents and broader school staff. Figure 2 shows that students appeared as the most recurring stakeholders, followed by teachers. This finding mirrors a conclusion from a literature review on robot tutors by Smakman and Konijn (2020), who also noted the lack of parental representation. It further underscores the need identified by Louie et al. (2022) to include “key stakeholders (students, parents, and teachers) as essential to ensure a culturally responsive robot.” Finally, it echoes the concerns raised by Zeide (2019) that “school procurement and implementation of these systems are rarely part of public discussion.”

##### Context representation.

The second gap highlighted by our literature review was the inadequate representation of the educational context, particularly in terms of discipline and educational levels of the students’ sample. Figure 2 illustrates the contexts of application of LLM-based systems, with the most frequent ones being STEM, followed by studies with unspecified contexts. Additionally, a lack of diversity in educational levels could be observed in Figure 2, where 27 out of the 31 studies involving students focusing on university-level students and only four studies involving K-12 students. This is a critical issue because, while university students can independently choose whether to use AI technologies, K-12 students typically do not have a say in the implementation of these technology within their curricula (Singer 2023; of Palm Beach County 2024). This underscores the need for further research on perceptions across a wider range of educational contexts.

##### Homogeneity in assessment of perceptions.

Finally, the wide variety of theories, scales, and terms used across the literature to assess and name perceptions highlights the need for standardization in these aspects. For example, in Ogbo-Gebhardt and Ogbo (2024), the theme of trust in and accuracy of the responses generated by LLM-based bots is considered a Facilitating condition (UTAUT), whereas in multiple other papers (Kazemitabaar et al. 2024; Ding et al. 2023; Yilmaz and Yilmaz 2023) it is treated as a separate concept. This lack of unified terminology makes it difficult to develop a clear understanding of how stakeholders perceive LLM-based technology.

Building on the works described above, we advocate for the inclusion and systematic collection of stakeholder perspectives to inform the design and deployment of LLM-powered systems in the classroom.

## Appendix B Supplementary statistics

Complete break-down of perceptions, for all perception types in our taxonomy, for two main stakeholder groups, namely, students and teachers, are presented in Table 6.

Table 6: Frequency of positive, negative, and neutral perceptions of AI tutors by students and teachers

| **Perception** | **Students (Positive)** | **Teachers (Positive)** | **Students (Negative)** | **Teachers (Negative)** | **Students (Neutral)** | **Teachers (Neutral)** |
| --- | --- | --- | --- | --- | --- | --- |
| *Attributes* |  |  |  |  |  |  |
| Convenience | 16 | 3 | 0 | 0 | 0 | 0 |
| Accuracy | 14 | 2 | 20 | 6 | 0 | 0 |
| Knowledge base | 7 | 2 | 4 | 0 | 0 | 0 |
| Anthropomorphism | 9 | 1 | 4 | 1 | 0 | 0 |
| Other technical specs | 3 | 0 | 2 | 2 | 0 | 0 |
| **Total (Attributes)** | 49 | 8 | 30 | 9 | 0 | 0 |
| *Impact on Processes / Outcomes* |  |  |  |  |  |  |
| Efficiency | 17 | 6 | 0 | 0 | 0 | 0 |
| Performance expectancy | 11 | 1 | 1 | 0 | 0 | 0 |
| Student motivation | 5 | 2 | 0 | 0 | 0 | 0 |
| Critical thinking & problem solving | 6 | 2 | 16 | 6 | 0 | 0 |
| Cost-effectiveness | 0 | 1 | 0 | 1 | 0 | 0 |
| **Total (Impact)** | 39 | 12 | 17 | 7 | 0 | 0 |
| *User Experience* |  |  |  |  |  |  |
| Ease of use | 16 | 4 | 3 | 2 | 0 | 0 |
| Intention to use | 15 | 2 | 3 | 1 | 0 | 0 |
| Usefulness | 19 | 3 | 4 | 0 | 0 | 0 |
| Hedonic motivation | 12 | 1 | 5 | 1 | 1 | 0 |
| Well-being | 8 | 1 | 2 | 0 | 0 | 0 |
| Perceived importance | 1 | 0 | 0 | 0 | 0 | 0 |
| Human interaction loss | 0 | 0 | 5 | 2 | 0 | 0 |
| **Total (UX)** | 71 | 11 | 22 | 6 | 1 | 0 |
| *Ethical & Societal Implications* |  |  |  |  |  |  |
| Social justice | 6 | 4 | 6 | 5 | 0 | 0 |
| Job replacement | 3 | 2 | 8 | 3 | 0 | 0 |
| Reliance | 8 | 0 | 14 | 6 | 0 | 0 |
| Ethical/privacy concerns | 2 | 1 | 12 | 4 | 0 | 0 |
| Academic integrity | 3 | 1 | 12 | 8 | 3 | 0 |
| Social influence | 4 | 1 | 5 | 0 | 1 | 0 |
| Changes in workplace | 0 | 0 | 0 | 0 | 9 | 2 |
| Changes in learning | 0 | 0 | 0 | 0 | 4 | 2 |
| **Total (Ethics)** | 26 | 9 | 57 | 26 | 17 | 4 |
| **Grand Total** | **185** | **40** | **126** | **48** | **18** | **4** |

Table 7: *Co-PALE* mapping for Case 2: AI Curriculum Support Tool in High School

| **Stakeholder** | **Context** | **R-AI Goals** | **Educational Goals** |
| --- | --- | --- | --- |

| **Teachers** | Pilot implementation in college curriculum | Fairness in grading, transparency, data security | Improve instructional efficiency; support differentiated learning |
| --- | --- | --- | --- |

| **Perceptions** | **Attributes. Accuracy and reliability of grading are essential.** | **User Experience. Ease of use impacts integration into curriculum.** | **Impact on Process / Outcome. Time savings and teaching support noted.** | **Ethical and Societal Implications. Fairness and data privacy are key concerns.** |
| --- | --- | --- | --- | --- |

| **Students** | Direct users of the tool’s outputs (assignments, grades, feedback) | Privacy, fairness, and autonomy in AI-supported evaluation | Receive effective, personalized, and fair instruction |
| --- | --- | --- | --- |

| **Perceptions** | **Attributes. Accuracy and fairness in grading matter deeply.** | **User Experience. Clarity and usefulness of feedback are important.** | **Impact on Process / Outcome. Influences motivation and engagement.** | **Ethical and Societal Implications. Privacy and transparency are top concerns.** |
| --- | --- | --- | --- | --- |

| **Parents** | Indirect stakeholders in higher education | Transparency in data use; fairness in learning outcomes | Ensure academic quality; protect student well-being |
| --- | --- | --- | --- |

| **Perceptions** | **Attributes. Expect transparency in system function.** | **User Experience. Usability contributes to trust.** | **Impact on Process / Outcome. Concerned with grading fairness.** | **Ethical and Societal Implications. Strong concern for data use and fairness.** |
| --- | --- | --- | --- | --- |

| **School Administrators** | Oversight of AI integration into school-wide curriculum delivery | Compliance, equity, transparency, and oversight responsibilities | Support instructional innovation; manage resources effectively |
| --- | --- | --- | --- |

| **Perceptions** | **Attributes. Focus on implementation and reliability.** | **User Experience. Relevant to monitoring usage and uptake.** | **Impact on Process / Outcome. Links to teacher performance and student outcomes.** | **Ethical and Societal Implications. Oversight of fairness and equity in deployment.** |
| --- | --- | --- | --- | --- |

| **Ed-tech Professionals** | Design and deployment of curriculum support systems | Accuracy, fairness, and technical compliance | Enable scalable solutions for personalized learning |
| --- | --- | --- | --- |

| **Perceptions** | **Attributes. Accuracy and specification requirements are critical.** | **User Experience. Interface usability informs deployment success.** | **Impact on Process / Outcome. Efficiency influences implementation.** | **Ethical and Societal Implications. Compliance prioritized over broader ethics.** |
| --- | --- | --- | --- | --- |

## Appendix C Models of Perception

Complete breakdown of models and theories conceptualizing attitudes, beliefs, and/or behaviors toward technology, as they appear in the literature, to investigate stakeholders’ perceptions of LLM-based chatbots. The breakdown supports the thesis outlined in the third gap identified in the literature, namely, the lack of homogeneity in the assessment of perceptions and the need for standardization in how perceptions are conceptualized.

These models illustrate the heterogeneity in how perceptions are conceptualized in the literature, supporting the third diagnostic gap identified in Section 2.1.

##### Technology Acceptance Model (TAM)

was first developed in 1989 by Davis and Davis et al.) as a tool to predict the likelihood of adopting a new technology within a group or an organization. Originating in the psychological theory of reasoned action and theory of planned behavior (TPB) (Kowalska-Pyzalska 2023), TAM suggests that an individual’s beliefs, attitudes, and intentions can explain their adoption and use of technology. TAM evaluates the influence of four internal variables on actual technology use, namely, Perceived Ease of Use (PEU); Perceived Usefulness (PU); Attitude Toward Use (ATU), and Behavioral Intention to Use (BI) (Davis 1989; Turner et al. 2010; Kowalska-Pyzalska 2023).

##### Unified Theory of Acceptance and Use of Technology (UTAUT)

originates as an extention of TAM and was originally used to explain user behavior and intentions in information system contexts (Venkatesh et al. 2012; Kowalska-Pyzalska 2023; Shakib Kotamjani et al. 2023). The UTAUT model comprises several key constructs that affect users’ acceptance and use of technology. These are: Performance Expectancy, Effort Expectancy, Social Influence and Facilitating Conditions. According to Venkatesh et al., the Effort Expectancy factor derives from the Ease of Use factor included in the Technology Acceptance Model (TAM). Additionally, the UTAUT model includes four other moderating variables, i.e., Gender, Age, Experience, and Voluntarism of Use, that may influence the four main constructs (Venkatesh et al. 2012; Shakib Kotamjani et al. 2023).

##### Extended Unified Theory of Acceptance and Use of Technology (UTAUT2)

is an extension of the prevision one, as it incorporates additional constructs such as hedonic motivation, price value, habit, and usage intention, besides the original ones (Acosta-Enriquez et al. 2024). Additionally, in UTAUT2, voluntarism of use was dropped as moderator. The predictive ability of UTAUT2 theory is found to be much higher in comparison to UTAUT (Tamilmani et al. 2021).

##### ABC Model of Attitudes

(Eagly and Chaiken 1998) conceptualizes attitudes as being composed of three elements: Affect, Behavior, and Cognition. Affect refers to the individual’s feelings or emotional response toward an object. Behavior reflects the individual’s intentions or actions toward an object or situation. Cognition refers to the beliefs or thoughts an individual holds about an object (Ajlouni et al. 2023). These three components collectively constitute an individual’s attitude toward an object, person, issue, or situation.

##### Cultural-Historical Activity Theory (CHAT)

offers a perspective for examining the intricate and dynamic systems in which AI is integrated into education. When CHAT is applied to technology or AI in education, it doesn’t only consider the student-technology relationship, but the whole activity system (subject, object, tools, rules, community, and division of labour) within the wider socio-cultural and historical context (Carbonel and Jullien 2024). The underlying concept is that when a new element, such as a new technology, is introduced into the activity system, it often leads to tensions and contradictions. The model can help examine the system and begin envisioning new approaches.

##### Situated Expectancy-Value Theory (SEVT),

renamed from the original expectancy-value theory, highlights that students’ expectancy-value beliefs—how well they believe they will perform on an upcoming task—are situation-specific, meaning they vary across contexts and are influenced by situational characteristics (Eccles and Wigfield 2020). SEVT is built on two main components, subjective task value and expectation of success. Subjective task value consists of four parts that influence achievement-related choices and performance:

- Attainment value: how important the task is to the individual.
- Intrinsic value: how interesting or enjoyable the task is.
- Utility value: how useful the task is to the individual.
- Relative cost: the perceived cost of engaging in the task.
- Expectation of success refers to how likely the individual believes they are to succeed at the task (Eccles and Wigfield 2020).

##### Extended three-tier Technology Use Model (3-TUM)

is based on the original 3-TUM, which integrates multidisciplinary perspectives—including motivation, social cognitive theory (SCT), theory of planned behavior (TPB), and the technology acceptance model (TAM)—to investigate attitudes toward information technology (Liaw 2007). Individual attitudes are divided into three tiers: the individual characteristics and system quality tier, the affective and cognitive tier, and the behavioral intention tier. The individual characteristics tier includes factors such as self-efficacy, hedonic motivation, and self-regulation, while the system quality tier encompasses environmental factors. The affective and cognitive tier includes perceived satisfaction, perceived usefulness, and performance expectancy (Cai et al. 2023; Liaw 2008). The constructs of performance expectancy and hedonic motivation are inspired by the Extended Unified Theory of Acceptance and Use of Technology (UTAUT2). The extended model adds an additional tier: learning effectiveness (Cai et al. 2023).

##### Mitcham’s philosophical framework of technology

(Mitcham 1994) presents a comprehensive view of technology, emphasizing that technological knowledge and volition, rooted in human nature, lead to technological activities and the creation of concrete technological objects. The framework accommodates the full historical and conceptual range of technology—from ancient to modern and from simple to complex forms—without restriction to any specific type. Using this framework, the Mitcham Score was developed to classify students’ descriptions of technology through four key elements, namely Objects, Activities, Knowledge and Volition (Svenningsson 2020).

##### Specific Forms of Digital Competence Needed to use ChatGPT

(Xiao and Zhi 2023) is a conceptual model based on (Instefjord and Munthe 2017)’s work on the integration of professional digital competence in initial teacher education programmes. The framework comprises three main components: Technological proficiency (e.g., Be aware of the features of ChatGPT, Understand how ChatGPT works), Pedagogical compatibility (e.g., Think about and plan ways to use ChatGPT to enhance or transform language teaching and learning tasks, Implement tasks that use ChatGPT) and Social awareness (e.g., Have a critical awareness of the drawbacks of ChatGPT and consider them when planning and implementing tasks, Inform learners of the risks, ethical issues, and drawbacks of ChatGPT).

## Appendix D Perception Scales

Breakdown of scales assessing attitudes, perceptions, feelings and/or behaviors toward technology as they appear in the reviewed studies. Similar to the breakdown of models, the present lists supports the thesis outlined in the third gap identified in the literature: the lack of homogeneity in the assessment of perceptions and the need for standardization in how perceptions are evaluated.

In addition to theoretical frameworks, several studies have assessed perceptions of LLM-based tutors using existing scales, either fully or partially:

##### Relevance of Science Education (ROSE)

(Schreiner and Sjøberg 2004) is a research instrument created as part of an international comparative project meant to shed light on students’ experiences, interests, priorities, images and perceptions that are relevant to the learning of science and technology and their attitudes towards these subjects. The questionnaire contains 247 questions across 10 sections and assesses students’ interest in, attitude towards, and experiences in science and technology, as well as their opinion about environmental challenges and career aspirations.

##### Short Version of the User Experience Questionnaire (UEQ-S)

aims at collecting end-users’ feelings, impressions, and attitudes that arise when experiencing a product. It consists of 26 items grouped into 6 scales, namely Attractiveness, Perspicuity, Efficiency, Dependability, Stimulation and Novelty (Schrepp et al. 2017). Schrepp, Hinderks, and Thomaschewski later developed a Short Version of the UEQ, reducing it to 8 items grouped into two scales, which measure two meta-dimensions: pragmatic and hedonic quality, while still covering the spectrum of product qualities assessed by the original UEQ.

##### Cognitive Load Scale (CLS)

is a ten-item inventory, developed and validated by Leppink et al. (Leppink et al. 2013). The scale is based on the cognitive load theory (Van Merrienboer and Sweller 2005) which posits that instructions or instructional material can impose three types of cognitive load on the learner: intrinsic load (IL), extraneous load (EL), and germane load (GL). Intrinsic load refers to the inherent difficulty of the instructional content, which is influenced by the learners’ prior knowledge. Extraneous load is the unnecessary cognitive effort caused by poorly designed instruction. Germane load, introduced later in the theory, refers to the mental effort consciously invested by learners in processing the intrinsic load (Hadie and Yusoff 2016).

##### Epistemically-Related Emotion Scales (EES)

(Pekrun et al. 2017) measure multiple emotions during knowledge-generating or epistemic activities. The instrument constists of 7 three-item scales, which assess the emotions of surprise, curiosity, enjoyment, confusion, anxiety, frustration, and boredom.

##### Feedback Perceptions Questionnaire (FPQ)

(Strijbos et al. 2010) measures feedback perceptions, in educational contexts, in terms of perceived fairness, usefulness, acceptance, willingness to improve, and affect.

##### Questionnaire assessing Chinese secondary school students’ intention to learn AI

(Chai et al. 2020) draws on the Theory of planned behavior (Ajzen 1991) and the TAM literature (Davis 1989) to identify factors that may affect secondary students’ intention to learn AI. The survey involves nine factors: students’ knowledge about AI, general AI anxiety, and subjective norms are presented as background factors that influence their attitudes toward the behavior (i.e., perceived usefulness, social good, and attitude toward use), perceived behavioral control (confidence and optimism), and their behavioral intention to learn AI.

##### Attitude Toward Cheating (ATC) scale

(Gardner and Melvin 1988) predicts cheating behavior. Fourteen of the 34 items explicitly condemned cheating, while the remaining 20 items expressed tolerance toward cheaters. Since cheating is generally regarded negatively, students may be inclined to hide their true feelings. To promote objectivity and honesty, the items were worded without referencing the readers; that is, no items included personal pronouns. This approach ensured that the readers were not put on the defensive regarding their own behavior; instead, their attitudes were inferred from their judgments of others’ behavior.

##### Pupils’Attitudes Towards Technology Short Questionnaire (PATT)

(Vries, de 1988) has been recently reconstructed and revalidated by Ardies et al.. The revision led to the creation of the PATT Short Questionnaire (PATT-SQ), where the original 58 items were reduced to 24, divided into six subfactors. These six subfactors are Career Aspirations, Interest in Technology, Tediousness of Technology, Positive Perception of Effects of Technology, Perception of Difficulty, and Perception of Technology as a Subject for Boys or for Both Boys and Girls. The PATT-SQ was examined and further developed by Svenningsson et al., leading to the creation of the PATT-SQ-SE.

##### General Attitudes towards AI Scale (GAAIS)

was developed based on the rationale that older Technology Acceptance Scales, such as the TAM (Davis 1989), reflect users’ individual choices to use technology, while AI often involves decisions made by others. The scale comprises 32 items divided into two subscales: one measuring positive attitudes (Positive GAAIS) and the other measuring negative attitudes (Negative GAAIS). The Positive GAAIS consists of questions related to utility, desired use, and emotions (such as excitement), while the Negative GAAIS contains items related to unethical uses, errors, and negative emotions associated with using AI technology.

##### Attitudes Towards Using ChatGPT (ATUC)

(Ajlouni et al. 2023) is based on the ABC Model of Attitudes to evaluate undergraduate students’ attitudes toward ChatGPT as a learning tool. The ATUC comprises 22 items (6–26) distributed across three subscales: a) the affects subscale (comprising seven items, 6–12), b) the cognitive subscale (comprising eight items, 13–20), and c) the behavioral subscale (comprising seven items, 21–27). **Student Attitudes Toward Artificial Intelligence (SATAI) scale** The SATAI scale was developed by Suh and Ahn and consists of 26 items that encompass three components—cognitive, affective, and behavioral factors—representing K-12 students’ attitudes toward AI.

##### Computer Technology Use Scale (CTUS)

(Conrad and Munro 2008) includes five factors: computer efficacy, technology-related anxiety, complexity, positive attitudes, and negative attitudes. These factors are organized into three domains: computer efficacy (perceived capacity), attitudes toward technology, and technology-related anxiety.

##### Technology Acceptance Model Edited to Assess ChatGPT Adoption (TAME-ChatGPT)

survey was created based on the TAM framework (Sallam et al. 2023). It comprised 13 items for participants who heard of ChatGPT but did not use it and 23 items for participants who used ChatGPT.

## Appendix E Focus Group Details

This section supplements the material in Section 5.

### E.1 Protocol

We conducted five in-person focus groups with university faculty ( $N=27$) across three large universities in North America and Europe, and three online focus groups with K-12 parents ( $N=24$) across the United States. All sessions were approved by the ethical review boards of our respective institutions prior to data collection.

Both groups followed the same structured protocol. At the start of each session, participants completed a brief background questionnaire capturing self-reported familiarity with AI and responsible AI concepts. They were then shown a short video introducing *Co-PALE* and its components. The subsequent discussion centered on participants’ experiences with AI in educational settings and their reflections on the framework’s usefulness, limitations, and implications. Sessions lasted approximately one hour and were audio-recorded following informed consent. The protocol allowed facilitators to ask follow-up questions for clarification while keeping discussions participant-driven; no consensus or ranking was required.

Recordings were transcribed and analyzed using qualitative content analysis. We developed a codebook through an iterative process combining deductive codes informed by *Co-PALE* dimensions with inductive codes that emerged from the data. Coding focused on recurring themes, points of uncertainty, and perceived limitations or extensions of the framework. All coded segments were reviewed by the full research team to ensure consistency and interpretive alignment.

### E.2 Participant characteristics

Table 8 and Table 9 summarize the characteristics of faculty and parent participants, respectively.

Table 8: Faculty focus group participants ( $N=27$).

| **Characteristic** | **Value** |
| --- | --- |
| Institution type | Research universities |
| Geographic region | North America, Europe |
| *Disciplinary background* |  |
| Social Sciences | $N=12$ |
| STEM | $N=9$ |
| Humanities | $N=6$ |
| *Teaching role* |  |
| Professor | $N=26$ |
| Assistant Professor | $N=1$ |
| AI use in teaching (1–5, low–high) | Mean $=3.00$ |
| Responsible AI familiarity (1–5, low–high) | Mean $=3.70$ |

Table 9: Parent focus group participants ( $N=24$).

| **Characteristic** | **Value** |
| --- | --- |
| *Parent education level* |  |
| AA / AAS | $N=4$ |
| BA / BS | $N=11$ |
| MA / MS / MBA | $N=7$ |
| PhD / EdD | $N=1$ |
| Unknown | $N=1$ |
| *Children’s grade level (may overlap)* |  |
| Elementary school | $N=10$ |
| Middle school | $N=13$ |
| High school | $N=7$ |
| AI use frequency (1–5, low–high) | Mean $=4.12$ |
| Self-reported AI understanding (1–5, low–high) | Mean $=4.20$ |

### E.3 Additional quotes and observations

The quotes below supplement those presented in Section 5, organized by the themes reported in Section 5.2.

#### Expanding the boundaries of relevant stakeholders.

Faculty noted that employer expectations function as an indirect but powerful force shaping student behavior and curricular priorities: *“Employers are already signaling what kinds of skills they expect, and that shapes what students think matters, whether we like it or not [P7].”*

Parents emphasized that decisions about AI in schools should foreground family interests over those of commercial actors: *“Parents should always be the primary people that should have most of the say. I don’t think that companies should be involved. Reason being: every company wants to make profits [P11].”*

#### Context extends beyond the classroom.

Faculty highlighted that course characteristics—particularly scale and whether enrollment is required or elective—shape the stakes of AI adoption: *“I think the other component that I also use is the size. If it’s one of the required courses like my data ethics class, it’s 81 students in there, versus the smaller classes that are electives [P11].”*

Parents stressed teachers’ readiness to adopt AI and the importance of human oversight: *“I just want to have that strong belief that they [teachers] are not totally depending on it, but are just using it as a tool.”*

#### Policy fragmentation and inconsistent guidance.

Parents described confusion arising from inconsistent school-level communication: *“Schools should definitely define how AI be used, so students don’t get to misuse it. And now you know that it’s a problem if students overuse it or over-rely on it [P11].”*

Parents also raised cost and sustainability as practical concerns often absent from policy discussions: *“I feel my major concern is about the cost and sustainability. Some AI tools are really, really expensive, and schools may depend on tools they can’t maintain for a long period of time. The risk is just about inconsistency in the learning support.”*

#### Difficulty operationalizing responsible AI principles.

Faculty described how accountability is often individualized and placed on students in the absence of clear institutional guidance: *“Ultimately what you submit is your work. You take responsibility, even if the AI helped you. That’s how I try to make sense of accountability [P7].”*

Parents raised data privacy as a primary concern, framing it in terms of access and purpose limitation: *“Knowing who accesses my child’s data is key, and the kind of information they access should be strictly for their improvement.”*

#### Educational goals and employability pressure.

Faculty noted that student labor market anxiety translates into pressure on instructors, even when employer expectations remain poorly defined: *“Students keep asking which skills will still matter and which projects will be more lucrative. Companies don’t clearly communicate what those skills are [P9].”*

Participants also described how accreditation requirements and efficiency-driven institutional priorities can crowd out deeper learning: *“We are dragged by the madness of accreditations and results. This efficiency paradigm makes it hard to focus on deep learning [P21].”*

#### Parental inclusion and decision-making.

Parents who had experienced exclusion from the adoption process described learning about AI use in their children’s schools only incidentally: *“I kind of found out when my kid in high school wanted me to check how well she did. That’s when I found out, oh, it’s allowed in your school [P12].”*

Participants proposed concrete mechanisms for improving involvement, including online information sessions and structured surveys: *“Probably short surveys where parents could attend meetings online and probably give their own suggestions. Those would actually really make sense.”*

#### Need for structured dialogue and parent training.

Several parents reported a shift in their views over the course of the focus group itself, suggesting that Co-PALE can serve as a facilitation tool for structured stakeholder dialogue: *“For instance, for me right now, I see [AI] in both positive and negative light, because we can’t ignore the bad just because there’s some good in it… the positive is a little bit overriding the negative for me, which at the beginning of the discussion, it was not [P3].”*

One participant offered direct usability feedback, noting that a categorized structure would be preferable to a flat list of considerations—feedback consistent with the rubric-based design in Section 4: *“I think for me, this long list of questions is not very helpful. What would be actually helpful is to categorize it. So there are different categories here, like, in terms of helpfulness and usefulness, and the other one is in terms of the educational value, the other one is about equity [P2].”*

## References

1. B. G. Acosta-Enriquez, M. A. Arbulú Ballesteros, O. Huamaní Jordan, C. López Roca, and K. Saavedra Tirado Analysis of college students’ attitudes toward the use of chatgpt in their academic activities: effect of intent to use, verification of information and responsible use. BMC psychology 12 (1), pp. 255. Cited by: §A.2, §A.2, Appendix C.
2. A. O. Ajlouni, F. A. Wahba, and A. S. Almahaireh Students’ attitudes towards using chatgpt as a learning tool: the case of the university of jordan.. International Journal of Interactive Mobile Technologies 17 (18). Cited by: Appendix C, Appendix D.
3. I. Ajzen The theory of planned behavior. Organizational Behavior and Human Decision Processes. Cited by: Appendix D.
4. J. Ardies, S. De Maeyer, and D. Gijbels Reconstructing the pupils attitude towards technology-survey.. Design and Technology Education 18 (1), pp. 8–19. Cited by: Appendix D.
5. C. Baber, P. Kandola, I. Apperly, and E. McCormick Human-centred explanations for artificial intelligence systems. Ergonomics 68 (3), pp. 391–405. Cited by: §3.1.
6. D. Bardolf and S. Edelman AI company paid $4.3m as teaching tool at nyc schools touts ‘artificial’ reviews on website. New York Post. External Links: [Link](https://nypost.com/2024/03/23/us-news/ai-company-paid-4-3m-in-nyc-touts-artificial-reviews-on-website/) Cited by: §1.1.
7. A. Bell, O. Nov, and J. Stoyanovich Think about the stakeholders first! toward an algorithmic transparency playbook for regulatory compliance. Data & Policy 5, pp. e12. Cited by: §1.1, §3.1, §3.2.
8. M. Bernabei, S. Colabianchi, A. Falegnami, and F. Costantino Students’ use of large language models in engineering education: a case study on technology acceptance, perceptions, efficacy, and detection chances. Computers and Education: Artificial Intelligence 5, pp. 100172. Cited by: §A.2.
9. Q. Cai, Y. Lin, and Z. Yu Factors influencing learner attitudes towards chatgpt-assisted language learning in higher education. International Journal of Human–Computer Interaction, pp. 1–15. Cited by: Appendix C.
10. H. Carbonel and J. Jullien Emerging tensions around learning with llm-based chatbots: a chat approach. In Networked Learning Conference, Vol. 14. Cited by: Appendix C.
11. C. S. Chai, X. Wang, and C. Xu An extended theory of planned behavior for the modelling of chinese secondary school students’ intention to learn artificial intelligence. Mathematics 8 (11), pp. 2089. Cited by: Appendix D.
12. C. K. Y. Chan and W. Hu Students’ voices on generative ai: perceptions, benefits, and challenges in higher education. International Journal of Educational Technology in Higher Education 20 (1), pp. 43. Cited by: §A.2.
13. M. A. Chaudhry, M. Cukurova, and R. Luckin A transparency index framework for ai in education. In International Conference on Artificial Intelligence in Education, pp. 195–198. Cited by: §2.2, §3.2.
14. J. Chen, X. Lu, Y. Du, M. Rejtig, R. Bagley, M. Horn, and U. Wilensky Learning agent-based modeling with llm companions: experiences of novices and experts using chatgpt & netlogo chat. In Proceedings of the CHI Conference on Human Factors in Computing Systems, pp. 1–18. Cited by: §A.2, §A.2, §A.2, §A.2.
15. A. M. Conrad and D. Munro Relationships between computer self-efficacy, technology, attitudes and anxiety: development of the computer technology use scale (ctus). Journal of Educational Computing Research 39 (1), pp. 51–73. Cited by: Appendix D.
16. F. D. Davis, R. P. Bagozzi, and P. R. Warshaw User acceptance of computer technology: a comparison of two theoretical models. Management science 35 (8), pp. 982–1003. Cited by: Appendix C.
17. F. D. Davis Perceived usefulness, perceived ease of use, and user acceptance of information technology. MIS quarterly, pp. 319–340. Cited by: §A.2, Appendix C, Appendix D, Appendix D.
18. L. Ding, T. Li, S. Jiang, and A. Gapud Students’ perceptions of using chatgpt in a physics class as a virtual tutor. International Journal of Educational Technology in Higher Education 20 (1), pp. 63. Cited by: §A.2, §A.2, §A.3.
19. D. Domínguez Figaredo and J. Stoyanovich Responsible ai literacy: a stakeholder-first approach. Big Data & Society 10 (2), pp. 20539517231219958. Cited by: §3.1.
20. D. Domínguez Figaredo Data-driven educational algorithms pedagogical framing. Revista Iberoamericana de Educación a Distancia. Cited by: §3.2.
21. S. Donaldson After initially shunning artificial intelligence, nyc schools partner with microsoft on ai teaching assistant. City & State NY. External Links: [Link](https://www.cityandstateny.com/policy/2023/09/after-initially-shunning-artificial-intelligence-nyc-schools-partner-microsoft-ai-teaching-assistant/390292/) Cited by: §1.1.
22. S. Dube, S. Dube, B. M. Ndlovu, K. Maguraushe, L. Malungana, F. J. Kiwa, and M. Muduva Students’ perceptions of chatgpt in education: a rapid systematic literature review. In Science and Information Conference, pp. 258–279. Cited by: §2.1.
23. A. Eagly and S. Chaiken Attitude structure. Handbook of social psychology 1, pp. 269–322. Cited by: Appendix C.
24. J. S. Eccles and A. Wigfield From expectancy-value theory to situated expectancy-value theory: a developmental, social cognitive, and sociocultural perspective on motivation. Contemporary educational psychology 61, pp. 101859. Cited by: 5th item, Appendix C.
25. M. Elkhodr, E. Gide, R. Wu, and O. Darwish ICT students’ perceptions towards chatgpt: an experimental reflective lab analysis. STEM Education 3 (2), pp. 70–88. Cited by: §A.2.
26. J. Engle Would you want an a.i. tutor?. The New York Times. External Links: [Link](https://www.nytimes.com/2023/09/11/learning/would-you-want-an-ai-tutor.html) Cited by: §1.1, §1, footnote 1.
27. Y. Fu and Z. Weng Navigating the ethical terrain of ai in education: a systematic review on framing responsible human-centered ai practices. Computers and Education: Artificial Intelligence, pp. 100306. Cited by: §3.2.
28. S. Fukuda-Parr and E. Gibbons Emerging consensus on ‘ethical ai’: human rights critique of stakeholder guidelines. Global Policy 12, pp. 32–44. Cited by: §1.1.
29. S. Garcia-Mendez, F. de Arriba-Perez, and M. d. C. Somoza-Lopez A review on the use of large language models as virtual tutors. Science & Education, pp. 1–16. Cited by: §2.2.
30. W. M. Gardner and K. B. Melvin A scale for measuring attitude toward cheating. Bulletin of the Psychonomic Society 26 (5), pp. 429–432. Cited by: Appendix D.
31. A. Ghimire, J. Prather, and J. Edwards Generative ai in education: a study of educators’ awareness, sentiments, and influencing factors. arXiv preprint arXiv:2403.15586. Cited by: §A.2, §A.2, §A.2.
32. S. N. Hadie and M. S. Yusoff Assessing the validity of the cognitive load scale in a problem-based learning setting. Journal of Taibah University Medical Sciences 11 (3), pp. 194–202. Cited by: Appendix D.
33. K. Hill The professors are using chatgpt, and some students aren’t happy about it. The New York Times. External Links: [Link](https://www.nytimes.com/2025/05/14/technology/chatgpt-college-professors.html?unlocked_article_code=1.HE8.LLux._bvsV06MulKn&smid=url-share) Cited by: §1.1.
34. A. Homewood, S. Williams, N. Dreksler, J. Lidiard, M. Murray, L. Heim, M. Ziosi, S. Ó. hÉigeartaigh, M. Chen, K. Wei, et al. Third-party compliance reviews for frontier ai safety frameworks. arXiv preprint arXiv:2505.01643. Cited by: §4.2, §4.
35. E. J. Instefjord and E. Munthe Educating digitally competent teachers: a study of integration of professional digital competence in teacher education. Teaching and teacher education 67, pp. 37–45. Cited by: Appendix C.
36. N. Iqbal, H. Ahmed, and K. A. Azhar Exploring teachers’ attitudes towards using chatgpt. Global Journal for Management and Administrative Sciences 3 (4), pp. 97–111. Cited by: §A.2, §A.2, §A.2.
37. M. Jansson, K. Tian, S. Hrastinski, and O. Engwall An initial exploration of semi-automated tutoring: how ai could be used as support for online human tutors. In Networked Learning Conference, Vol. 14. Cited by: §A.2, §A.2.
38. I. Jurenka, M. Kunesch, K. R. McKee, D. Gillick, S. Zhu, S. Wiltberger, S. M. Phal, K. Hermann, D. Kasenberg, A. Bhoopchand, et al. Towards responsible development of generative ai for education: an evaluation-driven approach. arXiv preprint arXiv:2407.12687. Cited by: §3.2.
39. E. Kallina, T. Bonhé, and J. Singh Stakeholder participation for responsible AI development: disconnects between guidance and current practice. In Proceedings of the 2025 ACM Conference on Fairness, Accountability, and Transparency, pp. 1060–1079. External Links: [Document](https://dx.doi.org/10.1145/3715275.3732069) Cited by: §3.1.
40. M. Kashif, M. Ammar, A. Sellami, T. K. Chiu, S. A. Abbasi, and Z. Ahmad Teachers’ perspectives on ai integration in k-12 education: challenges, opportunities, and preliminary assessment model–a systematic review. Computers in the Schools, pp. 1–27. Cited by: §2.1.
41. M. Kazemitabaar, R. Ye, X. Wang, A. Z. Henley, P. Denny, M. Craig, and T. Grossman CodeAid: evaluating a classroom deployment of an llm-based programming assistant that balances student and educator needs. arXiv preprint arXiv:2401.11314. Cited by: §A.2, §A.2, §A.2, §A.3.
42. S. A. Khairullah, S. Harris, H. J. Hadi, R. A. Sandhu, N. Ahmad, and M. A. Alshara Implementing artificial intelligence in academic and administrative processes through responsible strategic leadership in the higher education institutions. In Frontiers in Education, Vol. 10, pp. 1548104. Cited by: §1.
43. A. Kowalska-Pyzalska Diffusion of innovative energy services: consumers’ acceptance and willingness to pay. Elsevier. Cited by: Appendix C, Appendix C.
44. S. Lau and P. Guo From” ban it till we understand it” to” resistance is futile”: how university programming instructors plan to adapt as more students use ai code generation and explanation tools such as chatgpt and github copilot. In Proceedings of the 2023 ACM Conference on International Computing Education Research-Volume 1, pp. 106–121. Cited by: §A.2.
45. C. Lee, J. Myung, J. Han, J. Jin, and A. Oh Learning from teaching assistants to program with subgoals: exploring the potential for ai teaching assistants. arXiv preprint arXiv:2309.10419. Cited by: §A.2.
46. C. Leiter, R. Zhang, Y. Chen, J. Belouadi, D. Larionov, V. Fresen, and S. Eger Chatgpt: a meta-analysis after 2.5 months. Machine Learning with Applications 16, pp. 100541. Cited by: §2.1.
47. J. Leppink, F. Paas, C. P. Van der Vleuten, T. Van Gog, and J. J. Van Merriënboer Development of an instrument for measuring different types of cognitive load. Behavior research methods 45, pp. 1058–1072. Cited by: Appendix D.
48. S. Liaw Understanding computers and the internet as a work assisted tool. Computers in Human Behavior 23 (1), pp. 399–414. Cited by: Appendix C.
49. S. Liaw Investigating students’ perceived satisfaction, behavioral intention, and effectiveness of e-learning: a case study of the blackboard system. Computers & education 51 (2), pp. 864–873. Cited by: Appendix C.
50. A. Lieb and T. Goel Student interaction with newtbot: an llm-as-tutor chatbot for secondary physics education. In Extended Abstracts of the CHI Conference on Human Factors in Computing Systems, pp. 1–8. Cited by: §A.2.
51. C. K. Lo What is the impact of chatgpt on education? a rapid review of the literature. Education Sciences 13 (4), pp. 410. Cited by: §2.1.
52. B. Louie, E. A. Bjorling, A. C. Kuo, and P. Alves-Oliveira Designing for culturally responsive social robots: an application of a participatory framework. Frontiers in Robotics and AI 9, pp. 983408. Cited by: §A.3, §3.2.
53. R. Luckin, M. Cukurova, C. Kent, and B. du Boulay Empowering educators to be ai-ready. Computers and Education: Artificial Intelligence 3, pp. 100076. Cited by: §2.2.
54. C. Meske, E. Bunde, J. Schneider, and M. Gersch Explainable artificial intelligence: objectives, stakeholders, and future research opportunities. Information systems management 39 (1), pp. 53–63. Cited by: §3.1.
55. C. Mitcham Thinking through technology: the path between engineering and philosophy. University of Chicago Press. Cited by: Appendix C.
56. R. H. Mogavi, C. Deng, J. J. Kim, P. Zhou, Y. D. Kwon, A. H. S. Metwally, A. Tlili, S. Bassanelli, A. Bucchiarone, S. Gujar, et al. ChatGPT in education: a blessing or a curse? a qualitative study exploring early adopters’ utilization and perceptions. Computers in Human Behavior: Artificial Humans 2 (1), pp. 100027. Cited by: §2.1.
57. A. M. Mohamed Exploring the potential of an ai-based chatbot (chatgpt) in enhancing english as a foreign language (efl) teaching: perceptions of efl faculty members. Education and Information Technologies 29 (3), pp. 3195–3217. Cited by: §A.2, §A.2, §A.2, §A.2.
58. M. Murad Back to basics: revisiting the responsible ai framework. Towards Data Science. Note: Accessed on May 1, 2025 External Links: [Link](https://towardsdatascience.com/back-to-basics-revisiting-the-responsible-ai-framework-847fd3ec860b/) Cited by: §3.2.
59. New York City Department of Education Guidance on artificial intelligence. Note: https://www.schools.nyc.gov/about-us/vision-and-mission/artificial-intelligence/guidance-on-artificial-intelligenceAccessed: May 2026 Cited by: §1.1.
60. S. D. of Palm Beach County Khanmigo Brings AI-Powered Assistance to the Classroom for Students and Teachers. Note: https://www.youtube.com/watch?v=-gqWP9HP7Q8[Online; accessed 18-November-2024] Cited by: §A.3.
61. E. Ogbo-Gebhardt and O. Ogbo Using a Large Language Model-Powered Assistant in Teaching: Stories of Acceptance, Use, and Impact among Ethnic Minority Students. 24th ITS Biennial Conference, Seoul 2024. New bottles for new wine: digital transformation demands new policies and strategies Technical Report 302517, International Telecommunications Society (ITS). External Links: [Link](https://ideas.repec.org/p/zbw/itsb24/302517.html), [Document](https://dx.doi.org/) Cited by: §A.2, §A.3.
62. B. Ozfidan, D. A. S. El-Dakhs, and L. A. Alsalim The use of ai tools in english academic writing by saudi undergraduates.. Contemporary Educational Technology 16 (4). Cited by: §1.
63. Parent Coalition for Student Privacy Statement on NYC DOE artificial intelligence guidance. Note: https://www.studentprivacymatters.orgAccessed: May 2026 Cited by: §1.1.
64. R. Pekrun, E. Vogl, K. R. Muis, and G. M. Sinatra Measuring emotions during epistemic activities: the epistemically-related emotion scales. Cognition and Emotion 31 (6), pp. 1268–1276. Cited by: Appendix D.
65. H. U. Rahiman and R. Kodikal Revolutionizing education: artificial intelligence empowered learning in higher education. Cogent Education 11 (1), pp. 2293431. Cited by: §1.
66. R. Ravaglia Microsoft joins khan academy to bring free ai to k-12 educators. Forbes. External Links: [Link](https://www.forbes.com/sites/rayravaglia/2024/05/21/microsoft-joins-khan-academy-to-bring-free-ai-to-k-12-educators/) Cited by: §1.
67. J. T. Richards, D. Piorkowski, M. Hind, S. Houde, A. Mojsilovic, and K. R. Varshney A human-centered methodology for creating ai factsheets.. IEEE Data Eng. Bull. 44 (4), pp. 47–58. Cited by: §3.1.
68. M. P. Rogers, H. M. Hillberg, and C. L. Groves Attitudes towards the use (and misuse) of chatgpt: a preliminary study. In Proceedings of the 55th ACM Technical Symposium on Computer Science Education V. 1, pp. 1147–1153. Cited by: §A.2.
69. K. Rosenblatt New york city public schools remove chatgpt ban. NBC News. External Links: [Link](https://www.nbcnews.com/tech/chatgpt-ban-dropped-new-york-city-public-schools-rcna85089) Cited by: §1.
70. S. A. Sair and R. Q. Danish Effect of performance expectancy and effort expectancy on the mobile commerce adoption intention through personal innovativeness among pakistani consumers. Pakistan Journal of Commerce and social sciences (PJCSS) 12 (2), pp. 501–520. Cited by: §A.2.
71. M. Sallam, N. A. Salim, M. Barakat, K. Al-Mahzoum, B. Ala’a, D. Malaeb, R. Hallit, S. Hallit, et al. Assessing health students’ attitudes and usage of chatgpt in jordan: validation study. JMIR medical education 9 (1), pp. e48254. Cited by: Appendix D.
72. C. Schreiner and S. Sjøberg Sowing the seeds of rose: background, rationale, questionnaire development and data collection for rose (the relevance of science education): a comparative study of students’ views of science and science education. Acta didactica http://urn. nb. no/URN: NBN: no-14449. Cited by: Appendix D.
73. M. Schrepp, A. Hinderks, and J. Thomaschewski Design and evaluation of a short version of the user experience questionnaire (ueq-s). International Journal of Interactive Multimedia and Artificial Intelligence 4, pp. 103. External Links: [Document](https://dx.doi.org/10.9781/ijimai.2017.09.001) Cited by: Appendix D.
74. S. Shakib Kotamjani, S. Shirinova, and M. Fahimirad Lecturers perceptions of using artificial intelligence in tertiary education in uzbekistan. In Proceedings of the 7th International Conference on Future Networks and Distributed Systems, pp. 570–578. Cited by: Appendix C.
75. A. Shoufan Exploring students’ perceptions of chatgpt: thematic analysis and follow-up survey. IEEE Access. Cited by: §1.
76. N. Singer In classrooms, teachers put a.i. tutoring bots to the test. The New York Times. External Links: [Link](https://www.nytimes.com/2023/06/26/technology/newark-schools-khan-tutoring-ai.html) Cited by: §A.3.
77. M. Smakman and E. A. Konijn Robot tutors: welcome or ethically questionable?. In Robotics in Education: Current Research and Innovations 10, pp. 376–386. Cited by: §A.3.
78. C. E. Smith, A. Bezabih, S. Nourriz, B. Wu, and G. Fierro Toward llm-powered robots in engineering education. Cited by: §A.2.
79. J. Strijbos, S. Narciss, and K. Dünnebier Peer feedback content and sender’s competence level in academic writing revision tasks: are they critical for feedback perceptions and efficiency?. Learning and instruction 20 (4), pp. 291–303. Cited by: Appendix D.
80. W. Suh and S. Ahn Development and validation of a scale measuring student attitudes toward artificial intelligence. Sage Open 12 (2), pp. 21582440221100463. Cited by: Appendix D.
81. J. Svenningsson, M. Hultén, and J. Hallström Understanding attitude measurement: exploring meaning and use of the patt short questionnaire. International journal of technology and design education 28, pp. 67–83. Cited by: Appendix D.
82. J. Svenningsson The mitcham score: quantifying students’ descriptions of technology. International Journal of Technology and Design Education 30 (5), pp. 995–1014. Cited by: Appendix C.
83. K. Tamilmani, N. P. Rana, S. F. Wamba, and R. Dwivedi The extended unified theory of acceptance and use of technology (utaut2): a systematic literature review and theory evaluation. International Journal of Information Management 57, pp. 102269. Cited by: Appendix C.
84. M. Turner, B. Kitchenham, P. Brereton, S. Charters, and D. Budgen Does the technology acceptance model predict actual use? a systematic literature review. Information and software technology 52 (5), pp. 463–479. Cited by: Appendix C.
85. J. J. Van Merrienboer and J. Sweller Cognitive load theory and complex learning: recent developments and future directions. Educational psychology review 17, pp. 147–177. Cited by: Appendix D.
86. V. Venkatesh, M. G. Morris, G. B. Davis, and F. D. Davis User acceptance of information technology: toward a unified view. MIS quarterly, pp. 425–478. Cited by: §A.2, §A.2, Appendix C.
87. V. Venkatesh, J. Y. Thong, and X. Xu Consumer acceptance and use of information technology: extending the unified theory of acceptance and use of technology. MIS quarterly, pp. 157–178. Cited by: Appendix C.
88. M.J. Vries, de Techniek in het natuurkunde-onderwijs. Phd Thesis 1 (Research TU/e / Graduation TU/e), Technische Universiteit Eindhoven, Applied Physics and Science Education, (Nederlands). External Links: [Document](https://dx.doi.org/10.6100/IR279995) Cited by: Appendix D.
89. H. Wang and V. Blok Why putting artificial intelligence ethics into practice is not enough: towards a multi-level framework. Big Data & Society 12 (2), pp. 20539517251340620. Cited by: §4.2.
90. Y. Wang, M. Xiong, and H. Olya Toward an understanding of responsible artificial intelligence practices. In Proceedings of the 53rd hawaii international conference on system sciences, pp. 4962–4971. Cited by: §3.1.
91. S. Watson and J. Romic ChatGPT and the entangled evolution of society, education, and technology: a systems theory perspective. European Educational Research Journal, pp. 14749041231221266. Cited by: §1.
92. J. L. Weber, B. Martinez Neda, K. Carbajal Juarez, J. Wong-Ma, S. Gago-Masague, and H. Ziv Measuring cs student attitudes toward large language models. In Proceedings of the 55th ACM Technical Symposium on Computer Science Education V. 2, pp. 1846–1847. Cited by: §A.2.
93. J. Woithe and O. Filipec Understanding the adoption, perception, and learning impact of chatgpt in higher education: a qualitative exploratory case study analyzing students’ perspectives and experiences with the ai-based large language model. Cited by: §A.2.
94. K. Woodruff, J. Hutson, and K. Arnone Perceptions and barriers to adopting artificial intelligence in k-12 education: a survey of educators in fifty states. In Reimagining Education - The Role of E-learning, Creativity, and Technology in the Post-pandemic Era, Cited by: §1.
95. Y. Xiao and Y. Zhi An exploratory study of efl learners’ use of chatgpt for language learning tasks: experience and perceptions. Languages 8 (3), pp. 212. Cited by: Appendix C.
96. S. Yamkovenko Top ai-in-education moments of 2023: the year artificial intelligence dominated education news. Khan Academy Blog. External Links: [Link](https://blog.khanacademy.org/khanmigo-top-ai-in-education-moments-of-2023-the-year-artificial-intelligence-dominated-education-news-kl/) Cited by: §1.1, §1.
97. R. Yilmaz and F. G. K. Yilmaz Augmented intelligence in programming learning: examining student views on the use of chatgpt for programming learning. Computers in Human Behavior: Artificial Humans 1 (2), pp. 100005. Cited by: §A.3.
98. Y. Yin, S. Karumbaiah, and S. Acquaye Responsible AI in education: understanding teachers’ priorities and contextual challenges. In Proceedings of the 2025 ACM Conference on Fairness, Accountability, and Transparency, pp. 2705–2727. External Links: [Document](https://dx.doi.org/10.1145/3715275.3732176) Cited by: §3.1.
99. E. Zeide Robot teaching, pedagogy, and policy. Oxford Handbook of Ethics of AI. Cited by: §A.3, §1.1, §3.2.
100. H. Zhang, J. Xie, C. Wu, J. Cai, C. Kim, and J. M. Carroll The future of learning: large language models through the lens of students. arXiv preprint arXiv:2407.12723. Cited by: §A.2.
101. A. Zimmerman NYC withdraws $1.9 million proposal for ai reading tutor after criticism from finance watchdog. Chalkbeat. External Links: [Link](https://www.chalkbeat.org/newyork/2024/12/18/nyc-pulls-pep-contract-for-ai-reading-tutor-eps-learning/) Cited by: §1.1.

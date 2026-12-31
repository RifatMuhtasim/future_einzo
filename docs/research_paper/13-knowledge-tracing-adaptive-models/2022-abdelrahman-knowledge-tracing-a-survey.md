---
title: "Knowledge Tracing: A Survey"
authors: ["Ghodai Abdelrahman", "Qing Wang", "Bernardo Pereira Nunes"]
year: 2022
venue: "arXiv preprint (check for a later peer-reviewed version)"
doi: ""
url: "https://arxiv.org/abs/2201.06953"
licence: "CC BY 4.0"
content: full-text
scope: international
theme: 13-knowledge-tracing-adaptive-models
source: "arXiv (HTML version)"
retrieved: 2026-12-31
---

# Knowledge Tracing: A Survey

**Authors:** Ghodai Abdelrahman, Qing Wang, Bernardo Pereira Nunes  
**Year:** 2022  
**Published in:** arXiv preprint (check for a later peer-reviewed version)  
**Link:** <https://arxiv.org/abs/2201.06953>  
**Licence:** CC BY 4.0  
**Content:** Full text. Converted to markdown with images left out.

---

## Abstract

Humans ability to transfer knowledge through teaching is one of the essential aspects for human intelligence. A human teacher can track the knowledge of students to customize the teaching on students needs. With the rise of online education platforms, there is a similar need for machines to track the knowledge of students and tailor their learning experience. This is known as the Knowledge Tracing (KT) problem in the literature. Effectively solving the KT problem would unlock the potential of computer-aided education applications such as intelligent tutoring systems, curriculum learning, and learning materials' recommendation. Moreover, from a more general viewpoint, a student may represent any kind of intelligent agents including both human and artificial agents. Thus, the potential of KT can be extended to any machine teaching application scenarios which seek for customizing the learning experience for a student agent (i.e., a machine learning model). In this paper, we provide a comprehensive and systematic review for the KT literature. We cover a broad range of methods starting from the early attempts to the recent state-of-the-art methods using deep learning, while highlighting the theoretical aspects of models and the characteristics of benchmark datasets. Besides these, we shed light on key modelling differences between closely related methods and summarize them in an easy-to-understand format. Finally, we discuss current research gaps in the KT literature and possible future research and application directions.

###### Keywords:

## 1. INTRODUCTION

Teaching is a vital activity to facilitate transfer of knowledge. It is well-known that one key factor of teaching is the ability of human teachers to track the learning progress of their students. This ability allows human teachers to adjust their teaching pace, materials and methodology to maximize the knowledge growth of each individual student. Over the past 30 years, a variety of online education platforms such as Massive Open Online Courses (MOOCs) (Vardi, 2012), intelligent tutoring systems (Psotka et al., 1988), and educational games (Long and Aleven, 2017a) have emerged to complement and sometimes completely replace conventional education systems. The COVID-19 pandemic, for example, has challenged conventional classroom-based teaching and sped up digital transformation in education systems. To alleviate the disruption of COVID-19, teachers and students around the world had to rapidly adjust to an online education mode. However, while there is a pressing need for teaching using computer technologies, technology-enhanced teaching has also posed new challenges, one of which is *how to effectively track the learning progress of a student through their online interaction with teaching materials* – a challenge known as the *Knowledge Tracing* (KT) problem (Anderson et al., 1986; Villano, 1992a; Anderson et al., 1990). In a nutshell, KT aims to observe, represent, and quantify a student’s knowledge state, e.g., the mastery level of skills underlying the teaching materials.

Figure 1. An example scenario for knowledge tracing in an Intelligent Tutoring System (ITS). *(image not included; see the original paper)*

To better understand the KT problem, let us consider the learning activity depicted in Figure 1. It shows an interaction scenario between a student and an Intelligent Tutoring System (ITS) in which the student is given a sequence of questions taken from a question set $\{q_{1},q_{2},q_{3},q_{4}\}$ and asked to answer these questions. During the interaction, the ITS estimates the student’s knowledge states over the skills $\{k_{1},k_{2},k_{3},k_{4}\}$ (e.g., math skills such as addition, subtraction and multiplication) that are required to answer these questions. However, capturing a student’s knowledge state is a challenging task due to several reasons:

- Each question might require more than one *skill*, which adds complexity to trace knowledge states. For instance, as shown by the arrows going from skills to questions in Figure 1, question $q_{2}$ requires the skills $\{k_{1},k_{3}\}$. It is worth noting that *skill* is also referred to as *knowledge component* in some previous studies (Liu et al., 2021b).
- Dependency among skills is another important factor to consider when tackling the KT problem. For example, although $q_{3}$ requires only skill $k_{2}$, skills $k_{1}$ and $k_{4}$ are prerequisites for skill $k_{2}$ according to the dependency graph shown in Figure 1. Thus, the mastery level of skills required by the question $q_{3}$ should also consider $k_{1}$ and $k_{4}$, in addition to skill $k_{2}$.
- A student’s forgetting behavior (Ebbinghaus, 2013) may result in decaying their knowledge over skills. By modeling forgetting features, skills can be ranked by their relevance to forgetting. For example, the bottom of Figure 1 shows that skill $k_{1}$ is least affected by forgetting when the latest question $q_{1}$ is reached, whereas skill $k_{2}$ is the most affected one.

Historically, the notion of knowledge tracing was introduced by Anderson et al. in a technical report (Anderson et al., 1986) for cognitive modeling and intelligent tutoring in 1986, which was later published in the *Artificial Intelligence* journal in 1990 (Anderson et al., 1990). Since then, many attempts have been made to design machine learning models for solving the KT problem. Early attempts (Villano, 1992a; de Baker et al., 2008a) followed Bayesian inference approaches, which usually relied on oversimplifying the model assumptions (e.g., assuming only one skill) to make the posterior computation tractable. Later, with the rise of classic machine learning methods such as logistic regression models (Wright, 1995), another direction followed by KT is to use parametric factor analysis approaches which trace a student’s knowledge states and perform the answer prediction based on modeling a variety of factors (Cen et al., 2006; Cen et al., 2008; Pavlik et al., 2009), including: (1) aspects about students such as prior knowledge, learning capacity, or learning rate; (2) aspects about learning materials such as familiarity, number of previous practices, or difficulty; (3) aspects about a learning environment itself such as the nature of the learning channel (paper- or computer-based) and the temporal context of the practice time (within an examination period or a regular study period). In addition to these, psychological studies about the learning behavior (Murray et al., 2013) and forgetting behavior (Jr. and Anderson, 2005) of students have also suggested additional factors, such as the time lapse between a student’s different interactions and the number of times on practicing learning materials, to be considered when tracing knowledge states. It is worth noting that this direction of KT is still active (Vie and Kashima, 2019; Gan et al., 2020) and is considered as an alternative to the recent state-of-the-art approaches based on deep learning.

Motivated by breakthroughs achieved by deep learning techniques (LeCun et al., 2015), deep learning KT models have emerged rapidly. Piech et al. (Piech et al., 2015) has pioneered this direction of research and revealed the power of deep learning techniques for knowledge tracing. They proposed a model called Deep Knowledge Tracing (DKT) which applies Recurrent Neural Networks (RNNs) (Lipton et al., 2015) to capture temporal dynamics in a sequence of interactions between questions and answers by a student, and based on that, to predict the student’s answer for a new question. Empirical results showed that DKT outperformed traditional KT models on several benchmark datasets. This attempt highlighted the potential of using deep learning models in addressing the KT problem. In recent years, an increasing number of studies have exploited the development of deep learning KT models from different perspectives, including:

- **Memory structures.** Inspired by memory-augmented neural networks (Graves et al., 2014; Miller et al., 2016), deep learning KT models have been extended by augmenting more powerful memory structures, typically key-value memory, for capturing knowledge states dynamically at a finer granularity such as the mastery level of each individual skill (e.g. (Zhang et al., 2017; Abdelrahman and Wang, 2019)).
- **Attention mechanisms.** Inspired by the *Transformer* architecture (Vaswani et al., 2017) and some further developments in natural language processing applications, attention mechanisms have been incorporated into deep learning KT models for capturing the relationships among questions and their relevance to a student’s knowledge states (e.g. (Pandey and Karypis, 2019; Ghosh et al., 2020; Choi et al., 2020a; Shin et al., 2021; Pandey and Srivastava, 2020)).
- **Graph representation learning.** Inspired by the representational power of graph learning techniques such as Graph Neural Networks (Scarselli et al., 2009a; Kipf and Welling, 2017), deep learning KT models have been equipped with graph learning techniques to leverage the rich structural information from graphs that can flexibly model relationships among questions and skills (e.g. (Nakagawa et al., 2019; Yang et al., 2020; Tong et al., 2020a)).
- **Textual features.** Question text may potentially contain a great wealth of information such as skills required by questions, difficulty of questions, and relationships between questions. Several deep learning KT models have leveraged textual features from question text for learning question representations and tracing a student’s knowledge states (e.g. (Yin et al., 2019; Su et al., 2018; Liu et al., 2021a)).
- **Forgetting features.** Motivated by the *learning curve theory* (Murray et al., 2013), a recent trend in developing deep learning KT models is to incorporate forgetting features so that a student’s forgetting behavior can be taken into consideration for knowledge tracing (e.g. (Nagatani et al., 2019; Chen et al., 2017; Abdelrahman and Wang, 2021a)).

These studies facilitate a seamless translation of breakthroughs in deep learning techniques into the KT domain. So far, deep learning KT models have achieved the state-of-the-art results on the majority of benchmark datasets for knowledge tracing (a summary of the results obtained by different KT models is presented in Table 7).

### 1.1. Contributions

This paper performs a detailed survey that reviews, summarizes, classifies, and analyzes KT methods both from the traditional machine learning perspective and the recent deep learning perspective. It also presents KT benchmark datasets and applications. The main contributions are as follows:

- We highlight the key categories of KT methods and compare their architectures over multiple aspects including model design, knowledge state representation, assumptions for relationships between questions and skills, and consideration of student’s forgetting behavior.
- We present the chronic evolution for each KT category and discuss how each method is extended on the previous work.
- We summarize the characteristics of well-known KT datasets and compare the performance of key KT methods on each dataset by consolidating results from the relevant literature.
- We discuss application areas of KT that are not well explored currently to help derive future research directions in new venues.

Note that a recent KT survey has been presented by Liu et al. (Liu et al., 2021b). Despite their contributions to the field, our survey differs in depth and topics covered. The most notable differences are the comprehensive coverage of KT models; an important discussion on the differences in representation learning techniques related to key aspects of KT (such as knowledge state, forgetting behaviors, and knowledge components); an in-depth coverage of the KT datasets used by the relevant literature highlighting their similarities and issues; and, an extensive report of the results obtained by different KT models which allows future and accurate comparisons between them.

### 1.2. Scope and Structure

This paper surveys the knowledge tracing literature to answer the following five research questions:

- **[RQ1]**: What is the historical overview for the development of traditional KT techniques?
- **[RQ2]**: What are the key deep learning techniques that have been applied for solving the KT problem?
- **[RQ3]**: What are the datasets collected, pre-processed, and used for benchmarking KT tasks in the literature?
- **[RQ4]**: What are the different application areas that can benefit from the studies on KT?
- **[RQ5]**: What are the future research opportunities and challenges in KT?

In the following sections, we discuss each of these five research questions in detail, as illustrated in Figure 2. To answer RQ1, we first survey the history of traditional KT techniques by summarizing the relevant studies and analysing their connections in Section 2. Then, we investigate different types of deep learning techniques being proposed in the literature for solving the KT problem with respect to RQ2, which results in a taxonomy of deep learning KT models. For each type of deep learning techniques, we discuss their key assumptions and analyze their differences and connections. After that, in Section 3, we conduct a comprehensive analysis on the datasets in terms of data collection, pre-processing, characteristics, and the ground truth information, which answers RQ3. For RQ4, we discuss several types of KT applications in Section 4, particularly in relating to how KT techniques can enhance students’ personalized learning experience and performance. Finally, we explore future research directions for KT which may enrich the field of study and provide a broad understanding of opportunities and limitations of existing KT models with respect to RQ5 in Section 5 and conclude the paper.

Figure 2. Scope and structure of the survey. *(image not included; see the original paper)*

## 2. CATEGORIZATION OF KNOWLEDGE TRACING MODELS

This section introduces a comprehensive categorization for the KT models according to the related works found in the literature. Generally speaking, there are two broad categories: (1) *Traditional Knowledge Tracing Models*; and, (2) *Deep Learning Knowledge Tracing Models*.

### 2.1. Traditional Knowledge Tracing Models

Traditionally, there are two popular lines of research for knowledge tracing: the *Bayesian Knowledge Tracing* and the *Factor Analysis Models*. Figure 3 provides an overview for major traditional knowledge tracing models that have been developed in the KT literature.

Figure 3. An overview of traditional knowledge tracing models. *(image not included; see the original paper)*

#### 2.1.1. **Bayesian Knowledge Tracing**

*Bayesian Knowledge Tracing* (BKT) was motivated by the concepts of *mastery learning* (Corbett, 2000). Mastery learning assumes that all students can practise on a skill such that it may lead to mastery of that skill if two conditions are satisfied: (a) knowledge is appropriately described as a hierarchy of skills; and, (b) learning experiences are structured to ensure that students master skills lower than those higher in the hierarchy (Corbett and Anderson, 1994a).

BKT models often use a probabilistic graphical model such as Hidden Markov Model (de Baker et al., 2008b) and Bayesian Belief Network (Villano, 1992b) to trace students’ changing knowledge states as they practise skills. Central to these models is the Bayes’ theorem that, for two events $A$ and $B$, the following holds:

$$p(A|B)=\frac{p(B|A)p(A)}{p(B)}.$$

In what follows we discuss the standard Bayesian approaches and their variations.

- **Standard BKT Model** The first BKT model was introduced by Corbett and Anderson in 1994 (Corbett and Anderson, 1994a). The proposed model associates a skill with a binary knowledge state: $\{unlearned,learned\}$. This model only considers transitions from the unlearned state to the learned state, overlooking the forgetting theory (i.e., the probability of transition from a learned state to an unlearned state is always zero). Additionally, note that a student may make a mistake while in a learned state or guess correctly in an unlearned state. We refer to this model as the *standard BKT model* from now on. Parameter Description $p(L_{0})$ Probability of skill mastery by a student before learning $p(T)$ Probability of transition from an unlearned state to a learned state $p(S)$ Probability of slipping by a student in a learned state $p(G)$ Probability of guessing correctly by a student in an unlearned state Table 1. Four types of model parameters used in BKT There are two types of variables in the standard BKT model: (1) the *Binary latent variables* which represent the knowledge states of a given student (i.e., a single variable per skill indicating *learned state* and *unlearned state*); and, (2) the *Binary observed variables* which represent how students attempt questions (i.e., a variable per question indicating whether a question is answered correctly or not). Figure 4 shows four types of model parameters in the standard BKT model. For each skill, there is one set of four corresponding parameters. At each time step $n\geq 1$, the model estimates the probability $p(L_{n})$ of skill mastery by a student by: (2) $p(L_{n})=Posterior(L_{n-1})+(1-Posterior(L_{n-1}))\ast p(T),$ where Posterior $(L_{n-1})$ is the posterior probability of being in a learned state given the observation to the $n$ -th attempt by a student, calculated as: $\hskip-241.84842ptPosterior(L_{n-1})=$ $\hskip 56.9055pt\begin{cases}\dfrac{p(L_{n-1})\ast(1-p(S))}{p(L_{n-1})\ast(1-p(S))+(1-p(L_{n-1}))\ast p(G)}\text{ if the $n$-th attempt is \emph{correct};}\\ \dfrac{p(L_{n-1})\ast p(S)}{p(L_{n-1})\ast p(S)+(1-p(L_{n-1}))\ast(1-p(G))}\text{ otherwise.}\end{cases}$ Hence, the probability of a student to correctly answer a question at each time step $n$ is the sum of the probability of either mastering the skill but making a “slip” or not mastering the skill but making a correct “guess”, as formulated by: (3) $p(L_{n})\ast(1-p(S))+(1-p(L_{n}))\ast p(G)).$ Figure 4a shows the standard BKT model with one skill node $k$. Starting with the prior probability $p(L_{0})$ of skill mastery, the latent variable for skill $k$ is transitioned from one time step $t-1$ to the next time step $t$ based on the probability $p(T)$. The corresponding observed variable $y$ represents the answer node, i.e., how a student attempts questions that require skill $k$, which is based on the probabilities $p(G)$ and $p(S)$. Figure 4. Comparing the model architectures between (a) BKT and (b) DBKT, where latent variables for skills at the time step $t$ are denoted as $k_{i}^{t}$ and their correspondingly observed variables for answers at the time step $t$ are denoted as $y^{t}_{i}$.
- **Individualized BKT Model** One limitation of the standard BKT model is that it has no model parameters specific to students. All students are assumed to have the same prior knowledge and the same learning rate for any skill. As a result, the standard BKT model may underestimate the learning performance for above-average students, but overestimate the learning performance for below-average students (Corbett and Anderson, 1994a). To alleviate this limitation, several attempts (Corbett and Anderson, 1994a; Pardos and Heffernan, 2010a; Lee and Brunskill, 2012; Yudelson et al., 2013; Khajah et al., 2014b) have been made to extend the standard BKT model by introducing student-specific parameters. Corbett and Anderson (Corbett and Anderson, 1994a) considered to add individual weights for each student, one weight corresponding to each of the four parameter types in the standard BKT model. Pardos and Heffernan (Pardos and Heffernan, 2010a) focused on individualizing the prior probability of skill mastery $p(L_{0})$ heuristically for each student. Lee and Brunskill (Lee and Brunskill, 2012) also individualized the four parameter types in the standard BKT model for students; nonetheless, the combined effects of skill-specific and student-specific parameters were unexplored. Yudelson et al. (Yudelson et al., 2013) introduced an approach for individualizing BKT models that account for student differences with respect to two types of model parameters, the prior probability of skill mastery $p(L_{0})$ and the probability of transition $p(T)$. The idea was to first define student-specific parameters and skill-specific parameters. Then, the gradients were explicitly computed in terms of both student-specific and skill-specific parameters. The underlying Hidden Markov Model remains unchanged. It turns out that adding student-specific parameter for $p(T)$ is more beneficial for the model accuracy than adding student-specific parameter for $p(L_{0})$. Later, Khajah et al. (Khajah et al., 2014b) proposed to extend the standard BKT model by personalizing the guess and slip probabilities $p(G)$ and $p(S)$ based on student ability and problem difficulty. Compared to the standard BKT model, the individualized models can provide better correlation between actual and expected accuracy among students, leading to more effective decisions or improving the accuracy of predicting student performance. Table 2 summarizes the skill- and student-specific parameters used in the individualized BKT models. Parameter (Corbett and Anderson, 1994a) (Pardos and Heffernan, 2010a) (Lee and Brunskill, 2012) (Yudelson et al., 2013) (Khajah et al., 2014b) skill student skill student skill student skill student skill student $p(L_{0})$ $\checkmark$ $\checkmark$ $\checkmark$ $\checkmark$ - $\checkmark$ $\checkmark$ $\checkmark$ $\checkmark$ - $p(T)$ $\checkmark$ $\checkmark$ $\checkmark$ - - $\checkmark$ $\checkmark$ $\checkmark$ $\checkmark$ - $p(S)$ $\checkmark$ $\checkmark$ $\checkmark$ - - $\checkmark$ $\checkmark$ - $\checkmark$ $\checkmark$ $p(G)$ $\checkmark$ $\checkmark$ $\checkmark$ - - $\checkmark$ $\checkmark$ - $\checkmark$ $\checkmark$ Table 2. Model parameters of individualized BKT models
- **Dynamic BKT Model** In the early years, the BKT models have assumed that each question requires only one skill and different skills are independent from each other (Corbett and Anderson, 1994a; Pardos and Heffernan, 2010a; Lee and Brunskill, 2012; Yudelson et al., 2013). Thus, these models cannot handle questions that require multiple skills, nor represent relationships between different skills. To address this limitation, Käser et al. (Käser et al., 2017) proposed to jointly model multiple skills and dependencies between different skills using *Dynamic Bayesian Network* (DBN). They aimed to capture prerequisite skill hierarchies within a single model, e.g., one skill is conditionally dependent on another skill if the former is a prerequisite for mastering the latter. Similar to the standard BKT model, DBN considers the same two types of variables: binary latent variables and binary observed variables. At each time step, a latent variable for each skill is associated with an observed variable. A forget probability $p(F)$ is introduced, in addition to the four types of model parameters $\{p(L_{0}),p(T),p(S),p(G)\}$ in the standard BKT model. Dependencies between different skills are learnt as weights **w** of a log-linear model. Let $f:X\times O\rightarrow\mathbb{R}^{d}$ denote a mapping from a latent space $X$ and an observed space $O$ to d-dimensional feature vectors, and $c$ be a normalizing constant. The objective of the log-linear model is to find the model parameters $\{p(L_{0}),p(T),p(S),p(G),p(F),\textbf{w}\}$ that maximize the likelihood of the joint probability of $x_{i}\in X$ and $y_{i}\in O$ as formulated below: $L(\textbf{w})=\sum_{i}ln\big(\sum_{x_{i}}exp(\textbf{w}^{\intercal}f(x_{i},y_{i})-c)\big).$ Figure 4b shows the Dynamic Bayesian Network (DBKT) with three skill nodes (denoted as $k_{1}$, $k_{2}$ and $k_{3}$). As indicated by the directed arrows, the latent variable for skill $k_{2}$ depends on the latent variable for skill $k_{1}$, and the latent variable for skill $k_{1}$ depends on the latent variable for skill $k_{3}$. Further, at each time step $t$, latent variables for skills depend on their latent variables in the previous time step $t-1$, while $y_{i}$ is the corresponding observed answer nodes.

#### 2.1.2. **Factor Analysis Models**

Factor analysis models are theoretically supported by the *Item Response Theory* (IRT) (Embretson and Reise, 2013), which has played a large role in educational assessment and measurement. The key idea is to estimate student performance by learning a function, usually a logistic function, based on various factors in a population of students who solve a set of problems. It is important to note that, although an item in the original IRT corresponds to a question involving a single skill, later works in this line have been generalized to considering an item that may involve multiple skills. The mapping between items and skills is often represented in the form of Q-matrix, i.e., an entry $q_{jk}$ in a Q-matrix is 1 if an item $j$ involves a skill $k$; or 0, otherwise. Q-matrix is commonly assumed as the side information.

- **Item Response Theory (IRT)** The history of IRT can be traced back to Thurston’s pioneering work in the 1920s (Lord et al., 1968) and several other works in the 1950s and 1960s (Green, 1951; Birnbaum, 1969; Andrich, 1981; Lord, 1951). IRT is built upon the following assumptions: (a) The probability that a student correctly answers an item can be formulated as an *item response function* based on the parameters of the student and the item; (b) The item response function monotonically increases with respect to the ability $\theta_{i}$ of a student $i$; (c) For a student with the ability $\theta_{i}$, items are considered conditionally independent. The *Rasch* model (Rasch, 1993) is often refereed to as the simplest IRT model, in which the item response function is defined by a one-parameter logistic regression (1PL) model. Let $\mathcal{L}(\cdot)$ be a logistic function. By taking into account a difficulty parameter $b_{j}$ that models the difficulty of an item $j$, the probability $p_{ij}$ that a student $i$ correctly answers an item $j$ is defined as: (4) $p_{ij}=\mathcal{L}\Big(\theta_{i}-b_{j}\Big)=\frac{exp^{(\theta_{i}-b_{j})}}{1+exp^{(\theta_{i}-b_{j})}}.$ Several multiple parameter logistic regression models have also been developed for IRT, e.g., a four-parameter logistic (4PL) model introduced by Barton and Lord (Barton and Lord, 1981): (5) $p_{ij}=c_{j}+(d_{j}-c_{j})\mathcal{L}\Big(a_{j}(\theta_{i}-b_{j})\Big)=c_{j}+(d_{j}-c_{j})\frac{exp^{a_{j}(\theta_{i}-b_{j})}}{1+exp^{a_{j}(\theta_{i}-b_{j})}},$ where $a_{j}$ is a discrimination parameter to model how well an item $j$ can differentiate students, $c_{j}$ is a guessing parameter to model the effect of guessing, and $d_{j}$ is a slipping parameter to model the effect of careless errors. IRT has been extended in many different directions. Wilson et al. (Wilson et al., 2016) proposed *Hierarchical IRT* (HIRT) and *Temporal IRT* (TIRT). HIRT exploits structure among questions by assuming that related questions (i.e., questions sharing similar skills) have difficulty parameters drawn from the same distribution. Different questions might vary in difficulty, but questions for trivial skills tend to be easier while ones for difficult skills tend to be harder. TIRT models each parameter in the logistic model (e.g., 4PL) as a time-varying stochastic process such as a *Wiener random* process (Szabados, 2010).
- **Additive Factor Model (AFM)** The *Additive Factor Model* (Cen et al., 2008), originated from *Learning Factors Analysis* (LFA) (Cen et al., 2006), is a logistic regression model under four assumptions: (1) the prior knowledge of students may vary; (2) students learn at the same rate; (3) some skills are more likely to be known than others; and, (4) some skills are easier to be learnt than others. In this model, a difficulty parameter $\beta_{k}$ and a learning rate parameter $\gamma_{k}$ are assigned for each skill $k$, respectively. The key idea of AFM is that the probability of answering an item correctly by a student is proportional to an additive combination of the ability of the student, the difficulty of skills involved in the item, and the amount of learning gained from each attempt. Let $K(j)$ be the set of skills involved in an item $j$, which can be obtained from a Q-matrix, and $T_{ik}$ be the number of times that a student $i$ has attempted on an item involving a skill $k$. AFM defines the probability of answering an item correctly by a student $i$ on an item $j$ as: (6) $p_{ij}=\mathcal{L}\Big(\theta_{i}+\sum_{k\in K(j)}(\beta_{k}+\gamma_{k}T_{ik})\Big).$
- **Performance Factor Analysis (PFA)** *Performance Factor Analysis* (PFA) (Pavlik et al., 2009) overcomes the limitation of AFM which ignores the evidence of learning in the successful and unsuccessful attempts on items by a student. The key idea of PFA is to discard the parameter $\theta_{i}$ used in the previous models and instead count for success and unsuccessful attempts separately. PFA has three parameters for each skill, including: (1) $\beta_{k}$ is for the difficulty of a skill $k$; (2) $\gamma^{S}_{k}$ is for the effect of learning a skill $k$ after successful attempts; and, (3) $\gamma^{F}_{k}$ is for the effect of learning a skill $k$ after unsuccessful attempts. Conceptually, $\gamma^{S}_{k}$ and $\gamma^{F}_{k}$ reflect the learning rate for a skill $k$ when being applied successfully and unsuccessfully. Let $T^{S}_{ik}$ and $T^{F}_{ik}$ be the number of successful attempts and the number of unsuccessful attempts made by a student $i$ on a skill $k$, respectively. Then PFA calculates the probability that a student $i$ correctly answer an item $j$ as: (7) $p_{ij}=\mathcal{L}\Big(\sum_{k\in K(j)}(\beta_{k}+\gamma^{S}_{k}T^{S}_{ik}+\gamma^{T}_{k}T^{F}_{ik})\Big).$
- **Knowledge Tracing Machine (KTM)** *Knowledge Tracing Machine* (KTM) was recently proposed by Vie and Hisashi (Vie and Kashima, 2019), which generalizes *Factorization Machine* (FM) (Thai-Nghe et al., 2012; Sweeney et al., 2016) for student modeling. KTM allows to consider an arbitrary number of factors about students, items, skills, successful and unsuccessful attempts, or extra information about the learning environment, such as using a mobile or a laptop. For a number $N$ of factors, we denote all factors involved in an event by a sparse vector $x$ of length $N$ such that $x_{k}>0$ if a factor $k\in[1,N]$ is involved in the event; or 0, otherwise. Then KTM estimates the probability $p_{ij}$ of a correct answer on an item $j$ by a student $i$ with an event involving $x$ as follows: (8) $p_{ij}=\mathcal{L}\Big(\sum_{k=1}^{N}w_{k}x_{k}+\sum_{1\leqslant k<l\leqslant N}x_{k}x_{l}\langle v_{k},v_{l}\rangle+\mu\Big)$ where $\mu$ is a global bias, and each factor $k$ is modeled by both a weight $w_{k}\in\mathbb{R}$ and an embedding vector $v_{k}\in\mathbb{R}^{d}$ for some dimension $d$. The first term models the logistic regression of all factors and the second term models pairwise interactions between different factors. When $\mathcal{L}$ is a logistic function, KTM include IRT, AFM and PFA as special cases (Vie and Kashima, 2019). Wenbin et al. (Gan et al., 2020) proposed *Knowledge Tracing Machine by modeling cognitive item Difficulty and Learning and Forgetting (KTM-DLF)* that extends KTM by adding factors related to the forgetting behavior of students. They represented the forgetting by time lapse since the last successful attempt for the involved skills.

#### 2.1.3. Discussion

Both Bayesian knowledge tracing and factor analysis models have strengths and weaknesses. We discuss their connections and differences from three aspects: model parameters, model inference, and temporal analysis.

- **Model parameters:** Most recent models in BKT and FAM have taken into account both student- and skill-specific model parameters. Early BKT models were primarily centered on the four parameters: prior learning parameter $p(L_{0})$, learning rate parameter $p(T)$, guess parameter $p(G)$, and slip parameter $p(S)$ (Corbett and Anderson, 1994a) and their student-specific variants. These early BKT models usually assume that there is no forgetting parameter. Only some recent works have incorporated the forgetting parameter (Käser et al., 2017). For factor analysis models, most of them have been developed with similar or more flexible model parameters than BKT models. Particularly, recent works such as KTM (Vie and Kashima, 2019) consider a wide range of factors, enabling a flexible way to incorporate the side information into student modelling.
- **Model inference:** To keep the Bayesian inference tractable, BKT models typically assume a first-order Markov chain when making inference based on a sequence of past question-answering history, i.e., only considering the most recent observation. This assumption however limits their ability to model complex dynamics on student learning behaviors. Some recent dynamic BKT models such as DBN (Käser et al., 2017) are often computationally intractable, and thus they trade-off predication accuracy for computational efficiency. On the other hand, factor analysis models usually do not explicitly make inferences on knowledge states of a student (e.g., decide whether a student has achieved a certain level of skill mastery by tracing knowledge states). Instead, they target to maximize other model parameters such as the learning rate.
- **Temporal analysis:** BKT models essentially deal with a sequence prediction problem based on the history of student learning. In contrast, factor analysis models do not consider the order of questions in which a student’s answers are observed. For example, given two questions and their corresponding answers from a student, whether one question is answered before the other is not important for factor analysis models. Nonetheless, by incorporating extra temporal features of student learning behaviors, factor analysis models can be enhanced to analyze temporal aspects of student learning.

A number of attempts have been made to leverage the best from both worlds of Bayesian knowledge tracing and factor analysis models. For example, (Huang et al., 2014; Khajah et al., 2014a; Khajah et al., 2014c) extended the IRT using the Bayesian inference to customize the estimation of question difficulty based on observations of each student. Further work has been done through incorporating factors that reflect the characteristics of individual students (de Baker et al., 2008b; Pardos and Heffernan, 2010b), or the characteristics of specific items of assessment within skills (Pardos and Heffernan, 2011).

### 2.2. Deep Learning Knowledge Tracing Models

Inspired by the success of deep learning (Schmidhuber, 2015; Sutskever et al., 2014; Graves et al., 2013; Graves, 2013; LeCun et al., 2015), recent researches on knowledge tracing have applied deep learning techniques. Figure 5 presents a taxonomy of deep learning knowledge tracing models.

Figure 5. A taxonomy of deep learning knowledge tracing models. *(image not included; see the original paper)*

#### 2.2.1. Sequence Modeling for Knowledge Tracing

A knowledge tracing task is typically modeled as a sequence prediction problem from a machine learning perspective. Let ${Q}=\left\{q_{1},\ldots,q_{|Q|}\right\}$ be the set of all distinct questions in a dataset. Each ${q_{i}\in Q}$ may have a different level of difficulty, which is not explicitly provided. When a student interacts with the questions in ${Q}$, a sequence of interactions ${X}=\langle x_{1},x_{2},\ldots,x_{t-1}\rangle$ undertaken by the student can be observed, where $x_{i}=\left(q_{i},y_{i}\right)$ consisting of a question ${q_{i}}$ and answer $y_{i}\in\{0,1\}$. $y_{i}=0$ means that $q_{i}$ is incorrectly answered and $y_{i}=1$ means that $q_{i}$ is correctly answered.

###### Definition 2.1.

Given a sequence of interactions $X$ that contains the previous question answering of a student, the *knowledge tracing* problem is to predict the probability $p_{t}$ of correctly answering a new question $q_{t}$ at the time step $t$ by the student, i.e., ${p_{t}=\left(y_{t}=1|q_{t},{X}\right)}$.

*Deep Knowledge Tracing* (DKT) (Piech et al., 2015) pioneered the use of deep learning for knowledge tracing. It employs *Recurrent Neural Network* (RNN) (Lipton et al., 2015) and a Long Short Term Memory (LSTM) (Hochreiter and Schmidhuber, 1997) to predicate the probability of correctly answering a question at each time step. A sequence of hidden states $\langle h_{1},h_{2},\ldots,h_{n}\rangle$ is computed which encodes the sequence information obtained from previous interactions. At each time step $t$, the model calculates the hidden state $h_{t}$ and the student’s response $p_{t}$ as follows:

$$h_{t}=Tanh(W_{hx}x_{t}+W_{hh}h_{t-1}+b_{h})$$

$$p_{t}=\sigma(W_{hy}h_{t}+b_{p})$$

where the ${Tanh(u_{i})=(e^{u_{i}}-e^{-u_{i}})/(e^{u_{i}}+e^{-u_{i}})}$ and ${\sigma(u_{i})=1/(1+e^{-u_{i}})}$ are activation functions, $W_{hx}$, $W_{hh}$ and $W_{hy}$ are weight matrices, and $b_{h}$ and $b_{p}$ are bias vectors.

Despite the promising performance, DKT has several limitations. First, it assumes only one hidden KC (i.e., a skill) in a student’s knowledge state $h_{t}$. Second, it cannot model the relationships among multiple KCs. Third, it assumes that all questions are equally likely related to each other, which may not hold in many scenarios as some questions may be more relevant to each other than the remaining of the sequence. Thus, various attempts have been made on extending DKT with the aim of enhancing the model capacity for tackling the KT problem. Below, we review the related work in the following areas of extension.

A number of KT models have extended DKT (Piech et al., 2015) to address its limitations. For example, Xiong et al. (Xiong et al., 2016) proposed *Extended-Deep Knowledge Tracing* that extends DKT by adding auxiliary student features such as previous knowledge, question answering rates and time spent on learning and practice; and, exercise features, such as textual information, question difficulty, skill hierarchies and skill dependencies. A variant of DKT, called (DKT+) (Yeung and Yeung, 2018), was proposed to augment the original DKT loss function with two additional regularization terms to address the limitations in DKT’s ability to reconstruct an answer input and reduce inconsistency of answer prediction for questions sharing similar KCs. Minn et al. (Minn et al., 2018) proposed an extension of DKT, named *Deep Knowledge Tracing with Dynamic Student Classification* (DKT-DSC), that uses K-means to cluster student profiles into groups based on their performance over the KCs and dynamically update the current cluster information over time while the performance changes.

#### 2.2.2. Memory-Augmented Knowledge Tracing Models

To trace complex KCs learned by students, several works have extended DKT by augmenting an external memory structure, inspired by memory-augmented neural networks (Graves et al., 2014). In particular, following *Key-Value Memory Network* (KVMN) (Miller et al., 2016), a key-value memory has been employed to represent knowledge state, which has more representational power than a hidden variable used in DKT. Such a key-value memory consists of two matrices: *key* and *value*. The *key* matrix stores the representations of KCs and the *value* matrix stores the student’s mastery level of each KC. Below, we discuss two popular key-value memory networks for knowledge tracing.

Figure 6. A comparison of the model architecture design between (a) DKVMN and (b) SKVMN. *(image not included; see the original paper)*

- **Dynamic Key-Value Memory Network (DKVMN)** *Dynamic Key-Value Memory Network* (DKVMN) (Zhang et al., 2017) has augmented DKT with two memory matrices: *key* and *value*. To trace how the knowledge state of a student evolves over time, unlike KVMN in which both *key* and *value* matrices are static (Miller et al., 2016), DKVMN designs the *value* matrix to be dynamic while remaining the *key* matrix to be static. Figure 6a shows the model architecture of DKVMN, where $\mathbf{M}^{k}\in\mathbb{R}^{N\times d_{k}}$ is the *key* matrix and $\mathbf{M}_{t}^{v}\in\mathbb{R}^{N\times d_{v}}$ is the *value* matrix at the time step $t$. It is assumed that there are $N$ latent KCs underlying all questions in a learning task. For a question $q_{t}$ at the time step $t$, a correlation weight $w_{t}$ is computed, which represents the correlation between the question $q_{t}$ and the underlying latent KCs stored in the *key* matrix $\mathbf{M}^{k}$. The model first retrieves a student’s knowledge state with regard to the question $q_{t}$ from the *value* matrix $\mathbf{M}_{t}^{v}$, calculated as: (11) $r_{t}=\sum_{i=1}^{N}w_{t}(i)\mathbf{M}_{t}^{v}(i).$ Then, the student’s response for the question $q_{t}$ is predicted based on the retrieved knowledge state. After the student answers the question $q_{t}$, the *value* matrix is updated to reflect the knowledge growth of the student after working on $q_{t}$.
- **Sequential Key-Value Memory Network (SKVMN)** *Sequential Key-Value Memory Network* (SKVMN) (Abdelrahman and Wang, 2019) aimed to address a limitation in DKT and DKVMN that KCs required by answering the past questions in a sequence are not necessarily relevant to KCs required by answering the current question. Thus, SKVMN employs a modified LSTM for sequential modeling, called *Hop-LSTM*, while remaining the same key-value memory structure and loss function as in DKVMN. Different from the standard LSTM, Hop-LSTM can explicitly capture sequential dependencies among questions in a sequence of interactions, and update the knowledge state of a student based on their responses to relevant questions. Figure 6b shows the model architecture of SKVMN. More precisely, two LSTM cells in Hop-LSTM are connected only if the input question of one LSTM cell is sequentially dependent on the input question of the other LSTM cell. This means that Hop-LSTM has the capability of hopping across the LSTM cells when their input questions are irrelevant to the current question ${q_{t}}$. Thus, it enables to capture long-term dependencies among questions that require similar KCs.

#### 2.2.3. Attentive Knowledge Tracing Models

Following the *Transformer* architecture (Vaswani et al., 2017), several works (Pandey and Karypis, 2019; Ghosh et al., 2020; Choi et al., 2020a; Shin et al., 2021; Pandey and Srivastava, 2020) have attempted to incorporate an attention mechanism into KT models. Although the attention mechanisms introduced by these works vary, their key ideas are similar, i.e., to learn the attention weights of questions in a sequence of interactions in a way that can reflect the relative importance of these questions for predicting the probability of correctly answering the next question. This mitigates one limitation of DKT that treats all questions in a sequence of interactions equally important. In what follows, we discuss the main attentive knowledge tracing models. Table 3 briefly summarizes these models.

Table 3. A comparison of attentive knowledge tracing models.

| **KT Model** | **Forgetting-Aware** | **Text-Aware** | **Attention Mechanism** |
| --- | --- | --- | --- |
| SAKT (Pandey and Karypis, 2019) | $\times$ | $\times$ | Multi-head self-attention |
| AKT (Ghosh et al., 2020) | $\checkmark$ | $\times$ | Monotonic attention |
| SAINT (Choi et al., 2020a) | $\times$ | $\times$ | Multi-head self-attention |
| SAINT+ (Shin et al., 2021) | $\checkmark$ | $\times$ | Multi-head self-attention |
| RKT (Pandey and Srivastava, 2020) | $\checkmark$ | $\checkmark$ | Relational multi-head self-attention |

- **Self-Attentive Knowledge Tracing (SAKT)** *Self-Attentive Knowledge Tracing* (SAKT) (Pandey and Karypis, 2019) was the first to add an attention mechanism into the KT models. It uses the scaled dot-product attention mechanism proposed by Vaswani et al. (Vaswani et al., 2017) to learn attention matrices using multiple attention heads. Specifically, each attention matrix contains relative weights from a representative subspace, which indicate the importance of questions in the past interactions for predicting a student’s answer to the current question. Then, attention matrices from different representative subspaces are sent to a feed forward network for predicating student performance.
- **Attentive Knowledge Tracing (AKT)** *Attentive Knowledge Tracing* (AKT) was proposed by Ghosh, Heffernan, and Lan (Ghosh et al., 2020). AKT differs from SAKT in its attention mechanism called *monotonic attention* (i.e., a modified, monotonic version of the scaled dot-product attention mechanism (Vaswani et al., 2017)) that can reduce attention weights for questions in a sequence of interactions proportional to their time distance in an exponential decay rate. The exponential weight decay is meant to consider the forgetting effect in a student’s memory over time. In addition, an embedding representation was proposed to take into account a parameter for controlling how far a question deviates from a knowledge component it involves by following the *Rasch* model (Rasch, 1993).
- **Separated Self-AttentIve Neural Knowledge Tracing (SAINT)** *Separated Self-AttentIve Neural Knowledge Tracing* (SAINT), proposed by Choi et al. (Choi et al., 2020a), differs from AKT and SAKT in the way that it has further applied a encoder-decoder model along with the scaled dot-product attention mechanism as in the original architecture of Transformer (Vaswani et al., 2017). Specifically, SAINT separates a sequence of interactions by a student into a *question embedding sequence* and a *response embedding sequence*, which are then sent to the encoder and the decoder as input, respectively. The encoder and decoder are combinations of multi-head attention networks with the scaled dot-product attention mechanism (Vaswani et al., 2017). Recently, SAINT was extended by adding two time-related features into a response embedding sequence: *elapsed time* for the time taken by a student to answer each question, and *lag time* for the time interval between two consecutive learning interactions. This variant was named as the SAINT+ model (Shin et al., 2021).
- **Relation-Aware Self-Attention for Knowledge Tracing (RKT)** *Relation-Aware Self-Attention for Knowledge Tracing* (RKT) was proposed by Pandey and Srivastava (Pandey and Srivastava, 2020). Similar to SAKT and SAINT, RKT employs the scaled dot-product attention mechanism proposed by Vaswani et al. (Vaswani et al., 2017) to learn attention weights using multiple attention heads. However, differs from the other attention-based KT models, RKT combines attention weights with *relation coefficients*, which are obtained from *exercise relation modeling* and *forgetting behavior modeling*. For the exercise relation modeling, it leverages the text information of questions (e.g., a question’s textual information) to represent questions and estimate the relation between questions in a sequence of past interactions. For the forgetting behavior modeling, similar to AKT, RKT considers an exponential decay to count for a student’s forgetting behavior over time.

#### 2.2.4. Graph-Based Knowledge Tracing Models

In KT tasks, various relational structures often exist, for example, similarity of KCs, dependency between KCs, and correspondence between questions and their KCs. To capture such relational structures for better addressing the KT problem, a recent trend is to explore the power of graph representation learning techniques such as Graph Neural Network (GNN). Table 4 briefly summarizes several main graph-based knowledge tracing models and we discuss each of them separately.

Table 4. A comparison of graph-based knowledge tracing models.

| **KT Model** | **Graph** |  | **Assumption** |
| --- | --- | --- | --- |
| **Node** | **Edge** |  |  |
| GKT (Nakagawa et al., 2019) | KC | KC-KC relation | One KC per question |
| GIKT (Yang et al., 2020) | Question or KC | Question-KC relation | Many KC per question |
| SKT (Tong et al., 2020a) | KC | KC-KC multiple relations | One KC per question |

- **Graph-based Knowledge Tracing (GKT)** *Graph-based Knowledge Tracing* (GKT), proposed by Nakagawa, Iwasawa, and Matsuo (Nakagawa et al., 2019), attempted to incorporate a graph where nodes represent KCs and edges represent the dependency relation between KCs for a relational inductive bias. They reformulated the KT problem as a time series node-level classification problem and solved it using standard graph learning techniques such as message-passing GNNs (Scarselli et al., 2009b). Since such a graph is not explicitly given in KT tasks, the authors proposed two approaches to construct such graphs from a sequence of interactions by a student: (1) Statistics-based approach to construct a graph based on statistics such as how many times one KC was answered after another KC was answered; (2) Learning-based approach to learn a graph with the performance optimization in an end-to-end manner.
- **Graph-based Interaction Knowledge Tracing (GIKT)** *Graph-based Interaction Knowledge Tracing* (GIKT), proposed by Yang et al. (Yang et al., 2020), leverages the relation between questions and KCs, represented as a graph to learn useful embedding for answer prediction. Different from GKT which implicitly assumes that each question corresponds to one KC, GIKT assumes that one KC may be related to many questions and one question may correspond to more than one KC. Thus, GIKT can use a GNN to aggregate the embeddings of questions and KCs based on their relation in the graph, and sends the embedding of each question in a sequence of interactions to an RNN model to predict a student’s answer for the next question.
- **Structure-based Knowledge Tracing (SKT)** *Structure-based Knowledge Tracing* (SKT) was proposed by Tong et al. (Tong et al., 2020a) which aimed to capture multiple relations among KCs such as similarity relation and prerequisites relation. Similar to GKT, SKT also assumes that each question corresponds to one KC. However, instead of a single relation between KCs as captured in GKT, SKT exploits multiple relations between KCs. Further, SKT supports information propagation to jointly model the temporal and spatial effects when summarizing graph data. These two kinds of graph embeddings are combined at each time step and fed to a recurrent model to predict the correct answer by a student.

#### 2.2.5. Text-Aware Knowledge Tracing Models

Until now, the deep KT models that we have discussed mainly focused on a student’s interactions with questions in a sequence to predict the probability of correctly answering the latest question by the student. Yet, they did not consider much about the textual features of questions themselves. Text-aware KT models are motivated by leveraging the textual features of questions to enhance the performance in tackling the KT tasks.

- **Exercise-Enhanced Recurrent Neural Network (EERNN)** *Exercise-Enhanced Recurrent Neural Network* (EERNN) was proposed by Su et al. (Su et al., 2018), which is a text-aware KT model to predict the probability of correctly answering a given question. The model uses a bi-directional LSTM module to extract the representation (i.e., a vector) of each question from the question’s text and then trace a student’s knowledge states by combining it with the representations of the previously answered questions using another LSTM module. Two variants of EERNN were developed: EERNNM, and EERNNA. The EERNNM variant assumes that a sequence of interactions satisfies the Markov property, i.e., the answer prediction for the next question only depends on the latest observed knowledge state; thus it only considers the last hidden state. The EERNNA variant considers all the previous knowledge states and combines them through an attention mechanism. Later, Yin et al. (Yin et al., 2019) has further extended the work by Su et al. (Su et al., 2018) through leveraging a pre-training task to learn question representations. The authors followed a masked language model (MLM) objective (Mikolov et al., 2013) and showed that this pre-training step could further enhance the model’s performance compared to the original model.
- **Exercise-Aware Knowledge Tracing (EKT)** *Exercise-Aware Knowledge Tracing* (EKT) (Liu et al., 2021a) extends EERNN to incorporate the information of multiple KCs during answer prediction, where a student’s knowledge state is represented by a knowledge state matrix, rather than a knowledge state vector. Specifically, the model uses a memory network for quantifying how much each question can affect the mastery of a student on multiple KCs during a sequence of interactions by the student.

In addition to the above text-aware KT models, other types of KT models such as *Relation-Aware Self-Attention for Knowledge Tracing* (RKT) (Pandey and Srivastava, 2020) and *Hierarchical Graph Knowledge Tracing* (HGKT) (Tong et al., 2020b) also extract features from the textual information of questions for learning question representations in their models.

#### 2.2.6. Forgetting-Aware Knowledge Tracing Models

Learning psychological studies (Jr. and Anderson, 2005; Pelánek, 2015a; Sense et al., 2016) showed that forgetting is an important aspect to consider for an accurate estimation of a student’s knowledge state. This is because the knowledge mastery level of a student tends to decline with an exponential rate over time since the last practice of the relevant questions. From an experimental psychology perspective, Hermann Ebbinghaus (Ebbinghaus, 2013; Murre and Dros, 2015) studied forces that affect memory retention, leading to formulate what is currently known as the *learning curve theory* (Murray et al., 2013). Two effects that are reflecting these forces on memory retention are the *forgetting* effect and the *learning* effect.

Modeling the forgetting effect is one of the major challenges that the KT literature has aimed at tackling. Traditional KT models have attempted to incorporate forgetting behavior by adding features such as the number of past trials or the lag time from the previous interaction (Khajah et al., 2016; Pelánek, 2015b; Qiu et al., 2011; Settles and Meeder, 2016). In recent years, several deep learning KT models have been developed to take a student’s forgetting behavior into consideration during tracing knowledge states.

- **Deep Knowledge Tracing (DKT) + forgetting** Nagatani et al. (Nagatani et al., 2019) proposed to extend the Deep Knowledge Tracing (DKT) model (Piech et al., 2015) by adding sequence-related forgetting features. These features include: (1) the number of times a student answers questions with the same KC till the current point of time; (2) the time lapse since the last interaction on a question with the same KC; and, (3) the time lapse since the last interaction on a question regardless of its relating KC. The first feature reflects the learning effect while the other two features reflect the forgetting effect. Different from the previous traditional KT models that use forgetting features only with regard to questions with the same KC (Khajah et al., 2016; Pelánek, 2015b; Qiu et al., 2011; Settles and Meeder, 2016), this work considers a student’s interactions in the whole sequence so as to model more complex forgetting behavior.
- **Knowledge Proficiency Tracing (KPT)** *Knowledge Proficiency Tracing* (KPT) was proposed by Chen et al. (Chen et al., 2017), which is a probabilistic matrix factorization model that leverages prior information for knowledge tracing. Specifically, two kinds of priors have been considered in this model: (1) *question priors*: the model uses a Q-matrix which was marked by experts to depict the relationship between questions and KCs for generating question representations; and, (2) *student priors*: the model captures the changes in a student’s knowledge state over time by jointly applying both learning curve and forgetting curve theories. The learning and forgetting factors are designed based on the assumption that a student’s current knowledge state is mainly influenced by two underlying reasons: (a) the more exercises she does, the higher level of related knowledge state she will get; and, (b) the more the time passes, the more knowledge she will forget. To further improve the predictive performance, an improved version of KPT, called *Exercise-correlated Knowledge Proficiency Tracing* (EKPT) (Huang et al., 2020) was later developed, which incorporates the connectivity among questions over knowledge concepts into the probabilistic modeling.
- **HawkesKT** Inspired by the Hawkes process (Hawkes, 1971), Wang et al. (Wang et al., 2021) proposed *HawkesKT*, a model that uses point process to adaptively model temporal cross-effects in KT. It assumes that the mastery of a KC by a student is not only affected by previous interactions on questions of the same KC, but also interactions on the other questions (*cross-effects*). Further, the model assumes that cross effects caused by different previous interactions may also have different temporal evolutions on the mastery of different KCs. Although cross effects all decay with time, their decay rates differ from each other because some KCs may be easier to forget than the others.
- **Deep Graph Memory Network (DGMN)** *Deep Graph Memory Network* (DGMN) (Abdelrahman and Wang, 2021a) is a hybrid KT model that combines graph neural networks with memory for forgetting aware knowledge tracing. The model aims at modeling the forgetting behavior over a KC space, which has the advantage to capture indirect relationships between questions. DGMN builds a dynamic graph from a knowledge state memory to capture relationships across KCs. Given a sequence of interactions, DGMN uses an attention mechanism to associate questions to their relevant KCs. Then, it calculates forgetting features over the sequence, and fuses question embedding, KC graph embedding, and forgetting features using a gating mechanism. The gating output is used to predict the probability of answering the next question correctly.

#### 2.2.7. Discussion

Deep learning KT models have demonstrated its great potential in solving the KT problem. Below, we discuss several key aspects that are crucial for being considered in their designs.

- **Knowledge state:** One fundamental assumption underlying each deep learning KT model is whether a knowledge state is considered over a single KC or multiple KCs. Accordingly, modeling a student’s knowledge states based on the mastery level of KCs by the student is an important task in designing the deep learning KT models. Generally, from early works such as DKT which uses a hidden state to model knowledge states over a single KC, to later works by memory-augmented KT models (e.g., DKVMN and SKVMN) and by text-aware KT models (e.g., EKT) which use matrices to model knowledge states over multiple KCs, a trend in deep learning KT models is to develop a mechanism that is expressive for dynamically capturing knowledge state representations over complex KCs.
- **KC dependencies:** In a KT task, each question is assumed to associate with a single KC or multiple KCs, which is often provided as a prior knowledge such as Q-matrix. One main challenge faced by deep learning KT models is to discover the dependencies among different KCs, for example, one KC requires several other KCs as the prerequisite skills. To address this challenge, two lines of research have been explored in the KT literature, including: (1) using an attention mechanism to learn how questions are related to each other in terms of their required KCs; and, (2) using a graph-based learning model such as graph neural networks to learn the relationships between KCs or between questions according to their required KCs.
- **Feature augmentation:** To improve the model performance on KT tasks, additional features such as temporal features relating to forgetting behavior and textual features relating to question texts have been leveraged by a number of deep learning KT models in recent years. On one hand, augmenting additional features can usually lead to more accurate prediction on student learning performance; on the other hand, the augmentation of such additional features depends on their availability in databases, thus limiting their applicability within specific KT applications.

Table 5. A summary of descriptive characteristics of main knowledge tracing models, where HMM is an abbreviation for Hidden Markov Mode (de Baker et al., 2008b), BN for Bayesian Network (Villano, 1992b), DBN for Dynamic Bayesian Network (Käser et al., 2017), LR for Logistic Regression (Wright, 1995), FM for Factorization Machine (Thai-Nghe et al., 2012; Sweeney et al., 2016), GNN for Graph Neural Network (Scarselli et al., 2009b), FFN for Feed Forward Network (Vaswani et al., 2017), KVMN for Key-Value Memory Network (Miller et al., 2016), ED for Encoder and Decoder model (Vaswani et al., 2017), MSA for Multi-head Self-Attention mechanism or variants (Vaswani et al., 2017)) and AM for Attention Mechanism (Bahdanau et al., 2015; Vaswani et al., 2017).

| **KT Model** | **Learning Model** | **Knowledge Component** |  | **Knowledge State** | **Forgetting** |
| --- | --- | --- | --- | --- | --- |
| **Single** | **Multiple** |  |  |  |  |
| BKT (Corbett and Anderson, 1994a) DBN (Käser et al., 2017) | HMM/BN DBN | $\checkmark$ - | - $\checkmark$ | Binary scalar Binary vector | $\times$ $\times$ |
| BKT (Corbett and Anderson, 1994a) |  |  |  |  |  |
| DBN (Käser et al., 2017) |  |  |  |  |  |
| HMM/BN |  |  |  |  |  |
| DBN |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| Binary scalar |  |  |  |  |  |
| Binary vector |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| IRT (Green, 1951) HIRT (Wilson et al., 2016) TIRT (Wilson et al., 2016) LFA (Cen et al., 2006) AFM (Cen et al., 2008) PFA (Pavlik et al., 2009) KTM (Vie and Kashima, 2019) KTM-DLF (Gan et al., 2020) | LR LR LR LR LR LR FM FM | $\checkmark$ $\checkmark$ $\checkmark$ $\checkmark$ $\checkmark$ $\checkmark$ - - | - - - - - - $\checkmark$ $\checkmark$ | Real-valued vector Real-valued vector Real-valued vector Real-valued vector Real-valued vector Real-valued vector Real-valued vector Real-valued vector | $\times$ $\times$ $\times$ $\times$ $\times$ $\times$ $\times$ $\checkmark$ |
| IRT (Green, 1951) |  |  |  |  |  |
| HIRT (Wilson et al., 2016) |  |  |  |  |  |
| TIRT (Wilson et al., 2016) |  |  |  |  |  |
| LFA (Cen et al., 2006) |  |  |  |  |  |
| AFM (Cen et al., 2008) |  |  |  |  |  |
| PFA (Pavlik et al., 2009) |  |  |  |  |  |
| KTM (Vie and Kashima, 2019) |  |  |  |  |  |
| KTM-DLF (Gan et al., 2020) |  |  |  |  |  |
| LR |  |  |  |  |  |
| LR |  |  |  |  |  |
| LR |  |  |  |  |  |
| LR |  |  |  |  |  |
| LR |  |  |  |  |  |
| LR |  |  |  |  |  |
| FM |  |  |  |  |  |
| FM |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| Real-valued vector |  |  |  |  |  |
| Real-valued vector |  |  |  |  |  |
| Real-valued vector |  |  |  |  |  |
| Real-valued vector |  |  |  |  |  |
| Real-valued vector |  |  |  |  |  |
| Real-valued vector |  |  |  |  |  |
| Real-valued vector |  |  |  |  |  |
| Real-valued vector |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| DKT (Piech et al., 2015) DKT+ (Yeung and Yeung, 2018) DKT-DSC (Minn et al., 2018) | RNN/LSTM RNN/LSTM RNN/LSTM | $\checkmark$ $\checkmark$ $\checkmark$ | - - - | Hidden state (vector) Hidden state (vector) Hidden state (vector) | $\times$ $\checkmark$ $\times$ |
| DKT (Piech et al., 2015) |  |  |  |  |  |
| DKT+ (Yeung and Yeung, 2018) |  |  |  |  |  |
| DKT-DSC (Minn et al., 2018) |  |  |  |  |  |
| RNN/LSTM |  |  |  |  |  |
| RNN/LSTM |  |  |  |  |  |
| RNN/LSTM |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| Hidden state (vector) |  |  |  |  |  |
| Hidden state (vector) |  |  |  |  |  |
| Hidden state (vector) |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| DKVMN (Zhang et al., 2017) SKVMN (Abdelrahman and Wang, 2019) | KVMN LSTM+KVMN | - - | $\checkmark$ $\checkmark$ | Key-value memory (matrix) Key-value memory (matrix) | $\times$ $\times$ |
| DKVMN (Zhang et al., 2017) |  |  |  |  |  |
| SKVMN (Abdelrahman and Wang, 2019) |  |  |  |  |  |
| KVMN |  |  |  |  |  |
| LSTM+KVMN |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| Key-value memory (matrix) |  |  |  |  |  |
| Key-value memory (matrix) |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| SAKT (Pandey and Karypis, 2019) AKT (Ghosh et al., 2020) SAINT (Choi et al., 2020a) SAINT+ (Shin et al., 2021) RKT (Pandey and Srivastava, 2020) | FFN+MSA FFN+MSA FFN+ED+MSA FFN+ED+MSA FFN+MSA | - - - - - | $\checkmark$ $\checkmark$ $\checkmark$ $\checkmark$ $\checkmark$ | Attentive embedding (matrix) Attentive embedding (vector) Attentive embedding (matrix) Attentive embedding (matrix) Attentive embedding (vector) | $\times$ $\checkmark$ $\times$ $\times$ $\times$ |
| SAKT (Pandey and Karypis, 2019) |  |  |  |  |  |
| AKT (Ghosh et al., 2020) |  |  |  |  |  |
| SAINT (Choi et al., 2020a) |  |  |  |  |  |
| SAINT+ (Shin et al., 2021) |  |  |  |  |  |
| RKT (Pandey and Srivastava, 2020) |  |  |  |  |  |
| FFN+MSA |  |  |  |  |  |
| FFN+MSA |  |  |  |  |  |
| FFN+ED+MSA |  |  |  |  |  |
| FFN+ED+MSA |  |  |  |  |  |
| FFN+MSA |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| Attentive embedding (matrix) |  |  |  |  |  |
| Attentive embedding (vector) |  |  |  |  |  |
| Attentive embedding (matrix) |  |  |  |  |  |
| Attentive embedding (matrix) |  |  |  |  |  |
| Attentive embedding (vector) |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| GKT (Nakagawa et al., 2019) GIKT (Yang et al., 2020) SKT (Tong et al., 2020a) | GNN GNN/RNN GNN | - - - | $\checkmark$ $\checkmark$ $\checkmark$ | Vector Vector Vector | $\times$ $\times$ $\times$ |
| GKT (Nakagawa et al., 2019) |  |  |  |  |  |
| GIKT (Yang et al., 2020) |  |  |  |  |  |
| SKT (Tong et al., 2020a) |  |  |  |  |  |
| GNN |  |  |  |  |  |
| GNN/RNN |  |  |  |  |  |
| GNN |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| Vector |  |  |  |  |  |
| Vector |  |  |  |  |  |
| Vector |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| EERNN (Su et al., 2018) EKT (Liu et al., 2021a) | RNN/LSTM AM/LSTM | $\checkmark$ - | - $\checkmark$ | Hidden state (vector) Attentive embedding (matrix) | $\times$ $\times$ |
| EERNN (Su et al., 2018) |  |  |  |  |  |
| EKT (Liu et al., 2021a) |  |  |  |  |  |
| RNN/LSTM |  |  |  |  |  |
| AM/LSTM |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| Hidden state (vector) |  |  |  |  |  |
| Attentive embedding (matrix) |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| $\times$ |  |  |  |  |  |
| DKT+forget (Nagatani et al., 2019) KPT (Huang et al., 2020; Chen et al., 2017) HawkesKT (Wang et al., 2021) DGMN (Abdelrahman and Wang, 2021a) | RNN/LSTM FM FM GCN/KVMN | $\checkmark$ - - - | - $\checkmark$ $\checkmark$ $\checkmark$ | Hidden state (vector) Real-valued vector Real-valued vector Key-value memory (matrix) | $\checkmark$ $\checkmark$ $\checkmark$ $\checkmark$ |
| DKT+forget (Nagatani et al., 2019) |  |  |  |  |  |
| KPT (Huang et al., 2020; Chen et al., 2017) |  |  |  |  |  |
| HawkesKT (Wang et al., 2021) |  |  |  |  |  |
| DGMN (Abdelrahman and Wang, 2021a) |  |  |  |  |  |
| RNN/LSTM |  |  |  |  |  |
| FM |  |  |  |  |  |
| FM |  |  |  |  |  |
| GCN/KVMN |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| - |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| Hidden state (vector) |  |  |  |  |  |
| Real-valued vector |  |  |  |  |  |
| Real-valued vector |  |  |  |  |  |
| Key-value memory (matrix) |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |
| $\checkmark$ |  |  |  |  |  |

## 3. KNOWLEDGE TRACING DATASETS

This section presents an overview of the benchmark datasets used in the literature to support the evaluation of KT models. All publicly available datasets were downloaded, inspected and relevant information reported. Table 6 lists the datasets and provides the general information such as student interactions, the number of questions, and data availability. More details about the datasets are presented below.

### 3.1. ASSISTments Datasets

The ASSISTments datasets (Feng et al., 2009; Pardos et al., 2014) contain longitudinal data collected from the free online tutoring ASSISTment platform. Table 7 shows that the ASSISTments datasets are the most popular datasets used to benchmark KT models and the ones containing the most questions in total.

These datasets are composed of grade school math exercises sampled from the *Massachusetts Comprehensive Assessment System* (MCAS) containing different types of questions, such as multiple choice, text and open-ended questions. There are different versions of the ASSISTments datasets with data collected in different periods. Details about each version is presented below.

- **ASSISTments2009:** This dataset was collected during the school year $2009-2010$ and, when first released, contained a total of $525,535$ interactions (i.e., student responses to questions in the dataset), including duplicates, as discussed in (Xiong et al., 2016). The latest updated version of this dataset contains $346,860$ interactions given by $4,217$ students to a total of $26,688$ distinct questions and $123$ KCs. We note that only two thirds of the questions ( $17,751$) are annotated with KCs. Questions without assigned KCs are annotated with ‘NA’ (not available) or have no assigned value (‘null’) whereas all other questions are annotated with up to four KCs. Despite the popularity of this dataset, its original version is not reliable as discussed in (Zhang et al., 2017) and the updated ‘skill-builder’ version is preferred as it fixes data modeling issues and removes duplicated records. It is also noteworthy to mention that results obtained with the different versions of this dataset (or with duplicated records) are often reported in the literature but they should not be directly compared to other approaches (Wilson et al., 2016).
- **ASSISTments2012:** This is the largest version of the ASSISTments datasets consisting of data collected for one year (from Sept 2012 to Oct 2013). Despite the ASSISTments team reporting that the dataset contains approximately $10$ million ‘exercises’, the available dataset consists of $179,999$ distinct questions answered by $46,674$ students resulting in $6,123,270$ interactions. We note that the vast majority ( $126,908$) of the questions does not have any of the $265$ KCs associated with them. The lack of questions annotated with KCs may explain the overall lower performance of the KT models when applied to this dataset (see Table 6).
- **ASSISTments2015:** This dataset contains $708,631$ student interactions with the ASSISTments platform in the year $2015$ produced by $19,917$ students answering $100$ distinct questions. The dataset contains only four attributes: (i) the questions’ identifiers; (ii) the identifier of the student who answered the questions; (iii) an attribute indicating the correctness of the answer given by each student; and, (iv) a log attribute where a temporal sequence of the answers given by the students can be inferred. Unlike previous versions of the ASSISTments datasets, no metadata and no KC are provided. Another difference between this and previous datasets is related to the average number of responses given to each question. This dataset has an average of $7,086.31$ answers per question whereas the $2009$ and $2012$ versions have $12.99$ and $34.01$, respectively.
- **ASSISTment Challenge (ASSISTChall):** Released in 2017, the full ASSISTment Challenge dataset contains data from $2004-2005$ and $2005-2006$ academic years. It contains $3,162$ distinct questions answered by $1,709$ students over $102$ KCs resulting in $942,816$ interactions. On average, this dataset has $298.17$ answers per question, placing it second in terms of the answer per question ratio (only lower than the ASSISTments2015 dataset). As part of a data mining competition, this dataset contains the most descriptive information among the ASSISTments datasets.

### 3.2. STATICS2011 Dataset

This dataset is available upon request and contains students’ interactions with questions related to the Engineering Statics course taught at the Carnegie Mellon University during Fall $2011$ (Koedinger et al., 2010).

The original dataset contains $361,092$ interactions, $335$ students and $1,224$ questions. In the KT literature, this dataset is often preprocessed (Zhang et al., 2017) resulting in $1,223$ distinct questions answered by $333$ students over $85$ KCs. After preprocessing, the number of students’ interactions is almost halved to $189,297$. This preprocessing was justified due to the large number of interactions without information on whether the questions have been correctly answered. The preprocessing considers the concatenation of the attributes ‘problem name’ and ‘step name’ and only the interactions with a valid first attempt. On average, this dataset has $568.45$ answers per question.

### 3.3. Junyi Academy Dataset

This dataset was collected between November 2010 and March 2015 from the Junyi Academy (Chang et al., 2015), an e-learning platform in Taiwan. The original dataset contains $25,925,992$ interactions, $247,606$ students, $722$ distinct questions, and $41$ KCs covering a number of topics in math. However, considering the same preprocessing step made in the previous datasets (i.e., students interactions with no hints given to help solve the questions and only students who have attempted each question once), the number of interactions drops to $21,571,469$ ( $\sim 17\%$), $220,441$ ( $\sim 11\%$) students, and $716$ ( $<1\%$) distinct questions. Finally, on average, this dataset has $97.85$ answers per question.

Although this dataset has been commonly used in the KT literature, the performance reported in some of the works cannot be directly compared. This is because these works use different subsets or preprocessing techniques (Abdelrahman and Wang, 2019; Pandey and Srivastava, 2020; Tong et al., 2020a). Further, note that an updated version of the Junyi dataset is available in Kaggle with data collected from August 2018 to August 2019. This dataset contains $11,468,379$ interactions, $25,649$ students, and $1,701$ distinct questions where no hints were given and students have attempted each question only once.

### 3.4. Simulated-5 (Synthetic) Dataset

This synthetic dataset was proposed by Piech et al. (Piech et al., 2015), which simulates virtual students to answer the same sequence of questions over a set of KCs in a controlled environment. The dataset is divided into two subsets, including training and testing. Each subset contains $50$ distinct questions associated with a single KC and a difficulty level. In total, each question is answered by $4,000$ virtual students resulting in $200,000$ interactions. The classic Item Response Theory (Foster et al., 2017) was used to create the interactions and simulate students learning over time (Piech et al., 2015; Yeung and Yeung, 2018). This dataset provides a standard format and does not require preprocessing steps such as removing duplicates or steps to infer a sequence of questions answered by a student, potentially allowing direct comparison between different KT models.

### 3.5. KDDcup Dataset

This dataset was presented at the KDDcup $2010$ Educational Data Mining challenge (Stamper et al., 2010) and contains 13–14 year old students’ responses to Algebra questions from $2005$ to $2007$ extracted from the intelligent tutoring system called “The Cognitive Tutors” developed by Carnegie Learning Inc. in the US. The dataset is split into three subsets described in what follows.

- **Algebra 2005-2006:** Considering both training and test data, collected between August $2005$ and June $2006$, this dataset contains $1,084$ distinct questions answered by $575$ students resulting in $813,661$ interactions. Unlike other datasets, each question is divided into sub-questions totaling $210,136$ sub-items. On average, there are $750.60$ answers per question. The total number of distinct KCs is $112$ and each sub-question is associated with one or more KCs. As in previous datasets, the total number of interactions drops to $57.8\%$, the number of students roughly remains the same ( $574$) and the number of sub-items is reduced to $130,256$ if the data is preprocessed removing sub-items with no KCs assigned, interactions where students used any hints and questions with two or more attempts.
- **Algebra 2006-2007:** This subset contains $2,289,726$ interactions generated by $1,840$ students answering $90,831$ distinct questions with a total of $577,119$ sub-items classified by one or more of the $523$ KCs. On average, there are $49.36$ answers per question. Similarly to the Algebra 2005-2006 dataset, the number of interactions drops to $1,567,072$, the number of students falls to $1,813$ and the number of questions and sub-items reduce to $89,877$ and $470,187$, respectively, after the data preprocessing step. After inspecting this subset, we found that the timestamps provided are incorrect. This may affect the prediction of KT approaches and may explain the low adoption of this subset in comparison to the others.
- **Bridge to Algebra:** This subset contains $3,686,871$ interactions collected between November 2006 and June 2007 generated by $1,146$ students, $19,258$ distinct questions divided into $207,790$ sub-items classified by one or more of the $493$ KCs. After preprocessing, the total number of interactions is almost halved ( $1,721,987$), the number of questions drops ( $18,715$) slightly whereas the number of items is reduced to $123,778$ ( $\sim 40\%$) and the number of students remains almost the same ( $1,145$).

### 3.6. EdNet Dataset

EdNet is a hierarchical dataset composed of four subsets identified by the ids: ‘KT1’, ‘KT2’, ‘KT3’ and ‘KT4’, each containing different types of student activities. ‘KT1’, for example, contains question-response pairs similar to other datasets. The main difference is that some questions in this dataset are organized in bundles (a set of questions that must be completed altogether). This dataset contains over $95,293,926$ interactions, $13,169$ questions, $784,309$ students, and $188$ KCs.

Unlike the other datasets, ‘KT2’ contains the actions of the users during question-solving activities. For example, it records the final submission and student decision-making (alternating choices) before submitting the final answer. This subset has $56,360,602$ interactions and $297,444$ students. Besides the actions in ‘KT1’ and ‘KT2’, ‘KT3’ subset includes information about how students interact with learning activities to answer a question (e.g., watch a lecture). This subset contains more KCs ( $293$), interactions ( $89,270,654$) and students ( $297,915$). Finally, ‘KT4’ is the most complete subset containing every action recorded by the EdNet system, including students’ purchases (e.g., course purchases). This subset contains $131,441,538$ interactions in total.

Overall, the EdNet dataset series incrementally provides information into student activities and behaviors. The dataset was collected over two years from the intelligent online tutoring platform named *Riid TUTOR* dedicated to practicing English for international communication (TOEIC) assessment (Choi et al., 2020b) in South Korea. The variety of recorded behaviors and the large size of data points are unique aspects of this dataset.

Table 6. Dataset Statistics.

| **Dataset** | **#Questions** | **#Students** | **#Interactions** | **#KCs** | **Public** |
| --- | --- | --- | --- | --- | --- |
| **available** |  |  |  |  |  |
| ASSISTments2009 | $26,688$ | $4,217$ | $346,860$ | $123$ | Yes |
| ASSISTments2012 | $179,999$ | $46,674$ | $6,123,270$ | $265$ | Yes |
| ASSISTments2015 | $100$ | $19,917$ | $708,631$ | - | Yes |
| ASSISTChall | $3,162$ | $1,709$ | $942,816$ | $102$ | Yes |
| STATICS2011 | $1,224$ | $335$ | $361,092$ | $85$ | No |
| Junyi Academy | $722$ | $247,606$ | $25,925,992$ | $41$ | Yes |
| Simulated-5 (Synthetic) | $50$ | $4,000$ | $200,000$ | $5$ | Yes |
| Algebra 2005-2006 | $1,084$ | $575$ | $813,661$ | $112$ | Yes |
| Algebra 2006-2007 | $90,831$ | $1,840$ | $2,289,726$ | $523$ | Yes |
| Bridge to Algebra | $19,258$ | $1,146$ | $3,686,871$ | $493$ | Yes |
| EdNet-KT1 | $13,169$ | $784,309$ | $95,293,926$ | $188$ | Yes |
| EdNet-KT2 | $13,169$ | $297,444$ | $56,360,602$ | $188$ | Yes |
| EdNet-KT3 | $13,169$ | $297,915$ | $89,270,654$ | $293$ | Yes |
| EdNet-KT4 | $13,169$ | $297,915$ | $131,441,538$ | $293$ | Yes |

### 3.7. Considerations

Table 7 presents the results obtained by several KT models using the aforementioned datasets. The results are reported using the AUC-ROC curve — a traditional performance measurement for binary classification models. The probabilistic receiver operating characteristic (ROC) curve plots the true positive rate (TPR) against the false positive rate (FPR) while the area under the curve (AUC) reports how well a KT model can distinguish between correct and incorrect answers. The AUC-ROC ranges from 0 to 1, where 0.5 indicates an uninformative classifier (random guesses) and 1 a perfect classifier.

It is important to note that the results cannot be directly compared if experimental settings are not standardized. As discussed in (Wilson et al., 2016), the results obtained without removing duplicate interactions (preprocessing steps) may be inaccurate and appear elevated. The existence of duplicates is also acknowledged in the KDDcup dataset. We reported in the previous sections the raw number of interactions, students, KCs, etc., and whenever different, the total after removing duplicates and discarding noise data.

Table 7. AUC results reported by different KT models.

| **Model** | **Data Split Ratio** | **Dataset** |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **ASSISTments** | **STATICS** | **Junyi** | **Synthetic** | **KDDcup** | **EdNet** |  |  |  |  |  |  |
| **(Train-Test)** | 2009 | 2012 | 2015 | Chall | Algebra 2005-2006 | Bridge 2006-2007 |  |  |  |  |  |
| BKT (Corbett and Anderson, 1994a) | $80\%$ - $20\%$ | $0.651$ (Minn et al., 2018) $0.67$ (Piech et al., 2015) $0.6571$ (Yang et al., 2020) | $0.623$ (Minn et al., 2018) $0.6204$ (Yang et al., 2020) | $0.611$ (Minn et al., 2018) $0.678$ (Tong et al., 2020a) | - | - | $0.68$ (Piech et al., 2015) $0.831$ (Tong et al., 2020a) | $0.54$ (Piech et al., 2015) | $0.642$ (Minn et al., 2018) | - | $0.6027$ (Yang et al., 2020) |
| $0.651$ (Minn et al., 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.67$ (Piech et al., 2015) |  |  |  |  |  |  |  |  |  |  |  |
| $0.6571$ (Yang et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.623$ (Minn et al., 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.6204$ (Yang et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.611$ (Minn et al., 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.678$ (Tong et al., 2020a) |  |  |  |  |  |  |  |  |  |  |  |
| $0.68$ (Piech et al., 2015) |  |  |  |  |  |  |  |  |  |  |  |
| $0.831$ (Tong et al., 2020a) |  |  |  |  |  |  |  |  |  |  |  |
| IRT (Green, 1951) | $80\%$ - $20\%$ | $0.7651$ (Wilson et al., 2016) $0.6908$ (Vie and Kashima, 2019) $0.751$ (Minn et al., 2018) $0.5869$ (Wang et al., 2021) | $0.702$ (Gan et al., 2020) $0.743$ (Minn et al., 2018) $0.6340$ (Wang et al., 2021) | $0.672$ (Minn et al., 2018) | - | - | - | - | $0.771$ (Gan et al., 2020) $0.806$ (Minn et al., 2018) | $0.747$ (Gan et al., 2020) $0.8542$ (Wilson et al., 2016) | - |
| $0.7651$ (Wilson et al., 2016) |  |  |  |  |  |  |  |  |  |  |  |
| $0.6908$ (Vie and Kashima, 2019) |  |  |  |  |  |  |  |  |  |  |  |
| $0.751$ (Minn et al., 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.5869$ (Wang et al., 2021) |  |  |  |  |  |  |  |  |  |  |  |
| $0.702$ (Gan et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.743$ (Minn et al., 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.6340$ (Wang et al., 2021) |  |  |  |  |  |  |  |  |  |  |  |
| $0.771$ (Gan et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.806$ (Minn et al., 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.747$ (Gan et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.8542$ (Wilson et al., 2016) |  |  |  |  |  |  |  |  |  |  |  |
| HIRT (Wilson et al., 2016) | $80\%$ - $20\%$ | $0.774$ (Wilson et al., 2016) | - | - | - | - | - | - | - | $0.8597$ (Wilson et al., 2016) | - |
| TIRT (Wilson et al., 2016) | $80\%$ - $20\%$ | $0.7653$ (Wilson et al., 2016) | - | - | - | - | - | - | - | $0.8542$ (Wilson et al., 2016) | - |
| AFM (Cen et al., 2008) | $80\%$ - $20\%$ | $0.6163$ (Vie and Kashima, 2019) | $0.610$ (Gan et al., 2020) | - | - | - | - | - | $0.707$ (Gan et al., 2020) | $0.706$ (Gan et al., 2020) | - |
| PFA (Pavlik et al., 2009) | $80\%$ - $20\%$ | $0.6849$ (Vie and Kashima, 2019) $0.703$ (Minn et al., 2018) | $0.670$ (Minn et al., 2018) $0.669$ (Gan et al., 2020) | $0.689$ (Minn et al., 2018) | - | - | - | - | $0.760$ (Minn et al., 2018) $0.744$ (Gan et al., 2020) | $0.746$ (Gan et al., 2020) | - |
| $0.6849$ (Vie and Kashima, 2019) |  |  |  |  |  |  |  |  |  |  |  |
| $0.703$ (Minn et al., 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.670$ (Minn et al., 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.669$ (Gan et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.760$ (Minn et al., 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.744$ (Gan et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| KTM (Vie and Kashima, 2019) | $80\%$ - $20\%$ | $0.8186$ (Vie and Kashima, 2019) $0.7169$ (Yang et al., 2020) $0.7425$ (Wang et al., 2021) | $0.7535$ (Wang et al., 2021) $0.6788$ (Yang et al., 2020) | - | - | - | - | - | - | - | $0.6888$ (Yang et al., 2020) |
| $0.8186$ (Vie and Kashima, 2019) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7169$ (Yang et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7425$ (Wang et al., 2021) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7535$ (Wang et al., 2021) |  |  |  |  |  |  |  |  |  |  |  |
| $0.6788$ (Yang et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| KTM-DLF (Gan et al., 2020) | $80\%$ - $20\%$ |  | $0.756$ (Gan et al., 2020) | - | - | - | - | - | $0.837$ (Gan et al., 2020) | $0.812$ (Gan et al., 2020) | - |
| DKT (Piech et al., 2015) | $80\%$ - $20\%$ | $0.7429$ (Wilson et al., 2016) $0.86$ (Piech et al., 2015) $0.8212$ (Yeung and Yeung, 2018) $0.721$ (Minn et al., 2018) $0.820$ (Pandey and Karypis, 2019) $0.817$ (Ghosh et al., 2020) $0.709$ (Nakagawa et al., 2019) $0.7561$ (Yang et al., 2020) $0.7515$ (Wang et al., 2021) | $0.713$ (Minn et al., 2018) $0.712$ (Pandey and Srivastava, 2020) $0.7286$ (Yang et al., 2020) $0.7235$ (Nagatani et al., 2019) $0.7308$ (Wang et al., 2021) | $0.707$ (Minn et al., 2018) $0.731$ (Ghosh et al., 2020) $0.736$ (Pandey and Karypis, 2019) $0.7365$ (Yeung and Yeung, 2018) $0.727$ (Tong et al., 2020a) | $0.7263$ (Ghosh et al., 2020) $0.734$ (Pandey and Karypis, 2019) $0.7343$ (Yeung and Yeung, 2018) | $0.8233$ (Ghosh et al., 2020) $0.815$ (Pandey and Karypis, 2019) $0.8159$ (Yeung and Yeung, 2018) | $0.814$ (Pandey and Srivastava, 2020) $0.85$ (Piech et al., 2015) $0.847$ (Tong et al., 2020a) | $0.8255$ (Yeung and Yeung, 2018) $0.823$ (Pandey and Karypis, 2019) $0.75$ (Piech et al., 2015) | $0.784$ (Minn et al., 2018) | $0.751$ (Nakagawa et al., 2019) $0.8901$ (Wilson et al., 2016) | $0.6822$ (Yang et al., 2020) $0.7638$ (Shin et al., 2021) |
| $0.7429$ (Wilson et al., 2016) |  |  |  |  |  |  |  |  |  |  |  |
| $0.86$ (Piech et al., 2015) |  |  |  |  |  |  |  |  |  |  |  |
| $0.8212$ (Yeung and Yeung, 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.721$ (Minn et al., 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.820$ (Pandey and Karypis, 2019) |  |  |  |  |  |  |  |  |  |  |  |
| $0.817$ (Ghosh et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.709$ (Nakagawa et al., 2019) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7561$ (Yang et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7515$ (Wang et al., 2021) |  |  |  |  |  |  |  |  |  |  |  |
| $0.713$ (Minn et al., 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.712$ (Pandey and Srivastava, 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7286$ (Yang et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7235$ (Nagatani et al., 2019) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7308$ (Wang et al., 2021) |  |  |  |  |  |  |  |  |  |  |  |
| $0.707$ (Minn et al., 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.731$ (Ghosh et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.736$ (Pandey and Karypis, 2019) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7365$ (Yeung and Yeung, 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.727$ (Tong et al., 2020a) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7263$ (Ghosh et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.734$ (Pandey and Karypis, 2019) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7343$ (Yeung and Yeung, 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.8233$ (Ghosh et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.815$ (Pandey and Karypis, 2019) |  |  |  |  |  |  |  |  |  |  |  |
| $0.8159$ (Yeung and Yeung, 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.814$ (Pandey and Srivastava, 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.85$ (Piech et al., 2015) |  |  |  |  |  |  |  |  |  |  |  |
| $0.847$ (Tong et al., 2020a) |  |  |  |  |  |  |  |  |  |  |  |
| $0.8255$ (Yeung and Yeung, 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.823$ (Pandey and Karypis, 2019) |  |  |  |  |  |  |  |  |  |  |  |
| $0.75$ (Piech et al., 2015) |  |  |  |  |  |  |  |  |  |  |  |
| $0.751$ (Nakagawa et al., 2019) |  |  |  |  |  |  |  |  |  |  |  |
| $0.8901$ (Wilson et al., 2016) |  |  |  |  |  |  |  |  |  |  |  |
| $0.6822$ (Yang et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7638$ (Shin et al., 2021) |  |  |  |  |  |  |  |  |  |  |  |
| DKT+ (Yeung and Yeung, 2018) | $80\%$ - $20\%$ | $0.8227$ (Yeung and Yeung, 2018) $0.8024$ (Ghosh et al., 2020) $0.822$ (Pandey and Karypis, 2019) | - | $0.7371$ (Yeung and Yeung, 2018) $0.728$ (Tong et al., 2020a) $0.737$ (Pandey and Karypis, 2019) $0.7313$ (Ghosh et al., 2020) | $0.7343$ (Yeung and Yeung, 2018) $0.728$ (Pandey and Karypis, 2019) $0.7124$ (Ghosh et al., 2020) | $0.8349$ (Yeung and Yeung, 2018) $0.835$ (Pandey and Karypis, 2019) $0.8301$ (Ghosh et al., 2020) | $0.889$ (Tong et al., 2020a) | $0.8264$ (Yeung and Yeung, 2018) $0.824$ (Pandey and Karypis, 2019) | - | - | - |
| $0.8227$ (Yeung and Yeung, 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.8024$ (Ghosh et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.822$ (Pandey and Karypis, 2019) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7371$ (Yeung and Yeung, 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.728$ (Tong et al., 2020a) |  |  |  |  |  |  |  |  |  |  |  |
| $0.737$ (Pandey and Karypis, 2019) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7313$ (Ghosh et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7343$ (Yeung and Yeung, 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.728$ (Pandey and Karypis, 2019) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7124$ (Ghosh et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.8349$ (Yeung and Yeung, 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.835$ (Pandey and Karypis, 2019) |  |  |  |  |  |  |  |  |  |  |  |
| $0.8301$ (Ghosh et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.8264$ (Yeung and Yeung, 2018) |  |  |  |  |  |  |  |  |  |  |  |
| $0.824$ (Pandey and Karypis, 2019) |  |  |  |  |  |  |  |  |  |  |  |
| DKT-DSC (Minn et al., 2018) | $80\%$ - $20\%$ | $0.735$ (Minn et al., 2018) | $0.721$ (Minn et al., 2018) | $0.716$ (Minn et al., 2018) | $0.430$ (Minn et al., 2018) | - | - | - | $0.792$ (Minn et al., 2018) | - | - |
| DKVMN (Zhang et al., 2017) | $70\%$ - $30\%$ | $0.8157$ (Abdelrahman and Wang, 2019) (Zhang et al., 2017) | - | $0.7268$ (Abdelrahman and Wang, 2019) (Zhang et al., 2017) | - | $0.8284$ (Abdelrahman and Wang, 2019) (Zhang et al., 2017) | $0.8027$ (Abdelrahman and Wang, 2019) | $0.8273$ (Abdelrahman and Wang, 2019) (Zhang et al., 2017) | - | - | - |
| SKVMN (Abdelrahman and Wang, 2019) | $70\%$ - $30\%$ | $0.8363$ (Abdelrahman and Wang, 2019) | - | $0.7484$ (Abdelrahman and Wang, 2019) | - | $0.8485$ (Abdelrahman and Wang, 2019) | $0.8267$ (Abdelrahman and Wang, 2019) | $0.840$ (Abdelrahman and Wang, 2019) | - | - | - |
| SAKT (Pandey and Karypis, 2019) | $80\%$ - $20\%$ | $0.848$ (Pandey and Karypis, 2019) $0.752$ (Ghosh et al., 2020) $0.6860$ (Wang et al., 2021) | $0.735$ (Pandey and Srivastava, 2020) $0.6906$ (Wang et al., 2021) | $0.854$ (Pandey and Karypis, 2019) $0.7212$ (Ghosh et al., 2020) | $0.734$ (Pandey and Karypis, 2019) $0.6569$ (Ghosh et al., 2020) | $0.853$ (Pandey and Karypis, 2019) $0.8029$ (Ghosh et al., 2020) | $0.834$ (Pandey and Srivastava, 2020) | $0.832$ (Pandey and Karypis, 2019) | - | - | $0.7671$ (Choi et al., 2020a) $0.7663$ (Shin et al., 2021) |
| $0.848$ (Pandey and Karypis, 2019) |  |  |  |  |  |  |  |  |  |  |  |
| $0.752$ (Ghosh et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.6860$ (Wang et al., 2021) |  |  |  |  |  |  |  |  |  |  |  |
| $0.735$ (Pandey and Srivastava, 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.6906$ (Wang et al., 2021) |  |  |  |  |  |  |  |  |  |  |  |
| $0.854$ (Pandey and Karypis, 2019) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7212$ (Ghosh et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.734$ (Pandey and Karypis, 2019) |  |  |  |  |  |  |  |  |  |  |  |
| $0.6569$ (Ghosh et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.853$ (Pandey and Karypis, 2019) |  |  |  |  |  |  |  |  |  |  |  |
| $0.8029$ (Ghosh et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7671$ (Choi et al., 2020a) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7663$ (Shin et al., 2021) |  |  |  |  |  |  |  |  |  |  |  |
| AKT (Ghosh et al., 2020) | $80\%$ - $20\%$ | $0.8346$ (Ghosh et al., 2020) $0.7474$ (Wang et al., 2021) | $0.7555$ (Wang et al., 2021) | $0.7828$ (Ghosh et al., 2020) | $0.7702$ (Ghosh et al., 2020) | - | - | - | - | - | - |
| $0.8346$ (Ghosh et al., 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7474$ (Wang et al., 2021) |  |  |  |  |  |  |  |  |  |  |  |
| SAINT (Choi et al., 2020a) | $80\%$ - $20\%$ | - | - | - | - | - | - | - | - | - | $0.7811$ (Choi et al., 2020a) $0.7816$ (Shin et al., 2021) |
| $0.7811$ (Choi et al., 2020a) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7816$ (Shin et al., 2021) |  |  |  |  |  |  |  |  |  |  |  |
| SAINT+ (Shin et al., 2021) | $80\%$ - $20\%$ | - | - | - | - | - | - | - | - | - | $0.7914$ (Shin et al., 2021) |
| RKT (Pandey and Srivastava, 2020) | $80\%$ - $20\%$ | - | $0.793$ (Pandey and Srivastava, 2020) | - | - | - | $0.860$ (Pandey and Srivastava, 2020) | - | - | - | - |
| GKT (Nakagawa et al., 2019) | $80\%$ - $20\%$ | $0.723$ (Nakagawa et al., 2019) | $0.735$ (Tong et al., 2020a) | - | - | - | $0.893$ (Tong et al., 2020a) | - | - | $0.769$ (Nakagawa et al., 2019) | - |
| GIKT (Yang et al., 2020) | $80\%$ - $20\%$ | $0.7896$ (Yang et al., 2020) | $0.7754$ (Yang et al., 2020) | - | - | - | - | - | - | - | $0.7523$ (Yang et al., 2020) |
| SKT (Tong et al., 2020a) | $80\%$ - $20\%$ | - | - | $0.746$ (Tong et al., 2020a) | - | - | $0.908$ (Tong et al., 2020a) | - | - | - | - |
| DKT+forget (Nagatani et al., 2019) | $80\%$ - $20\%$ | $0.754$ (Wang et al., 2021) | $0.722$ (Pandey and Srivastava, 2020) $0.7309$ (Nagatani et al., 2019) $0.7462$ (Wang et al., 2021) | - | - | - | $0.840$ (Pandey and Srivastava, 2020) | - | - | - | - |
| $0.722$ (Pandey and Srivastava, 2020) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7309$ (Nagatani et al., 2019) |  |  |  |  |  |  |  |  |  |  |  |
| $0.7462$ (Wang et al., 2021) |  |  |  |  |  |  |  |  |  |  |  |
| HawkesKT (Wang et al., 2021) | $80\%$ - $20\%$ | $0.763$ | $0.768$ | - | - | - | - | - | - | - | - |
| DGMN (Abdelrahman and Wang, 2021a) | $70\%$ - $30\%$ | $86.1$ (Abdelrahman and Wang, 2021a) | - | - | - | $86.4$ (Abdelrahman and Wang, 2021a) | - | $85.9$ (Abdelrahman and Wang, 2021a) | $83.4$ (Abdelrahman and Wang, 2021a) | - | - |

The lack of accurate and descriptive information about each of the attributes in the datasets also hinders experiments. An example is in the ASSISTments datasets where terminology used is confusing or lacking. This may explain the different AUC values reported to the same approach and dataset pairs presented in Table 7.

The sequence of students’ interactions is also an important component of a KT task that is affected by the quality of the datasets. Due to noise in the data (e.g., incorrect timestamps, null values, etc.), the sequence of interactions may not be correctly extracted from the datasets which may accordingly impact the performance of the proposed KT models. For example, after inspecting the datasets, we identified timestamp errors in the Algebra $2006-2007$, which may justify its low adoption in comparison to the other two Algebra datasets.

The fact that the benchmark datasets are often used for multiple tasks other than the KT problem hinders the correct use and interpretation of the datasets in the KT context. The works in (Minn et al., 2018; Yeung and Yeung, 2018; Yang et al., 2020; Zhang et al., 2017; Pandey and Karypis, 2019; Ghosh et al., 2020; Wang et al., 2021), for example, report different numbers of knowledge components for the same datasets and the work in (Ghosh et al., 2020) discusses how different experimental settings (association between KC and questions) may impact the reported results. The data model and the file format chosen to represent the datasets may also contribute to misinterpretation of the data. For example, the data is often extracted from relational databases and stored in comma-separated values (CSV), compressing information in a single attribute using non-standard characters, e.g., the KDDcup dataset uses double tilde characters to assign multiple KCs to a question. Given the hierarchical and relational nature of the data, XML and JSON are more suitable and explicit formats.

Another critical aspect is the lack of more diverse datasets. The existing public datasets are often from a specific domain (mainly math) and a specific region (e.g., the ASSISTment datasets from the US, and EdNet, the most recent publicly available dataset, from South Korea). Most of the datasets do not provide demographic information, and therefore gender-based, or other similar predictions cannot be performed.

Finally, the benchmark datasets have been updated over the years, and the version used by the KT models is not readily identifiable, which can compromise their direct comparison. A version control mechanism for the publicly available datasets would help keep track of every change made to a dataset over time and allows for consistent and comparable results.

## 4. KNOWLEDGE TRACING APPLICATIONS

This section explores possible application areas that can benefit from KT models. We broadly divide these application areas into the following four categories: (i) Recommender Systems; (ii) Learning Provision and Quality Assurance; (iii) Interactive Learning; and, (iv) Learning to Teach.

### 4.1. Recommender Systems

An application area of KT that comes directly to mind is online education systems where the main objective is to provide effective learning experience for their students. Tracing the knowledge state of a student would facilitate to tailor students’ learning experience according to their capabilities and skills. This can be achieved through recommending learning materials (e.g., lectures, labs, and/or exercises) based on the learnt knowledge state of a student. Thus, the aim of such online education systems is twofold: (1) to estimate the knowledge state of a student using a KT model; and, (2) to recommend learning materials conditioned on the knowledge state using a recommendation model (Bobadilla et al., 2013). Below are some examples of applications that have been recently studied. A graph-based recommendation method has been proposed by Chanaa and Faddouli (Chanaa and El Faddouli, 2020) to aid an educational instructor to segment students into groups based on their knowledge states and recommend the most appropriate kinds of exercises for each group. More specifically, the instructor first selects a specific knowledge component (KC), and then, the model constructs a dynamic knowledge graph based on historical practice information that includes student knowledge vectors as nodes and uses edges for representing their mastery level similarities around the selected KC. Such a graph is clustered into node groups and for each group a shared embedding is constructed using GNNs to get the final recommendations. Cai et al. (Cai et al., 2019) followed an interactive recommendation approach in which a reinforcement learning recommender agent selects learning materials to recommend based on a reward signal calculated from the progress in a knowledge state estimated by a KT model. Huang et al. (Huang et al., 2019) proposed an interactive educational video recommender model that follows a multi-objective setup of rewards. The authors designed three reward functions to reflect three main aspects in online education systems including a reviewing reward function for recommending videos about KCs that a student did not perform well previously, a smoothing reward function for recommending videos with a gradual difficulty to understand, and an engagement reward function for recommending videos about KCs a student started to master recently. The recommender agent followed a reinforcement learning design with a state estimated by a DKT variant model, an action for the video id to recommend, and a combined reward by using a weighted sum of the three reward functions.

### 4.2. Learning Provision and Quality Assurance

Another potential application area is to provision a learning curriculum (e.g., an ordered list of topics to study) for a specific subject based on the knowledge state of a student. One direction (Corbett and Anderson, 1994b; Schodde et al., 2017) in this application area follows a semi-automated approach in which an instructor would conduct simulations using a KT model trained on the historical exercise records of students to identify a suitable curriculum of learning materials for a course to maximize the knowledge gain of students. Another direction (Pardos et al., 2013) uses KT models to assess the effectiveness of a course structure in achieving its targeted objectives by assessing the impact of each module (i.e., a collection of learning materials) on the knowledge growth of students. Recently, deep KT models have been adopted in this direction to provide quality assurance for the course design (Liu et al., 2019). The authors used a DKT model (Piech et al., 2015) to trace the progress in the knowledge state of a student after taking a specific course module, and then, an actor-critic reinforcement learning agent (Grondman et al., 2012) considers the knowledge state across different course modules and their predefined relationships (i.e., prerequisites) and takes an action to select the next module to work on for the student to maximize their knowledge gain in achieving course objectives. Following this approach, the structure of a course could adapt dynamically to a student’s needs and skills instead of having one fixed structure that does not fit all students.

### 4.3. Interactive Learning

Interactive education aims at making the learning process more exciting and engaging through delivering knowledge components into a gaming shell. Cognitive studies (Hawlitschek and Joeckel, 2017) showed that students can easily gain new knowledge components and be able to spend more time on learning if the learning materials were delivered in an engaging manner such as gaming. This is due to the nature of the human mind that was mainly designed for learning by real-world practices that usually come as a form of an interactive experience (i.e., state, action, and rewards). Thus, an educational game can provide a similar experience that could be more aligned with our natural learning capabilities than the conventional educational ways (e.g., textbooks, lectures, etc.) that lack engaging interaction. Long and Aleven (Long and Aleven, 2017b) evaluated the effect of educational games in comparison to conventional online tutoring systems through a study that involved two groups of students: one group was learning on an educational game for math equation solving and the other group was learning using a non-interactive system that presents math concepts in a conventional manner through demonstrative examples and exercises. The study found that the group using the educational game was more excited and engaged to continue the learning procedure in comparison to the other group. Another study (Al Khateeb, 2019) focused on the effect of mobile educational games on the learning progress for elementary school kids. The authors divided the student into two groups: one allowed to use mobile educational games to review and practice math concepts taught at school and another group practiced the math concepts using conventional text exercises. The study concluded that students with access to the mobile educational games were performing better in retaining the math concepts in comparison to the other group. These findings about the effectiveness of educational games demonstrate the great potential of education games as an promising application area for KT models.

For an educational game to be more effective, it has to assess the knowledge progress of a player and adjust the gaming experience accordingly. This might include adjusting the difficulty of challenges, opening new part(s) in a game, or adjusting the competency of a computer opponent. Kantharaju et al. (Kantharaju et al., 2018) proposed a KT model that could detect when a player attempts a specific skill in an educational game and quantify their knowledge state across different states, so the game experience could be focused on challenging skills for each player. Cui et al. (Cui et al., 2019) used the BKT (Villano, 1992a) model to trace the knowledge state of fifth-grade elementary school students in Canada during a science gaming assessment. The authors were not only able to effectively predict the final score of a student based on their partial observations from the game assessment, but also identify pitfalls in the game design and assumptions that tend not to work as expected by the designer in terms of assessing dedicated skills.

### 4.4. Learning to Teach

Going beyond the conventional assumption of a human student in a KT setting opens the door to a wide range of application areas. Virtual students, such as intelligent agents which adopt a reinforcement learning setup or machine learning models, can be treated in a similar way as real-life students who are in need to learn a set of skills in different machine learning tasks. For example, this can be a deep neural network model that needs to master a skill of classifying different class labels (e.g., cats, dogs, furniture, etc.) in an image classification task or a reinforcement learning agent aiming at mastering different skills in an Atari game. Curriculum learning (CL) (Bengio et al., 2009) aims at learning a curriculum of tasks to enable a student agent from mastering a set of skills. A CL policy would imply a statistical distribution on learning tasks that gradually drive the student agent towards convergence. Another relevant paradigm is machine teaching (MT) (Zhu, 2015) which aims at minimizing the teaching cost represented by the size of training samples drawn from training data in a machine learning scenario. In MT, there are two models being included: the teacher model and the student model. The former targets to sample training data for the latter to learn an optimal parameter set $\theta^{*}$ the minimizes the loss function in the task. Learning to teach (L2T) (Fan et al., 2018; Wu et al., 2018) targeted customizing the learning process for a student agent/model through optimizing three main aspects including training data sampling, neural architecture design, and loss function design. In L2T, a teacher agent follows a reinforcement learning approach to optimize a teaching policy that handles one or more of the three aspects previously mentioned. It can be observed that a shared characteristic across these different attempts to enhance the conventional machine learning procedure is the need to trace the knowledge state of a student model. Thus, there is a significant potential for KT models to contribute in this application area by tracing the knowledge state of a student model during training procedure. The output of the KT model would form the input/state of a teacher model that aims at customizing the training procedure to speedup the student model’s convergence. Knowledge Augmented Data Teaching (KADT) (Abdelrahman and Wang, 2021b) aims at improving a data teaching strategy of a student ML model by tracking its knowledge progress across multiple knowledge components in a learning task. The KADT method includes a knowledge tracking model to dynamically capture the knowledge progression of the student model in terms of latent knowledge components. The authors develop an attention-pooling mechanism to extract knowledge representations of the student model with respect to class labels, which enables the development of a data-teaching strategy on significant training samples. The authors evaluated the performance of the KADT method on four different machine learning tasks including knowledge tracing, sentiment analysis, movie recommendation, and image classification. Results compared to the state-of-the-art machine teaching methods have been empirically proven that KADT consistently outperforms the others in all tasks.

## 5. KNOWLEDGE TRACING FUTURE RESEARCH DIRECTIONS

Despite the promising results achieved by current state-of-the-art KT models, limitations and gaps of current approaches and available datasets open up several opportunities for future research. A numbered list of such research opportunities is presented below.

**Multimodal and informative representation learning & datasets**. The choice of data representation directly impacts the performance of any machine learning model (Bengio et al., 2013). KT models tend to learn embedding representations for questions and KCs from abstract formats such as one-hot encoding; however, some data in the description of a question such as images and mathematical equations that can lead to more informative embedding representations, are overlooked, either by the proposed models or by the available datasets. This opens up research directions (RD) through the following questions:

- What information/satellite data can be used to improve the performance of KT models?
- How to represent such data for the KT tasks?
- How to create a dataset for the KT tasks that enables a more informative embedding representation learning?

The Exercise-aware Knowledge Tracing (EKT) approach proposed by Liu et al. (Liu et al., 2021a) is a recent attempt to learn richer embedding representations, taking into account the textual context and the relationships between questions. However, despite the previous efforts, the representations of multimodal and domain-specific data such as mathematical equations and code snippets remain mostly unexplored in the literature resulting in low-informative representation learning for KT models. Fusing signals from multiple feature spaces may enable better representation learning in addition to mitigating noise in data (Baltrusaitis et al., 2019).

To solve ( $RD_{1}$) and ( $RD_{2}$), a new range of benchmark datasets for KT must be created containing contextual information rather than only encoded data with ids (as previously seen in Section 3). Datasets spanning various knowledge domains and from different cultures and educational levels are also needed, as the performance of KT models can be affected when applied to other demographic and educational contexts. This leads us to the next research opportunity, Self-Supervised Learning in Knowledge Tracing.

**Self-supervised learning in knowledge tracing**. Although supervised learning has led to advances in different areas, it still has a major drawback: the need for large, high-quality labeled data for training. Self-supervised learning (SSL) (Zhai et al., 2019; Misra and Maaten, 2020), on the other hand, has proved to be effective in several areas (e.g., natural language processing (Devlin et al., 2019) and computer vision (Goyal et al., 2021)) learning from unlabeled data. SSL often adopts similarity ranking loss functions (e.g., contrastive loss (Wang and Liu, 2021)) in a process called *pre-training* or *pretext task* (Misra and Maaten, 2020) to automatically generate labels. Such pre-trained models can thus be transferred to a downstream task to train in a supervised learning manner with a limited amount of labeled data. Along with SSL, therefore, further contributions to the KT field can be made, for example, by ( $RD_{4}$) creating pre-trained models (e.g., using existing pre-trained language and computer vision models) to generate informative representations for KT; and, ( $RD_{5}$) investigating how it can mitigate limited training of students’ activities in cases of a cold-start scenario or skewed participation data, e.g., when only a small number of students contribute to most activities.

**Interactive knowledge tracing**. Most KT models adopt a passive approach of observing question answering response history to estimate students’ knowledge states; however, interactive methods, driven by question answering response behavior, to better understand the dynamics of students’ knowledge states are still unexplored. Interactive methods are particularly useful in cold start scenarios where an interactive approach can reveal students’ knowledge states by directly asking questions related to different KCs. Thus, another potential future work is to ( $RD_{6}$) develop optimized question sampling policies to enhance the performance of KT models in, but not limited to, cold start scenarios. Reinforcement Learning (RL) (Sutton and Barto, 2018) approaches are a possible natural choice given its maximal rewarding scheme.

Last but not least, considering that Knowledge Tracking involves human knowledge and learning, transparency in the internal logic and the results obtained by KT models would benefit educational stakeholders and processes. This leads us to investigate on **eXplainable Artificial Intelligence** (XAI) approaches, as seen in other research fields such as (Islam et al., 2020; Ignatiev, 2020). Potential research avenues includes ( $RD_{7}$) the development of techniques and methods to understand and explain the prediction process in KT models; and, ( $RD_{8}$) how algorithmic decisions make impacts on learning processes, course design, instructor performance, the quality of learning materials, and student engagement. Promising research to explain deep learning models has been carried out using knowledge distillation (Haselhoff et al., 2021) to understand and explain predictions in other models.

## 6. CONCLUSION

In this work, we presented a comprehensive research monograph for knowledge tracing. To cover the related fundamental concepts, we covered early attempts for knowledge tracing in chronological order and illustrated related background concepts. We built upon the historical Knowledge Tracing landscape to layout a categorization for the relevant literature based on shared theoretical and algorithmic aspects.

As deep learning is considered the current prominent toolkit for the majority of the state-of-the-art KT approaches, we deeply reviewed its different approaches and contrasted their characteristics on multiple dimensions such as knowledge representation learning, consideration of forgetting behavior, and architecture design. Moreover, we presented a chronological flow for deep learning approaches that showed how later methods extended former ones for a cohesive understanding of limitations and research directions in these approaches.

Moreover, we introduced a detailed review of relevant KT datasets that have been used by the literature while describing their characteristics, limitations, and contribution points. Additionally, we provided a curated summary for all the reported performance results on the covered datasets for key KT methods.

Finally, we discussed various application areas for knowledge tracing to show its potential in addressing human and machine teaching domains. Furthermore, we highlighted future research directions that could push the boundaries of the current knowledge tracing methods by harnessing data from multiple modalities, learning with weak or no supervision, or following an interactive reinforcement learning paradigm to overcome cold start challenges.

## References

1. Ghodai Abdelrahman and Qing Wang. 2019. Knowledge Tracing with Sequential Key-Value Memory Networks. In *Proceedings of the 42nd International Conference on Research and Development in Information Retrieval, SIGIR,Paris,France*. ACM, 175–184.
2. Ghodai Abdelrahman and Qing Wang. 2021a. Deep Graph Memory Networks for Forgetting-Robust Knowledge Tracing. *arXiv preprint arXiv:2108.08105* (2021).
3. Ghodai Abdelrahman and Qing Wang. 2021b. Learning Data Teaching Strategies Via Knowledge Tracing. *arXiv preprint arXiv:2111.07083* (2021).
4. Mohammad Ahmad Al Khateeb. 2019. Effect of Mobile Gaming on Mathematical Achievement among 4th Graders. *International Journal of Emerging Technologies in Learning* 14, 7 (2019).
5. John R Anderson et al. 1986. Cognitive Modelling and Intelligent Tutoring. (1986).
6. John R Anderson, C Franklin Boyle, Albert T Corbett, and Matthew W Lewis. 1990. Cognitive modeling and intelligent tutoring. *Artificial Intelligence* 42, 1 (1990), 7–49.
7. David Andrich. 1981. Book Review: Probabilistic Models for Some Intelligence and Attainment Tests (expanded edition: Georg Rasch Chicago: The University of Chicago Press, 1980, 199 pp., $15 hardcover, $7 paperback. *Applied Psychological Measurement* 5, 4 (1981), 545–550.
8. Dzmitry Bahdanau, Kyunghyun Cho, and Yoshua Bengio. 2015. Neural Machine Translation by Jointly Learning to Align and Translate. In *3rd International Conference on Learning Representations, ICLR,San Diego, CA, USA, Conference Track Proceedings*, Yoshua Bengio and Yann LeCun (Eds.).
9. Tadas Baltrusaitis, Chaitanya Ahuja, and Louis-Philippe Morency. 2019. Multimodal Machine Learning: A Survey and Taxonomy. *IEEE Trans. Pattern Anal. Mach. Intell.* 41, 2 (2019), 423–443.
10. Mark A Barton and Frederic M Lord. 1981. An upper asymptote for the three-parameter logistic item-response model. *ETS Research Report Series* 1981, 1 (1981), i–8.
11. Yoshua Bengio, Aaron Courville, and Pascal Vincent. 2013. Representation Learning: A Review and New Perspectives. *IEEE Trans. Pattern Anal. Mach. Intell.* 35, 8 (2013), 1798–1828.
12. Yoshua Bengio, Jérôme Louradour, Ronan Collobert, and Jason Weston. 2009. Curriculum Learning. In *Proceedings of the 26th Annual International Conference on Machine Learning* *(ICML)*. Association for Computing Machinery, 41–48.
13. Allan Birnbaum. 1969. Statistical theory for logistic mental test models with a prior distribution of ability. *Journal of Mathematical Psychology* 6, 2 (1969), 258–276.
14. J. Bobadilla, F. Ortega, A. Hernando, and A. Gutiérrez. 2013. Recommender systems survey. *Knowledge-Based Systems* 46 (2013), 109–132.
15. Dejun Cai, Yuan Zhang, and Bintao Dai. 2019. Learning Path Recommendation Based on Knowledge Tracing Model and Reinforcement Learning. In *2019 IEEE 5th International Conference on Computer and Communications (ICCC)*. 1881–1885.
16. Hao Cen, Kenneth R. Koedinger, and Brian Junker. 2006. Learning Factors Analysis - A General Method for Cognitive Model Evaluation and Improvement. In *Intelligent Tutoring Systems, 8th International Conference, ITS, Jhongli, Taiwan, Proceedings* *(Lecture Notes in Computer Science)*, Vol. 4053. Springer, 164–175.
17. Hao Cen, Kenneth R. Koedinger, and Brian Junker. 2008. Comparing Two IRT Models for Conjunctive Skills. In *Intelligent Tutoring Systems, 9th International Conference, ITS, Montreal, Canada, Proceedings* *(Lecture Notes in Computer Science)*, Vol. 5091. Springer, 796–798.
18. Abdessamad Chanaa and Nour-Eddine El Faddouli. 2020. Predicting Learners Need for Recommendation Using Dynamic Graph-Based Knowledge Tracing. In *Artificial Intelligence in Education*, Ig Ibert Bittencourt, Mutlu Cukurova, Kasia Muldner, Rose Luckin, and Eva Millán (Eds.). Springer International Publishing, Cham, 49–53.
19. Haw-Shiuan Chang, Hwai-Jung Hsu, and Kuan-Ta Chen. 2015. Modeling Exercise Relationships in E-Learning: A Unified Approach.. In *Proceedings of the 8th International Conference on Educational Data Mining, EDM, Madrid, Spain*. International Educational Data Mining Society (IEDMS), 532–535.
20. Yuying Chen, Qi Liu, Zhenya Huang, Le Wu, Enhong Chen, Run-ze Wu, Yu Su, and Guoping Hu. 2017. Tracking Knowledge Proficiency of Students with Educational Priors. In *Proceedings of the 2017 ACM on Conference on Information and Knowledge Management, CIKM, Singapore*. ACM, 989–998.
21. Youngduck Choi, Youngnam Lee, Junghyun Cho, Jineon Baek, Byungsoo Kim, Yeongmin Cha, Dongmin Shin, Chan Bae, and Jaewe Heo. 2020a. Towards an Appropriate Query, Key, and Value Computation for Knowledge Tracing. In *L@S’20: Seventh ACM Conference on Learning @ Scale, Virtual Event, USA*, David Joyner, René F. Kizilcec, and Susan Singer (Eds.). 341–344.
22. Youngduck Choi, Youngnam Lee, Dongmin Shin, Junghyun Cho, Seoyon Park, Seewoo Lee, Jineon Baek, Chan Bae, Byungsoo Kim, and Jaewe Heo. 2020b. Ednet: A large-scale hierarchical dataset in education. In *Artificial Intelligence in Education - 21st International Conference, AIED, Ifrane, Morocco, Proceedings, Part II* *(Lecture Notes in Computer Science)*, Vol. 12164. Springer, 69–73.
23. Albert Corbett. 2000. Cognitive mastery learning in the act programming tutor. In *Adaptive User Interfaces. AAAI SS-00-01. Retrieved from https://aaai. org/Library/Symposia/Spring/ss00-01. php*.
24. Albert T Corbett and John R Anderson. 1994a. Knowledge tracing: Modeling the acquisition of procedural knowledge. *User modeling and user-adapted interaction* 4 (1994).
25. Albert T Corbett and John R Anderson. 1994b. Knowledge tracing: Modeling the acquisition of procedural knowledge. *User modeling and user-adapted interaction* 4, 4 (1994), 253–278.
26. Yang Cui, Man-Wai Chu, and Fu Chen. 2019. Analyzing Student Process Data in Game-Based Assessments with Bayesian Knowledge Tracing and Dynamic Bayesian Networks. *Journal of Educational Data Mining* 11, 1 (2019), 80–100.
27. Ryan Shaun Joazeiro de Baker, Albert T. Corbett, and Vincent Aleven. 2008a. More Accurate Student Modeling through Contextual Estimation of Slip and Guess Probabilities in Bayesian Knowledge Tracing. In *Intelligent Tutoring Systems, 9th International Conference, ITS, Montreal, Canada, Proceedings* *(Lecture Notes in Computer Science)*, Vol. 5091. Springer, 406–415.
28. Ryan Shaun Joazeiro de Baker, Albert T. Corbett, and Vincent Aleven. 2008b. More Accurate Student Modeling through Contextual Estimation of Slip and Guess Probabilities in Bayesian Knowledge Tracing. In *Intelligent Tutoring Systems, 9th International Conference, ITS, Montreal, Canada, Proceedings*. 406–415.
29. Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding. In *Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, NAACL-HLT, Minneapolis, MN, USA, Volume 1 (Long and Short Papers)*, Jill Burstein, Christy Doran, and Thamar Solorio (Eds.). Association for Computational Linguistics, 4171–4186.
30. Hermann Ebbinghaus. 2013. Memory: A contribution to experimental psychology. *Annals of neurosciences* 20, 4 (2013), 155.
31. Susan E Embretson and Steven P Reise. 2013. *Item response theory*. Psychology Press.
32. Yang Fan, Fei Tian, Tao Qin, Xiang-Yang Li, and Tie-Yan Liu. 2018. Learning to Teach. In *6th International Conference on Learning Representations, ICLR, Vancouver, BC, Canada, Conference Track Proceedings*. OpenReview.net.
33. Mingyu Feng, Neil Heffernan, and Kenneth Koedinger. 2009. Addressing the assessment challenge with an online system that tutors as it assesses. *User modeling and user-adapted interaction* 19, 3 (2009), 243–266.
34. Garett C Foster, Hanyi Min, and Michael J Zickar. 2017. Review of item response theory practices in organizational research: Lessons learned and paths forward. *Organizational Research Methods* 20, 3 (2017), 465–486.
35. Wenbin Gan, Yuan Sun, Xian Peng, and Yi Sun. 2020. Modeling learner’s dynamic knowledge construction procedure and cognitive item difficulty for knowledge tracing. *Applied Intelligence* 50, 11 (2020), 3894–3912.
36. Aritra Ghosh, Neil Heffernan, and Andrew S. Lan. 2020. Context-Aware Attentive Knowledge Tracing. In *KDD ’20: The 26th ACM SIGKDD Conference on Knowledge Discovery and Data Mining, Virtual Event, CA, USA*. 2330–2339.
37. Priya Goyal, Mathilde Caron, Benjamin Lefaudeux, Min Xu, Pengchao Wang, Vivek Pai, Mannat Singh, Vitaliy Liptchinsky, Ishan Misra, Armand Joulin, and Piotr Bojanowski. 2021. Self-supervised Pretraining of Visual Features in the Wild. *CoRR* abs/2103.01988 (2021). arXiv:2103.01988 <https://arxiv.org/abs/2103.01988>
38. Alex Graves. 2013. Generating Sequences With Recurrent Neural Networks. *arXiv e-prints*, Article arXiv:1308.0850 (Aug 2013), arXiv:1308.0850 pages. arXiv:1308.0850
39. A. Graves, A. Mohamed, and G. Hinton. 2013. Speech recognition with deep recurrent neural networks. In *International Conference on Acoustics, Speech and Signal Processing,ICASSP, Vancouver, BC, Canada*. IEEE, 6645–6649.
40. Alex Graves, Greg Wayne, and Ivo Danihelka. 2014. Neural turing machines. *CoRR* abs/1410.5401 (2014). arXiv:1410.5401 <http://arxiv.org/abs/1410.5401>
41. Bert F Green. 1951. A general solution for the latent class model of latent structure analysis. *Psychometrika* 16, 2 (1951), 151–166.
42. Ivo Grondman, Lucian Busoniu, Gabriel A. D. Lopes, and Robert Babuska. 2012. A Survey of Actor-Critic Reinforcement Learning: Standard and Natural Policy Gradients. *IEEE Transactions on Systems, Man, and Cybernetics, Part C (Applications and Reviews)* 42, 6 (2012), 1291–1307.
43. Anselm Haselhoff, Jan Kronenberger, Fabian Kuppers, and Jonas Schneider. 2021. Towards Black-Box Explainability With Gaussian Discriminant Knowledge Distillation. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) Workshops*. 21–28.
44. Alan G Hawkes. 1971. Spectra of some self-exciting and mutually exciting point processes. *Biometrika* 58, 1 (1971), 83–90.
45. Anja Hawlitschek and Sven Joeckel. 2017. Increasing the effectiveness of digital educational games: The effects of a learning instruction on students’ learning, motivation and cognitive load. *Computers in Human Behavior* 72 (2017), 79–86.
46. Sepp Hochreiter and Jürgen Schmidhuber. 1997. Long Short-Term Memory. *Neural Computation* 9, 8 (1997), 1735–1780.
47. Yun Huang, José P. González-Brenes, and Peter Brusilovsky. 2014. General features in knowledge tracing to model multiple subskills, temporal item response theory, and expert knowledge. In *Proceedings of the 7th International Conference on Educational Data Mining, EDM, London, UK*. International Educational Data Mining Society (IEDMS), 84–91.
48. Zhenya Huang, Qi Liu, Yuying Chen, Le Wu, Keli Xiao, Enhong Chen, Haiping Ma, and Guoping Hu. 2020. Learning or Forgetting? A Dynamic Approach for Tracking the Knowledge Proficiency of Students. *ACM Trans. Inf. Syst.* (2020).
49. Zhenya Huang, Qi Liu, Chengxiang Zhai, Yu Yin, Enhong Chen, Weibo Gao, and Guoping Hu. 2019. Exploring Multi-Objective Exercise Recommendations in Online Education Systems. In *Proceedings of the 28th ACM International Conference on Information and Knowledge Management* *(CIKM)*. Association for Computing Machinery, New York, NY, USA, 1261–1270.
50. Alexey Ignatiev. 2020. Towards Trustable Explainable AI. In *Proceedings of the Twenty-Ninth International Joint Conference on Artificial Intelligence, IJCAI*, Christian Bessiere (Ed.). ijcai.org, 5154–5158.
51. Sheikh Rabiul Islam, William Eberle, and Sheikh K. Ghafoor. 2020. Towards Quantification of Explainability in Explainable Artificial Intelligence Methods. In *Proceedings of the Thirty-Third International Florida Artificial Intelligence Research Society Conference, Originally to be held in North Miami Beach, Florida, USA, May 17-20, 2020*, Roman Barták and Eric Bell (Eds.). AAAI Press, 75–81.
52. Philip I. Pavlik Jr. and John R. Anderson. 2005. Practice and Forgetting Effects on Vocabulary Memory: An Activation-Based Model of the Spacing Effect. *Cognitive Science* 29, 4 (2005), 559–586.
53. Pavan Kantharaju, Katelyn Bright Alderfer, Jichen Zhu, Bruce Char, Brian K. Smith, and Santiago Ontañón. 2018. Tracing Player Knowledge in a Parallel Programming Educational Game. In *Proceedings of the Fourteenth AAAI Conference on Artificial Intelligence and Interactive Digital Entertainment, AIIDE, Edmonton, Canada*. 173–179.
54. Tanja Käser, Severin Klingler, Alexander G. Schwing, and Markus H. Gross. 2017. Dynamic Bayesian Networks for Student Modeling. *IEEE Trans. Learn. Technol.* 10, 4 (2017), 450–462.
55. Mohammad Khajah, Robert V. Lindsey, and Michael Mozer. 2016. How Deep is Knowledge Tracing?. In *Proceedings of the 9th International Conference on Educational Data Mining, EDM, Raleigh, North Carolina, USA*. International Educational Data Mining Society (IEDMS).
56. Mohammad Khajah, Rowan Wing, Robert Lindsey, and Michael Mozer. 2014b. Integrating latent-factor and knowledge-tracing models to predict individual differences in learning. In *Educational Data Mining*. Citeseer.
57. Mohammad Khajah, Rowan Wing, Robert Lindsey, and Michael Mozer. 2014c. Integrating latent-factor and knowledge-tracing models to predict individual differences in learning. In *Proceedings of the 7th International Conference on Educational Data Mining, EDM, London, UK*. International Educational Data Mining Society (IEDMS), 99–106.
58. Mohammad M Khajah, Yun Huang, José P González-Brenes, Michael C Mozer, and Peter Brusilovsky. 2014a. Integrating knowledge tracing and item response theory: A tale of two frameworks. In *Posters, Demos, Late-breaking Results and Workshop Proceedings of the 22nd Conference on User Modeling, Adaptation, and Personalization co-located with the 22nd Conference on User Modeling, Adaptation, and Personalization (UMAP2014), Aalborg, Denmark* *(CEUR Workshop Proceedings)*, Vol. 1181. CEUR-WS.org.
59. Thomas N. Kipf and Max Welling. 2017. Semi-Supervised Classification with Graph Convolutional Networks. In *5th International Conference on Learning Representations, ICLR, Toulon, France, Conference Track Proceedings*. OpenReview.net.
60. Kenneth R Koedinger, Ryan SJd Baker, Kyle Cunningham, Alida Skogsholm, Brett Leber, and John Stamper. 2010. A data repository for the EDM community: The PSLC DataShop. *Handbook of educational data mining* 43 (2010), 43–56.
61. Yann LeCun, Yoshua Bengio, and Geoffrey Hinton. 2015. Deep learning. *nature* 521, 7553 (2015), 436.
62. Jung In Lee and Emma Brunskill. 2012. The Impact on Individualizing Student Models on Necessary Practice Opportunities. (2012), 118–125.
63. Zachary C Lipton, John Berkowitz, and Charles Elkan. 2015. A critical review of recurrent neural networks for sequence learning. *CoRR* abs/1506.00019 (2015). arXiv:1506.00019 <http://arxiv.org/abs/1506.00019>
64. Qi Liu, Zhenya Huang, Yu Yin, Enhong Chen, Hui Xiong, Yu Su, and Guoping Hu. 2021a. EKT: Exercise-Aware Knowledge Tracing for Student Performance Prediction. *IEEE Trans. Knowl. Data Eng.* 33, 1 (2021), 100–115.
65. Qi Liu, Shuanghong Shen, Zhenya Huang, Enhong Chen, and Yonghe Zheng. 2021b. A Survey of Knowledge Tracing. *arXiv preprint arXiv:2105.15106* (2021).
66. Qi Liu, Shiwei Tong, Chuanren Liu, Hongke Zhao, Enhong Chen, Haiping Ma, and Shijin Wang. 2019. Exploiting Cognitive Structure for Adaptive Learning. In *Proceedings of the 25th ACM SIGKDD International Conference on Knowledge Discovery & Data Mining* *(KDD)*. Association for Computing Machinery, New York, NY, USA, 627–635.
67. Yanjin Long and Vincent Aleven. 2017a. Educational game and intelligent tutoring system: A classroom study and comparative design analysis. *ACM Transactions on Computer-Human Interaction (TOCHI)* 24, 3 (2017), 1–27.
68. Yanjin Long and Vincent Aleven. 2017b. Educational Game and Intelligent Tutoring System: A Classroom Study and Comparative Design Analysis. *ACM Trans. Comput.-Hum. Interact.* 24, 3 (2017), 27.
69. FM Lord, MR Novick, and Allan Birnbaum. 1968. Statistical theories of mental test scores. (1968).
70. Frederic M. Lord. 1951. A THEORY OF TEST SCORES AND THEIR RELATION TO THE TRAIT MEASURED. *ETS Research Bulletin Series* 1951, 1 (1951), i–126.
71. Tomás Mikolov, Kai Chen, Greg Corrado, and Jeffrey Dean. 2013. Efficient Estimation of Word Representations in Vector Space. In *1st International Conference on Learning Representations, ICLR,Scottsdale, Arizona, USA, Workshop Track Proceedings*, Yoshua Bengio and Yann LeCun (Eds.).
72. Alexander H. Miller, Adam Fisch, Jesse Dodge, Amir-Hossein Karimi, Antoine Bordes, and Jason Weston. 2016. Key-Value Memory Networks for Directly Reading Documents. In *Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, EMNLP, Austin, Texas, USA*. 1400–1409.
73. Sein Minn, Yi Yu, Michel C. Desmarais, Feida Zhu, and Jill-Jênn Vie. 2018. Deep Knowledge Tracing and Dynamic Student Classification for Knowledge Tracing. In *International Conference on Data Mining, ICDM, Singapore*. IEEE Computer Society, 1182–1187.
74. Ishan Misra and Laurens van der Maaten. 2020. Self-Supervised Learning of Pretext-Invariant Representations. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*.
75. R. Charles Murray, Steven Ritter, Tristan Nixon, Ryan Schwiebert, Robert G. M. Hausmann, Brendon Towle, Stephen E. Fancsali, and Annalies Vuong. 2013. Revealing the Learning in Learning Curves. In *Artificial Intelligence in Education*, H. Chad Lane, Kalina Yacef, Jack Mostow, and Philip Pavlik (Eds.). Springer Berlin Heidelberg, Berlin, Heidelberg, 473–482.
76. Jaap M. J. Murre and Joeri Dros. 2015. Replication and Analysis of Ebbinghaus’ Forgetting Curve. *PLOS ONE* 10, 7 (07 2015), 1–23.
77. Koki Nagatani, Qian Zhang, Masahiro Sato, Yan-Ying Chen, Francine Chen, and Tomoko Ohkuma. 2019. Augmenting Knowledge Tracing by Considering Forgetting Behavior. In *The World Wide Web Conference, WWW, San Francisco, CA, USA*. ACM, 3101–3107.
78. Hiromi Nakagawa, Yusuke Iwasawa, and Yutaka Matsuo. 2019. Graph-Based Knowledge Tracing: Modeling Student Proficiency Using Graph Neural Network. In *IEEE/WIC/ACM International Conference on Web Intelligence* *(WI)*. Association for Computing Machinery, New York, NY, USA, 156–163.
79. Shalini Pandey and George Karypis. 2019. A Self Attentive model for Knowledge Tracing. In *Proceedings of the 12th International Conference on Educational Data Mining, EDM, Montréal, Canada*, Michel C. Desmarais, Collin F. Lynch, Agathe Merceron, and Roger Nkambou (Eds.). International Educational Data Mining Society (IEDMS).
80. Shalini Pandey and Jaideep Srivastava. 2020. Rkt: Relation-aware self-attention for knowledge tracing. In *Proceedings of the 29th ACM International Conference on Information & Knowledge Management*. 1205–1214.
81. Zachary A. Pardos, Yoav Bergner, Daniel T. Seaton, and David E. Pritchard. 2013. Adapting Bayesian knowledge tracing to a massive open online course in edX. In *Proceedings of the 6th International Conference on Educational Data Mining, EDM*. International Educational Data Mining Society.
82. Zachary A Pardos, Ryan SJD Baker, Maria OCZ San Pedro, Sujith M Gowda, and Supreeth M Gowda. 2014. Affective States and State Tests: Investigating How Affect and Engagement during the School Year Predict End-of-Year Learning Outcomes. *Journal of Learning Analytics* 1, 1 (2014), 107–128.
83. Zachary A. Pardos and Neil T. Heffernan. 2010a. Modeling Individualization in a Bayesian Networks Implementation of Knowledge Tracing. In *Proceedings of the 18th International Conference on User Modeling, Adaptation, and Personalization* *(UMAP)*. Berlin, Heidelberg, 255–266.
84. Zachary A. Pardos and Neil T. Heffernan. 2010b. Modeling Individualization in a Bayesian Networks Implementation of Knowledge Tracing. In *User Modeling, Adaptation, and Personalization, 18th International Conference, UMAP, Big Island, HI, USA*. 255–266.
85. Zachary A. Pardos and Neil T. Heffernan. 2011. KT-IDEM: Introducing Item Difficulty to the Knowledge Tracing Model. In *User Modeling, Adaption and Personalization - 19th International Conference,UMAP, Girona, Spain*. 243–254.
86. Philip I. Pavlik, Hao Cen, and Kenneth R. Koedinger. 2009. Performance Factors Analysis - A New Alternative to Knowledge Tracing. In *Artificial Intelligence in Education: Building Learning Systems that Care: From Knowledge Representation to Affective Modelling, Proceedings of the 14th International Conference on Artificial Intelligence in Education, AIED, Brighton, UK* *(Frontiers in Artificial Intelligence and Applications)*, Vol. 200. IOS Press, 531–538.
87. Radek Pelánek. 2015a. Modeling Students’ Memory for Application in Adaptive Educational Systems. In *Proceedings of the 8th International Conference on Educational Data Mining, EDM, Madrid, Spain*. International Educational Data Mining Society (IEDMS), 480–483.
88. Radek Pelánek. 2015b. Modeling Students’ Memory for Application in Adaptive Educational Systems. (2015), 480–483.
89. Chris Piech, Jonathan Bassen, Jonathan Huang, Surya Ganguli, Mehran Sahami, Leonidas J. Guibas, and Jascha Sohl-Dickstein. 2015. Deep Knowledge Tracing. In *Advances in Neural Information Processing Systems 28: Annual Conference on Neural Information Processing Systems, NIPS,Montreal, Quebec, Canada*. 505–513.
90. Joseph Psotka, Leonard Daniel Massey, and Sharon A Mutter. 1988. *Intelligent tutoring systems: Lessons learned*. Psychology Press.
91. Yumeng Qiu, Yingmei Qi, Hanyuan Lu, Zachary A. Pardos, and Neil T. Heffernan. 2011. Does Time Matter? Modeling the Effect of Time with Bayesian Knowledge Tracing.. In *Proceedings of the 4th International Conference on Educational Data Mining, Eindhoven, The Netherlands*. www.educationaldatamining.org, 139–148.
92. Georg Rasch. 1993. *Probabilistic models for some intelligence and attainment tests.* ERIC.
93. Franco Scarselli, Marco Gori, Ah Chung Tsoi, Markus Hagenbuchner, and Gabriele Monfardini. 2009a. The Graph Neural Network Model. *IEEE Transactions on Neural Networks* 20, 1 (2009), 61–80.
94. Franco Scarselli, Marco Gori, Ah Chung Tsoi, Markus Hagenbuchner, and Gabriele Monfardini. 2009b. The Graph Neural Network Model. *IEEE Transactions on Neural Networks* 20, 1 (2009), 61–80.
95. Jürgen Schmidhuber. 2015. Deep learning in neural networks: An overview. *Neural Networks* 61 (2015), 85–117.
96. Thorsten Schodde, Kirsten Bergmann, and Stefan Kopp. 2017. Adaptive Robot Language Tutoring Based on Bayesian Knowledge Tracing and Predictive Decision-Making. In *Proceedings of the 2017 ACM/IEEE International Conference on Human-Robot Interaction* *(HRI)*. Association for Computing Machinery, 128–136.
97. Florian Sense, Friederike Behrens, Rob R. Meijer, and Hedderik van Rijn. 2016. An Individual’s Rate of Forgetting Is Stable Over Time but Differs Across Materials. *Topics in cognitive science* 8, 1 (2016), 305–321.
98. Burr Settles and Brendan Meeder. 2016. A trainable spaced repetition model for language learning. In *Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics, ACL,Berlin, Germany, Volume 1: Long Papers*. The Association for Computer Linguistics, 1848–1858.
99. Dongmin Shin, Yugeun Shim, Hangyeol Yu, Seewoo Lee, Byungsoo Kim, and Youngduck Choi. 2021. SAINT+: Integrating Temporal Features for EdNet Correctness Prediction. In *LAK’21: 11th International Learning Analytics and Knowledge Conference, Irvine, CA, USA*, Maren Scheffel, Nia Dowell, Srecko Joksimovic, and George Siemens (Eds.). ACM, 490–496.
100. J Stamper, A Niculescu-Mizil, S Ritter, GJ Gordon, and KR Koedinger. 2010. Algebra i 2008–2009. challenge data set from kdd cup 2010 educational data mining challenge. *Retrieved April* 25 (2010), 2015.
101. Yu Su, Qingwen Liu, Qi Liu, Zhenya Huang, Yu Yin, Enhong Chen, Chris H. Q. Ding, Si Wei, and Guoping Hu. 2018. Exercise-Enhanced Sequential Modeling for Student Performance Prediction. In *Proceedings of the Thirty-Second Conference on Artificial Intelligence, the 30th innovative Applications of Artificial Intelligence, New Orleans, Louisiana, USA*, Sheila A. McIlraith and Kilian Q. Weinberger (Eds.). AAAI Press, 2435–2443.
102. Ilya Sutskever, Oriol Vinyals, and Quoc V Le. 2014. Sequence to Sequence Learning with Neural Networks. In *Advances in Neural Information Processing Systems 27: Annual Conference on Neural Information Processing Systems,NIPS, Montreal, Quebec, Canada*. 3104–3112.
103. Richard S Sutton and Andrew G Barto. 2018. *Reinforcement learning: An introduction*. MIT press.
104. Mack Sweeney, Jaime Lester, Huzefa Rangwala, and Aditya Johri. 2016. Next-Term Student Performance Prediction: A Recommender Systems Approach. In *Proceedings of the 9th International Conference on Educational Data Mining, EDM, Raleigh, North Carolina, USA*. International Educational Data Mining Society (IEDMS), 7.
105. Tamás Szabados. 2010. An elementary introduction to the Wiener process and stochastic integrals. *arXiv preprint arXiv:1008.1510* (2010).
106. Nguyen Thai-Nghe, Lucas Drumond, Tomás Horváth, and Lars Schmidt-Thieme. 2012. Using factorization machines for student modeling. In *Workshop and Poster Proceedings of the 20th Conference on User Modeling, Adaptation, and Personalization, Montreal, Canada* *(CEUR Workshop Proceedings)*, Vol. 872. CEUR-WS.org.
107. Hanshuang Tong, Yun Zhou, and Zhen Wang. 2020b. HGKT: Introducing Problem Schema with Hierarchical Exercise Graph for Knowledge Tracing. *CoRR* abs/2006.16915 (2020).
108. Shiwei Tong, Qi Liu, Wei Huang, Zhenya Huang, Enhong Chen, Chuanren Liu, Haiping Ma, and Shijin Wang. 2020a. Structure-based Knowledge Tracing: An Influence Propagation View. In *20th IEEE International Conference on Data Mining, ICDM,Sorrento, Italy*, Claudia Plant, Haixun Wang, Alfredo Cuzzocrea, Carlo Zaniolo, and Xindong Wu (Eds.). 541–550.
109. Moshe Y Vardi. 2012. Will MOOCs destroy academia? *Commun. ACM* 55, 11 (2012), 5–5.
110. Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, and Illia Polosukhin. 2017. Attention is All you Need. In *Advances in Neural Information Processing Systems 30: Annual Conference on Neural Information Processing Systems,NIPS, Long Beach, CA, USA*. 6000–6010.
111. Jill-Jênn Vie and Hisashi Kashima. 2019. Knowledge Tracing Machines: Factorization Machines for Knowledge Tracing. In *The Thirty-Third Conference on Artificial Intelligence, The Thirty-First Innovative Applications of Artificial Intelligence Conference, The Ninth Symposium on Educational Advances in Artificial Intelligence, Honolulu, Hawaii,USA*. AAAI Press, 750–757.
112. Michael Villano. 1992a. Probabilistic Student Models: Bayesian Belief Networks and Knowledge Space Theory. In *Intelligent Tutoring Systems, Second International Conference, ITS, Montréal, Canada, Proceedings* *(Lecture Notes in Computer Science)*, Vol. 608. Springer, 491–498.
113. Michael Villano. 1992b. Probabilistic Student Models: Bayesian Belief Networks and Knowledge Space Theory. In *Intelligent Tutoring Systems, Second International Conference, ITS, Montréal, Canada, Proceedings*. 491–498.
114. Chenyang Wang, Weizhi Ma, Min Zhang, Chuancheng Lv, Fengyuan Wan, Huijie Lin, Taoran Tang, Yiqun Liu, and Shaoping Ma. 2021. Temporal Cross-Effects in Knowledge Tracing. In *Proceedings of the 14th ACM International Conference on Web Search and Data Mining* *(WSDM)*. 517–525.
115. Feng Wang and Huaping Liu. 2021. Understanding the Behaviour of Contrastive Loss. In *Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*. 2495–2504.
116. Kevin H. Wilson, Yan Karklin, Bojian Han, and Chaitanya Ekanadham. 2016. Back to the basics: Bayesian extensions of IRT outperform neural networks for proficiency estimation. In *Proceedings of the 9th International Conference on Educational Data Mining, EDM, Raleigh, North Carolina, USA*. International Educational Data Mining Society (IEDMS), 539–544.
117. Raymond E. Wright. 1995. Logistic Regression. In *Reading and understanding multivariate statistics*. American Psychological Association, Washington, DC, US, 217–244.
118. Lijun Wu, Fei Tian, Yingce Xia, Yang Fan, Tao Qin, Jian-Huang Lai, and Tie-Yan Liu. 2018. Learning to Teach with Dynamic Loss Functions. In *Advances in Neural Information Processing Systems 31: Annual Conference on Neural Information Processing Systems 2018, NIPS, Montréal, Canada*. 6467–6478.
119. Xiaolu Xiong, Siyuan Zhao, Eric Van Inwegen, and Joseph Beck. 2016. Going Deeper with Deep Knowledge Tracing. In *Proceedings of the 9th International Conference on Educational Data Mining, EDM, Raleigh, North Carolina, USA*, Tiffany Barnes, Min Chi, and Mingyu Feng (Eds.). International Educational Data Mining Society (IEDMS),Raleigh, North Carolina, USA, 545–550.
120. Yang Yang, Jian Shen, Yanru Qu, Yunfei Liu, Kerong Wang, Yaoming Zhu, Weinan Zhang, and Yong Yu. 2020. GIKT: A Graph-based Interaction Model for Knowledge Tracing. 12457 (2020), 299–315.
121. Chun-Kit Yeung and Dit-Yan Yeung. 2018. Addressing two problems in deep knowledge tracing via prediction-consistent regularization. In *Proceedings of the Fifth Annual Conference on Learning at Scale, London, UK*, Rose Luckin, Scott Klemmer, and Kenneth R. Koedinger (Eds.). ACM, 5:1–5:10.
122. Yu Yin, Qi Liu, Zhenya Huang, Enhong Chen, Wei Tong, Shijin Wang, and Yu Su. 2019. QuesNet: A Unified Representation for Heterogeneous Test Questions. In *Proceedings of the 25th ACM SIGKDD International Conference on Knowledge Discovery & Data Mining, KDD, Anchorage, AK,USA*. 1328–1336.
123. Michael V Yudelson, Kenneth R Koedinger, and Geoffrey J Gordon. 2013. Individualized bayesian knowledge tracing models. In *Artificial Intelligence in Education - 16th International Conference,(AIED), Memphis, TN, USA, Proceedings*. 171–180.
124. Xiaohua Zhai, Avital Oliver, Alexander Kolesnikov, and Lucas Beyer. 2019. S4L: Self-Supervised Semi-Supervised Learning. In *Proceedings of the IEEE/CVF International Conference on Computer Vision (ICCV)*.
125. Jiani Zhang, Xingjian Shi, Irwin King, and Dit-Yan Yeung. 2017. Dynamic Key-Value Memory Networks for Knowledge Tracing. In *Proceedings of the 26th International Conference on World Wide Web, WWW, Perth, Australia*. 765–774.
126. Xiaojin Zhu. 2015. Machine Teaching: An Inverse Problem to Machine Learning and an Approach Toward Optimal Education. *Proceedings of the AAAI Conference on Artificial Intelligence* 29, 1 (2015).

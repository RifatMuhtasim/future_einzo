---
title: "Explainable Few-shot Knowledge Tracing"
authors: ["Haoxuan Li", "Jifan Yu", "Yuanxin Ouyang", "Zhuang Liu", "Wenge Rong", "Juanzi Li", "Zhang Xiong"]
year: 2024
venue: "arXiv preprint (check for a later peer-reviewed version)"
doi: ""
url: "https://arxiv.org/abs/2405.14391"
licence: "CC BY 4.0"
content: full-text
scope: international
theme: 13-knowledge-tracing-adaptive-models
source: "arXiv (HTML version)"
retrieved: 2026-12-31
---

# Explainable Few-shot Knowledge Tracing

**Authors:** Haoxuan Li, Jifan Yu, Yuanxin Ouyang, Zhuang Liu, Wenge Rong, Juanzi Li, Zhang Xiong  
**Year:** 2024  
**Published in:** arXiv preprint (check for a later peer-reviewed version)  
**Link:** <https://arxiv.org/abs/2405.14391>  
**Licence:** CC BY 4.0  
**Content:** Full text. Converted to markdown with images left out.

---

## Abstract

Knowledge tracing (KT), aiming to mine students' mastery of knowledge by their exercise records and predict their performance on future test questions, is a critical task in educational assessment. While researchers achieved tremendous success with the rapid development of deep learning techniques, current knowledge tracing tasks fall into the cracks from real-world teaching scenarios. Relying heavily on extensive student data and solely predicting numerical performances differs from the settings where teachers assess students' knowledge state from limited practices and provide explanatory feedback. To fill this gap, we explore a new task formulation: Explainable Few-shot Knowledge Tracing. By leveraging the powerful reasoning and generation abilities of large language models (LLMs), we then propose a cognition-guided framework that can track the student knowledge from a few student records while providing natural language explanations. Experimental results from three widely used datasets show that LLMs can perform comparable or superior to competitive deep knowledge tracing methods. We also discuss potential directions and call for future improvements in relevant topics.

## 1 Introduction

Knowledge tracing is a well-established problem originated from educational assessment [1] aiming to dynamically model students’ knowledge mastery and predict their future learning performances. With the advancement of deep learning, models leveraging recurrent neural networks (RNNs) and attention mechanisms have gradually become mainstream for knowledge tracing [2, 3, 4]. In recent years, KT research has shown two notable and promising directions. On the one hand, researchers attempt to incorporate multiple types of side information (e.g., exercise texts [5], knowledge concept relationships and mappings [6, 7], students’ problem-solving behaviors [8]) with students’ exercise history to more accurately model their knowledge states. On the other hand, they try to reveal the links between the latent representations learned by the models and factual data to provide interpretability for the knowledge tracing models [9, 10, 11].

Despite the numerous attempts and decent success, the current knowledge tracing task leaves gaps in reflecting real-world scenarios where teachers evaluate students’ knowledge states. On the one hand, It relies on extensive student exercise records to train deep learning knowledge tracing models to achieve remarkable performance. In contrast, in real teaching scenarios, teachers can analyze students’ mastery of knowledge from a limited number of practices. On the other hand, unlike teachers can infer students’ answers by analyzing and explaining their knowledge mastery, the current task is simplified to only predicting whether a student will answer the test questions correctly, mainly by deep learning sequential predictive models. The black-box nature inherent in these models hampers exploring interpretability as they represent student knowledge states as hidden vectors. Apart from the abovementioned gaps, knowledge tracing models or frameworks encounter difficulties unifying and utilizing the multi-dimensional information collected from learning environments (e.g., student behaviors, question text, knowledge relations). Primarily proposed non-generative sequential models make it challenging for such tasks to come out of numerical prediction and extend to other scenarios, such as open-ended exercising and programming learning.

In recent years, the emergence and widespread utilization of large language models (LLMs) have provided potential solutions to fill the gaps. LLMs’ capability to follow complex instructions with only a few examples and provide natural language feedback makes it possible to reform the current knowledge tracing paradigm. Inspired by the success of LLMs in other fields, we improve upon the existing knowledge tracing task formulation and propose **Explainable Few-shot Knowledge Tracin**g. As illustrated in Figure 1, compared to traditional knowledge tracing, explainable few-shot knowledge tracing takes a small number of informative student exercise records as input, tracks students’ mastery of knowledge, and predicts future performances through reasoning while providing reasonable explanations. Furthermore, leveraging LLMs’ strong reasoning and generation abilities, the knowledge tracing task can readily adapt to diverse teaching scenarios with simple adjustments, presenting new opportunities for applying knowledge tracing in multiple educational scenarios. The key contributions of this paper are as follows:

- We analyze the deficiencies of conventional knowledge tracing and propose the explainable few-shot knowledge tracing task that aligns better with real teaching scenarios.
- We introduce a cognition-guided framework that combines large language models and educational assessment principles to practice explainable few-shot knowledge tracing.
- We adapt three public datasets and conduct experiments using open-source and closed-source LLMs. The results demonstrate that LLMs can perform comparable or superior to competitive knowledge tracing models. Furthermore, based on empirical observations from multi-perspective experiments, we suggest several potential directions for improvement.

Figure 1: Conventional knowledge tracing and explainable few-shot knowledge tracing *(image not included; see the original paper)*

## 2 Background

### 2.1 Knowledge Tracing

**Educational Assessment and Bayesian Knowledge Tracing** Educational assessment aims to analyze students’ knowledge states, and an assessment system is generally considered to comprise three main components: observation, cognition, and interpretation [12]. Cognition refers to a model of how students represent knowledge. With the introduction of the knowledge tracing concept [1], researchers have estimated students’ knowledge states by analyzing their response records. Traditional knowledge tracing (KT) methods consist of two classics: Bayesian knowledge tracing (BKT) and factor analysis models [13]. BKT is a hidden Markov model that treats each learner’s knowledge state as a binary variable and utilizes Bayesian inference to update the state [14]. In contrast, factor analysis models aim to learn generalized parameters from historical data [15].

**Deep Knowledge Tracing** Recently, numerous researchers have integrated deep neural networks into KT tasks for their effectiveness and outstanding performance. Piech et al. pioneered deep learning for KT using recurrent neural networks (RNNs) to process interaction sequences over time [2] and proposed deep knowledge tracing task setting. With the success of deep learning techniques in other domains, such as word2vec [16] and graph neural networks [17, 18], researchers recognized the potential to leverage these techniques by incorporating auxiliary information of questions [3, 5], knowledge concepts [6, 9], and students’ learning behaviours [19]. Moreover, attention-based models [4, 20] were introduced to tackle the computational expense and instability with long sequences of RNNs. While achieving success in performances, the lack of interpretability raised greater attention, as the model should provide transparency and understanding of the reasoning behind learning behaviors over just the outcomes. Models incorporating educational theories like the Rasch model [3, 21] and the transfer of knowledge [9] were proposed to enhance interpretability. Minn et al. [10] introduced causal relationships within latent features extracted from students’ behaviors. Zhu et al. [11] attempted to introduce causal inference for explanatory KT analysis.

Despite the remarkable success, deep knowledge tracing tasks remain a few challenges. Most methods demand extensive student exercise logs for model training, aiming to make binary predictions, which differ from the real analyzing scenarios. The black-box nature inherent in deep learning models and numerical predictions limits the explainability and struggle to generalize to other teaching scenarios, such as open-ended knowledge tracing [22, 23] and programming learning [24].

### 2.2 Large Language Models

Large language models (LLMs) typically refer to transformer-based models containing hundreds of billions of parameters with multi-head attention layers stacked in very deep neural networks [25]. LLMs can be categorized as open-sourced, like the LLaMA [26] and GLM [27] series, or close-sourced, like GPT-4. Trained on massive text data, LLMs exhibit solid natural language understanding to follow complex instructions and solve complex tasks due to their "emergent abilities" - capabilities not present in small language models but arising in large ones [28]. Additionally, LLMs can leverage multi-dimensional information for reasoning and generate natural language responses. Currently, researchers have achieved decent success across domains like weather forecasting [29], recommendation [30], and medicine [31]. Advances in LLMs also brought new possibilities for education, where multiple aspects (e.g., teacher assistance, adaptive learning, and learning tools) benefit from the application of LLMs [13, 32, 33, 34]. The accomplishments in other fields indicate that applying LLMs to knowledge tracing could lead to similar success.

However, of the less exploration is the work of utilizing LLMs for knowledge tracing. Neshaei et al. [35] explore extending the sequence modeling capabilities of LLMs to knowledge tracing. It was found that fine-tuned LLMs outperformed naive baselines and matched Bayesian knowledge tracing, suggesting further refinements and a deeper understanding of their predictive mechanisms could enhance performance. Despite the first attempt, it is limited by the original knowledge tracing task settings, where LLMs cannot handle such extensive student exercise records. It motivates us to explore a knowledge tracing paradigm for the era of large language models, and to leverage the advantages of LLMs to address the shortcomings of traditional knowledge tracing settings.

## 3 Explainable Few-shot Knowledge Tracing

Deep knowledge tracing task [2] is formulated as estimating student next state $\hat{s}_{t+1}$ given student records $\mathcal{X}_{t}$, questions $\mathcal{Q}$, knowledge concepts $\mathcal{C}$ and a knowledge tracing model $M_{DP}$, denoted as,

$$\mathcal{X}_{t} =\{x_{0},...,x_{t}\},\mathcal{F}:\mathcal{Q}\rightarrow\mathcal{C},$$

$$\hat{s}_{t+1} =\arg\max_{y}P(y\mid M_{DP},\mathcal{X}_{t},\mathcal{Q},\mathcal{C}),$$

where $\mathcal{F}$ denotes the mapping relations of exercises and knowledge concepts. We then define the explainable few-shot knowledge tracing by integrating selected student records $\mathcal{X}_{t}^{\prime}\in\mathcal{X}_{t}$, preditive model $M$, questions $\mathcal{Q}^{\prime}$ and knowledge concepts $\mathcal{C}^{\prime}$ with extended information to output estimated student states $\hat{s}_{t+1}^{\prime}$ and generate explanation $\hat{E}$, further formulated as,

$$\hat{s}_{t+1}^{\prime},\hat{E} =\arg\max_{\omega,\phi}P(\omega,\phi\mid\mathcal{M},\mathcal{X}_{t}^{\prime},\mathcal{Q}^{\prime},\mathcal{C}^{\prime}).$$

### 3.1 Overview

To further practice explainable few-shot knowledge tracing tasks, we propose a cognition-guided framework by leveraging large language models, which consists of three indispensable fundamental components [12] originated from assessment systems: **Observation**, denoted as $M_{O}$, defining the task scenario and collecting data, **Cognition**, represented as $M_{C}$, which models learners’ knowledge state and predict performances, and **Interpretation**, denoted as $M_{I}$, providing explanations of assessing processes. Notably, most existing knowledge tracing models primarily function as the Cognition module, while a few explainable knowledge tracing methods partially assume the role of the Interpretation module. As depicted in Figure 2, by leveraging large language models, we can unify the Cognition and Interpretation, enabling them to ingest the diverse data acquired by the Observation module, integrating the three components to form a cohesive system. We further dive into the three components and then clarify how they work together within the new task.

Figure 2: The cognition-guided framework for explainable few-shot knowledge tracing *(image not included; see the original paper)*

### 3.2 Observation

**Observation**, *which is the task or situation that allows one to observe students’ performance* [12], defines the learning environment within the assessment system, determining factors such as the type of knowledge acquired by the learner and the tasks they engage with. It collects multi-dimensional and multi-modal data $\mathcal{X}_{raw}$ from the designated learning environment $\mathcal{E}$, generating the necessary inputs for subsequent assessment processes, and thus comprises two sub-modules: Learning Data Collection $M_{dc}$ and Learning Data Selection $M_{ds}$.

**Learning Data Collection** determines the data types to be collected based on the task scenario and carrying out the collection process. Typically, it involves gathering information such as the student’s response sequence, including correctness, timestamps, and duration, as well as question-related information like problem contents and knowledge concepts, and forms structured dataset $\mathcal{X}_{c}$.

**Learning Data Selection** curates the processed data $\mathcal{X}_{c}$ through strategic selection and reorganizing, providing the refined inputs $\mathcal{X}_{s}=\{x_{1},...,x_{s}\}$ to the cognition and interpretation modules as required. In the implementation, we select several exercise records to generate informative few-shots for LLMs to predict performance. For simplicity, we implement random and time-ordered linear sampling strategies to select candidate few-shots from student history exercise records. Deep knowledge tracing models often require vast amounts of student response data for accurate prediction. In contrast, educators can frequently gauge a learner’s knowledge level from a limited yet information-rich set of response records corresponding to $\mathcal{X}_{s}$. The advantage of large language models lies in their ability to leverage in-context learning and reasoning, enabling them to extract high-quality insights while seamlessly ingesting diverse inputs. It aligns with real-world instructional scenarios and lays the foundation for fully exploiting the strengths of LLMs for cognition and interpretation.

### 3.3 Cognition

**Cognition**, *which is a model of how students represent knowledge & develop competence in the domain* [12], synthesizes a comprehensive representation of the learner’s evolving knowledge state $\hat{K}_{s}$ and generate predictions $\hat{P}$ from $\mathcal{X}_{s}$. This module is divided into two sub-modules: Knowledge State Analysis $M_{ca}$ and Performance Prediction $M_{cp}$.

**Knowledge State Analysis** dynamically analyzes the learner’s mastery of knowledge throughout the practice process by $\mathcal{X}_{s}$, containing student response records, question information, and behavioral patterns. It generates reliable knowledge state estimates $\hat{K}_{s}$ as essential references for performance prediction and Interpretation, formulated as,

$$\hat{k}_{j} =M_{ca}(\mathcal{X}_{j},\hat{K}_{j-1},\hat{I}_{j-1}),$$

$$M_{ca}(\cdot) =\arg\max_{\omega}P(\omega\mid\cdot,\omega_{c_{a}prompts}),$$

where $\hat{k}_{j}$ is the estimated knowledge state with respect to $x_{j}$ and $\hat{K}_{j-1}=\{\hat{k}_{1},\hat{k}_{2},\ldots,\hat{k}_{j-1}\}$. $\omega_{c_{a}prompts}$ is the prompts designed for knowledge state analysis, and $\hat{I}_{j-1}$ is the set of interpretation of $\hat{k}_{1}$ to $\hat{k}_{j-1}$, which is elaborated in section 3.4. In the implementation, LLMs are asked to generate student mastery of knowledge with ternary value (good, fair, or fail) for each concept contained in the exercise the student encounters. It is also worthwhile to explore other customized analysis, deriving the benefits from the flexibility and generalizability of large language models compared to functionally similar cognitive diagnosis models.

**Performance Prediction** forecasts the learner’s performance $\hat{P}$ on predefined environment $\mathcal{E}$ by mining selected data $\mathcal{X}_{s}$, estimated state $\hat{K}_{s}$ and interpretation $\hat{I}$ from $M_{I}$, denoted as,

$$\hat{P} =M_{cp}(\mathcal{X}_{s},\hat{K}_{s},\hat{I}_{s},x_{p}),$$

$$M_{cp}(\cdot) =\arg\max_{\omega}P(\omega\mid\cdot,\omega_{c_{p}prompts}).$$

$x_{p}$ is the data of exercise to predict and $\omega_{c_{p}prompts}$ is the prompts designed for predicting performance.Traditionally, performance is quantified as the probability of correctness or percentage scores. However, by leveraging the generative capabilities of large language models, we can extend the prediction to a broader range of learning scenarios less explored by deep learning models, such as open-ended question answering and programming tasks.

### 3.4 Interpretation

**Interpretation**, *which is a method for making sense of the data relative to our cognitive model* [12], leverages $\hat{P},\hat{K}_{s}$ from the previous modules to generate diagnostic feedback and interpretable analytical insights. These insights facilitate targeted pedagogical interventions to optimize the learner’s educational experience and provide a mechanism to evaluate and justify the validity of the observation module’s task design and data selection strategies. The interpretation module comprises two sub-modules: Learning Trajectory Interpretation $M_{it}$ and Learner Proficiency Explanation $M_{pe}$.

**Learning Trajectory Interpretation** harnesses data $\mathcal{X}_{s}$, and the knowledge estimates $\hat{K}_{s}$ to furnish natural language explanations $\hat{I}_{s}$ for the learner’s historical practice behaviors, formulated as,

$$\hat{i}_{j} =M_{it}(\mathcal{X}_{j},\hat{K}_{j},\hat{I}_{j-1}),$$

$$M_{it}(\cdot) =\arg\max_{\omega}P(\omega\mid\cdot,\omega_{i_{t}prompts}),$$

where $\hat{i}_{j}$ is the interpretation of student records $x_{j}$ and $\hat{I}_{j-1}=\{\hat{i}_{1},\hat{i}_{2},\ldots,\hat{i}_{j-1}\}$. For instance, if a learner exhibits proficiency in the concepts related to a question but still provides an incorrect answer, it may attribute the error to carelessness, offering a plausible explanation. Importantly, these explanations can inform and refine the knowledge state analysis and performance prediction within Cognition, accounting for transient factors without unduly penalizing the learner’s estimated knowledge state. In contrast, conventional deep learning models may inaccurately degrade the learner’s knowledge states due to occasional carelessness, resulting in erroneous predictions. The versatility of large language models enables us to encompass and interpret a wide array of learner behaviors, furnishing more reliable and effective natural language explanations than the numerical interpretations provided by existing explainable knowledge tracing models.

**Learner Proficiency Explanation** integrates $\mathcal{X}_{s}$ from observation, the estimated knowledge state $\hat{K}_{s}$, and the explanations $\hat{I}_{s}$ to provide meaningful insights $\hat{E}$ into the performance predictions of the Cognition module. It clarifies the complex interplay between learners’ proficiency levels, learning habits, and task performance by situating these predictions within specific instructional scenarios and learner task contexts. The final process can be formulated as,

$$\hat{E} =M_{pe}(\mathcal{X}_{s},\hat{K}_{s},\hat{I}_{s},x_{p},\hat{P}),$$

$$M_{pe}(\cdot) =\arg\max_{\omega}P(\omega\mid\cdot,\omega_{p_{e}prompts}).$$

$\hat{E}$ promotes a nuanced explanation of learners’ competencies, empowering educators to make timely adjustments to teaching content and cater to individual needs.

## 4 Experiments

In this section, we detail the approach to practicing explainable few-shot knowledge tracing, including the construction of datasets and model implementation. We compare the performance of LLMs on this task against deep learning models on traditional knowledge tracing. Furthermore, we investigate potential improvement when employing LLMs for this task.

### 4.1 Task Setups

Figure 3: Dataset of different modes. *(image not included; see the original paper)*

**Datasets** We selected three public datasets: FrcSub, MOOCRadar [36], and XES3G5M [37]. The detailed statistics of these three datasets are presented in Appendix A. The task can integrate multidimensional information as input by designing structured textual data and appropriate prompts. Depending on the type of side information incorporated, we created different modes:scant and sparse for three datasets, and additional moderate mode for MOOCRadar and XES3G5M, varying degrees of information richness, shown in Figure 3. The scant mode utilizes only the primary student ID, exercise ID, skill ID, and student interaction records. The sparse mode builds upon scant by incorporating skill representation information. The moderate further includes textual descriptions of exercises over the sparse.

**Metrics** We collect accuracy, precision, recall, and F1 scores as evaluation metrics, as the area under the curve (AUC) cannot be employed since LLMs provide binary predictions. Due to page constraints, the experimental results of precision and recall metrics will be included in the Appendix F and H.

**Baselines** We select several commonly employed and competitive baselines in knowledge tracing: 1) **DKT** [2] employs LSTM layers to encode the students’ knowledge state and predict their performance on exercises. 2) **DKVMN** [38] designs a static key matrix to capture relations between knowledge components and a dynamic value matrix to track the evolution of students’ knowledge. 3) **GKT** [6] leverages graph structure to model interactions between exercises. 4) **AKT** [3] utilizes an attention mechanism to characterize the temporal distance between questions and the student’s history interactions. 5) **SAKT** [20] incorporates a self-attention module to capture latent relations between exercises and student responses. 6) **SAINT** [4] adopts a transformer architecture to jointly model sequences of exercises and responses.

### 4.2 Overall Performance

We compared the best performance of GLM3-6B [27], GLM4, and GPT-4 across all modes of three datasets with considered baselines. Notably, all considered baselines requires the full training set to achieve best performances, whereas ours only require a few, and such a small amount is far from enough for the baselines. The best three metrics in each column are marked using **bold**, underlined, and *italics*. Overall, GLM4 and GPT-4 performed comparable or superior to the baselines on all three datasets. Notably, on the MOOCRadar dataset, GLM4 and GPT-4 outperformed all baselines, showing improvements of 3.01% and 1.66% in Accuracy and F1 Score, respectively. It demonstrates that leveraging LLMs within explainable few-shot knowledge tracing can match or surpass conventional deep learning models. In contrast, GLM3-6B did not perform as well as expected, which could be attributed to the extensive input context. During experiments, we observed that the GLM3-6B often struggled to follow instructions, indicating that a fine-tuned small model may potentially achieve better performances. Specifically, we present more comprehensive results in Appendix F, and the implementation details to achieve the best performance in Appendix B.

Table 1: A comparison of the accuracy and F1 score among baselines in three datasets.

| **Input scale** | **Baselines** | **Dataset** |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FrcSub |  | MOOCRadar |  | XES3G5M |  |  |  |
| Accuracy | F1 Score | Accuracy | F1 Score | Accuracy | F1 Score |  |  |
| full-set | DKT | 0.7481 | 0.7514 | 0.8210 | 0.8882 | 0.8355 | 0.9017 |
| DKVMN | 0.7909 | 0.8077 | 0.8147 | 0.8836 | 0.8372 | *0.9037* |  |
| GKT* | 0.5480 | 0.3043 | 0.7991 | 0.8772 | 0.8169 | 0.8923 |  |
| AKT | 0.7747 | 0.7869 | 0.8194 | 0.8870 | 0.8435 | **0.9063** |  |
| SAKT | 0.7476 | 0.7389 | 0.7956 | 0.8706 | 0.8298 | 0.8990 |  |
| SAINT | **0.8061** | **0.8201** | *0.8241* | *0.8904* | *0.8399* | 0.9044 |  |
| few-shots | GLM3-6b | 0.6571 | 0.6496 | 0.5378 | 0.6753 | 0.5434 | 0.6580 |
| GLM4 | *0.7939* | *0.7889* | **0.8489** | **0.9052** | **0.8491** | 0.8978 |  |
| GPT-4 | 0.7968 | 0.7471 | 0.8246 | 0.9029 | 0.8176 | 0.8714 |  |

Figure 4: Case study of GLM3-6B *(image not included; see the original paper)*

Figure 5: Case study of GLM4 and GPT-4 *(image not included; see the original paper)*

### 4.3 Case Study

We randomly select examples of all considered LLMs from the MOOCRadar-moderate. It involves estimating the student’s knowledge state in student history records, predicting student performances, and providing an explanation. Identifiers are colored to correspond with modules in Figure 2. The content before <Exercise to Predict> contained the previous context, including four few-shots and the LLM’s analysis of the student’s responses based on the selected examples. <Exercise to Predict> contains the information of the test exercise. <Output Predicted is_correct> represented the LLM’s prediction of the student’s performance on <Exercise to Predict>, followed by an explanation for the prediction. For detailed prompts and more cases, please refer to Appendices I and J.

**GLM3-6B** As shown in Figure 5, we removed the knowledge state analysis for each student exercise record to limit the input length for GLM3-6B. However, in many cases, even though it output predictions on all exercises the student had encountered, it failed to satisfactorily meet our required output format, which is only one 0 or 1 for a single test exercise.

**GLM4 & GPT-4** Illustrated in Figure 5, we highlighted the differences between the outputs of GLM4 and GPT-4 in gray. We observed that both models are able to follow the instructions and generate formatted explanations in most cases. Differences occurs where GPT-4 incorrectly assumed the student had answered Exercise 24 incorrectly and provided an explanation for this assumption. Furthermore, when explaining its prediction, GPT-4 failed to recognize the incorrectness of the student’s performance and instead offered an explanation suggesting the student had answered correctly. This issue was also present in some cases for GLM4, possibly due to the models’ limited context window to accurately identify such shot and specific information.

### 4.4 Discussion

We will discuss empirical observations from designed experiments and the potential directions for improving performances when leveraging LLMs for explainable few-shot knowledge tracing.

Table 2: Performance comparison of different number of few-shots of GLM4 on three datasets.

| GLM4 | **FrcSub-sparse** |  | **XES3G5M-sparse** |  | **XES3G5M-moderate** |  |
| --- | --- | --- | --- | --- | --- | --- |
| Accuracy | F1 Score | Accuracy | F1 Score | Accuracy | F1 Score |  |
| 4 | 0.7192<sup>*+0.0*</sup> | 0.7086<sup>*+0.0*</sup> | 0.4399<sup>*+0.0*</sup> | 0.4707<sup>*+0.0*</sup> | 0.6672<sup>*+0.0*</sup> | 0.7592<sup>*+0.0*</sup> |
| 8 | 0.7771<sup>*+8.1*</sup> | 0.7568<sup>*+6.8*</sup> | 0.7057<sup>*+60.4*</sup> | 0.7752<sup>*+64.7*</sup> | 0.7928<sup>*+18.8*</sup> | 0.8623<sup>*+13.6*</sup> |
| 16 | 0.7939<sup>*+10.4*</sup> | 0.7889<sup>*+11.3*</sup> | 0.7542<sup>*+71.4*</sup> | 0.8395<sup>*+78.4*</sup> | 0.8491<sup>*+27.3*</sup> | 0.8978<sup>*+18.3*</sup> |

Figure 6: Performance of GLM4 and GPT-4 on FrcSub and MOOCRadar *(image not included; see the original paper)*

**Exercise text helps a lot; knowledge concepts do a little.** We analyze the performance of GLM4 and GPT-4 on the different modes in FrcSub dataset and MOOCRadar dataset, as shown in Figure 6. "GLM4-acc" denotes the accuracy metrics for GLM4 selecting first 4 few-shots. It can be observed that the performances substantially improve from sparse to moderate mode in MOOCRadar. Integrating only knowledge concepts gains a relatively lower improvement or even a slight decline in Frcsub using GPT-4. It indicates that combining exercise textual information benefits more than knowledge concepts since exercise texts provide more contexts, and concepts provide less than those using IDs. Therefore, a key consideration for boosting performance lies in fully leveraging the existing datasets, formulating them into structured texts, and designing proper prompts that enable LLMs to utilize the additional information effectively.

**Increasing the number of few-shots benefits, but too much leads to confusion.** We analyze GLM4’s performance when using 4, 8, and 16 randomly selected few-shots to explore the impact of different numbers of few-shots on the final results. As shown in Table 2, increasing the number of few-shots leads to improved performance. Notably, for the XES3G5M-sparse dataset, the accuracy saw a significant 71.4% improvement from 0.4399 with four shots to 0.7542 with 16 shots, and the F1 score achieved an impressive 78.4% enhancement. These results highlight the substantial benefits of utilizing more few-shots, especially for student with long records, which is presented in Appendix E. However, excessive few-shots would result in an overly long and repeated context, hampering the LLMs’ capabilities. Even with 4 few-shots, for those that are relatively small, like GLM3-6B in Figure 4, it fails to follow the instructions, and for GLM4 and GPT-4 in Figure 5, it leads to incorrectly capturing the student behavior information. As a consequences, it may result in generating misguided information. Therefore, developing effective memory modules enabling LLMs to leverage more few-shots for tracking students’ states remains an important direction to explore.

**Random few-shots work better in long sequences.** We investigate the impact of different few-shot selection strategies on the final performance. Figure 7 shows the performance of the "First" or "Random" selection strategies, using GLM3-6B and GLM4 on FrcSub-scant and MOOCRadar-scant datasets. Generally, the random selection outperforms selecting the first few exercises as few-shots. It is more pronounced in datasets with longer student interaction records. When student learning histories are extensive, the test exercises are more likely unrelated to the initial questions, as demonstrated in Appendix E. It is worth noting that there remains significant room for improvement in selection strategies. We recommend exploring more optimal selection methods. For instance, one could select the most recent exercise records, similar exercises to the predicted ones, or utilize retrieval-augmented generation to construct informative few-shots.

Figure 7: Performance comparison of different few-shots selection strategies *(image not included; see the original paper)*

## 5 Conclusions

We formulated the explainable few-shot knowledge tracing task to fill the gap between the conventional knowledge tracing task and real teaching scenarios and proposed a cognition-guided framework to conduct this task. We further demonstrate that LLMs can achieve comparable or superior performances to competitive baselines in conventional knowledge tracing while providing more natural language explanations under our proposed framework. Then, we discuss potential directions for further enhancing LLM performance on this task, including providing more informative relevant few-shots. The ability of large language models enables understanding student essays or programming codes, even for multi-modal inputs (e.g., drawings, speech). By modifying the prompts of modules in the framework and incorporating specific information, it is worthwhile to extend explainable few-shot knowledge tracing to new tasks, where of the less exploration by existing methods are tasks like open-ended question answering and programming knowledge tracing.

## Appendix A Detailed Datasets Information

**FrcSub** comprises scores of middle school students on fraction subtraction objective problems, integrating 536 student interactions on 20 questions containing 8 different knowledge components.

**MOOCRadar** is a rich educational dataset featuring 2,513 exercises, 5,600 knowledge concepts, and over 12 million behavioral records, such as hints and attempts.

**XES3G5M** is a newly released dataset comprising 7,652 questions, 865 knowledge components, and 5,549,635 interactions from 18,066 students. The dataset provides abundant question-side information, including textual content, knowledge concept routes, and answer analysis.

Other statistics of the datasets are presented in Table 3

Table 3: Detailed statistics of three selected datasets

| Statistics | Datasets |  |  |
| --- | --- | --- | --- |
| FrcSub | MOOCRadar | XES3G5M |  |
| Student | 536 | 14224 | 18,066 |
| Exercise | 20 | 2,513 | 7,652 |
| Skills | 8 | 5,600 | 865 |
| Records | 10,720 | over 12 million | 5,549,635 |
| Time Stamps | - | ✓ | ✓ |
| Avg Skills | 2.8 | 2.08 | 1.16 |
| Avg Records | 20 | 63.1 | 355.6 |

## Appendix B Implement Details and Reproducibility

We will provide detailed implementation details to enable future researchers to reproduce our experimental results and build upon our work. The Performance Prediction module outputs binary predictions (0 or 1) representing whether the student answered the predicted question correctly. If the LLM output is not in the required format, we request a new output; if the output is still incorrect, we resort to random prediction.

We reproduced all baseline models using the pykt library [39]. We use the recommended hyperparameters from the original papers, except for a few models like GKT, where the recommended hyperparameters cause out-of-memory issues. All baseline models training and inference with GLM3-6B are performed on a single NVIDIA GeForce RTX 3090Ti GPU. We use the open-source GLM3-6B and access the closed-source GLM4 and GPT-4 models through APIs. Since the MOOCRadar and XES3G5M datasets are contains millions of records, predicting each student’s performance would require a substantial amount of GPU time and API tokens. For example, on the MOOCRadar dataset, predicting 20 percent of students’ exercise performance requires approximately 200,00 tokens per student on average. We split 20 percent of the data as the test set and select student exercise records from the training set as few shots. We randomly select different 50 students for prediction and repeat the experiment 3 times to report the average results. We ensure that our experimental results have 2-sigma error bars for LLMs performances and 3-sigma error bars for baselines.

GLM3-6B performed the best results using random 4 few-shots on FrcSub-sparse, random 4 few-shots on MOOCRadar-scant, and random 4 few-shots on XES3G5M-scant. GLM4 achieved the best outcomes using frist 16 few-shots on FrcSub-sparse, first 8 few-shots on MOOCRadar-moderate, and random 16 few-shots on XES3G5M-moderate. GPT-4 performed the best results using first 8 few-shots on FrcSub-scant, random 8 few-shots on MOOCRadar-moderate, and random 8 few-shots on XES3G5M-moderate.

We have released the code of implementing explainable few-shot knowledge tracing.

## Appendix C Limitations

The requirement for integrating detailed analysis and question-specific information results in an elevated level of API consumption despite the reliance on a limited number of shots. Moreover, the efficacy of relatively small models is constrained, compounded by the limitations on text length. It creates a challenge to simultaneously leverage both the generated analyses and the detailed question information. As educational applications scale to accommodate a larger number of students, reducing costs becomes imperative to support widespread knowledge tracing. Consequently, the fine-tuning of a smaller LLM emerges as a potential solution, striking a balance between computational efficiency and predictive effectiveness.

## Appendix D Broader Impacts

The proposed explainable few-shot knowledge tracing provides better interpretability for optimizing teaching and student learning. The requirement of a few examples enables feasible deployment in real teaching scenarios.

However, collecting student data raises privacy concerns, promoting appropriate measures to protect student privacy. The generated explanations and predictions may contain biases or inaccuracies, which could impact teachers’ judgments of student states and subsequent decisions. Further efforts are needed to improve the robustness and reliability of the models.

## Appendix E Performance Comparison of Different Student Length

We present the prediction accuracy for a subset of students on the MOOCRadar-sparse dataset when using 4 few-shots and 8 few-shots, as illustrated in the Figure 8. As the length of student interaction logs increases, the accuracy using 4 few-shots exhibit a declining trend, while those using 8 few-shots are relatively stable, validating the statement from Table 2 and Figure 7. With the increase in the length of student practice logs, the likelihood of the chosen few-shots being associated with the test exercise decreases, leading to a decline in performance when using a small number of few-shots.

Figure 8: Accuracy of different student test length in MOOCRadar using 4 shots and 8 shots. *(image not included; see the original paper)*

## Appendix F Precisions and Recalls of Overall Performance

We present the precision and recall results of all models in the Table 4.

Table 4: A comparison of the precision and recall among baselines in three datasets.

| **Baselines** | **Dataset** |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| FrcSub |  | MOOCRadar |  | XES3G5M |  |  |
| Precision | Recall | Precision | Recall | Precision | Recall |  |
| DKT | 0.8020 | 0.7068 | 0.9111 | 0.8663 | 0.8624 | 0.9448 |
| DKVMN | 0.8001 | 0.8155 | 0.9117 | 0.8572 | 0.8562 | 0.9569 |
| GKT | 0.8894 | 0.1835 | 0.8801 | 0.8743 | 0.8410 | 0.9503 |
| AKT | 0.8018 | 0.7726 | 0.9115 | 0.8637 | 0.8680 | 0.9482 |
| SAKT | 0.8344 | 0.6630 | 0.9064 | 0.8375 | 0.8544 | 0.9485 |
| SAINT | 0.8201 | 0.8200 | 0.9108 | 0.8710 | 0.8643 | 0.9484 |
| GLM3-6b | 0.5431 | 0.8080 | 0.7473 | 0.6161 | 0.8694 | 0.5293 |
| GLM4 | 0.6947 | 0.9128 | 0.9513 | 0.8635 | 0.8630 | 0.9362 |
| GPT-4 | 0.6285 | 0.9242 | 0.8692 | 0.9394 | 0.8359 | 0.9100 |

## Appendix G More Results of Different Dataset modes

We present the performances of selecting first 8 exercises as few-shots using GLM4 and GPT-4 on three modes of MOOCRadar dataset, depicted in Figure 9.

Figure 9: Performances of selecting first 8 few-shots using GLM4 and GPT-4 on MOOCRadar dataset *(image not included; see the original paper)*

## Appendix H Precisions and Recalls in Discussion

We present precisions and recalls of all experiments in Section 4.4.

Figure 10: Performances of GLM4 and GPT-4 on FrcSub and MOOCRadar using first 4 few-shots *(image not included; see the original paper)*

Table 5: Precisions and recalls of different number of few-shots of GLM4 on three datasets.

| GLM4 | **FrcSub-sparse** |  | **XES3G5M-sparse** |  | **XES3G5M-moderate** |  |
| --- | --- | --- | --- | --- | --- | --- |
| Precision | Recall | Precision | Recall | Precision | Recall |  |
| 4 | 0.5570 | 0.9734 | 0.9293 | 0.3148 | 0.8153 | 0.7103 |
| 8 | 0.6128 | 0.9893 | 0.9531 | 0.6532 | 0.8638 | 0.8607 |
| 16 | 0.6947 | 0.9128 | 0.9178 | 0.7664 | 0.8630 | 0.9362 |

Figure 11: Precisions and recalls of different few-shots selection strategies *(image not included; see the original paper)*

## Appendix I Prompts

We demonstrate the prompts used for the LLMs in our experimental setup, illustrated in Figure 12.

Figure 12: Prompts for different data modes and modules in the framework *(image not included; see the original paper)*

## Appendix J More Cases

We present more cases from GLM4 and GPT-4 practicing explainable few-shot knowledge tracing.

Figure 13: A case of GLM4 using 4 random few-shots on MOOCRadar-moderate. *(image not included; see the original paper)*

Figure 14: A case of GPT-4 using 4 random few-shots on XES3G5M-moderate. *(image not included; see the original paper)*

## References

1. Corbett, A. T., J. R. Anderson. Knowledge tracing: Modeling the acquisition of procedural knowledge. *User modeling and user-adapted interaction*, 4:253–278, 1994.
2. Piech, C., J. Bassen, J. Huang, et al. Deep knowledge tracing. *Advances in neural information processing systems*, 28, 2015.
3. Ghosh, A., N. Heffernan, A. S. Lan. Context-aware attentive knowledge tracing. In *Proceedings of the 26th ACM SIGKDD international conference on knowledge discovery & data mining*, pages 2330–2339. 2020.
4. Choi, Y., Y. Lee, J. Cho, et al. Towards an appropriate query, key, and value computation for knowledge tracing. In *Proceedings of the seventh ACM conference on learning@ scale*, pages 341–344. 2020.
5. Liu, Q., Z. Huang, Y. Yin, et al. Ekt: Exercise-aware knowledge tracing for student performance prediction. *IEEE Transactions on Knowledge and Data Engineering*, 33(1):100–115, 2019.
6. Nakagawa, H., Y. Iwasawa, Y. Matsuo. Graph-based knowledge tracing: modeling student proficiency using graph neural network. In *IEEE/WIC/ACM International Conference on Web Intelligence*, pages 156–163. 2019.
7. Pandey, S., J. Srivastava. Rkt: relation-aware self-attention for knowledge tracing. In *Proceedings of the 29th ACM International Conference on Information & Knowledge Management*, pages 1205–1214. 2020.
8. Long, T., J. Qin, J. Shen, et al. Improving knowledge tracing with collaborative information. In *Proceedings of the fifteenth ACM international conference on web search and data mining*, pages 599–607. 2022.
9. Tong, S., Q. Liu, W. Huang, et al. Structure-based knowledge tracing: An influence propagation view. In *2020 IEEE international conference on data mining (ICDM)*, pages 541–550. IEEE, 2020.
10. Minn, S., J.-J. Vie, K. Takeuchi, et al. Interpretable knowledge tracing: Simple and efficient student modeling with causal relations. In *Proceedings of the AAAI conference on artificial intelligence*, vol. 36, pages 12810–12818. 2022.
11. Zhu, J., X. Ma, C. Huang. Stable knowledge tracing using causal inference. *IEEE Transactions on Learning Technologies*, 2023.
12. Glaser, R., N. Chudowsky, J. W. Pellegrino. *Knowing what students know: The science and design of educational assessment*. National Academies Press, 2001.
13. Xiong, Z., H. Li, Z. Liu, et al. A review of data mining in personalized education: Current trends and future prospects. *Frontiers of Digital Education*, 2024.
14. Yudelson, M. V., K. R. Koedinger, G. J. Gordon. Individualized bayesian knowledge tracing models. In *Artificial Intelligence in Education: 16th International Conference, AIED 2013, Memphis, TN, USA, July 9-13, 2013. Proceedings 16*, pages 171–180. Springer, 2013.
15. Yen, W. M., A. R. Fitzpatrick. Item response theory. *Educational measurement*, 4:111–153, 2006.
16. Mikolov, T., K. Chen, G. Corrado, et al. Efficient estimation of word representations in vector space. *arXiv preprint arXiv:1301.3781*, 2013.
17. Kipf, T. N., M. Welling. Semi-supervised classification with graph convolutional networks. *arXiv preprint arXiv:1609.02907*, 2016.
18. Velickovic, P., G. Cucurull, A. Casanova, et al. Graph attention networks. *stat*, 1050(20):10–48550, 2017.
19. Xu, B., Z. Huang, J. Liu, et al. Learning behavior-oriented knowledge tracing. In *Proceedings of the 29th ACM SIGKDD conference on knowledge discovery and data mining*, pages 2789–2800. 2023.
20. Pandey, S., G. Karypis. A self-attentive model for knowledge tracing. *arXiv preprint arXiv:1907.06837*, 2019.
21. Bond, T. G., C. M. Fox. *Applying the Rasch model: Fundamental measurement in the human sciences*. Psychology Press, 2013.
22. Piech, C., M. Sahami, D. Koller, et al. Modeling how students learn to program. In *Proceedings of the 43rd ACM technical symposium on Computer Science Education*, pages 153–160. 2012.
23. Liu, N., Z. Wang, R. Baraniuk, et al. Open-ended knowledge tracing for computer science education. In *Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing*. 2022.
24. Piech, C., J. Huang, A. Nguyen, et al. Learning program embeddings to propagate feedback on student code. In *International conference on machine Learning*, pages 1093–1102. PMLR, 2015.
25. Zhao, W. X., K. Zhou, J. Li, et al. A survey of large language models. *arXiv preprint arXiv:2303.18223*, 2023.
26. Touvron, H., T. Lavril, G. Izacard, et al. Llama: Open and efficient foundation language models. *arXiv preprint arXiv:2302.13971*, 2023.
27. Du, Z., Y. Qian, X. Liu, et al. Glm: General language model pretraining with autoregressive blank infilling. *arXiv preprint arXiv:2103.10360*, 2021.
28. Wei, J., Y. Tay, R. Bommasani, et al. Emergent abilities of large language models. *arXiv preprint arXiv:2206.07682*, 2022.
29. Bi, K., L. Xie, H. Zhang, et al. Pangu-weather: A 3d high-resolution model for fast and accurate global weather forecast. *arXiv preprint arXiv:2211.02556*, 2022.
30. Bao, K., J. Zhang, Y. Zhang, et al. Tallrec: An effective and efficient tuning framework to align large language model with recommendation. In *Proceedings of the 17th ACM Conference on Recommender Systems*, pages 1007–1014. 2023.
31. Thirunavukarasu, A. J., D. S. J. Ting, K. Elangovan, et al. Large language models in medicine. *Nature medicine*, 29(8):1930–1940, 2023.
32. Li, H., C. Li, W. Xing, et al. Automated feedback for student math responses based on multi-modality and fine-tuning. In *Proceedings of the 14th Learning Analytics and Knowledge Conference*, page 763–770. Association for Computing Machinery, 2024.
33. Li, Q., L. Fu, W. Zhang, et al. Adapting large language models for education: Foundational capabilities, potentials, and challenges. *arXiv preprint arXiv:2401.08664*, 2023.
34. Wang, S., T. Xu, H. Li, et al. Large language models for education: A survey and outlook. *arXiv preprint arXiv:2403.18105*, 2024.
35. Neshaei, S. P., R. L. Davis, A. Hazimeh, et al. Towards modeling learner performance with large language models. *arXiv preprint arXiv:2403.14661*, 2024.
36. Yu, J., M. Lu, Q. Zhong, et al. Moocradar: A fine-grained and multi-aspect knowledge repository for improving cognitive student modeling in moocs. In *Proceedings of the 46th International ACM SIGIR Conference on Research and Development in Information Retrieval*, pages 2924–2934. 2023.
37. Liu, Z., Q. Liu, T. Guo, et al. Xes3g5m: A knowledge tracing benchmark dataset with auxiliary information. *Advances in Neural Information Processing Systems*, 36, 2024.
38. Zhang, J., X. Shi, I. King, et al. Dynamic key-value memory networks for knowledge tracing. In *Proceedings of the 26th international conference on World Wide Web*, pages 765–774. 2017.
39. Liu, Z., Q. Liu, J. Chen, et al. pykt: a python library to benchmark deep learning based knowledge tracing models. *Advances in Neural Information Processing Systems*, 35:18542–18555, 2022.

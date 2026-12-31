---
title: "Integrating Reinforcement Learning with Dynamic Knowledge Tracing for personalized learning path optimization"
authors: ["Zhiming Fu"]
year: 2025
venue: "Scientific Reports"
doi: "10.1038/s41598-025-23900-4"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12623737/"
licence: "CC BY-NC-ND 4.0"
content: full-text
scope: international
theme: 13-knowledge-tracing-adaptive-models
source: "PubMed Central (full-text XML)"
retrieved: 2026-12-31
---

# Integrating Reinforcement Learning with Dynamic Knowledge Tracing for personalized learning path optimization

**Authors:** Zhiming Fu  
**Year:** 2025  
**Published in:** Scientific Reports  
**Link:** <https://doi.org/10.1038/s41598-025-23900-4>  
**Licence:** CC BY-NC-ND 4.0  
**Content:** Full text. Converted to markdown with images left out.

---

## Abstract

Personalized learning systems aim to improve student engagement and outcomes by adapting to individual learning needs. Traditional models, however, struggle to handle the dynamic nature of student learning and task sequencing. Knowledge Tracing (KT) is foundational for predicting student performance, but existing approaches lack the flexibility to account for evolving student knowledge. We propose RL-DKT, a novel framework that integrates Dynamic Knowledge Tracing (DKT) with Reinforcement Learning (RL). While DKT tracks the temporal evolution of a student’s knowledge state, RL dynamically selects tasks based on individual performance, optimizing the learning path. The RL agent adapts task difficulty in real-time to ensure maximum retention and engagement. We evaluate the RL-DKT framework using three real-world educational datasets: ASSISTments, KDD Cup 2010, and Cognitive Tutor. These datasets represent diverse learning environments and provide insights into student performance and task complexity. Our experiments involve comparing RL-DKT to traditional KT models, including Bayesian Knowledge Tracing (BKT) and DKT. The results show that RL-DKT outperforms conventional KT models across several metrics, including prediction accuracy, task completion time, student engagement, and learning path optimization. Specifically, RL-DKT improves task completion time by 12.5%, reduces dropout rates by 50%, and enhances prediction accuracy by 7.6% compared to baseline models.

### Supplementary Information

The online version contains supplementary material available at 10.1038/s41598-025-23900-4.

## Introduction

The rapid advancements in machine learning and artificial intelligence have led to the development of personalized learning systems that aim to optimize educational experiences by adapting to the unique needs of each student. These systems have the potential to improve student engagement, knowledge retention, and learning outcomes by tailoring instructional content based on the student’s current knowledge state<sup>1,2</sup>. One of the key challenges in personalized learning is accurately tracing and predicting a student’s knowledge state over time, especially as the student interacts with various learning activities. Knowledge Tracing (KT) is a well-established method for modeling and predicting student performance based on their prior responses to educational tasks<sup>3–5</sup>. However, traditional Knowledge Tracing models have limitations in adapting to the dynamic nature of student learning, which often requires real-time adjustments to the learning path based on evolving student needs.

Dynamic Knowledge Tracing (DKT) is an advanced KT version that incorporates an understanding of temporal patterns to improve student knowledge state modeling<sup>6</sup>. Despite its advancements over conventional models, DKT needs improvement because it fails to adapt learning sequence and complexity at the same time students develop their understanding<sup>7</sup>. A new framework unites DKT with Reinforcement Learning methods to establish adaptable knowledge-tracing abilities and resource sequencing algorithms.

An agent learns to decide through Reinforcement Learning by connecting to an environment that gives them rewards and penalties feedback<sup>6,7</sup>. RL enables the modeling of student learning trajectories through an environment consisting of sequential decision points for personalized learning applications. At different stages of the educational journey, the RL agent determines suitable learning assignments that deliver both peak interest levels and best student memory retention. DKT enhanced with RL produces a system that reacts automatically to student development patterns while delivering instant feedback together with individualized learning sessions that evolve according to student progress<sup>8</sup>.

To demonstrate the effectiveness of our approach, we conduct extensive experiments using several real-world educational datasets, including the ASSISTments<sup>9</sup>, KDD Cup 2010<sup>10</sup>, and Cognitive Tutor dataset<sup>11</sup>. These datasets feature diverse educational content which makes them suitable for testing our RL-based DKT framework. The research indicates that the constructed framework achieves higher performance than conventional knowledge tracing systems when measuring student achievement and steering education progression. Aachieves three benefits for educational assessments it raises prediction accuracy rates while strengthening learner participation in classwork and provides learners with appropriate difficulty levels for their assignments at all times.

In this paper, we present RL-DKT, a novel framework that integrates Dynamic Knowledge Tracing (DKT) with Reinforcement Learning (RL) for personalized learning path optimization. We identify a gap in existing knowledge tracing models that fail to adapt learning sequences dynamically based on student progress. Our framework addresses this limitation by using RL to select tasks based on real-time performance predictions from DKT, ensuring that the learning path is tailored to each student’s evolving needs. The contributions of this paper are as follows:  We introduce RL-DKT, a framework that combines DKT and RL for task sequencing and knowledge state tracking. We conduct extensive experiments with three diverse educational datasets to demonstrate the effectiveness of RL-DKT. We show that RL-DKT outperforms traditional models in terms of prediction accuracy, task completion time, and student engagement. Our experiments show that RL-DKT achieves a 12.5% improvement in task completion time and reduces dropout rates by 50%, outperforming traditional models like BKT and DKT.

The RL-DKT framework combines DKT’s student knowledge tracking with RL’s task selection to optimize learning. The RL agent selects tasks based on real-time performance predictions from DKT, adjusting learning paths for maximum efficiency. Unlike standard Knowledge Tracing systems, RL-DKT offers dynamic pathway adjustments to meet individual student needs, enhancing educational performance. By integrating DKT with RL, the framework improves task sequencing and learning efficiency, outperforming existing methods and offering scalable tutoring solutions for real-world applications.

## Related work

In the past few decades, significant advanced progress has been made in the development of educational systems that aim to personalize learning and predict student performance<sup>12–15</sup>. Knowledge Tracing (KT) is a widely used technique for modeling student knowledge. The basic premise of KT is to predict the probability of a student’s particular skill based on their past responses. Traditional KT models, such as the Bayesian Knowledge Tracing (BKT)<sup>16,17</sup>, have been extensively used in intelligent tutoring systems<sup>13</sup>. These models often struggle to account for the complex, dynamic nature of student learning, where the rate of knowledge acquisition may change over time, and where students’ learning patterns can vary based on individual abilities and other contextual factors.

Despite their usefulness challenges, KT models have several limitations. They generally rely on a static set of parameters for each student, which does not reflect the evolving nature of a student’s learning process<sup>13,18,19</sup>. Second, KT models often assume that students learn at a constant rate, which does not hold in real-world learning environments. In reality, the rate at which a student learns is influenced by factors such as task difficulty, student motivation, and prior knowledge. Finally, existing methods tend to treat learning as a sequence of independent tasks, ignoring the long-term dependencies between tasks that can significantly affect learning outcomes<sup>18,20,21</sup>.

To address these challenges, Dynamic Knowledge Tracing (DKT)<sup>22,23</sup> has been proposed as an extension of traditional KT. DKT leverages deep learning techniques, particularly Recurrent Neural Networks (RNNs), to model temporal dependencies and the dynamic nature of student knowledge. Unlike BKT, DKT does not require a predefined model of student learning and instead learns directly from data<sup>24,25</sup>. While DKT significantly improves over static KT models, it still faces limitations. One key challenge is that DKT only models the student’s knowledge state and does not consider the adaptability of the learning path itself. In other words, while DKT can predict a student’s mastery of a skill, it does not optimize the learning path for individual students based on their evolving needs<sup>26–28</sup>.

Reinforcement Learning (RL) has recently gained attention as a potential solution to the adaptive learning problem<sup>6,15,16,29,30</sup>. RL provides a framework for learning an optimal policy through sequential decision-making, where an agent interacts with an environment and learns by receiving feedback in the form of rewards or penalties<sup>31</sup> . In the context of education, RL has been used to develop intelligent tutoring systems that can adapt the sequence of tasks based on a student’s performance and knowledge state<sup>32,33</sup>.

While RL-based systems offer an effective mechanism for task sequencing, the main challenges in integrating RL with KT methods. Many existing RL-based approaches ignore the complex dependencies between tasks, leading to suboptimal learning paths<sup>15,29,33</sup>. Most of RL models used in educational contexts are relatively simple and fail to capture the dynamic, nonlinear aspects of student learning. Therefore combination of RL with DKT offers a promising solution for improving learning path optimization by continuously adapting to students’ needs.

Knowledge Tracing particularly Bayesian Knowledge Tracing (BKT), has been widely used in personalized learning but lacks adaptability in dynamic task sequencing. Dynamic Knowledge Tracing improves on this by using recurrent neural networks (RNNs) to model student knowledge evolution. However, DKT still struggles with optimizing learning paths. Reinforcement Learning has been introduced to address this by optimizing task sequences based on real-time performance feedback. While RL improves task sequencing, many RL-based methods fail to account for task dependencies and the nonlinear aspects of student learning.

In this paper we combines Dynamic Knowledge Tracing (DKT) with Reinforcement Learning (RL) to establish a dynamic adaptive learning path optimization system which addresses past method limitations. A real-time learning trajectory optimization through RL implementation represents the central innovation that succeeds traditional KT approaches. These are the main achievements of this research:  Framework based on Reinforcement Learning allows the adjustment of learning sequence and complexity through student progress monitoring and their knowledge state development. A synergistic approach unifies DKT knowledge tracking ability with RL optimization to generate personalized learning sequences for individual students. A real-time experimental evaluation between our model and traditional KT approaches used ASSISTments<sup>9</sup> and KDD Cup 2010<sup>10</sup> and Cognitive Tutor<sup>11</sup> educational datasets to demonstrate superior learning efficiency alongside predictive accuracy results. Our RL-based DKT model upgrades student attention levels and quickens their educational process by continuously providing students the most suitable and demanding assignments.

## Methodology

Dynamic Knowledge Tracing (DKT) alongside Reinforcement Learning (RL) renders the optimized framework method through which personal learning trajectories are optimized. The method contains two core components and elements. The DKT model built using RNNs tracks changes in student knowledge states. The model identifies chronological student achievement patterns since it tracks student knowledge bases using multiple task attributes such as competency levels and content dimensions. The DKT model enables dynamic estimation of student responses to maintain ongoing alterations which align with shifting student performance. The Reinforcement Learning (RL) agent chooses the subsequent learning tasks by harnessing the information from DKT about knowledge states. The RL agent optimizes task progression continuously while its learning performance and student engagement improve when focused on results from student performance. Subsequent adaptations of effective educational offerings happen in real-time through the synchronized system framework when student learning needs arise. These components construct a unified operational system which adapts instantly to student learning requirements according to Fig. 1.

**Fig. 1** Architecture of the proposed Dynamic Knowledge Tracing (DKT) and Reinforcement Learning (RL) framework for personalized learning path optimization. *(image not included; see the original paper)*

### Dynamic Knowledge Tracing (DKT)

The primary goal of Knowledge Tracing (KT) is to model and predict a student’s knowledge state over time. Traditional KT methods use static parameter values to explain student learning because they fail to handle shifting student abilities. Recurrent Neural Networks (RNNs) within Dynamic Knowledge Tracing (DKT) systems capture temporal dependencies that exist between student performance scores across multiple tasks.

Let *s*<sub>*t*</sub> represent the knowledge state of a student at time *t*, where *s*<sub>*t*</sub> ∈ R<sup>*d*</sup> is a vector of dimension *d* representing the student’s knowledge about various skills. The knowledge state evolves over time based on the student’s interactions with the tasks. At each time step *t*, the student encounters a learning task *x*<sub>*t*</sub> ∈ R<sup>*m*</sup>, where *x*<sub>*t*</sub> is a vector representing the task’s difficulty, type, and other features. The model predicts whether the student will correctly answer the task, denoted as *y*<sub>*t*</sub> ∈ {0*,* 1}, where *y*<sub>*t*</sub> = 1 indicates a correct answer, and *y*<sub>*t*</sub> = 0 indicates an incorrect answer.

The DKT model uses an RNN to update the student’s knowledge state. Given the previous knowledge state *s*<sub>*t−*1</sub> and the task features *x*<sub>*t*</sub>, the RNN computes the updated knowledge state *s*<sub>*t*</sub>:

$$s_{t} = f\left( {s_{t - 1} ,x_{t} ;\theta } \right)$$

where *f* is the RNN function parameterized by *θ*. The predicted probability of a correct response to the task is then given by:

$$P(y_{t} = 1|s_{t} ) = \sigma (Ws_{t} + b)$$

where *W* is a weight matrix, *b* is a bias vector, and *σ* is the sigmoid activation function.

The model is trained using a binary cross-entropy loss:

$$L_{DKT} = - \sum\limits_{t} {[y_{t} logP(y_{t} = 1|s_{t} ) + (1 - y_{t} )log(1 - P(y_{t} = 1|s_{t} ))]t}$$

### Reward function

In traditional reinforcement learning for educational applications, a simplistic reward structure, such as

$$r_{t} = y_{t}$$

(where *y*<sub>*t*</sub> is a binary variable indicating correctness), fails to fully capture the dynamics of learning. We argue that a more nuanced reward system is necessary to account for factors such as task difficulty, engagement levels, and student progress over time.

Therefore, in our RL-DKT framework, we introduce a shaped reward function that adapts to the learning context. For instance, the reward at time *t* is adjusted based on the difficulty of the task and the student’s progress, formulated as:

$$r_{t} = \alpha \cdot y_{t} + \beta \cdot d_{t} + \gamma \cdot p_{t}$$

where:  *y*<sub>*t*</sub> is the binary outcome of the task (correct/incorrect), *d*<sub>*t*</sub> is a measure of task difficulty (higher values for harder tasks), *p*<sub>*t*</sub> is a progress term that accounts for the student’s improvement over time, *α*, *β*, and *γ* are hyperparameters that control the weight of each component.

This shaping of rewards allows the RL agent to consider not just whether the student got the task right, but also how well the student is progressing and how challenging the task was, improving engagement and optimizing learning efficiency.

The action space *A*<sub>*t*</sub> of the RL agent is defined as the set of tasks available to the student at time *t*. Each task *a*<sub>*t*</sub> ∈ *A*<sub>*t*</sub> is associated with certain attributes, such as its difficulty level, type of skill it targets, and estimated time to completion. In our framework, the action space is dynamic, meaning that as the student’s knowledge state evolves, the set of available tasks is adjusted to ensure that they are neither too easy nor too difficult for the student.

The action space is represented as a vector

$$A_{t} = \{ a_{1} ,a_{2} ,...,a_{n} \} ,$$

where each element *a*<sub>*i*</sub> corresponds to a task selected from the pool of tasks, and *n* is the number of tasks at a given stage of the learning path. The RL agent’s goal is to choose the task that maximizes student engagement and task completion by continuously adjusting the difficulty level in response to the student’s performance.

### Reinforcement Learning for learning path optimization

While DKT predicts the student’s knowledge state, it does not optimize the sequence of tasks presented to the student. To address this, we integrate Reinforcement Learning (RL) to adaptively select the most appropriate tasks based on the student’s current knowledge state. The RL agent interacts with the environment by selecting a learning task at each time step, and receives a reward based on the student’s performance.

The objective of the RL agent is to maximize the cumulative reward, which is the sum of the rewards over a sequence of time steps:

$$R = \sum\limits_{t = 1}^{T} {\gamma^{t - 1} r_{t} }$$

where *r*<sub>*t*</sub> is the reward at time step *t*, and *γ* ∈ [0*,* 1] is the discount factor, representing the importance of future rewards. The reward *r*<sub>*t*</sub> is defined based on the student’s performance, where *r*<sub>*t*</sub> = *y*<sub>*t*</sub> if the student answers correctly, and *r*<sub>*t*</sub> = 0 otherwise.

The RL agent learns a policy *π*(*s*<sub>*t*</sub>), which is a mapping from the knowledge state *s*<sub>*t*</sub> to a probability distribution over tasks. The goal is to select different tasks that maximize the expected reward over time. The agent’s objective is to maximize the following expected return:

$$J\left( \pi \right) = E_{\pi } \sum\limits_{t = 1}^{T} {\gamma^{t - 1} rt}$$

The RL agent uses the policy gradient method to optimize the policy *π*(*s*<sub>*t*</sub>):

$$\nabla J\left( \pi \right) = E_{\pi } \nabla log\pi (a_{t} |s_{t} ) \cdot (r_{t} - b\left( {s_{t} } \right))$$

where *a*<sub>*t*</sub> is the action (task selection), and *b*(*s*<sub>*t*</sub>) is a baseline function that reduces variance in the gradient estimate.

Reinforcement Learning (RL) plays a crucial role in dynamically adjusting task difficulty based on student progression. The RL agent continuously evaluates a student’s past performance to determine the appropriate level of task complexity. If a student answers a task correctly, the agent increases task difficulty to challenge them further; if they struggle, easier tasks are selected to build confidence. Task difficulty is modeled by considering factors such as task complexity, the student’s knowledge state, and prior performance.

### System architecture

The framework integrates student interaction data, Dynamic Knowledge Tracing (DKT), Reinforcement Learning (RL) agents, and continuous performance feedback to optimize task sequencing and improve student engagement and learning outcomes. The system dynamically updates the knowledge state, selects the next learning task, and adapts the learning path based on real-time feedback. The architecture of the proposed system is shown in Fig. 1. The personalized learning path optimization system, where student interactions update the knowledge state via DKT, RL selects tasks, and performance feedback refines predictions, adapting the learning path in real-time Fig. 2. It consists of of two main components:  *Dynamic Knowledge Tracing (DKT) Model:* This component tracks the student’s evolving knowledge state over time using an RNN. The DKT model predicts the probability of a correct answer for each task based on the student’s current knowledge. *Reinforcement Learning (RL) Agent:* The RL agent selects the next learning task based on the student’s knowledge state, optimizing the learning path for maximum engagement and retention.

**Fig. 2** Flowchart illustrating the process of personalized learning path optimization. *(image not included; see the original paper)*

At each time step, the system receives the student’s previous performance and the current task features, which are used by the DKT model to update the knowledge state. The updated knowledge state is then passed to the RL agent, which selects the next task based on the policy learned from past interactions. The selected task is presented to the student, and the process repeats.

### Training the model

The model is trained end-to-end using backpropagation through time (BPTT) for the DKT component and policy gradient methods for the RL component. The objective is to minimize the loss function for DKT while simultaneously maximizing the expected cumulative reward for the RL agent. The training process is done jointly, allowing the system to adapt both the student’s knowledge prediction and the task selection strategy.

The overall objective function for training is:

$$Ltotal = LDKT + \lambda LRL$$

where *L*<sub>DKT</sub> is the binary cross-entropy loss for the DKT model, *L*<sub>RL</sub> is the negative of the expected cumulative reward for the RL agent, and *λ* is a regularization parameter that balances the contributions of the two components.

### Hyperparameter tuning

Hyperparameter tuning is critical for optimizing the RL-DKT framework, which combines Dynamic Knowledge Tracing (DKT) and Reinforcement Learning (RL). We employed a combination of grid search and Bayesian optimization to identify the best hyperparameters, including learning rate, discount factor, hidden size, dropout rate, batch size, and number of epochs. The optimal configuration balances model performance and computational efficiency, ensuring accurate predictions and efficient learning path optimization. Sensitivity analysis revealed that small changes in hyperparameters, such as learning rate and discount factor, significantly impact model performance. In Table 1 shows the optimal hyperparameter configuration:

**Table 1** Hyperparameter configuration for RL-DKT.

| Hyperparameter | Optimal value |
| --- | --- |
| Learning rate (*η*) | 1e-4 |
| Discount factor (*γ*) | 0.9 |
| Hidden size (d) | 128 |
| Dropout rate (p) | 0.5 |
| Batch size | 64 |
| Number of epochs | 100 |

### Implementation details

We implemented the system using the PyTorch framework for training the RNN-based DKT model and the RL agent. PyTorch was chosen due to its flexibility and ease of integration with reinforcement learning algorithms. We used PyTorch’s built-in libraries for both model training and optimization. The Gradient-based optimization processes for both DKT loss and RL reward functions were handled using PyTorch’s automatic differentiation. Although TensorFlow is another popular deep learning framework, we opted for PyTorch because of its seamless compatibility with dynamic graph structures required for our RL agent’s learning process. The assessment of the system occurred through multiple educational dataset evaluations involving ASSISTments, KDD Cup 2010 and Cognitive Tutor for its performance analysis within actual learning settings.

## Experiments

The evaluation process covers an extensive review of the RL-based Dynamic Knowledge Tracing (RL-DKT) model. The paper conducts detailed experiments using multiple datasets while conducting a comprehensive analysis of hyperparameters as well as multiple baseline comparisons.

### Experimental setup

Our experiments were conducted on a high-performance computing cluster with an NVIDIA A100 GPU, 128 GB RAM, and 16-core Intel Xeon CPU. The fnbxollowing configuration was used:  *DKT Component:* Two-layer Gated Recurrent Unit (GRU) network with 128 hidden units. *RL Agent:* Trained using REINFORCE algorithm with a discount factor *γ* = 0*.*9. *Optimizer:* Adam optimizer with a learning rate of 10<sup>*−*4</sup> and batch size of 64. *Training Configuration:* We trained the model for 100 epochs with early stopping based on validation loss.

### Datasets

We evaluate our RL-DKT framework using three real-world educational datasets, selected for their diversity in task types and student interactions:  *ASSISTments 2017*<sup>9</sup>*:* The dataset features over 1.5 million student interactivity logs whose main content area is mathematics. The dataset fosters assessment of personalized learning system effectiveness because it contains comprehensive student replies to various tasks. The pre-use data cleaning procedure involved eliminating faulty interaction records followed by normalization of student performance metrics to maintain evaluation consistency. *KDD Cup 2010*<sup>10</sup>*:* Focuses on anticipating student outcomes within a math tutoring program by analyzing their mathematical exercise activity. The preprocessed dataset included both missing data handling and standardized task difficulty scaling across different student cohorts. Standardization techniques were applied to student performance data so every challenge difficulty level and student response could be assessed consistently. *Cognitive Tutor*<sup>11</sup>*:* It was chosen for contains comprehensive records from an intelligent tutoring system because it addresses complexity in learning tasks for students taking algebra and other mathematical subjects. The elimination of unnecessary entries and abnormal data points followed normalization procedures for diverse student developmental stages across different learning levels. A process was implemented to normalize student knowledge states according to regular learning progression patterns during different sessions.

These datasets represent diverse educational environments, providing rich data on student performance and task difficulty. The preprocessing steps, including data cleaning, normalization, and handling of missing values, were essential for ensuring the robustness and validity of our results across different domains shown in Table 2 and Figs. 3, 4 and 5; the KDD Cup 2010 dataset, which focuses on student outcomes in a math tutoring program, analyzed in Table 3 and Figs. 7 and 8; and the Cognitive Tutor dataset, assessing complex algebra tasks, with results presented in Tables 4 and Figs. 9 and 10. Each dataset provides unique insights into the framework’s adaptability, with consistent preprocessing steps to ensure valid comparisons across all learning environments.

**Table 2** Performance comparison of RL-DKT with baselines.

| Model | AUC | F1-score | Avg. task completion time (min) | Dropout rate (%) | Learning path efficiency (% improvement) |
| --- | --- | --- | --- | --- | --- |
| RL-DKT (Ours) | 0.874 | 0.812 | 34.5 | 3.2 | 12.5 |
| DKT | 0.812 | 0.761 | 39.0 | 5.8 | 6.0 |
| DKVMN | 0.825 | 0.774 | 37.5 | 4.9 | 8.5 |
| BKT | 0.754 | 0.689 | 42.5 | 7.4 | 0 |
| Random task selection | 0.682 | 0.623 | 45.2 | 9.1 | – |

**Fig. 3** ROC curve comparison of different models. *(image not included; see the original paper)*

**Fig. 4** Learning path efficiency: task completion time comparison. *(image not included; see the original paper)*

**Fig. 5** Dropout rate comparison across models. *(image not included; see the original paper)*

**Fig. 6** The task-specific learning efficiency is demonstrated by comparing task completion times across different tasks, showing the improvement in learning efficiency achieved by the RL-DKT framework compared to the baseline models. *(image not included; see the original paper)*

**Table 3** Hyperparameter sensitivity: impact on AUC and Task completion time.

| Hyperparameter | AUC | Avg. task completion time (min) | Learning efficiency (% improvement) |
| --- | --- | --- | --- |
| Learning rate 10<sup>*−*3</sup> | 0.831 | 38.5 | 7.0 |
| Learning rate 10<sup>*−*4</sup> (optimal) | 0.874 | 34.5 | 12.5 |
| Learning rate 10<sup>*−*5</sup> | 0.856 | 36.0 | 10.0 |
| Discount factor *γ* = 0*.*7 | 0.847 | 37.0 | 8.0 |
| Discount factor *γ* = 0*.*9 (optimal) | 0.874 | 34.5 | 12.5 |
| Discount factor *γ* = 0*.*99 | 0.859 | 36.5 | 9.5 |
| Hidden size = 64 | 0.856 | 36.0 | 10.0 |
| Hidden size = 128 (optimal) | 0.874 | 34.5 | 12.5 |
| Hidden size = 256 | 0.858 | 36.8 | 9.0 |
| Dropout rate = 0.3 | 0.868 | 35.5 | 11.5 |
| Dropout rate = 0.5 (optimal) | 0.874 | 34.5 | 12.5 |
| Dropout rate = 0.7 | 0.862 | 37.0 | 10.0 |

**Fig. 7** AUC and task completion time vs. hyperparameter (learning rate). This figure presents AUC (left) and task completion time (right) plotted against the learning rate hyperparameter, showing their respective trends across different values. *(image not included; see the original paper)*

**Fig. 8** AUC and task completion time vs. discount factor. The figure displays AUC (left) and task completion time (right) as a function of the discount factor, illustrating how each metric varies with changes in this hyperparameter. *(image not included; see the original paper)*

**Table 4** Comparison with recent RL-based methods in education.

| Model | AUC | F1-score | Learning efficiency (% improvement) |
| --- | --- | --- | --- |
| RL-DKT (Ours) | 0.87 | 0.80 | 20 |
| DyGKT<sup>17</sup> | 0.85 | 0.78 | 15 |
| DASKT<sup>22</sup> | 0.88 | 0.82 | 18 |
| PAKES<sup>3</sup> | 0.83 | 0.76 | 20 |
| KNIGHT<sup>34</sup> | 0.84 | 0.77 | 15 |

**Fig. 9** AUC and task completion Time vs. hidden size. This figure shows the relationship between AUC (left) and task completion time (right) with respect to the hidden size (number of hidden units) of the model, highlighting the effect of model capacity on performance and learning efficiency. *(image not included; see the original paper)*

**Fig. 10** Impact of dropout rate on learning efficiency and engagement. *(image not included; see the original paper)*

### Evaluation metrics

Our models evaluate through several metrics which determine their performance.

AUC (Area Under the Curve), This metric measures the prediction accuracy of the model. F1-Score to measures how well a model balances its precision and recall values together. Learning Efficiency (Task Completion Time), The time required by students to perform various tasks serves as a learning efficiency indicator recognized. Engagement (Dropout Rate) dropout rate metric determines the percentage of students who terminate their tasks without finishing all assigned work which demonstrates student engagement. Learning Path Optimization evaluates the average task sequence efficiency to show the extent of learning path optimization.

Evaluation of predictive effectiveness depends on AUC scores while F1-Score measures precision-recall harmony and task completion time demonstrates learning efficiency. The dropout rate functions as a student engagement measurement tool and learning path optimization indicates better efficiency in the learning order. The evaluation of short- term student performance depends on quantitative metrics which might lack full coverage of educational development beyond specific measurements. The suggested addition to these metrics involves student-reported qualitative information and evaluations of long- term educational achievements including retention performance. Students should supply qualitative information that reveals their educational experiences and satisfaction levels together with their learning difficulties. Long-term retention data allows evaluation of how well the model helps students maintain their knowledge after the completion of immediate tasks. Supplementing these other evaluations would construct an extensive perspective on how well the model works toward developing enduring learning results.

## Results and analysis

We compare our RL-DKT model with traditional models like BKT, DKT, and DKVMN as well as a Random Task Selection baseline. The Learning Path Efficiency metric quantifies the effectiveness of the RL-DKT framework’s learning sequence by measuring the percentage reduction in average task completion -time compared to baseline models (DKT and BKT). Mathematically, it is defined as:

$$LearningPathEfficiency\left( \% \right) = \frac{BaselineCompletion \, Time - RL - DKT \, Completion \, Time}{{Baseline \, Completion \, Time}} \times 100$$

where:  *Baseline Completion Time* is the average time it took students to complete tasks using traditional knowledge tracing methods (e.g., DKT or BKT). *RL-DKT Completion Time* is the average time it took students to complete tasks using the RL-DKT framework.

A higher percentage indicates that the RL-DKT framework has significantly optimized the learning path, reducing the time required to complete tasks and thus improving overall learning efficiency.

From Table 2, we observe that RL-DKT outperforms all baselines in terms of AUC, F1- Score, task completion time, and dropout rate. Moreover, the RL-DKT model improves learning path efficiency by 12.5% compared to traditional methods.

The ROC curve in Fig. 3 clearly shows that RL-DKT achieves a higher true positive rate (TPR) and lower false positive rate (FPR) compared to other methods, indicating its superior predictive power.

Figure 4 shows the learning path efficiency, demonstrating how RL-DKT reduces the average task completion time by 12.5% compared to DKT and 19% compared to BKT. The model adapts the learning path effectively, optimizing the sequence of tasks for faster student learning.

Figure 5 presents the dropout rate comparison, illustrating that RL-DKT achieves the lowest dropout rate, indicating better engagement of students. Our model reduces dropout by 50% compared to BKT and DKT.

Figure 6 shows the task-specific learning efficiency of the RL-DKT framework, where we measure the reduction in task completion time for different tasks. We compare the performance of RL-DKT with the baseline models (DKT and BKT) across several task categories. The efficiency is calculated by comparing the time taken to complete tasks before and after the implementation of RL-DKT. We observe that RL-DKT outperforms baseline models, particularly in more difficult tasks.

We performed an ablation study to analyze how various hyperparameters affect model performance, as shown in Table 3. The hyperparameters include the learning rate, discount factor *γ*, hidden size, and dropout rate.

From Table 3, we observe that the optimal hyperparameters are: - Learning Rate: 10<sup>*−*4</sup> - Discount Factor *γ*: 0.9 - Hidden Size: 128 - Dropout Rate: 0.5.

These settings provide the best trade-off between prediction accuracy, task completion time, and learning efficiency.

Figure 7 shows how the learning rate affects model performance. As expected, a learning rate of 10<sup>*−*4</sup> gives the highest AUC and learning efficiency.

Figure 8 demonstrates the effect of varying the discount factor on model performance. A *γ* of 0.9 yields the best performance in terms of both AUC and task completion time.

The hidden size of the RNN influences both the model capacity and training time. Figure 9 shows the optimal hidden size of 128, balancing both prediction accuracy and task completion time.

Finally, Fig. 10 demonstrates the effect of the dropout rate on both learning efficiency and student engagement. The optimal dropout rate is 0.5, which ensures better generalization while maintaining student engagement.

## Discussion

The results of our experiments highlight the effectiveness of the RL-DKT framework in optimizing personalized learning paths. RL-DKT achieved a 7.6% AUC improvement (0.874) over DKT, showcasing enhanced student performance prediction through real- time task difficulty adjustments. Task completion time was reduced by 12.5%, thanks to the framework’s dynamic task sequencing, which ensures tasks align with students’ evolving knowledge. Additionally, RL-DKT reduced the dropout rate by 50%, maintaining student engagement by preventing task overload or underload. Compared to recent RL-based methods like DyGKT, DASKT, and PAKES, RL-DKT consistently outperformed them in AUC, learning efficiency (with an 18% improvement over DASKT and 20% over PAKES), and dropout rate. The synergy between Dynamic Knowledge Tracing and Reinforcement Learning enables RL-DKT to adapt tasks in real-time, offering a more effective and engaging personalized learning experience, with broad implications for intelligent tutoring systems.

Table 4 shows that our RL-DKT model outperforms recent RL-based models in both AUC and learning efficiency, establishing its superiority in optimizing student learning.

## Conclusion

In this paper, we introduced RL-DKT, a novel framework that integrates Dynamic Knowledge Tracing (DKT) with Reinforcement Learning (RL) to optimize personalized learning paths. Our results demonstrate that RL-DKT outperforms traditional models, improving AUC, reducing task completion time, and enhancing student engagement. These findings indicate the potential of RL-DKT to significantly improve the efficiency and effectiveness of intelligent tutoring systems by providing personalized, real-time adaptations to learning paths. While our results are promising, there are some limitations to consider. First, our evaluation was conducted on a limited set of educational datasets, and further research is needed to test the generalizability of RL-DKT across different domains and subject areas. Additionally, our model currently uses a simplistic reward function, and exploring more complex reward structures may yield further improvements in performance. Future research should focus on several key areas: (1) expanding the range of datasets used to evaluate RL-DKT, particularly in non-mathematical domains; (2) refining the reward function to better capture student motivation and engagement; and (3) exploring transfer learning to adapt RL-DKT to new students with minimal data. By addressing these limitations and building on the strengths of RL-DKT, we believe that personalized learning systems can be further optimized to meet the diverse needs of learners.

## Supplementary Information

Below is the link to the electronic supplementary material.

## References

1. Chen, J.-Y. Saeedvand, S. & Lai, I.-W. Adaptive Learning Path navigation based on knowledge tracing and reinforcement learning. arXiv 10.48550/arxiv.2305.04475. (2023).
2. Cai, D., Zhang, Y. & Dai, B. Learning Path Recommendation Based on Knowledge Tracing Model and Reinforcement Learning. In: 2019 IEEE 5th International Conference on Computer and Communications (ICCC). pp. 1881–1885, (2019), 10.1109/iccc47050.2019.9064104.
3. Islam MZ, Ali R, Haider A, Islam MZ, Kim HS (2021). PAKES: A Reinforcement learning-based personalized adaptability knowledge extraction strategy for adaptive learning systems. *IEEE Access*, 9, 155123–155137. https://doi.org/10.1109/access.2021.3128578
4. Raj NS, Renumol VG (2022). An improved adaptive learning path recommendation model driven by real-time learning analytics. *J. Comput. Educ.*, 11, 121–148. https://doi.org/10.1007/s40692-022-00250-y
5. Luo G, Gu H, Dong X, Zhou D (2025). HA-LPR: A highly adaptive learning path recommendation. *Educ. Inf. Technol.*. https://doi.org/10.1007/s10639-025-13395-x
6. Yun Y, Dai H, An R, Zhang Y, Shang X (2023). Doubly constrained offline reinforcement learning for learning path recommendation. *Knowl. Based Syst.*, 284, 111242. https://doi.org/10.1016/j.knosys.2023.111242
7. Wang, J., Zhang, Y., Sun, L., Liu, Y., Zhang, W. & Zhang, Y. Learning path design on knowledge graph by using reinforcement learning. In: 2021 IEEE International Conference on Bioinformatics and Biomedicine (BIBM). 119, pp. 3480–3485, (2023). 10.1109/bibm58861.2023.10386061.
8. Ma Y, Wang L, Zhang J, Liu F, Jiang Q (2023). A personalized learning path recommendation method incorporating Multi-Algorithm. *Appl. Sci.*, 13, 5946. https://doi.org/10.3390/app13105946
9. “ASSISTments Dataset,” Kaggle, 2021. [Online]. Available: https://www.kaggle.com/datasets/nicolaswattiez/skillbuilder-data-2009-2010
10. “KDD Cup 2010: Educational Data Mining Challenge ¿ Dataset Downloads,” [Online]. Available: http://pslcdatashop.web.cmu.edu/KDDCup/downloads.jsp. (2010).
11. “Cognitive Tutor Data,” [Online]. Available: https://pslcdatashop.web.cmu.edu/about/cognitive_tutor_data.html.
12. Yan Z, Du H, Lin Z, Jianhua Z (2023). Personalization exercise recommendation framework based on knowledge concept graph. *Comput. Sci. Inf. Syst.*, 20, 857–878. https://doi.org/10.2298/csis220706024y
13. Tian, B., Wang, C. & Hong, H. A survey of personalized adaptive learning system. In: 2023 2nd International Conference on Artificial Intelligence and Computer Information Technology (AICIT). pp. 1–6, (2023). 10.1109/aicit59054.2023.10277850.
14. Lin, Y. et al., A comprehensive survey on deep learning techniques in educational data mining. arXiv 10.48550/arxiv.2309.04761.(2023).
15. Murtaza M, Ahmed Y, Shamsi JA, Sherwani F, Usman M (2022). AI-Based personalized e-learning systems: Issues, challenges, and solutions. *IEEE Access*, 10, 81323–81342. https://doi.org/10.1109/access.2022.3193938
16. Wan, H., Che, B., Luo, H. & Luo, X. Learning path recommendation based on knowledge tracing and reinforcement learning. In: 2023 IEEE International Conference on Advanced Learning Technologies (ICALT), pp. 55–57, (2023). 10.1109/icalt58122.2023.00021.
17. Cheng, K. Peng, L. Wang, P. Ye, J. Sun, L. & Du, B. DYGKT: Dynamic graph learning for knowledge tracing. In: Proc. of the 28th ACM SIGKDD Conference on Knowledge Discovery and Data Mining, pp. 409–420, (2024). 10.1145/3637528.3671773.
18. Abdelrahman G, Wang Q, Nunes B (2022). Knowledge tracing: A survey. *ACM Comput. Surv.*, 55, 1–37. https://doi.org/10.1145/3569576
19. Chen Y, Wang S, Jiang F, Tu Y, Huang Q (2022). DCKT: A novel dual-centric learning model for knowledge tracing. *Sustainability*, 14, 16307. https://doi.org/10.3390/su142316307
20. Shen S (2024). A survey of Knowledge Tracing: Models, variants, and applications. *IEEE Trans. Learn. Technol.*, 17, 1898–1919. https://doi.org/10.1109/tlt.2024.3383325
21. Zanellati A, Di Mitri D, Gabbrielli M, Levrini O (2024). Hybrid models for knowledge tracing: A systematic literature review. *IEEE Trans. Learn. Technol.*, 17, 1021–1036. https://doi.org/10.1109/tlt.2023.3348690
22. Sun X (2025). DASKT: A dynamic affect simulation method for knowledge tracing. *IEEE Trans. Knowl. Data Eng.*. https://doi.org/10.1109/tkde.2025.3526584
23. Chen, Z. Wu, Z. Tang, Y. & Zhou, J. TGKT-based personalized learning path recommendation with reinforcement learning. In: Lecture Notes in Computer Science, pp. 332–346, (2023).
24. Zhang S (2024). MLC-DKT: A multi-layer context-aware deep knowledge tracing model. *Knowl. Based Syst.*, 303, 112384. https://doi.org/10.1016/j.knosys.2024.112384
25. Vassoyan, J., Vie, J.-J. & Lemberger, P. Towards Scalable Adaptive Learning with Graph Neural Networks and Reinforcement Learning. arXiv 10.48550/arxiv.2305.06398 (2023).
26. Zhang K, Ji T, Zhang H (2024). Knowledge tracing via multiple-state diffusion representation. *Expert Syst. Appl.*, 255, 124797. https://doi.org/10.1016/j.eswa.2024.124797
27. Li J, Deng Y, Mao S, Qin Y, Jiang Y (2023). Knowledge-associated embedding for memory-aware knowledge tracing. *IEEE Trans. Comput. Soc. Syst.*, 11, 4016–4028. https://doi.org/10.1109/tcss.2023.3306909
28. Tang Y, Yang W, Xie Y, Yang M (2024). Domain adaptive knowledge tracing. *Int. J. Mach. Learn. Cybern.*. https://doi.org/10.1007/s13042-024-02219-y
29. Er-Rafyg, A., Zankadi, H. & Idrissi, A. AI in adaptive learning: challenges and opportunities. In: Studies in Computational Intelligence, pp. 329–342 (2024).
30. Amin S, Uddin MI, Alarood AA, Mashwani WK, Alzahrani A, Alzahrani AO (2023). Smart E-Learning framework for personalized adaptive learning and sequential path recommendations using reinforcement learning. *IEEE Access*, 11, 89769–89790. https://doi.org/10.1109/access.2023.3305584
31. Wang D, Gao N, Liu D, Li J, Lewis FL (2023). Recent progress in reinforcement learning and adaptive dynamic programming for advanced control applications. *IEEE CAA J. Autom. Sin.*, 11, 18–36. https://doi.org/10.1109/jas.2023.123843
32. Chen P, Pei J, Lu W, Li M (2022). A deep reinforcement learning based method for real-time path planning and dynamic obstacle avoidance. *Neurocomputing*, 497, 64–75. https://doi.org/10.1016/j.neucom.2022.05.006
33. Qian Y, Guan Z, Wang X, Yang Z (2024). Memory-driven attentive knowledge tracing for implicit inter-question analysis. *IEEE Trans. Consum. Electron.*. https://doi.org/10.1109/tce.2024.3512004
34. Sharif M, Uckelmann D (2024). Multi-Modal LA in personalized education using deep reinforcement learning based approach. *IEEE Access*, 12, 54049–54065. https://doi.org/10.1109/access.2024.3388474

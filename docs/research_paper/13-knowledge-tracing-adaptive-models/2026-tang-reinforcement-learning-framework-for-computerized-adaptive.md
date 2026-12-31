---
title: "Reinforcement learning framework for computerized adaptive testing using multi armed bandit approach"
authors: ["Bo Tang", "Senlin Li", "Changhua Zhao"]
year: 2026
venue: "Scientific Reports"
doi: "10.1038/s41598-026-36394-5"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12929805/"
licence: "CC BY-NC-ND 4.0"
content: full-text
scope: international
theme: 13-knowledge-tracing-adaptive-models
source: "PubMed Central (full-text XML)"
retrieved: 2026-12-31
---

# Reinforcement learning framework for computerized adaptive testing using multi armed bandit approach

**Authors:** Bo Tang, Senlin Li, Changhua Zhao  
**Year:** 2026  
**Published in:** Scientific Reports  
**Link:** <https://doi.org/10.1038/s41598-026-36394-5>  
**Licence:** CC BY-NC-ND 4.0  
**Content:** Full text. Converted to markdown with images left out.

---

## Abstract

This research introduces a new framework based on the combination of deep learning and reinforcement learning techniques for computer-based adaptive testing that overcomes the limitations of traditional methods for test preparation. By effectively modeling the test taker’s response patterns and utilizing mathematical modeling techniques, our approach attempts to demonstrate optimal performance in estimating the test taker’s abilities and designing the test according to his abilities. Our proposed method is carried out in three main stages. In the first stage, a one-dimensional deep neural network is used to estimate the test taker’s ability level, which is performed periodically. In the second stage, a model based on the multi-armed bandit (MAB) problem is used to select the test strategy. In the mathematical model, the objectives are to consider the goals of content coverage and matching the test taker’s level. At the third stage, the updating of parameters and repetition of the test strategy determination operation is done through a reinforcement learning model. Through these integrated steps, our proposed method provides an effective approach to adaptive testing that is closely aligned with individual capabilities. The experimental results showed that our proposed method outperformed the comparative methods and achieved Root Mean Squared Error (RMSE) and Mean Absolute Error (MAE) values ​​of 1.53 and 1.21, which are significant compared to other methods. These results confirm the effectiveness and superiority of our approach in estimating abilities and designing tests that are tailored to the individual capabilities of respondents.

## Introduction

Creating suitable assessments to evaluate examinees’ understanding of essential topics is a crucial undertaking in various real-world contexts, including education, gaming, and employment recruitment<sup>1,2</sup>. Traditionally, instructors can administer a pencil-and-paper examination that meticulously curates a set of questions for examinees, allowing for an assessment of their performance. While this straightforward method is helpful, it offers all examinees an identical setting, making it challenging to ensure the validity of all chosen questions<sup>3</sup>. Consequently, contemporary initiatives concentrate on a testing method known as Computerized Adaptive Testing (CAT), which seeks to create assessments that adapt to each individual examinee, adjusting questions incrementally based on their performance<sup>4</sup>. CAT has numerous advantages, including increased accuracy, assured security, and heightened examinee participation, and has already been implemented by various standardized testing organizations, such as the Graduate Management Admission Test (GMAT)<sup>5</sup> and the Graduate Record Examinations (GRE)<sup>6</sup>.

A standard CAT system typically comprises two principal components<sup>3,7</sup>: (1) a cognitive diagnosis model (CDM) that assesses the knowledge states of examinees based on their performance; (2) a selection technique that selects a question from the pool to facilitate the testing process. The objective of test assessment is to evaluate an abstract attribute, such as listening comprehension or speech production, and to encapsulate the test taker’s ability with a numerical score. Computerized adaptive tests successively provide items (i.e., questions) based on a predetermined administration policy. This policy optimally enhances the information obtained regarding the test taker’s proficiency by calibrating the difficulty of presented items according to prior responses. Reported results are intended to represent the test taker’s competency, attained through accurate calibration of the test items<sup>8</sup>.

Traditional CAT assessment methods are usually based on parametric item response theory and heuristic algorithms for selecting the test items. While the approaches are effective in most cases, they may lack flexibility to identify complex response patterns and determine appropriate test strategies. Furthermore, research shows that current CAT systems need new approaches to better account for individual differences among test takers and to perform the test strategy determination process more accurately. On the other hand, the combination of deep learning and reinforcement learning techniques in this area has not yet been explored in depth. This research attempts to cover these neglected aspects through this paper.

These research gaps provided the motive for this study and spurred us to apply novel techniques to fill them. Several dimensions can be looked at when discussing the innovation of the research. The first is in the application of a one-dimensional deep neural network to model the sequential response patterns of test takers and to determine their ability. The second novelty consists of the combination of deep learning models with the MAB problem in order to determine a test strategy tailored to the test takers’ abilities. Finally, the third novelty is to apply reinforcement learning techniques that allow continuous improvement of the model in selecting a more accurate test strategy according to the individual abilities of test takers. These innovative elements can enhance the structure and effectiveness of assessment processes. The piece’s contributions are enumerated as follows:  Using a 1D-CNN to model the test takers’ sequential response patterns and determine their ability level. Combining deep learning models with the MAb problem to determine a test strategy tailored to the specific abilities of the test takers. Using reinforcement learning techniques to continuously improve the model’s performance in selecting a more accurate test strategy according to the individual abilities of the test takers.

The rest of the paper is organized as follows: Section “Related work” reviews the related research; Section “Proposed methods” describes the proposed approach in detail, while Section “Research finding” discusses the results of the implementation. The conclusions about the results of the proposed approach are described in Section “Conclusion”.

## Related work

This section is dedicated to reviewing the works that have been done on CAT in recent years. In this review, we try to analyze the trends, achievements, and the most important innovations in the field. Given the developing importance of comparative testing when assessing abilities and improving education quality, these articles shall help us understand the existence of challenges and opportunities for further improvement.

Zhuang et al.<sup>9</sup> proposed Neural CAT, a fully adaptive framework that was simpler to bilevel optimization and modeled complex nonlinear interactions; its effectiveness and robustness were demonstrated on real-world datasets.

Yang et al.<sup>10</sup> propose an adaptive formative assessment system using CAT along with the learning memory cycle. It outperformed a traditional CAT-based system in a 7-week experiment.

Liu et al.<sup>11</sup> created the Computerized Adaptive Test for problematic mobile phone use (CAT-PMPU) to tackle concerns associated with rising mobile phone usage, demonstrating superior performance and reliability relative to conventional assessments.

Rice et al.<sup>12</sup> reported that a consortium of European medical schools developed a computer adaptive progress test for international curricula, proving its effectiveness to develop resources for computer adaptive testing across borders and in non-native English populations.

Zhuang et al.<sup>13</sup> introduced Robust Adaptive Testing (RAT) as an optimization criterion to enhance the robustness of CAT algorithms, with the objective of accurately assessing students’ proficiency and minimizing test duration, supported by significant experimental improvements.

Zhuang et al.<sup>9</sup> propose a fully adaptive framework called Neural CAT (NCAT). In NCAT, CAT is redefined as a reinforcement learning problem-directly learning the selection algorithm from real-world data.

Ghosh et al.<sup>14</sup> showed that the experimental results obtained using the BOBCAT framework based on Bilevel Optimization outperformed the CAT methods present using a learned data-driven question selection algorithm, learned directly from training data.

Bi et al.<sup>15</sup> proposed a model-agnostic CAT framework called Model-Agnostic Adaptive Testing (MAAT), inspired by Active Learning. The framework consisted of three modules: The Quality Module, the Diversity Module, and the Importance Module. Although MAAT is NP-hard, it provides efficient algorithms.

Yu et al.<sup>16</sup> presented Student-Adaptive CAT (SACAT), an online system that utilized a brief sequence of new students to identify analogous students from the total student population and developed a rapid adaptive function to produce a suitable ability representation.

Feng et al.<sup>17</sup> presented a constrained variant of bilevel optimization-based CAT, a framework that minimized test duration and enhanced test precision by modifications to its optimization configuration. Experiments conducted using two authentic adult testing datasets validated the efficacy of C-BOBCAT.

Zhuang et al.<sup>18</sup> proposed a Bounded Ability Estimation framework for CAT, which could enhance the ability estimation accuracy by using a data-summary approach and giving rigorous upper-bound guarantees. The average accuracy improvement is 15%.

Liu et al.<sup>19</sup> had a machine learning-focused survey on CAT and called for an interdisciplinary approach, in which psychometric-driven research should be combined with machine learning.

Ma et al.<sup>20</sup> developed a Decoupled Learning Selection (DL-CAT) framework for assessing student performance, using student capabilities and question attributes to forecast scores and update parameters independently.

Kwon et al.<sup>21</sup> proposed a method of user-wise aggregate influence function to improve the performance of CAT by filtering out heavily biased users with minimum bias introduced to the item profiles and proved its superiority on public and real-world datasets.

Zakwandi et al.<sup>22</sup> developed a Computerized Adaptive Test CAT to assess computational thinking abilities in mathematics and science education. The evaluation, conducted through expert judgment, usability testing, simulations, and student feedback, accurately assessed students’ computational thinking skills and yielded a high satisfaction rate.

## Proposed methods

CAT relies on a dynamic selection of items according to the performance of candidates with the idea of personalizing assessments for test-takers. Traditional CAT models normally use Item Response Theory (IRT) and heuristic algorithms for item selection. This study introduces a new approach that uses deep learning and reinforcement learning to make a CAT system more adaptive and data-driven.

The proposed model incorporates a One-Dimensional Convolutional Neural Network (1D-CNN) to learn sequential patterns of test responses. The 1D-CNN learns to predict the ability level of test-takers from their response history. Given the ability level of the test-taker, a model-based multi-armed bandit (MAB) framework selects the optimal item for the next management. This model treats every test item as an arm and learns to pull an arm to maximize the expected rewards. In order to learn better, a learning automaton-a reinforcement learning algorithm-is used to update the value of each arm by the rewards observed. This reinforcement learning model provides part of the input features that the 1D-CNN model requires, ensuring that the assessment of responders’ ability levels is continuous and accurate. The advantages of the proposed approach are as follows:  Improved Ability Estimation: The 1D-CNN can capture complex patterns in the data collected from test-taker responses, leading to more accurate estimates of their ability levels. Adaptive Item Selection: The multi-armed bandit framework facilitates efficient exploration and exploitation, ensuring that the system can acquire knowledge through new items while also leveraging the knowledge gained. End-to-End Learning: This model enables integrated learning for both ability estimation and the item selection task, allowing for a seamless workflow.

The steps of the proposed model are as follows. These steps are illustrated in a diagram in Fig. 1.

**Fig. 1** Diagram of the steps of the proposed method. *(image not included; see the original paper)*

*Step 1*) Estimating the Test Taker’s Ability Using a 1D-CNN:  Data Preprocessing: In this step, the data is prepared to be sent as input to the 1D-CNN. Processing with 1D-CNN and Ability Estimation: The 1D-CNN is capable of analyzing response patterns to questions and, based on this analysis, determining the test taker’s ability level. This network includes convolutional layers, pooling layers, and fully connected layers. In this model, in addition to data related to the individual’s response history, the probability vector from the learning automaton also constitutes part of the input. This process allows the long-term effects resulting from previous decisions in terms of ability estimation and test strategy determination to be considered in the learning process of the CNN. After processing the data with the neural network, the output is regarded as the estimated ability level of the individual.

*Step 2*) Selecting the Test Strategy Using the MAB Model:  Modeling Questions as Arms and Selecting an Arm (Question): Each question in the question bank is treated as an arm in the MAB model. Then, using the MAB algorithm, an arm is selected that is expected to provide the highest utility. This item selection model simultaneously pursues two objectives: “content coverage” and "matching the level," determining the test strategy based on this framework. Receiving Responses: Selected test items are presented to the test taker and the outcome which is resulted from the current phase of testing are expressed as a logical vector.

*Step 3*) Parameter Update and Iteration:  Feature Description: A logical vector obtained based on the response pattern of the test taker is processed through a feature description model to extract the necessary features that describe the individual’s response history to the questions. This feature set forms part of the input for the CNN for the subsequent iteration. In this step, based on the comparison of response levels to the questions in the previous iteration relative to the earlier iteration, the probability vector of the learning automaton is updated using reward and penalty operators to provide the necessary feature set for transferring feedback to the neural network. Iteration: The aforementioned steps are repeated periodically so that a more accurate estimate of the individual’s level can be achieved, allowing for a more comprehensive administration of the test.

In the following section, each of the above phases will be explained in more detail.

### Estimating the test Taker’s ability level using a 1D-CNN

Estimating the individual’s abilities with a CNN is the initial phase in the suggested process for choosing the testing strategy. By examining the features of the test questions and the person’s past responses to them, this CNN provides a number variable that represents the person’s level of ability. Figure 2 depicts the suggested CNN’s architecture.

**Fig. 2** Structure of the proposed CNN model for individual level estimation. *(image not included; see the original paper)*

Based on Fig. 2, the proposed CNN model consists of three distinct sections, each performing specific tasks:  The first section processes the descriptive features of the test taker and the test items. This section consists of three layers: Convolutional Layer: This layer identifies significant features of the data. The 1D-CNN model consists of three one-dimensional convolutional layers, which transform general features to deeper features of the data patterns. In line with the design in Fig. 2, the initial convolutional layer has 8 filters, and the kernel length is 6. The second and third convolutional layers use 24 and 32 filters with kernel length of 4 and 3 respectively to extract more semantic features. Activation Layer: The activation layers are introduced after every convolutional layer to provide non-linearity. In order to overcome the problem of dying ReLU in the first features, the first activation layer employs Leaky ReLU. the conventional ReLU function was applied in the next two layers of activation. Pooling Layer: The function of these layers is to remove redundant information and reduce the volume of data, which is applied to the activated signal of each convolution module. In this model, the dimensions of all pooling layers are set to 2. Additionally, the stride parameter for all convolutional and pooling layers is considered to be 1. The second part maps the features extracted by the first part into a 10-dimensional vector. This compressed vector gives a summary of the features corresponding to the ability level of the test taker. The third part transforms the 10-dimensional vector into a numerical value describing the level of the test taker through a sigmoid layer.

(A) Psychometric Interpretation of the Estimated Ability

In order to make sure that the proposed method is consistent with the current educational assessment standards, it is essential to analyze the output of the CNN in terms of the psychometric theory. In the classical Item Response Theory (IRT), the likelihood of a correct answer is represented as a function of the latent trait (ability) of the test-taker (theta), and item characteristics (difficulty  ${b}_{i}$  and discrimination  ${a}_{i}$ ). This association is generally characterized by a logistic function (as the 3PL model).

The 1D-CNN is a non-parametric estimator that has been used in our proposed framework to approximate this latent trait. Whereas IRT is based on a fixed functional form (the Item Characteristic Curve), CNN is a direct, non-linear learner of the relationship between response patterns and the level of ability based on data. The final sigmoid layer generates the output value  $L$  which is in the range  $\left[0, 1\right]$ . This value is an analog of the latent trait theta in IRT but on a normalized probability space. In particular,  $L$  is the trust that the system has in the mastery of the domain by the examinee.

Moreover, in the case of Cognitive Diagnosis Models (CDMs), which evaluate the mastery of a particular skill (usually through a Q-matrix), the convolutional layers of our model play a comparable feature extraction purpose. The filters of the first layers (as described in Fig. 2) automatically identify local patterns in the response vector (patterns of correct answers to hard questions or patterns of slipping) that are indicators of latent cognitive attributes. Thus, the approximated level  $L$  is not only a statistical estimation but a psychometrically understandable scale applied to rank the examinees and be the force behind the adaptive selection of items in the next MAB stage.

(B) Hyperparameter Tuning and Training Implementation of CNN

In the current research, grid search technique was used to optimize the hyperparameters of the 1D-CNN. In this process, two categories of hyperparameters were studied: 1- hyperparameters related to the configuration of the layers and 2- the configuration of the model training algorithm. This set of hyperparameters, along with the searched values for each of them, is listed in Table 1.

**Table 1** Search space of the hyperparameters considered for configuring 1D-CNN.

| Hyperparameter | Search values |
| --- | --- |
| Activation | ReLU, Leaky ReLU, Linear, Sigmoid |
| Convolution Length | {2, 3, 4, 5, 6, 7, 8, 9} |
| Batch Size | {8, 16, 32, 64} |
| Number of Filters | {8, 16, 24, 32, 48} |
| Optimizer | SGDM, Adam |
| Pooling | Max, Global, Average |

To evaluate the suitability of each model configuration, the validation error metric was monitored. Based on the search results, using the configuration presented in Fig. 2 led to the best model performance.

The model was trained with the loss function of the Mean Squared Error (MSE), which is suitable to reduce the difference between the estimated level of ability and the actual ability. The Adam optimizer was used with a learning rate of 0.002 and a mini-batch of 32 to optimize the model. The training was to be run to a maximum of 100 epochs to ensure that convergence was strong and to avoid overfitting. The early stopping mechanism was introduced, and the validation loss was observed; the training was stopped automatically when the validation loss was not decreasing after 10 consecutive epochs (patience).

(C) Structure of Features for CNN’s Input

The two feature sets used by the proposed CNN for determining an individual’s level are “response stats” along with "learning automaton actions." A characteristic description element extracts statistical data from the person’s past answers to questions in prior interactions, which is reflected in the attribute set connected to response stats. On the other hand, a learning automaton framework describes the second attribute set.

As previously noted, a feature descriptor element provides the initial portion of the input information that the neural network uses to determine level estimation. By examining the person’s past responses to questions from earlier sessions, this element creates a numerical attribute vector that is one of the inputs needed for the classifier. In order to obtain response stats, this element needs two inputs (Fig. 1): a binary vector (R) that represents the person’s answer performance (correct or wrong) to each of the inquiries in the most recent session; and an associated real vector (S) that indicates the rating or difficulty degree for each question asked. The collection S is acquired from a repository of data, whereas the collection R is obtained using feedback from individuals. The feature descriptor module will generate a feature vector with these properties based on the two sets R and S:  Recent questions’ mean rating: The numbers contained in vector S are averaged to calculate this attribute as a real number. The mean rating for every question: The mean score of every question asked from the start of the test until the present session is described by this characteristic. Accuracy in responding during the most recent session: This characteristic is expressed as  $T/|R|$ , in which | | denotes the vector’s dimension and T is the total amount of True entries in vector R. Accuracy rate of response from the start: This characteristic indicates the person’s accurate answer ratio for every question asked from the start of the test to the present session.. Latest question minimum and maximum scores: each of these characteristics stand for the lowest and highest values in vector S, correspondingly. Answer state to inquiries with the lowest and highest scores from the last session: That are shown as two binary attributes. Predicted level from the prior session: This attribute retains the CNN’s result from the prior assessment session. Total amount of assessment rounds: This characteristic indicates how many rounds the assessment has been administered as well as the predicted level thus far.

According to the aforementioned criteria, the attribute description module will provide a numeric vector of length 10, which is one of the inputs used by the classifier. A learning automaton-based model supplies the CNN with its second collection of input characteristics. The purpose of using this model in the suggested approach is to give the CNN a set of attributes that it may utilize to reduce the number of cycles required to fix its prediction mistake. This set of features is collected at the end of each test cycle after receiving feedback on the test execution, and it is described in detail in Section “Assessing the quality of estimation and updating the parameters with learning automata”.

### Selecting the testing strategy using the MAB model

The second step in the proposed framework involves the use of Multi-Armed Bandit model to identify the best testing strategy. After the 1D-CNN has estimated the level of ability of the test-taker (L), the system has to pick the most suitable item next. This choice is important to balance between two competing goals: “to effectively evaluate the actual ability of the examinee” (Exploitation) and “to cover the necessary syllabus or domain content” (Exploration).

In order to explain how exactly RL is used in this situation, the elements of the proposed CAT system can be formally mapped to the conventional RL entities in the following way:  Agent: The model of selecting the testing strategy. It monitors the condition of the test-taker and chooses a course of action to maximize the cumulative reward. Environment: That implies the interaction between the question bank and the test-taker. The environment gives feedback (responses) depending on the items chosen. Arms (Weapons): The items of the question bank are the available test items. The questions are considered as arms that can be pulled in the context of MAB. Action: The choice of a particular test item (or a group of items)  $x$  to be given to the test-taker. Reward: Scalar feedback signal, which is computed at the end of the administration of the item, and is determined by the utility function (Eq. 3), which quantifies the level of balance between level-matching and content coverage of the selected item.

(A) Item Selection Algorithm

The system filters the question bank first in order to make it computationally efficient and relevant. A candidate set C is created with all the unselected items with difficulty scores within the range [ $L -\epsilon , L +\epsilon ]$  given the estimated ability level  $L$ . Based on this set  $C$ , the MAB agent picks an item  $x$  in order to maximize the expected reward. The behavior of the agent is motivated by the reward function. The proposed solution establishes two key utility criteria:

*1. Level Fit*: This criterion reduces the difference between the difficulty of the item and the estimated ability of a student. The minimization of the following equation leads to optimality:

$$Leve{l}_{x}=\frac{\sum_{\forall p\in x}{|C}_{p}-L|}{\mathrm{max}\left(C\right)}$$

In which  $p$  is a test item of the chosen set  $x$ ,  ${C}_{p}$  is the difficulty score of question  $p$ ,  $L$  is the estimated level of ability of the CNN, and  $\mathrm{max}\left(C\right)$  is the maximum score in the candidate set.

*2. Test Coverage Rate*: To make the assessment comprehensive, the system promotes the choice of items in content sections that have not been covered. Coverage maximization is equal to minimizing the inverse ratio:

$$coverag{e}_{x}=\frac{\left|S\right|}{\left|\bigcup_{\forall p\in x}P \cap S\right|}$$

In this case,  $P$  is the content tags of the current selection and  $S$  is the set of content sections that have not been shown so far in the past sessions. The denominator is the number of new content areas that selection  $x$  is covering.

(B) Reward Function

These two objectives are combined with a tuning parameter a to give the final reward signal  ${R}_{x}$ . This is a scalar reward that directs the RL agent:

$${R}_{x}=\alpha \times Leve{l}_{x}+\left(1-\alpha \right)\times coverag{e}_{x}$$

With a change in  $\alpha$ , the system can focus on accurate difficulty that is equal to (exploitation) or extensive content coverage (exploration).

#### Assessing the quality of estimation and updating the parameters with learning automata

Although the MAB framework chooses certain items, a Learning Automaton is used to maximize the feedback loop that is fed into the CNN to make future estimations. This forms a hierarchical learning model in which the LA measures the quality of the state of the “Ability Estimation” state.

(A) Update Laws and Algorithm

The LA is based on a set of actions  $A=\left\{inc, same, dec\right\}$  that are associated with the path of the estimated ability of the test-taker:  *inc*: Which is the increment of the estimated level ( ${L}_{i}>{L}_{i-1}$ ). *dec*: Which is the decrement of the estimated level ( ${L}_{i}<{L}_{i-1}$ ). *same*: Which is stable remaining of the estimated level ( ${L}_{i}={L}_{i-1}$ ).

The LA has a probability vector  $P=\left\{{p}_{1}, {p}_{2}, {p}_{3}\right\}$  which is associated with these actions. In normal RL,  $P$  is used to choose an action by the agent. As we will formulate it, the LA monitors the variation in the CNN output and adjusts  $P$  accordingly to show the confidence in the trend of such estimation. The new probability vector is then inputted as a feature to the CNN in the subsequent round, which in effect provides the network with hindsight of its own performance.

The update laws are linear reward-penalty (Linear Reward-Inaction or Linear Reward-Penalty) laws according to the performance trend of the test-taker (correct response rate):  Reward Scenario: In case the correct response rate is higher during the current session (the items were not too difficult and the ability estimate was probably correct), the action  $j$  is rewarded. The law of probability update of the operation of rewards is as follows

$${p}_{j}^{k+1}= {p}_{j}^{k}+ a * \left[1 - {p}_{j}^{k}\right]$$

 In all the remaining actions  $i$  (not  $j$ ), the probability is decreased:  ${p}_{i}^{k+1}= \left(1 - a\right)* {p}_{i}^{k}$ . In this case,  $a$  is the parameter of reward (which is 0.5), which controls the rate of convergence. Penalty Scenario: In case the correct response rate declines (a discrepancy between the supposed ability and performance), the action  $j$  is penalized:

$${p}_{j}^{k+1}= \left(1 - b\right)* {p}_{j}^{k}$$

 In other actions, there is enhancement of the probability:  ${p}_{i}^{k+1}=\left(\frac{b}{2}\right)+\left(1 - b\right)*{p}_{i}^{k}$ . In this case,  $b=0.5$  is the penalty parameter.

Once the reward/penalty operators have been applied and the probability vector of the learning automaton updated, the values of the vector P will be inputted into the neural network as the second set of features to the input layer. These probability values have the potential to give the neural convolutional network a suitable pattern in which the target variable of the level should be adjusted appropriately.

(B) Convergence Analysis of the RL Framework

Another important factor in applying RL to Deep Learning is convergence. The stability of the probability vector  $P$  and the ability estimate  $L$  are studied in our proposed method to measure convergence.  Exploration vs. Exploitation: To begin with, the probability  $P$  is uniform  $\left(\left\{\frac{1}{3},\frac{1}{3},\frac{1}{3}\right\}\right)$ . Large entropy in  $P$  means that CNN is more dependent on raw response patterns (exploration). Stabilization: As the test is continued, the MAB picks items that are more appropriate to the user (through the use of Eq. 1). As a result, the patterns of the responses become more regular. This consistency causes the same or small-increment actions to cause the Reward update law (Eq. 4) to be triggered more often. Convergence: The  $a * \left[1 - {p}_{j}^{k}\right]$  in Eq. 4 is used to make sure that when  ${p}_{j}$  is close to 1, the step size is smaller and the oscillation is avoided. In experiments, we have found that the system usually stabilizes to a steady probability distribution in 5 to 7 test runs. This convergence shows that the CNN has been able to reduce the error in prediction to a minimum and the MAB has reached the point where it no longer needs to explore the data with high-variance to determine the actual ability level of the examinee.

## Research finding

To conduct the experiments, we evaluated the model’s performance in two phases. In the first phase, the deep neural network’s ability to predict the examinee’s level was assessed. In the second phase, the performance of the test strategy selection system was analyzed in terms of its coverage and alignment with the examinee’s level. The experiments were carried out using MATLAB software version 2020a and the EXAMS dataset. EXAMS is a new benchmark dataset for cross-lingual and multilingual question answering in high school examinations. It includes over 24,000 high-quality exam questions in 16 languages, representing 8 language families and covering 24 school subjects from Natural Sciences and Social Sciences, among others. This dataset offers a fine-grained evaluation framework across multiple languages and subjects, enabling detailed analysis and comparison of various models.

We first created a ground truth in order to verify the correctness of the ability estimation. A cohort of virtual respondents was generated, and each of them was given a known, predetermined true skill level ( ${y}_{i}$ ) drawn from a realistic distribution (standard normal  $N\left(\mathrm{0,1}\right)$ ). The various approaches under comparison were used to choose items from the EXAMS dataset for the simulated CAT sessions. The 3PL model, which was built from the EXAMS dataset, was used to create the responses of the simulated examinees to these items depending on their genuine ability level ( ${y}_{i}$ ) and the item parameters. The estimated capability ( ${\widehat{y}}_{i}$ ) of each approach was subsequently contrasted to the actual true capability ( ${y}_{i}$ ) of the simulated respondents at the conclusion of the test utilizing a variety of metrics, including RMSE and MAE, in order to evaluate how well the skill estimation element of each method performed.

The RMSE is a metric that calculates the average of the squares of the errors between predicted and actual values, providing a single number that summarizes the performance of a model in predicting continuous numeric outcomes. One technique to express the RMSE is as follows:

$$RMSE=\sqrt{\frac{1}{N}{\sum }_{i=1}^{N}{\left({y}_{i}-{\widehat{y}}_{l}\right)}^{2}}$$

where, N is the number of the data samples.  ${y}_{i}$  is the label vector of the i-th sample and  ${\widehat{\mathrm{y}}}_{\mathrm{l}}$  is the corresponding predictions of the sample using the proposed method.

The MAE is a statistical metric that is used to determine the accuracy of forecasting models and compute the error rate in forecasts. The MAE metric is defined as:

$$MAE=\frac{1}{N}\sum \left|{y}_{i}-{\widehat{y}}_{l}\right|$$

where, N is the number of data samples,  ${Y}_{i}$  is the actual value of the i-th sample, and  ${\widehat{y}}_{l}$  is the corresponding predicted value for the i-th sample using the proposed method.

The Concordance Correlation Coefficient CCC is the measure for assessing concordance between predicted and actual values, confirming whether the model is consistent in its predictions in direction and scale. The CCC is defined as:

$$CCC=\frac{2{\sum }_{i=1}^{d-1}\sum_{j=i+1}^{d}{\sigma }_{ij}}{\left(d-1\right){\sum }_{i=1}^{d}{\sigma }_{i}^{2}+{\sum }_{i=1}^{d-1}{\sum }_{j=i+1}^{d}({\mu }_{i-}{\mu }_{j}{)}^{2}}$$

where,  ${\sigma }_{i}^{2}$  and  ${\mu }_{i}$  represent the variance and mean of the measurements made by observer *i* and  ${\sigma }_{ij}$  represents the covariance between the measurements from observers *i* and *j*.

### The performance of the deep neural network in predicting the examinee’s level

In this study, the proposed method has been investigated in two modes: “Proposed” mode, which is representative of our proposed model, and Proposed (Without LA) mode, which represents the condition wherein the reinforcement learning model is not used to supply part of the inputs to the deep neural network. In this case, the inputs to the deep neural network are determined solely based on response patterns. Besides, the proposed model has been compared to the NCAT, BOBCAT, and MAAT models. In this phase, the performance of the model was tested in terms of the prediction of test-taker proficiency, focusing on the deep neural network structure that we will describe in further detail.

Figure 3 shows the RMSE metric and RMSE box plot. In Fig. 3a, the RMSE values for different models are compared across CV Folds. The proposed model generally shows the lowest RMSE among other models, reflecting its better performance in predicting the proficiency level of test-takers. The proposed model (Without LA) shows that removing the learning automaton leads to an increase in RMSE, so its presence in the proposed model is essential. Other models including NCAT, BOBCAT, and MAAT provide a performance that is much unstable and clearly weaker than the one at hand.

**Fig. 3** Evaluation of RMSE metric in (**a**) 10-folds and (**b**) boxplot. *(image not included; see the original paper)*

This chart confirms that the proposed model has better prediction capability with a great difference in its prediction accuracy compared to others. The box plot visually displays the distribution of RMSE errors for various models and includes key statistical features. The boxes represent the range between the first quartile (Q1) and the third quartile (Q3). This section encompasses 50% of the data and indicates the interquartile dispersion of each model. The median, which is the horizontal line inside the box, is the middle value of the data, where half of the values lie below and half above. Figure 3b shows that the proposed model and the Proposed (Without LA) model have the least spread, indicating greater stability and accuracy compared to other models. The NCAT and BOBCAT methods have higher median values with higher dispersion in values, reflecting instability and lower accuracy. The MAAT model is the worst and gives the largest range of RMSE, reflecting wild variations in the model output. The proposed model, utilizing 1D-CNN and a suitable MAB algorithm along with reinforcement learning, demonstrates substantial advantages. The results obtained from these two figures, along with the strengths of the model, indicate the high efficacy and accuracy of the proposed method in predicting and selecting test items.

Figure 4 shows the MAE metric and MAE box plot. As depicted in Fig. 4a, MAE reflects that the proposed model has higher accuracy regarding estimating proficiency levels compared to the test-takers. Not only is the error rate lower, but also the range of error variability is more limited than for the other methods. This clearly presents the high reliability of the proposed method against the other comparative methods. Figure 4b also depicts the MAE results in the form of a box plot, showing the distribution of errors visually. From the box plots, it is quite evident that the proposed model, in comparison with other methods, has not only a lower median but also less variability in its error values. These features reflect the excellence of the proposed model’s performance and thereby provide strong evidence for choosing this method for estimating test-takers’ proficiency levels. Overall, Fig. 4a,b present results confirming the better performance of the proposed model over comparative methods and its capability to obtain higher accuracy in predictions.

**Fig. 4** Evaluation of MAE metric in (**a**) 10-folds and (**b**) boxplot. *(image not included; see the original paper)*

Figure 5 shows the regression curve. The figure of the regression curve has been well assessed for accuracy and alignment in the proposed model, indicating that the latter is highly correlated with the actual value. In the Y = T chart, the curve reflects that the proposed method has the least deviation from the line of equality, which indicates a high degree of accuracy in its predictions. Moreover, the R value of the proposed method clearly indicates a stronger relationship between the predicted and actual values compared with other methods. In this way, the results of the analysis underline that the proposed model has considerable superiority in terms of alignment with actual data, and these features are distinctly observable in the regression curve and the correlation values shown in the chart. These aspects form the basis of the validation of the proposed method and emphasize its distinct advantages with respect to the estimation of the proficiency levels of test-takers.

**Fig. 5** Evaluation of the regression curve. *(image not included; see the original paper)*

Figure 6 shows a Taylor diagram that simultaneously investigates the standard deviation, RMSE, and correlation coefficient. From this diagram, one can find that the performance of the proposed model is superior in all three respects to the methods compared. This suggests that, without using a reinforcement learning strategy, the proposed model still holds much higher efficiency than other methods. This improved performance was attributed to the application of a deep learning system in carrying out the task, specifically the 1D-CNN, which has acted more effectively in continuously estimating the proficiency levels of the test-takers and determining the testing strategy based on that. Additionally, it also established the fact that the proposed model has significantly outperformed the state-of-the-art comparative methods based on the MAB framework. These features clearly outline the outstanding advantages of the proposed model in educational processes and assessments.

**Fig. 6** Evaluation of the Taylor diagram. *(image not included; see the original paper)*

### Evaluation of the test strategy selection system performance

In this stage, we verify the suggested adaptive item selection strategy’s effectiveness and flexibility. Validating the item selecting method entails determining how well the system optimizes its stated objectives over multiple test iterations, in contrast to ability estimation, where validation evaluates estimates against a known true value. The MAB component balances the objectives of “Level Fit” (Eq. 1) and "Test Coverage Rate" (Eq. 2) by choosing items that optimize the reward function specified in Eq. 3. Thus, this stage assesses how well the system accomplishes these two goals in an adaptive manner.

For this purpose, the test process is repeated 20 times and in each of these iterations, the performance of the model in improving the prediction of the ability level of the test takers and the coverage of the test content is evaluated. This analysis helps us to examine the effect of the proposed method in increasing the prediction accuracy (as a consequence of better level fit in item selection) and increasing the coverage of the test content more precisely.

Figure 7 shows that for different test cycles, the methods have generally been able to reduce prediction errors. In this process, the MAE decreases, and the same trend is observed for RMSE, although the repetitive results related to RMSE are not discussed here. These results indicate that as the number of test cycles increases, the methods can achieve better estimates of the test-taker’s proficiency level and minimize errors as much as possible. Importantly, this gradual increase in ability estimation accuracy provides indirect proof that the item selection approach is effectively accomplishing the “Level Fit” goal (Eq. 1). The system collects more insightful responses and lowers estimation error by adaptively choosing items that are better matched to the test-taker’s changing ability estimate. Our proposed model, by utilizing reinforcement learning techniques and employing deep learning strategies, has been able to achieve this error reduction more effectively, with its advantages clearly evident in the improvement of prediction accuracy.

**Fig. 7** Evaluation of MAE metric in different test cycles. *(image not included; see the original paper)*

In order to maximize the evaluation of previously untested content portions, Fig. 8 displays the coverage rate. This directly addresses the "Test Coverage Rate" objective (Eq. 2) that is incorporated into the MAB reward function (Eq. 3). The figure shows that the suggested approach successfully raises the coverage rate across the test cycles, suggesting that the adaptive selection strategy thoroughly examines the item bank to guarantee thorough evaluation.

**Fig. 8** Evaluation of MAE metric in different coverage rate. *(image not included; see the original paper)*

Figure 9 presents the Pareto chart, which is the normalization of the two objectives pursued in the optimization problem. In this chart, the horizontal axis shows the level of difference, while the vertical one indicates the coverage rate of the content. Our proposed model has balanced these two parameters, namely, the level difference and content coverage, in various iterations. It has been effective in terms of both content coverage and the reduction of the level difference between test items and the proficiency level of test-takers. Overall, these results suggest that our proposed model has served more successfully in determining test strategies and estimating test-taker proficiency compared to the comparative methods.

**Fig. 9** Evaluation of the Pareto chart in normalized coverage and normalized level difference. *(image not included; see the original paper)*

Table 2 illustrates the performance of different methods with regard to various evaluation metrics. In this table, additional metrics such as Mean Absolute Percentage Error (MAPE), Pearson’s linear correlation coefficient (PLCC), Spearman Rank Correlation Coefficient (SROCC), and R-squared  ${(R}^{2})$  have been studied. The MAPE measures the mean absolute percentage error of actual values versus predicted values of a given set. The MAPE equation is:

$$MAPE=\frac{1}{N}{\sum }_{i=1}^{N}\frac{\left|{y}_{i}-{\widehat{y}}_{i}\right|}{{y}_{i}}$$

**Table 2** Summary of the acquired results.

| Methods | RMSE | MAE | MAPE | R<sup>2</sup> | PLCC | SROCC | CCC |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Proposed | 1.5379 | 1.2139 | 31.8412 | 0.6795 | 0.8243 | 0.8243 | 0.8229 |
| Without LA | 1.9820 | 1.6165 | 42.1003 | 0.5221 | 0.7226 | 0.7098 | 0.7188 |
| NCAT | 2.3290 | 1.9028 | 50.1402 | 0.4172 | 0.6459 | 0.6376 | 0.6384 |
| BOBCAT | 2.3672 | 1.9075 | 50.9086 | 0.4325 | 0.6577 | 0.6588 | 0.6439 |
| MAAT | 2.5553 | 2.0661 | 54.3691 | 0.3689 | 0.6074 | 0.6080 | 0.5941 |

where N refers to the count of predictions, with  ${y}_{i}$  symbolizing the actual outcome, and  ${\widehat{y}}_{i}$  representing the estimated value. PLCC measures linear correlation between forecasted and observed values and is between − 1 and 1. It equals 1 if there is a perfect positive relationship, − 1 if there is a perfect negative relationship, and 0 if there is no relationship. PLCC is represented as:

$$PLCC=\frac{\sum_{i=1}^{N}\left({S}_{i}-\overline{S }\right)\left({P}_{i}-\overline{P }\right)}{\sqrt{{\sum }_{i=1}^{N}{\left({S}_{i}-\overline{S }\right)}^{2}{\left({P}_{i}-\overline{P }\right)}^{2}}}$$

SROCC is a measure of relative sensitivity of the model to the difference between forecasted and true values and thus is suited to non-normal distributed data or outliers. SROCC is described as:

$$SROCC=1-\frac{6\sum_{i=1}^{N}({{R}_{s}}_{i}-{{R}_{P}}_{i}{)}^{2}}{N \left({N}^{2}-1\right)}$$

R-squared is a statistic that measures the proportion of variation in actual values explained by the model. Its value is between 0 and 1.

$${R}^{2}=\frac{SSR}{SST}$$



$$SSR={\sum }_{i}({\widehat{y}}_{i}-\overline{y }{)}^{2}$$



$$SST={\sum }_{i}({y}_{i}-\overline{y }{)}^{2}$$

where SSR represents the sum of squared regression, reflecting the amount of variation that the model explains, while SST indicates the overall variation found in the dataset. The total sum of squares encompasses  ${y}_{i}$ , which is the actual y value for observation i,  $\overline{y }$ , the average of the y values, and  $\widehat{y}$ , which is the forecasted y value for that observation.

The proposed method that combines 1D-CNN ability estimation with MAB item selection and reinforcement learning parameter updates shows consistent superiority in all evaluation metrics according to Table 2. The proposed method delivers the minimum error scores through an RMSE of 1.5379 and MAE of 1.2139 and MAPE of 31.8412. The proposed method achieves maximum performance metrics with an R<sup>2</sup> of 0.6795 and PLCC of 0.8243 and SROCC of 0.8243 and CCC of 0.8229.

The results from the 'Proposed (Without LA)' variant provide significant understanding about system performance. The model demonstrates superior performance compared to baseline methods yet produces results that are less precise than the complete proposed model according to all evaluation metrics (RMSE increases from 1.5379 to 1.9820 and R<sup>2</sup> decreases from 0.6795 to 0.5221). The addition of the Learning Automaton component enables substantial performance enhancement because it enables the model to use reinforcement learning principles to improve ability estimation and test strategy selection thus achieving better accuracy levels.

The baseline methods demonstrate inferior performance through elevated error rates and reduced correlation coefficients when compared to our proposed approach in both its versions. The MAAT approach demonstrates the highest RMSE value of 2.5553 together with the lowest R<sup>2</sup> value of 0.3689 which indicates unreliable predictions and poor data fit.

To offer a more thorough validation of the system applicability in real-world CAT situations, we also examined the Item Exposure Rate (IER) and Test Efficiency. The Item Exposure Rate is a very important test security measure; it is the number of times that a particular item is chosen out of the bank. An exposure rate that is high will result in a higher risk of item compromise (test-takers sharing answers) whereas a balanced exposure rate indicates that the system is making good use of the whole question bank. We estimated the Maximum Exposure Rate ( ${r}_{max}$ ) which is a percentage of test-takers that viewed the most common item. Test Efficiency is measured on the basis of the Average Test Length (ATL) to reach convergence. Convergence is determined as the stage at which the standard error of the ability estimate is less than a set threshold of 0.3 or when the ability estimate has reached a stabilization (change less than 0.01) over three consecutive items.

The comparison of these metrics is provided in Table 3. The suggested approach has the lowest Maximum Exposure Rate (0.18) which is much lower than the greedy methods such as NCAT (0.29) and BOBCAT (0.27). This is directly explained by the exploration element of the MAB framework and the coverage goal in the reward function (Eq. 2), which actively encourages the choice of less-visited content. Moreover, the suggested approach has better Test Efficiency, as it only needs an average of 14.2 items to reach a reliable estimate. This is a 25 percent decrease over the baseline methods, which means that the deep learning-based ability estimation enables the system to narrow down on the actual level of the test-taker with fewer questions.

**Table 3** Comparison of CAT-specific metrics: item exposure and test efficiency.

| Method | Maximum Exposure Rate ( ${{\boldsymbol{r}}}_{{\boldsymbol{m}}{\boldsymbol{a}}{\boldsymbol{x}}}$ ) | Average Test Length (Items) | Test Overlap Rate |
| --- | --- | --- | --- |
| Proposed | 0.18 | 14.2 | 0.12 |
| Proposed (Without LA) | 0.21 | 16.5 | 0.15 |
| NCAT | 0.29 | 19.8 | 0.22 |
| BOBCAT | 0.27 | 19.1 | 0.20 |
| MAAT | 0.24 | 21.4 | 0.19 |

The numerical results of Tables 2 and 3 are effective to illustrate the fact that our proposed framework achieves high performance rates. The 1D-CNN with MAB strategy and Learning Automaton yield significant performance improvements in ability estimation accuracy and reliability in Computerized Adaptive Testing systems over other methods and variant models.

### Robustness and statistical significance analysis

In order to be sure that the performance changes mentioned in Section “The performance of the deep neural network in predicting the examinee’s level” are statistically significant and not the outcome of the random variation in the simulation, we performed a strict statistical analysis. In particular, we conducted paired t-tests to compare the distributions of RMSE and MAE of the proposed method with the comparative baselines (NCAT, BOBCAT, and MAAT) in the 10 cross-validation folds.

The null hypothesis ( ${H}_{0}$ ) was that the means of the errors of the proposed method and the baseline methods are not significantly different. Table 4 indicates that the p-values of all pairwise comparisons are significantly less than the level of significance of  $\alpha = 0.05$  ( $p < 0.001$ ). This gives us the opportunity to reject the null hypothesis and accept that the proposed framework offers a statistically significant gain in the accuracy of prediction.

**Table 4** Statistical significance testing and 95% confidence intervals.

| Comparison Pair | Metric | t-statistic | *p*-value | 95% CI (mean difference) |
| --- | --- | --- | --- | --- |
| Proposed vs. NCAT | MAE | − 5.83 | $2.53\times {10}^{-8}$ | [− 0.922, − 0.456] |
|  | RMSE | − 5.96 | $1.31\times {10}^{-8}$ | [− 4.076, − 2.049] |
| Proposed vs. BOBCAT | MAE | − 5.72 | $4.46\times {10}^{-8}$ | [− 0.933, − 0.454] |
|  | RMSE | − 6.11 | $5.98\times {10}^{-9}$ | [− 4.304, − 2.203] |
| Proposed vs. MAAT | MAE | − 6.89 | $9.3\times {10}^{-11}$ | [− 1.096, − 0.608] |
|  | RMSE | − 6.95 | $6.73\times {10}^{-11}$ | [− 5.444, − 3.035] |

Moreover, we also computed the 95% Confidence Intervals (CI) of the main error measures. The confidence intervals give a range of values within which the actual mean error is likely to lie. The fact that the CI of the proposed method has a small overlapping the baselines also supports the strength of the findings. As an example, the upper confidence interval of RMSE of the proposed method is near to the lower confidence interval of the best-performing baseline, which suggests a clear division of classes of performance (Table 5).

**Table 5** 95% Confidence intervals for error metrics (RMSE & MAE).

| Method | RMSE Mean | 95% CI (RMSE) | MAE Mean | 95% CI (MAE) |
| --- | --- | --- | --- | --- |
| Proposed | 1.54 | [0.906, 1.998] | 1.21 | [0.732, 1.696] |
| Proposed (Without LA) | 1.98 | [1.310, 2.512] | 1.62 | [1.027, 2.206] |
| NCAT | 2.33 | [1.522, 2.937] | 1.90 | [1.225, 2.581] |
| BOBCAT | 2.37 | [1.492, 3.016] | 1.91 | [1.198, 2.617] |
| MAAT | 2.56 | [1.607, 3.273] | 2.07 | [1.297, 2.835] |

## Conclusion

This research has been successful in showing the effectiveness of the proposed method for opening up new frontiers in computer-based adaptive testing, thus overcoming the shortcomings of the traditional methods in the area of test preparation using deep learning and reinforcement learning techniques. The approach has combined the effective modeling of the test taker response pattern with mathematical techniques to obtain better performance in the estimation of test taker ability and test design in accordance with their capabilities. Our method is implemented in three main stages: First, using a one-dimensional deep neural network, the ability level of test takers is estimated periodically. Then, a model based on the bandit problem is used to select a test strategy that takes into account the goals of content coverage and matching the ability level of test takers. Finally, the process of updating parameters and determining the test strategy is carried out through a reinforcement learning model. The experimental results showed that the proposed method performed better than the comparative methods and achieved RMSE and MAE values ​​of 1.53 and 1.21, which are significant compared to other methods. These results confirm the effectiveness and superiority of our approach in more accurate estimation of abilities and designing adaptive tests and show that our system can be well adapted to the individual capabilities of test takers. Finally, this research is recognized as an important step in improving intelligent and adaptive testing systems and, by providing an innovative approach, has significant potential for improving the processes of assessing test taker abilities. This research can pave the way for future studies in this area, and we will continue to express limitations and suggestions for future work. i. The first limitation is the data dependency of the model. The optimal performance of the model depends significantly on the volume, number, and quality of the training data for the CNN model. This limitation requires that we use a rich dataset to cover different conditions and scenarios. In future work, we can improve this data dependency through techniques such as data augmentation and using more diverse data.ii. The second limitation is the computational cost. This cost comes from deep learning techniques. Although the deep learning model we use is a lightweight model with a one-dimensional structure, it still has a higher computational complexity than other computational models used in traditional test design techniques. Therefore, in future work, we should try to reduce this computational complexity as much as possible.iii. The third limitation is related to the generalizability of the model. In this research, the performance of the model is investigated on only one dataset, which may raise concerns about its generalizability. In other words, we cannot guarantee that the model will perform similarly across different test domains and populations. In the future, we can address this limitation by using a more diverse dataset.

## References

1. Minn, S., Yu, Y., Desmarais, M. C., Zhu, F., & Vie, J. J. Deep knowledge tracing and dynamic student classification for knowledge tracing. In 2018 IEEE International Conference on Data Mining (ICDM), 1182–1187 (IEEE, 2018).
2. Hang, M., Pytlarz, I., & Neville, J. Exploring student check-in behavior for improved point-of-interest prediction. In Proceedings of the 24th ACM SIGKDD International Conference on Knowledge Discovery & Data Mining, 321–330 (2018).
3. Magis, D. Computerized adaptive and multistage testing with R: Using packages catR and mstR. (2017).
4. Wainer H, Dorans NJ, Flaugher R, Green BF, Mislevy RJ (2000). . *Computerized Adaptive Testing: A Primer*.
5. Rudner LM (2009). Implementing the graduate management admission test computerized adaptive test. *Elements of Adaptive Testing*, 151–165.
6. Mills CN, Steffen M (2000). The GRE computer adaptive test: Operational issues. *Computerized Adaptive Testing: Theory and Practice*, 75–99.
7. Van der Linden WJ, Glas CA (2010). . *Elements of Adaptive Testing*, 978.
8. Sharpnack, J., Hao, K., Mulcaire, P., Bicknell, K., LaFlair, G., Yancey, K., & von Davier, A. A. BanditCAT and AutoIRT: Machine Learning Approaches to Computerized Adaptive Testing and Item Calibration (2024). arXiv preprint arXiv:2410.21033.
9. Zhuang, Y., Liu, Q., Huang, Z., Li, Z., Shen, S., & Ma, H. Fully adaptive framework: Neural computerized adaptive testing for online education. In Proceedings of the AAAI Conference on Artificial Intelligence (Vol. 36, No. 4, 4734–4742) (2022).
10. Yang AC, Flanagan B, Ogata H (2022). Adaptive formative assessment system based on computerized adaptive testing and the learning memory cycle for personalized learning. *Comput. Educ. Artif. Intell.*, 3, 100104. https://doi.org/10.1016/j.caeai.2022.100104
11. Liu X, Lu H, Zhou Z, Chao M, Liu T (2022). Development of a computerized adaptive test for problematic mobile phone use. *Front. Psychol.*, 13, 892387. https://doi.org/10.3389/fpsyg.2022.892387
12. Rice N, Pêgo JM, Collares CF, Kisielewska J, Gale T (2022). The development and implementation of a computer adaptive progress test across European countries. *Comput. Educ. Artif. Intell.*, 3, 100083. https://doi.org/10.1016/j.caeai.2022.100083
13. Zhuang, Y., Liu, Q., Huang, Z., Li, Z., Jin, B., Bi, H. et al. A robust computerized adaptive testing approach in educational question retrieval. In Proceedings of the 45th International ACM SIGIR Conference on Research and Development in Information Retrieval, 416–426 (2022).
14. Ghosh, A., & Lan, A. Bobcat: Bilevel optimization-based computerized adaptive testing (2021). arXiv preprint arXiv:2108.07386.
15. Bi, H., Ma, H., Huang, Z., Yin, Y., Liu, Q., Chen, E. et al. Quality meets diversity: A model-agnostic framework for computerized adaptive testing. In 2020 IEEE International Conference on Data Mining (ICDM), 42–51 (IEEE 2020).
16. Yu, J., Zhenyu, M., Lei, J., Yin, L. A., Xia, W., Yu, Y., & Long, T. SACAT: Student-adaptive computerized adaptive testing. In Proceedings of the Fifth International Conference on Distributed Artificial Intelligence, pp. 1–7 (2023).
17. Feng, W., Ghosh, A., Sireci, S., & Lan, A. S. Balancing test accuracy and security in computerized adaptive testing. In International Conference on Artificial Intelligence in Education, 708–713 (Springer Nature Switzerland, 2023).
18. Zhuang, Y., Liu, Q., Zhao, G., Huang, Z., Huang, W., Pardos, Z. et al. A bounded ability estimation for computerized adaptive testing. Advances in Neural Information Processing Systems, 36 (2024).
19. Liu, Q., Zhuang, Y., Bi, H., Huang, Z., Huang, W., Li, J. et al. Survey of Computerized Adaptive Testing: A Machine Learning Perspective (2024). arXiv preprint arXiv:2404.00712. 10.1109/TPAMI.2026.3672850 41805521
20. Ma H, Zeng Y, Yang S, Qin C, Zhang X, Zhang L (2023). A novel computerized adaptive testing framework with decoupled learning selector. *Complex Intell. Syst.*, 9, 5555–5566. https://doi.org/10.1007/s40747-023-01019-1
21. Kwon, S., Kim, S., Lee, S., Kim, J. Y., An, S., & Kim, K. Addressing selection bias in computerized adaptive testing: A user-wise aggregate influence function approach. In Proceedings of the 32nd ACM International Conference on Information and Knowledge Management, 4674–4680 (2023).
22. Zakwandi R, Istiyono E, Dwandaru WSB (2024). A two-tier computerized adaptive test to measure student computational thinking skills. *Educ. Inf. Technol.*, 29, 8579–8608. https://doi.org/10.1007/s10639-023-12093-w
23. Torkestani JA, Meybodi MR (2011). Learning automata-based algorithms for solving stochastic minimum spanning tree problem. *Appl. Soft Comput.*, 11, 4064–4077. https://doi.org/10.1016/j.asoc.2011.02.017

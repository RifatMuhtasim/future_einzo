---
title: "Knowledge Tracing Machines: Factorization Machines for Knowledge Tracing"
authors: ["Jill-Jênn Vie", "Hisashi Kashima"]
year: 2018
venue: "arXiv preprint (check for a later peer-reviewed version)"
doi: ""
url: "https://arxiv.org/abs/1811.03388"
licence: "CC BY 4.0"
content: full-text
scope: international
theme: 13-knowledge-tracing-adaptive-models
source: "arXiv (HTML version)"
retrieved: 2026-12-31
---

# Knowledge Tracing Machines: Factorization Machines for Knowledge Tracing

**Authors:** Jill-Jênn Vie, Hisashi Kashima  
**Year:** 2018  
**Published in:** arXiv preprint (check for a later peer-reviewed version)  
**Link:** <https://arxiv.org/abs/1811.03388>  
**Licence:** CC BY 4.0  
**Content:** Full text. Converted to markdown with images left out.

---

## Abstract

Knowledge tracing is a sequence prediction problem where the goal is to predict the outcomes of students over questions as they are interacting with a learning platform. By tracking the evolution of the knowledge of some student, one can optimize instruction. Existing methods are either based on temporal latent variable models, or factor analysis with temporal features. We here show that factorization machines (FMs), a model for regression or classification, encompasses several existing models in the educational literature as special cases, notably additive factor model, performance factor model, and multidimensional item response theory. We show, using several real datasets of tens of thousands of users and items, that FMs can estimate student knowledge accurately and fast even when student data is sparsely observed, and handle side information such as multiple knowledge components and number of attempts at item or skill level. Our approach allows to fit student models of higher dimension than existing models, and provides a testbed to try new combinations of features in order to improve existing models.

Modeling student learning is key to be able to detect students that need further attention, or recommend automatically relevant learning resources. Initially, models were developed for students sitting for standardized tests, where students could read every problem statement, and missing answers could be treated as incorrect. However, in online platforms such as MOOCs, students attempt some exercises, but do not even look at other ones. Also, they may learn between different attempts. How to measure knowledge when students have attempted different questions?

We want to predict the performance of a set $I$ of students, say users, over a set $J$ of questions, say items (we will interchangeably refer to questions as items, problems, or tasks). Each student can attempt a question multiple times, and may learn between successive attempts. We assume we observe ordered triplets $(i,j,o)\in I\times J\times\{0,1\}$ which encode the fact that student $i$ attempted question $j$ and got it either correct ( $o=1$) or incorrect ( $o=0$). Triplets are sorted chronologically. Then, given a new pair $(i^{\prime},j^{\prime})$, we need to predict whether student $i^{\prime}$ will get question $j^{\prime}$ correct or incorrect. We can also assume extra knowledge about users, or items.

So far, various models have been designed for student modeling, either based on prediction of sequences [Piech et al.], or factor analysis [Thai-Nghe et al., Lavoué et al.]. Most of existing techniques model students or questions with unidimensional parameters. In this paper, we generalize these models to higher dimensions and manage to train efficiently student models of dimension up to 20. Our family of models is particularly convenient when observations from students are sparse, e.g. when some students attempted few questions, or some questions were answered by few students, which is most of the data usually encountered in online platforms such as MOOCs.

When fitting student models, it is better to rely on all the information available at hand. In order to get information about questions, one can identify the knowledge components (KCs) involved in each question. This side information is usually encoded under the form of a *q-matrix*, that maps items to knowledge components: $q_{jk}$ is 1 if item $j$ involves KC $k$, 0 otherwise. In this paper, we will also note $KC(j)$ the sets of skills involved by question $j$, i.e. $KC(j)=\{k|q_{jk}=1\}$.

In order to model different attempts, one can keep track of how many times a student has attempted a question, or how many times a student has had the opportunity to acquire a skill, while interacting with the learning material.

Our experiments show, in particular, that:

- It is better to estimate a bias for each item (not only skill), which popular educational data mining (EDM) models do not.
- Most existing models in EDM cannot handle side information such as multiple skills for one item, but the proposed approach does.
- Side information improves performance more than increasing the latent dimension.

To the best of our knowledge, this is the most generic framework that incorporates side information into a student model. For the sake of reproducibility, our implementation is available on GitHub. The interested reader can check our code and reuse it in order to try new combinations and devise new models.

In Section 2, we show related work. In Section 3, we present a family of models, knowledge tracing machines, and recover famous models of the EDM literature as special cases. Then, in Section 4 we conduct experiments and show our results in Section 5. We conclude with further work in Section 6.

## Related Work

In this section, we review several approaches proposed to model student learning.

### Knowledge Tracing

Knowledge Tracing aims at predicting the sequence of outcomes of a student over questions. It usually relies on modeling the state of the learner throughout the process. After several attempts, students may eventually evolve to a state of mastery.

The most popular model is Bayesian knowledge tracing (BKT), which is a hidden Markov model [Corbett and Anderson]. However, BKT cannot model the fact that a question might require several KCs. New models have been proposed that do handle multiple subskills, such as feature-aware student tracing (FAST) [González-Brenes, Huang, and Brusilovsky].

As deep learning models have proven successful at predicting sequences, they have been applied to student modeling: deep knowledge tracing (DKT) is a long short-term memory (LSTM) [Piech et al.]. Several researchers have reproduced the experiment on several variations of the Assistments dataset [Xiong et al., Wilson et al., Wilson et al.], and shown that some factor analysis models could match the performance of DKT, as we will see now.

### Factor Analysis

Factor analysis tend to learn common factors in data in order to generalize observations. They have been successfully applied to matrix completion, where we assume that data is recorded for (user, item) pairs, but many entries are missing. The main difference with sequence prediction for our purposes is that the order in which the data is observed does not matter. If one wants to encode temporality though, it is possible to complement the data with temporal features such as simple counters, as we will see later. In all that follows, $\logit$ will denote the logit function: $\logit p=\log\frac{p}{1-p}$.

#### Item Response Theory

The most simple model for factor analysis does not assume knowledge between several attempts, it is the 1-parameter logistic item response theory model, also known as Rasch model:

$$\logit p_{ij}=\theta_{i}-d_{j}$$

where $\theta_{i}$ measures the ability of student $i$ (the student bias) and $d_{j}$ measures the difficulty of question $j$ (the question bias). We will refer to the Rasch model as IRT in the rest of the paper. More recently, Wilson have shown that IRT could outperform DKT [Wilson et al.], even without temporal features [González-Brenes, Huang, and Brusilovsky]. It may be because DKT have many parameters to estimate, so they are prone to overfitting, and they are hard to train on long sequences.

The IRT model has been extended to multidimensional abilities:

$$\logit p_{ij}=\langle\bm{\theta_{i}},\bm{d_{j}}\rangle+\delta_{j}$$

where $\delta_{j}$ is the easiness of item $j$ (item bias). Multidimensional Item Response Theory (MIRT) has a reputation to be hard to train [Desmarais and Baker] thus is not frequently encountered in the EDM literature, and still, the dimensionality used in psychometrics papers is up to 4, but we show in this paper how to train those models effectively, up to 20 dimensions.

#### AFM and PFA

Additive factor model (AFM) [Cen, Koedinger, and Junker] takes into account the number of attempts a learner has made to an item:

$$\logit p_{ij}=\sum_{k\in KC(j)}\beta_{k}+\gamma_{k}N_{ik}$$

where $\beta_{k}$ is the bias for the skill $k$, and $\gamma_{k}$ the bias for each opportunity of learning the skill $k$. $N_{ik}$ is the number of attempts of student $i$ over a question that requires the skill $k$.

Performance factor analysis (PFA) [Pavlik, Cen, and Koedinger] counts separately positive and negative attempts:

$$\logit p_{ij}=\sum_{k\in KC(j)}\beta_{k}+\gamma_{k}W_{ik}+\delta_{k}F_{ik}$$

where $\beta_{k}$ is the bias for the skill $k$, $\gamma_{k}$ ( $\delta_{k}$) the bias for each opportunity of learning the skill $k$ after a successful (unsuccessful) attempt, $W_{ik}$ ( $F_{ik}$) is the number of successes (failures) of student $i$ over a question that requires the skill $k$. In other words, AFM can be seen as a particular case of PFA where $\gamma_{k}=\delta_{k}$ for every skill $k$. Please note that AFM and PFA do not consider item difficulty, presumably to avoid the item cold-start problem. According to [González-Brenes, Huang, and Brusilovsky], PFA and FAST have comparable performance. By reproducing experiments, [Xiong et al.] have managed to match the performance of DKT with PFA.

### Factorization machines

Numerous works have coined the similarity between student modeling and collaborative filtering (CF) in recommender systems [Bergner et al., Thai-Nghe et al.]. For CF, factorization machines were designed to provide a way to encode side information about items or users into the model.

[Thai-Nghe et al.] and [Sweeney et al.] have used factorization machines in their regression form for student modeling (where the root mean squared error is used as metric) but to the best of our knowledge, it has not been used in its classification form for student modeling. This is what we present in this paper, in the next section.

## Knowledge tracing machines

Table 1: An example of encoding for training a Knowledge Tracing Machine.

| Users |  |  | Items |  |  |  | Skills |  |  |  | Wins |  |  |  | Fails |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 2 |  | Q<sub>1</sub> | Q<sub>2</sub> | Q<sub>3</sub> |  | KC<sub>1</sub> | KC<sub>2</sub> | KC<sub>3</sub> |  | KC<sub>1</sub> | KC<sub>2</sub> | KC<sub>3</sub> |  | KC<sub>1</sub> | KC<sub>2</sub> | KC<sub>3</sub> |
| 0 | 1 |  | 0 | 1 | 0 |  | 1 | 1 | 0 |  | 0 | 0 | 0 |  | 0 | 0 | 0 |
| 0 | 1 |  | 0 | 1 | 0 |  | 1 | 1 | 0 |  | 1 | 1 | 0 |  | 0 | 0 | 0 |
| 0 | 1 |  | 0 | 1 | 0 |  | 1 | 1 | 0 |  | 1 | 1 | 0 |  | 1 | 1 | 0 |
| 0 | 1 |  | 0 | 0 | 1 |  | 0 | 1 | 1 |  | 0 | 2 | 0 |  | 0 | 1 | 0 |
| 0 | 1 |  | 0 | 0 | 1 |  | 0 | 1 | 1 |  | 0 | 2 | 0 |  | 0 | 2 | 1 |
| 1 | 0 |  | 0 | 1 | 0 |  | 1 | 1 | 0 |  | 0 | 0 | 0 |  | 0 | 0 | 0 |
| 1 | 0 |  | 1 | 0 | 0 |  | 0 | 0 | 0 |  | 0 | 0 | 0 |  | 0 | 0 | 0 |

| Outcome |
| --- |
| 1 |
| 0 |
| 1 |
| 0 |
| 1 |
| 1 |
| 0 |

We now introduce the family of models described in this paper, Knowledge Tracing Machines (KTM).

Let $N$ be the number of features. Features can refer either to students, exercises, knowledge components (KCs), opportunities for learning, or extra information about the learning environment. For example, one might want to model the fact that the student attempted an exercise on mobile, or on computer, which might influence their outcome: it may be harder to type a correct answer when using a mobile, so this data should be taken into account in the predictions.

KTMs model the probability of observing binary outcomes of events (right or wrong), based on a sparse set of weights for all features involved in the event. Features involved in an event are encoded by a sparse vector $\bm{x}$ of length $N$ such that $x_{i}>0$ iff feature $1\leq i\leq N$ is involved in the event. For each event involving $\bm{x}$, the probability $p(\bm{x})$ to observe a positive outcome verifies:

$$\psi(p(\bm{x}))=\mu+\underbrace{\sum_{k=1}^{N}w_{k}x_{k}}_{\textnormal{logistic regression}}+\underbrace{\sum_{1\leq k<l\leq N}x_{k}x_{l}\langle\bm{v_{k}},\bm{v_{l}}\rangle}_{\textnormal{pairwise interactions}}$$

Figure 1: Example of activation of a knowledge tracing machine. *(image not included; see the original paper)*

where $\psi$ is a link function such as $\logit$, $\mu$ is a global bias, each feature $i$ is modeled by both a bias $w_{i}\in\mathbf{R}$ and an embedding $\bm{v_{i}}\in\mathbf{R}^{d}$ for some dimension $d$. In what follows, $\bm{w}$ will refer to the vector of biases $(w_{1},\ldots,w_{N})$ and $\bm{V}$ to the matrix of embeddings $\bm{v_{i}}$, $i=1,\ldots,N$. For each event, only the features that have $x_{i}>0$ will contribute to the prediction, see Figure 1.

### Data and encoding of side information

We now describe how to encode the observed data in the learning platform into the sparse vector $\bm{x}$. First, we need to choose which features will be represented in the modeling.

#### Users

Let us assume there are $n$ students. The first $n$ features will be for all $n$ students. As an example, if student $1\leq i\leq n$ is involved in the observation, its $x_{i}$ value will be set to 1, while the ones for the other students will be set to 0. This is called a one-hot vector.

#### Items

Let us assume there are $m$ questions or items. One can allocate $m$ more features for all $m$ questions. If question $1\leq j\leq m$ is involved in the observation, its component in $\bm{x}$ will be set to 1, while the ones for the other questions will be set to 0.

#### Skills

We now assume there are $s$ skills. We can then allocate $s$ extra features for those $s$ skills. The skills involved in an observation of a student over a question $j$ are the ones of $KC(j)$.

#### Attempts

One can allocate $s$ extra features as counters of how many opportunities a student could have learned a skill involved in the test.

#### Wins & Fails

One can also distinguish between successes and failures: allocate $s$ features as opportunities to have learned a skill if the attempt was correct, $s$ more features as opportunities to have learned a skill if the attempt was incorrect.

#### Extra side information

More side information can be concatenated to the existing sparse features, such as the school ID and teacher ID of the student, or also other information such as the type of test: low stake (practice) or high stake (posttest), etc.

#### Full example

See Table 1 for an example of encoding of users + items + skills + wins + fails, for the set of observed, chronologically ordered triplets $(2,2,1)$ (student 2 attempted question 2 and got it correct), $(2,2,0)$, $(2,2,1)$, $(2,3,0)$, $(2,3,1)$, $(1,2,1)$, $(1,1,0)$. Here, we assume that there are $n=2$ students, $m=3$ questions, $m=3$ skills and question 1 does not involve any skill, question 2 involves skills 1 and 2, question 3 involves skills 2 and 3. At the beginning, user 2 had no opportunity to learn any skill, so counters of wins and fails are all 0. After student 2 got question 2 correct, as it involved skills 1 and 2, the counters of wins for these two skills are incremented, and encoded for the next observation. We thus managed to encode the triplets with $N=n+m+3s=14$ features, and at training time, a bias and an embedding will be learned for each one of them.

Table 2: Datasets used for the experiments

| Name | Users | Items | Skills | Skills per item | Entries | Sparsity (user, item) | Attempts per user |
| --- | --- | --- | --- | --- | --- | --- | --- |
| fraction | 536 | 20 | 8 | 2.800 | 10720 | 0.000 | 1.000 |
| timss | 757 | 23 | 13 | 1.652 | 17411 | 0.000 | 1.000 |
| ecpe | 2922 | 28 | 3 | 1.321 | 81816 | 0.000 | 1.000 |
| assistments | 4217 | 26688 | 123 | 0.796 | 346860 | 0.997 | 1.014 |
| berkeley | 1730 | 234 | 29 | 1.000 | 562201 | 0.269 | 1.901 |
| castor | 58939 | 17 | 2 | 1.471 | 1001963 | 0.000 | 1.000 |

### Relation to existing models

When $\psi=\logit$, KTMs include IRT, AFM and PFA. Let us now recover some particular cases, especially when $d=0$, i.e., only biases are learned for features, no embeddings. We will again assume there are $n$ students, $m$ questions and $s$ skills.

We will note $\mathbbm{1}_{i,n}$ a one-hot vector of size $n$, which means all its components are 0 except the $i$ th one, which is 1.

#### Relation to IRT

If $d=0$, the second sum in Equation 1 disappears and all that is left is a weighted sum of biases.

If all features considered are students and questions (encoding users + items), and the encoding of the pair (student $i$, question $j$) is a concatenation of one-hot vectors $\mathbbm{1}_{i,n}$ and $\mathbbm{1}_{j,m}$: $N=n+m$ and $x_{k}=1$ iff $k=i$ or $k=n+j$. The expression in Equation 1 becomes:

$$\log\frac{p(\bm{x})}{1-p(\bm{x})}=\mu+w_{i}+w_{n+j}=\theta_{i}-d_{j}$$

if the first $n$ features (students numbered $i$ where $1\leq i\leq n$) have bias $w_{i}=\theta_{i}-\mu$ and the next $m$ features (questions numbered $n+j$ where $1\leq j\leq m$) have bias $-d_{j}$. Therefore, KTM becomes after reparametrization $\bm{w}=(\theta_{1}-\mu,\ldots,\theta_{n}-\mu,-d_{1},\ldots,-d_{m})$ the 1-PL IRT model, also referred to as Rasch model.

#### Relation to AFM and PFA

Now we will again consider the special case $d=0$ and an encoding of skills, wins and fails at skill level. For this, we will assume we know the q-matrix, that is, the binary mapping between questions and skills $(q_{jk})_{1\leq j\leq m,1\leq k\leq s}$ as described in the introduction.

If $\bm{w}=(\beta_{1},\ldots,\beta_{s},\gamma_{1},\ldots,\gamma_{s},\delta_{1},\ldots,\delta_{s})$ and encoding of “student $i$ attempted question $j$ ” is $\bm{x}=(q_{j1},\ldots,\allowbreak q_{js},W_{i1},\ldots,W_{is},F_{i1},\ldots,F_{is})$, where $W_{ik}$ and $F_{ik}$ are the counters of successful and unsuccessful attempts at skill level, then KTM behaves like the PFA model. Similarly, one can recover the AFM model.

#### Relation to MIRT

If $d>0$, KTM becomes a MIRT model with user bias:

$$\logit p(x)=\mu+\theta_{i}-d_{j}+\langle\bm{\theta_{i}},\bm{d_{j}}\rangle$$

The encoding is the same as for IRT (users + items with one-hot vectors), and the embeddings $\bm{V}=(\bm{\theta_{1}},\ldots,\bm{\theta_{n}},\bm{d_{1}},\ldots,\bm{d_{m}})$.

### Training

Training of KTMs is made by minimizing the negative log-likelihood over the $S$ observations $\bm{X}=(\bm{x}_{i})_{1\leq i\leq S}$ and outcomes $\bm{y}=(y_{i})_{1\leq i\leq S}\in\{0,1\}^{S}$:

$$NLL(p(\bm{X}),\bm{y})=\sum_{i=1}^{S}y_{i}\log p(\bm{x}_{i})+(1-y_{i})\log(1-p(\bm{x}_{i})).$$

Like [Rendle], we assume some priors over the model parameters in order to guide training and avoid overfitting.

Each bias $w_{k}$ follows $w_{k}\sim\mathcal{N}(\mu,1/\lambda)$ and each embedding component $v_{kf},f=1,\ldots,d$ also follows $v_{kf}\sim\mathcal{N}(\mu,1/\lambda)$ where $\mu$ and $\lambda$ are regularization parameters that follow hyperpriors $\mu\sim\mathcal{N}(0,1)$ and $\lambda\sim\Gamma(1,1)$.

Because of those hyperpriors, we do not need to tune regularization parameters by hand [Rendle]. As we use $\psi=\textnormal{probit}$, that is, the inverse of the CDF of the normal distribution, we can fit the model using Gibbs sampling. Details of the computations can be found in [Freudenthaler, Schmidt-Thieme, and Rendle].

The model is learned using the MCMC Gibbs sampler implementation of libFM in C++ [Rendle], using the pywFM Python wrapper.

### Visualizing the embeddings

Another advantage of KTMs is that we can visualize the embeddings that they learn. On Figure 2, we show the 2-dimensional embeddings of users, items, skills learned by a knowledge tracing machine on the Fraction subtraction dataset. The user WALL·E is positively correlated with most of items, but not skills 2 (separate a whole number from a fraction) and 7 (substract numerators), which may explain why WALL·E couldn’t solve item 5 ( $4~3/5-3~4/10$) that requires these two skills. To know more about the items and skills of this dataset, see [DeCarlo].

Figure 2: Example of learned 2-dimensional embeddings for the Fraction dataset. *(image not included; see the original paper)*

## Experiments

We used various datasets of different shapes and sizes in order to push our method to its limits. In Table 2, we report the main characteristics of the datasets: number of users, number of items, number of skills, average number of skills per item, total number of observed entries, sparsity of the (user, item) pairs, average number of attempts per user at item level.

### Temporal Datasets

For the temporal datasets, students could attempt several times a same question, and potentially learn between attempts.

#### Assistments

The 2009–2010 dataset of Assistments described in [Feng, Heffernan, and Koedinger]. 4217 students over 26688 questions, 123 KCs. 347k observations. There are many items but they involve 0 to 4 KCs, and there are only 146 combinations of KCs. For this dataset, we had also access to more side information, referred to as “extra” in the experiments:

- first_action: attempt, or ask for a hint;
- school_id where the problem was assigned;
- teacher_id who assigned the problem;
- tutor_mode: tutor, test mode, pretest, or posttest.

#### Berkeley

1730 students from Berkeley attempting 234 questions from an online CS course, 29 KCs, exactly 1 KC per question, which is actually a category. 650k entries.

### Non-temporal Datasets

For all these datasets, the observations are fully specified: all users attempted all questions. All datasets except Castor6e can be found in the R package CDM [George et al.].

#### Castor

58939 middle-school students over CS-related 17 tasks, 2 KCs, 1.47 KCs per task. 1M entries.

#### ECPE

2922 students over 28 language-related items, 3 KCs, 1.3 KCs per question in average. 81k entries. This dataset can be found in the CDM R package.

#### Fraction

536 middle-school students over 20 fraction subtraction questions, 8 KCs, 2.8 KCs per question in average. 16k entries. A precise description of the items and skills is in [DeCarlo].

#### TIMSS

757 students over 23 math questions from the TIMSS test in 2003, 13 KCs, 1.65 KCs per task. 17k entries.

### Framework

From the triplets (user_id, item_id, outcome), we first compute for the temporal datasets the number of successful and unsuccessful attempts at skill level, according to the q-matrix.

For each dataset, we perform 5-fold cross validation. For each fold, entries are separated into a train and test set, then we train different encodings of KTMs using the train set, notably the ones corresponding to existing models, and predict the outcomes in the test set.

KTMs are trained during 1000 epochs for each non-temporal dataset, 500 epochs for the Assistments dataset and 300 epochs for the Berkeley dataset, because it was enough for convergence. At each epoch, we average the results over all 5 folds, in terms of accuracy (ACC), area under the curve (AUC) and negative log-likelihood (NLL).

As special cases, as shown earlier, we have, for the temporal datasets:

- AFM is actually “skills, attempts $d=0$ ”
- PFA is actually “skills, wins, fails $d=0$ ”

And for every dataset:

- IRT is “users, items $d=0$ ”
- MIRT plus a user bias (coined as MIRTb) is “users, items” with any $d>0$.

## Results and Discussion

Figure 3: Results for the Assistments dataset. *(image not included; see the original paper)*

Table 3: Results for the Assistments dataset.

| model | dim | ACC | AUC | NLL |
| --- | --- | --- | --- | --- |
| items, skills, wins, fails, extra | 20 | **0.774** | **0.819** | 0.465 |
| items, skills, wins, fails, extra | 5 | **0.775** | **0.819** | 0.465 |
| items, skills, wins, fails, extra | 10 | **0.775** | **0.818** | 0.465 |
| items, skills, wins, fails, extra | 0 | **0.774** | 0.815 | **0.463** |
| items, skills, wins, fails | 10 | 0.727 | 0.767 | 0.539 |
| items, skills, wins, fails | 0 | 0.725 | 0.759 | 0.542 |
| items, skills, wins, fails | 5 | 0.714 | 0.75 | 0.56 |
| items, skills, wins, fails | 20 | 0.714 | 0.75 | 0.564 |
| IRT: users, items | 0 | 0.675 | 0.691 | 0.599 |
| MIRTb: users, items | 20 | 0.674 | 0.691 | 0.602 |
| MIRTb: users, items | 10 | 0.673 | 0.687 | 0.604 |
| MIRTb: users, items | 5 | 0.67 | 0.685 | 0.605 |
| PFA: skills, wins, fails | 0 | 0.68 | 0.685 | 0.604 |
| skills, wins, fails | 20 | 0.649 | 0.684 | 0.603 |
| skills, wins, fails | 5 | 0.649 | 0.683 | 0.604 |
| skills, wins, fails | 10 | 0.649 | 0.683 | 0.604 |
| skills, attempts | 20 | 0.623 | 0.62 | 0.631 |
| skills, attempts | 5 | 0.626 | 0.619 | 0.63 |
| skills, attempts | 10 | 0.622 | 0.619 | 0.632 |
| AFM: skills, attempts | 0 | 0.653 | 0.616 | 0.631 |

Table 4: Results for the Berkeley dataset.

| model | dim | ACC | AUC | NLL |
| --- | --- | --- | --- | --- |
| items, skills, wins, fails | 20 | **0.706** | **0.778** | **0.563** |
| items, skills, wins, fails | 10 | **0.706** | **0.778** | **0.563** |
| items, skills, wins, fails | 5 | **0.706** | **0.778** | **0.563** |
| items, skills, wins, fails | 0 | **0.705** | 0.775 | 0.566 |
| IRT: users, items | 0 | 0.688 | 0.753 | 0.586 |
| MIRTb: users, items | 5 | 0.685 | 0.753 | 0.589 |
| MIRTb: users, items | 10 | 0.685 | 0.752 | 0.59 |
| MIRTb: users, items | 20 | 0.683 | 0.752 | 0.591 |
| PFA: skills, wins, fails | 0 | 0.631 | 0.684 | 0.635 |
| skills, wins, fails | 10 | 0.631 | 0.684 | 0.635 |
| skills, wins, fails | 20 | 0.631 | 0.684 | 0.635 |
| skills, wins, fails | 5 | 0.631 | 0.684 | 0.635 |
| skills, attempts | 20 | 0.621 | 0.675 | 0.639 |
| AFM: skills, attempts | 0 | 0.621 | 0.675 | 0.639 |
| skills, attempts | 10 | 0.621 | 0.675 | 0.639 |
| skills, attempts | 5 | 0.621 | 0.675 | 0.639 |

Table 5: Summary of AUC results for all datasets.

|  | AFM | PFA | IRT | MIRTb10 | MIRTb20 | KTM(iswf0) | KTM(iswf20) | KTM(iswfe5) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| assistments | 0.6163 | 0.6849 | 0.6908 | 0.6874 | 0.6907 | 0.7589 | 0.7502 | **0.8186** |
| berkeley | 0.675 | 0.6839 | 0.7532 | 0.7521 | 0.7519 | 0.7753 | **0.7780** | – |
| ecpe | – | – | **0.6811** | 0.6807 | **0.6810** | – | – | – |
| fraction | – | – | 0.6662 | 0.6653 | **0.6672** | – | – | – |
| timss | – | – | **0.6946** | 0.6939 | 0.6932 | – | – | – |
| castor | – | – | **0.7603** | **0.7602** | 0.7599 | – | – | – |

Table 6: Results for the Fraction dataset.

| model | dim | ACC | AUC | NLL |
| --- | --- | --- | --- | --- |
| MIRTb: users, items | 20 | 0.619 | **0.667** | 0.651 |
| items, skills | 5 | 0.621 | **0.667** | **0.650** |
| items, skills | 20 | 0.621 | **0.666** | **0.649** |
| MIRTb: users, items | 5 | 0.621 | **0.666** | **0.650** |
| IRT: users, items | 0 | **0.623** | **0.666** | 0.656 |
| users, items, skills | 0 | **0.623** | **0.666** | 0.656 |
| MIRTb: users, items | 10 | 0.618 | 0.665 | 0.652 |
| users, skills | 5 | 0.62 | 0.664 | **0.649** |

Table 7: Results for the TIMSS dataset.

| model | dim | ACC | AUC | NLL |
| --- | --- | --- | --- | --- |
| items, skills | 0 | 0.637 | **0.695** | **0.629** |
| IRT: users, items | 0 | **0.640** | **0.695** | 0.63 |
| users, items, skills | 0 | **0.639** | **0.694** | 0.63 |
| MIRTb: users, items | 10 | 0.638 | **0.694** | **0.628** |
| MIRTb: users, items | 20 | 0.636 | 0.693 | **0.629** |
| users, skills | 0 | 0.579 | 0.605 | 0.67 |

Results are reported in Tables 3 to 7 and Figure 3. For convenience, we also reported a summary of the main results in Table 5. Each existing model is matched or outperformed by a KTM. For all non-temporal datasets, we did not consider attempt count, as each user only attempted an item once.

### Training time

On the Assistments dataset, for $d=0$, our model KTM(iswfe0) = “items, skills, fails, extra $d=0$ ” is logistic regression, so it was faster to train (4 min 30 seconds on CPU for all 5 folds) than DKT (1 hour on CPU), while achieving higher AUC ( $0.815>0.743$). For models of higher dimensions on this dataset, experiments took 17 min for $d=10$ with the same 31138 features, and 32 min for $d=20$.

### Effect of the side information considered

Given its simplicity, IRT has a remarkable performance on all datasets considered, even on the temporal ones, which may be because the average number of attempts per student is small. When considering all information at hand, the top performing KTM model on the Assistments dataset for $d=0$ achieves higher performance than the known results of vanilla DKT. It makes sense, as we have access to more side information, and logistic regression is less prone to overfitting.

##### Wins and fails

For all temporal datasets, encoding wins and fails (PFA model) instead of only the number of attempts (AFM model) improves the performance a lot (+0.07 AUC for Assistments, +0.01 for Berkeley). This is concordant with existing work [Pavlik, Cen, and Koedinger]. There is an improvement of KTM models that consider number of wins and fails (KTM(iswf0) = “items, skills, wins, fails $d=0$ ”) over IRT (+0.07 in Assistments, +0.02 in Berkeley).

##### Item bias

For all datasets, considering a bias per item improves the predictions, which is what IRT does but PFA does not. KTM(iswf0) = “items, skills, wins, fails $d=0$ ” has +0.07 AUC improvement over KTM(swf0) = PFA in Assistments, +0.09 in Berkeley. It may be because the number of items is huge, and they do not have the same difficulty. So, it is useful to learn this difficulty parameter using the performance of previous students. This extra parameter enables a big improvement on all datasets, except on the Fraction dataset, which may be because the skills for fraction subtraction are easily known and clearly specified, so it is enough to characterize the items uniquely.

##### Skills

For Fraction (8 KCs), Assistments (123 KCs) and TIMSS (13 KCs), the skills are easy to identify, because the items are math problems. For the other datasets, either there are few skills (ECPE: 3 language-learning KCs, Castor: 2 KCs for CS), or there is only one KC mapped to an item (Berkeley: 29 KCs, categories of CS problems). This is why considering a bias per skill barely increases the performance of the predictions.

### Effect of the dimension of features

On the temporal datasets, there is only a slight improvement of models with higher dimensions (less than +0.01 AUC), which seems to indicate that when there are many features considered (number of successful and unsuccessful attempts at item or skill level), a KTM with $d=0$ provides good enough predictions. Still, on a similar task, [Vie] managed to get an improvement of +0.03 AUC for factorization machines for $d=20$ compared to logistic regression ( $d=0$), presumably because the side information was considerable for this task.

## Further work

In this work, we wanted to compare the expressiveness of models typically used for student modeling. Our experiments assess the strong generalization of student models, as students are randomly shuffled into train and test set, and the task of performance prediction is made for totally new students.

### Side information in deep knowledge tracing

The vanilla DKT model cannot handle multiple skills, so instead, practictioners treat combinations of skills as new skills, which prevents the transfer of information between skills. The approach described in this paper can be used to handle multiple skills with DKT. Also, more recent results have successfully built upon the vanilla DKT (AUC 0.91 > 0.743), by incorporating dynamic cluster information [Minn et al.]. We could indeed combine DKT with side information.

### Adaptive testing

IRT and MIRT were initially designed to provide adaptive testing: choose the best next question to present to a learner, given their previous answers. KTMs could also be used to these ends, as they extend the IRT and MIRT models with extra information, under the form of KCs or several attempts.

### Response time, spaced repetition, and other data

Modeling response time could provide better predictions of outcomes, and it has also been used in the encoding of factorization machines in previous works. Also, we could add to the side information another counter representing how many timesteps were elapsed since a certain item was asked for the last time. It would learn how the user reacts to spaced repetition. In some datasets such as Assistments, more data is recorded about students that can be used to improve the predictions. Still, we should be careful about encoding noisy data such as the output of other machine-learning algorithms as side information, because it may degrade performance [Vie].

### Higher order factorization machines

In this paper, we were limited to pairwise interactions. But in his original paper (**?**), **?** mentions higher-order factorization machines, which generalize interactions to $k$ -way terms. It could be an interesting direction for future research.

### Ordinal regression

Instead of binary outcomes, one could consider graded outcomes, with the same KTM model, using thresholds, just like the graded response model in item response theory [Samejima]. We leave it to further work.

## Conclusion

In this paper, we showed how knowledge tracing machines, a family of models that encompasses existing models in the EDM literature as special cases, could be used for the classification problem of knowledge tracing.

We showed, using many datasets of various sizes and characteristics, that it could estimate user and item parameters even when the observations are sparse, and provide better predictions than existing models, including deep neural networks. KTMs are a testbed to try new combinations of data, such as response time, of number of attempts at item level.

One can refine the encoding of features in a KTM according to how the data was collected: Are the observations made at skill level or problem level? Does it make sense to count the number of attempts at item level or at skill level? What are extra sources of information that may raise better understanding of the observations?

Furthermore, as we showed, KTMs are log-bilinear models, so the embeddings they learn are interpretable, and can be used to provide useful feedback to students.

## Acknowledgements

We thank Mohammad Emtiyaz Khan, and the reviewers, for their precious comments. We also thank Armando Fox and Nikunj Jain for providing the Berkeley dataset and Mathias Hiron for providing the Castor dataset. Part of this research was discovered in a plane, so we also thank the flight attendants, that are always working hard to ensure our comfort.

## References

1. Bergner, Y.; Dröschler, S.; Kortemeyer, G.; Rayyan, S.; Seaton, D. T.; and Pritchard, D. E. 2012. Model-based collaborative filtering analysis of student response data: Machine-learning item response theory. In *Proceedings of the 5th International Conference on Educational Data Mining, Chania, Greece, June 19-21, 2012*, 95–102.
2. Cen, H.; Koedinger, K.; and Junker, B. 2006. Learning factors analysis–a general method for cognitive model evaluation and improvement. In *International Conference on Intelligent Tutoring Systems*, 164–175. Springer.
3. Corbett, A. T., and Anderson, J. R. 1994. Knowledge tracing: Modeling the acquisition of procedural knowledge. *User Modeling and User-Adapted Interaction* 4(4):253–278.
4. DeCarlo, L. T. 2010. On the analysis of fraction subtraction data: The dina model, classification, latent class sizes, and the q-matrix. *Applied Psychological Measurement*.
5. Desmarais, M. C., and Baker, R. S. 2012. A review of recent advances in learner and skill modeling in intelligent learning environments. *User Modeling and User-Adapted Interaction* 22(1-2):9–38.
6. Feng, M.; Heffernan, N.; and Koedinger, K. 2009. Addressing the assessment challenge with an online system that tutors as it assesses. *User Modeling and User-Adapted Interaction* 19(3):243–266.
7. Freudenthaler, C.; Schmidt-Thieme, L.; and Rendle, S. 2011. Bayesian factorization machines. Presented at the Workshop on Sparse Representation and Low-rank Approximation, Neural Information Processing Systems (NIPS-WS).
8. George, A. C.; Robitzsch, A.; Kiefer, T.; Groß, J.; and Ünlü, A. 2016. The r package cdm for cognitive diagnosis models. *Journal of Statistical Software* 74(2):1–24.
9. González-Brenes, J.; Huang, Y.; and Brusilovsky, P. 2014. General features in knowledge tracing to model multiple subskills, temporal item response theory, and expert knowledge. In *The 7th International Conference on Educational Data Mining*, 84–91. University of Pittsburgh.
10. Lavoué, É.; Monterrat, B.; Desmarais, M.; and George, S. 2018. Adaptive gamification for learning environments. *IEEE Transactions on Learning Technologies*.
11. Minn, S.; Yu, Y.; Desmarais, M.; Zhu, F.; and Vie, J.-J. 2018. Deep knowledge tracing and dynamic student classification for knowledge tracing. In *Proceedings of the 18th IEEE International Conference on Data Mining*, to appear.
12. Pavlik, P. I.; Cen, H.; and Koedinger, K. R. 2009. Performance factors analysis–a new alternative to knowledge tracing. In *Proceedings of the 2009 conference on Artificial Intelligence in Education: Building Learning Systems that Care: From Knowledge Representation to Affective Modelling*, 531–538. IOS Press.
13. Piech, C.; Bassen, J.; Huang, J.; Ganguli, S.; Sahami, M.; Guibas, L. J.; and Sohl-Dickstein, J. 2015. Deep knowledge tracing. In *Advances in Neural Information Processing Systems (NIPS)*, 505–513.
14. Rendle, S. 2012. Factorization machines with libfm. *ACM Transactions on Intelligent Systems and Technology (TIST)* 3(3):57:1–57:22.
15. Samejima, F. 1997. Graded response model. In *Handbook of Modern Item Response Theory*. Springer. 85–100.
16. Sweeney, M.; Lester, J.; Rangwala, H.; and Johri, A. 2016. Next-term student performance prediction: A recommender systems approach. *JEDM — Journal of Educational Data Mining* 8(1):22–51.
17. Thai-Nghe, N.; Drumond, L.; Horváth, T.; Krohn-Grimberghe, A.; Nanopoulos, A.; and Schmidt-Thieme, L. 2011. Factorization techniques for predicting student performance. *Educational recommender systems and technologies: Practices and challenges* 129–153.
18. Thai-Nghe, N.; Drumond, L.; Horváth, T.; and Schmidt-Thieme, L. 2012. Using factorization machines for student modeling. In *Proceedings of FactMod 2012 at the 20th Conference on User Modeling, Adaptation, and Personalization (UMAP 2012).*
19. Vie, J.-J. 2018. Deep Factorization Machines for Knowledge Tracing. In *Proceedings of the Thirteenth Workshop on Innovative Use of NLP for Building Educational Applications*, 370–373.
20. Wilson, K. H.; Karklin, Y.; Han, B.; and Ekanadham, C. 2016a. Back to the basics: Bayesian extensions of IRT outperform neural networks for proficiency estimation. In *Proceedings of the 9th International Conference on Educational Data Mining (EDM)*, 539–544.
21. Wilson, K. H.; Xiong, X.; Khajah, M.; Lindsey, R. V.; Zhao, S.; Karklin, Y.; Van Inwegen, E. G.; Han, B.; Ekanadham, C.; Beck, J. E.; et al. 2016b. Estimating student proficiency: Deep learning is not the panacea. Presented at the Workshop on Machine Learning for Education, Neural Information Processing Systems.
22. Xiong, X.; Zhao, S.; Inwegen, E. V.; and Beck, J. 2016. Going deeper with deep knowledge tracing. In *Proceedings of the 9th International Conference on Educational Data Mining (EDM)*, 545–550.

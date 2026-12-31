---
title: "Leveraging Large Language Models for Bengali Math Word Problem Solving with Chain of Thought Reasoning"
authors: ["Bidyarthi Paul", "Jalisha Jashim Era", "Mirazur Rahman Zim", "Tahmid Sattar Aothoi", "Faisal Muhammad Shah"]
year: 2025
venue: "arXiv preprint (check for a later peer-reviewed version)"
doi: ""
url: "https://arxiv.org/abs/2505.21354"
licence: "CC BY 4.0"
content: full-text
scope: bangladesh
theme: 14-bangla-education-ai
source: "arXiv (HTML version)"
retrieved: 2026-12-31
---

# Leveraging Large Language Models for Bengali Math Word Problem Solving with Chain of Thought Reasoning

**Authors:** Bidyarthi Paul, Jalisha Jashim Era, Mirazur Rahman Zim, Tahmid Sattar Aothoi, Faisal Muhammad Shah  
**Year:** 2025  
**Published in:** arXiv preprint (check for a later peer-reviewed version)  
**Link:** <https://arxiv.org/abs/2505.21354>  
**Licence:** CC BY 4.0  
**Content:** Full text. Converted to markdown with images left out.

---

## Abstract

Solving Bengali Math Word Problems (MWPs) remains a major challenge in natural language processing (NLP) due to the language's low-resource status and the multi-step reasoning required. Existing models struggle with complex Bengali MWPs, largely because no human-annotated Bengali dataset has previously addressed this task. This gap has limited progress in Bengali mathematical reasoning. To address this, we created SOMADHAN, a dataset of 8792 complex Bengali MWPs with manually written, step-by-step solutions. We designed this dataset to support reasoning-focused evaluation and model development in a linguistically underrepresented context. Using SOMADHAN, we evaluated a range of large language models (LLMs) - including GPT-4o, GPT-3.5 Turbo, LLaMA series models, Deepseek, and Qwen - through both zero-shot and few-shot prompting with and without Chain of Thought (CoT) reasoning. CoT prompting consistently improved performance over standard prompting, especially in tasks requiring multi-step logic. LLaMA-3.3 70B achieved the highest accuracy of 88% with few-shot CoT prompting. We also applied Low-Rank Adaptation (LoRA) to fine-tune models efficiently, enabling them to adapt to Bengali MWPs with minimal computational cost. Our work fills a critical gap in Bengali NLP by providing a high-quality reasoning dataset and a scalable framework for solving complex MWPs. We aim to advance equitable research in low-resource languages and enhance reasoning capabilities in educational and language technologies.

August 24, 2026

*K***eywords** Natural Language Processing $\cdot$ Chain of Thoughts $\cdot$ Low-Resource language $\cdot$ Large Language Models $\cdot$ LoRA

## 1 Introduction

In this era, Question Answering (QA) systems are vital in Natural Language Processing (NLP). They are designed to understand and respond to user queries in a human-like manner, crucial for applications like search engines and virtual assistants ([1],[2]). Improving these systems are essential due to the growing demand for quick and accurate information retrieval. The structure of QA systems varies with the domain and question types ([3],[4]), with Math Word Problems (MWPs) being a notable subtype.

MWPs pose significant challenges in QA systems ([5],[6],[7],[8],[9],[10]), requiring more than basic pattern recognition. They involve understanding mathematical operators, quantities, and their relationships to produce a solution equation. This process entails identifying numerical values, selecting appropriate operations, and forming mathematical expressions with unknown variables. Efforts to teach computers to solve MWPs date back to the 1960s, with researchers employing rule-based methods to mimic human problem-solving strategies [11]. Recent advancements in NLP and machine learning have significantly improved the ability to tackle MWPs, particularly for simpler problems.

### 1.1 Chain-of-Thought Prompting

While machine learning and transformer-based models excel at solving simpler MWPs ([12]), they often struggle with problems that require reasoning and multi-step solutions ([13]). These MWPs demand understanding complex relationships between quantities and applying mathematical principles sequentially, which many models fail to handle effectively. Language models perform well in NLP tasks, but their reasoning abilities are limited, which cannot be solved by increasing model size ([14]). Prompting-based tools fix this with QA tasks. A study([15]) introduced CoT (Chain-of-Thought) prompting, which generates short sentences that mimic human problem-solving.

When solving a complex reasoning task, such as a multi-step math word problem, it is natural to break the problem into smaller intermediate steps and solve each one sequentially before arriving at the final answer. For instance: “After Era gives 2 lichies to her mom, she has 10 left. Then, after giving 3 to her dad, she has 7 left. So, the answer is 7.” A chain of thought is a series of intermediate natural language reasoning steps that lead to the final output, and we refer to this approach as chain-of-thought prompting ([15]). Recent advancements on chain-of-thought prompting, have shown promise in enhancing the reasoning capabilities of large language models for solving complex MWPs. Chain-of-thought prompting involves breaking down a problem into intermediate reasoning steps, which are then solved sequentially to reach the final answer.

Figure 1: Chain-of-Thought (CoT) Prompting enables LLMs (Large Language Model)s to improve complex reasoning of MWPs (Math Word Problems) *(image not included; see the original paper)*

A comparison between Standard Prompting and Chain-of-Thought (CoT) Prompting for solving math word problems (MWPs) using a language model is shown in Figure 1. In Standard Prompting, the model is presented with the question directly, without any reasoning steps, leading to incorrect answers due to a lack of logical breakdown. In contrast, CoT Prompting provides a step-by-step explanation, allowing the model to reason through the problem logically and arrive at the correct solution. By breaking the problem into smaller parts and solving it systematically, CoT significantly improves the model’s ability to handle complex reasoning tasks, as demonstrated by the accurate outputs in the CoT example.

Studies ([15]) have demonstrated that incorporating chain-of-thought reasoning into few-shot prompting significantly improves model performance on tasks such as math word problems, commonsense reasoning, and symbolic manipulation. By leveraging this method, large language models can better handle the intricate reasoning required for complex MWPs.

The challenge is even greater for low-resource languages like Bengali, where limited datasets and linguistic complexities further hinder the development of reasoning-based solutions. Bengali is a low-resource language for Math Word Problem (MWP) solving using Large Language Models, with 272.7 million speakers and seventh worldwide([16]). Bengali language processing tools and models are difficult to develop due to a lack of datasets, linguistic resources, standardization, and dialectal variations, which hinders LLMs for MWPs solving.

In this study, we introduce a new dataset, SOMADHAN (Solution), which focuses on complex Bengali math word problems and includes intermediate reasoning steps (chain of thought) for each solution. We create this dataset to address the lack of high-quality, human-annotated resources for Bengali MWPs, a gap that severely limits the development and evaluation of reasoning-capable language models in low-resource languages. Unlike existing datasets, which are either automatically translated or limited to final-answer supervision, SOMADHAN provides detailed, step-by-step logical reasoning, enabling models to learn and demonstrate multi-step problem-solving—an essential skill for real-world mathematical understanding. Additionally, we utilized the publicly available "PatiGonit" dataset from a Github repository, which contains equation-based simple MWPs, to analyze models’ ability to handle simple MWPs. These two datasets highlight the limitations of large language models, which can only solve straightforward math problems but struggle with complex ones requiring reasoning. Our proposed pipeline for Chain-of-Thought prompting, built on the SOMADHAN dataset, addresses this challenge by enabling large language models to tackle more reasoning-intensive tasks. Several large language models, including GPT-4o(17), GPT-3.5 Turbo-16k(18), Llama-3 8B and 70B(19), llama-3.1-70b-versatile and 8b(19),llama-3.2-1b-preview and llama-3.2-3b-preview(19), llama-3.2-90b-text-preview(19), llama-3.3-70b(19), deepseek-r1-distill-qwen-32b,(20), deepseek-r1-distill-llama-70b(20), qwen-2.5-32b, and qwen-qwq-32b(21) were evaluated for their ability to generate intermediate steps and equations. Chain-of-thought (CoT) prompting consistently outperformed standard prompting. Among all the models evaluated, Llama-3.3 with CoT and few-shot prompting achieved the highest accuracy of 88%, outperforming all other models in both zero-shot and few-shot settings. GPT-4o showed strong performance in COT with few-shot learning across both datasets. For further experiments, we introduced LoRA (Low-Rank Adaptation) fine-tuning. LoRA was employed to adapt the models efficiently by modifying only a small subset of parameters, making it computationally and memory efficient. The goal of using LoRA was to see how well it could enhance the performance of large models like Llama-3 (8B) for the specific structure of Bengali math word problems while retaining their versatility for other general tasks.

The following are the main contributions of our study:

- Developed SOMADHAN dataset containing 8,792 complex Bengali Math Word Problems with their corresponding step by step solutions.
- Introduced a pipeline for applying chain-of-thought prompting using the SOMADHAN dataset, enabling large language models to handle complex reasoning tasks effectively.
- Introduced two Prompts to solve Complex Bengali Math Word Problems that requires reasoning steps.
- Performed a comparative analysis of GPT-4o, GPT-3.5 Turbo-16k, Llama-3 8B and 70B, llama-3.1-70b-versatile, llama-3.1-8b, llama-3.2-1b-preview, llama-3.2-3b-preview, llama-3.2-90b-text-preview, llama-3.3-70b, deepseek-r1-distill-qwen-32b, deepseek-r1-distill-llama-70b, qwen-2.5-32b, and qwen-qwq-32b demonstrating the strengths of zero-shot prompting, few-shot prompting and fine-tuning to solve MWPs.
- Employed Low-Rank Adaptation (LoRA) to efficiently fine-tune large language models for Bengali math word problems, optimizing performance with minimal computational overhead.

## 2 Related Works

In this section, we discuss works related to our study. During our exploration, we found that no prior work has focused on solving Bengali Math Word Problems (MWPs) with Chain of Thoughts reasoning. However, there have been several studies on solving MWPs in English, which we categorize into six main approaches: Traditional Deep Learning Approaches, Transformer-Based Approaches, Hybrid and Ensemble Models, Methods utilizing intermediate steps, Prompting-based approaches, and Chain-of-Thought (CoT) Reasoning Approaches. Each of these categories is discusses in the following sections.

### 2.1 Traditional Deep Learning Approaches

These methods are increasingly being used to reduce manual effort and to enhance the performance of MWP solvers. One recent study [22] proposed a Bengali Word Problem dataset and set a Benchmark Evaluation for it using transformer and different Neural Machine Translation Models. 97.30% accuracy was achieved via mT5. Another notable method involves using Sequence-to-Sequence (Seq2Seq) models to improve MWP solvers. A study by [23] proposed a Seq2Seq RNN model to solve math word problems (MWPs), integrating a GRU-based encoder, LSTM-based decoder, and a similarity-based retrieval mechanism for improved accuracy. While the model achieved 58.1% accuracy on Math23k and 16.1% on Alg514, the hybrid approach boosted performance to 64.7% and 70.1%, respectively. However, it struggled with diverse datasets and failed to generate novel equation templates. To address this, another study by [24] introduced equation normalization and explored Seq2Seq architectures, including BiLSTM, ConvS2S, and Transformer models. Their ensemble approach achieved 68.4% accuracy on Math23k, outperforming individual models (66.7% for BiLSTM, 64.2% for ConvS2S, and 62.3% for Transformer), emphasizing normalization and model diversity. In related work, [25] developed the Variational Neural Machine Translation (VNMT) model with latent variables to enhance semantic understanding, achieving BLEU scores of 32.07 (Chinese-English) and 19.58 (English-German), outperforming traditional models but facing challenges with long sentences.

An improvement to Seq2Seq models was proposed by [26], who incorporated Copy and Alignment mechanisms, further optimized via Reinforcement Learning (RL), achieving accuracies of 44.5% on Alg514, 64.0% on NumWord, and 23.3% on Dolphin18KT6. Their hybrid model significantly boosted performance to 82.5%, 65.8%, and 33.2%, respectively. In another approach, [27] introduced the Graph-to-Tree (Graph2Tree) model, using graph-based encoders and tree-based decoders to effectively capture numerical relationships. It achieved accuracies of 83.7% on MAWPS and 77.4% on Math23k, addressing prior gaps in quantity reasoning. Similarly, [28] utilized BiGraphSAGE encoders and tree-based decoders in their Graph2Tree model, achieving 78.8% on MAWPS and 69.65% on MathQA but faced challenges in fully incorporating structural reasoning.

To further enhance MWP solvers, [29] proposed a multi-encoder, multi-decoder framework combining sequence-based and graph-based encoders with sequence and tree decoders. This approach improved equation generation and achieved 78.4% on the Math23k test set but still had gaps in leveraging textual structure. In another advancement, [30] introduced MWP-BERT, a numeracy-augmented pre-trained language model tailored for MWPs, achieving state-of-the-art results of 84.7% on Math23k, 76.2% on MathQA, and 91.2% on Ape-clean. Separately, [31] presented BERT, a bidirectional pre-trained model for language understanding, achieving 93.2% on SQuAD v1.1 and 83.1% on SQuAD v2.0. Building upon BERT, [32] enhanced it with RoBERTa by removing Next Sentence Prediction (NSP), applying dynamic masking, and using larger datasets, achieving state-of-the-art results like 90.2% on MNLI and 96.4

In a generative learning context, [33] introduced GPT-2, a generative pre-trained transformer excelling in zero-shot learning tasks, with notable performance on datasets such as LAMBADA (63.2%). For rule-based reasoning, [34] presented RuleTakers for reasoning over natural language rules, achieving 99% on synthetic datasets and over 90% on hand-authored rules, though paraphrased reasoning remained a challenge. Extending this work, [35] proposed RuleBERT, fine-tuning RoBERTa for probabilistic logic reasoning, achieving up to 99% accuracy on overlapping rules. Finally, [36] introduced EVR, a T5-based model for explainable reasoning, excelling in multi-hop tasks with interpretable steps, achieving 97.0% on DU5 and up to 98.1% on Birds-Electricity tasks. These advancements demonstrate significant progress in NLP for MWPs, reasoning, and language understanding across diverse datasets.

### 2.2 Transformer-Based Approaches

In a recent study, [37] revisited MWP-BERT, highlighting its use of numeracy-augmented pre-training for math word problem solving. By integrating numerical reasoning and symbolic placeholders, the model addressed gaps in capturing numerical variations in context. MWP-BERT achieved accuracies of 84.7% on Math23k, 76.2% on MathQA, and 91.2% on Ape-clean. The datasets used included Math23k, MathQA, and Ape-clean (81,225 filtered problems from Ape210K). In another contribution, [38] introduced a novel approach for improving MWP solvers by generating linguistic variants of problem statements using GPT-3. These paraphrased problems were solved using a DeBERTa-based solver, with majority voting employed for final predictions. This approach addressed the lack of robustness in existing models to paraphrased problems. The method achieved accuracies of 91.0% on MAWPS, 79.1% on PARAMAWPS, and 63.5% on SVAMP. The datasets included MAWPS, PARAMAWPS, and SVAMP.

### 2.3 Hybrid and Ensemble Models

Hybrid models that combine different approaches have shown significant improvements. An ensemble model by [39] utilizing BiLSTM and LSTM with equation normalization achieved 69.2% accuracy on the Math23K dataset. In the paper [40] the GTS model, integrating GRU, TreeDecoder, and gated feedforward networks, achieved 74.3% on Math23K and 83.5% on the MAWPS single operation dataset. WARM has been introduced in [41] and it uses a weakly supervised approach with a bidirectional GRU encoder and three fully connected networks as the decoder, achieving 66.9% on All Arith and 56.0% on Math23K.

Table 1: A Summary of Existing Works in Solving Math Word Problems

| **Paper Title** | **Approach** | **Model** | **Dataset** | **Accuracy** | **Language** |
| --- | --- | --- | --- | --- | --- |
| Empowering Bengali Education with AI: Solving Bengali Math Word Problems through Transformer Models [22] | Transformer Based Approach, Neural Machine Translation (NMT) | Transformer, mT5, BanglaT5, mBART50 | PatiGonit | PatiGonit: 97.30% | Bengali |
| Math word problem solving by generating linguistic variants of problem statements [38] | Enhanced Mask Decoder and a Voting Mechanism | DeBERTa | MAWPS, PARAMAWPS | MAWPS: 91.0%, PARAMAWPS: 79.1% | English |
| Chain-of-thought prompting elicits reasoning in large language models [15] | Chain-of-Thought Prompting | GPT-3, LaMDA, PaLM, UL2, Codex | GSM8K | GSM8K: 63.1% | English |
| Making Large Language Models Better Reasoners with Step-Aware Verifier [42] | Diverse Verifier on Reasoning Step | OpenAI Models: davinci, text-davinci-002, code-davinci-002 | GSM8K | GSM8K: 83.2% | English |
| Self-consistency improves chain of thought reasoning in language models [43] | Self-Consistency, Chain-of-Thought Prompting (CoT) | GPT-3: code-davinci-001, code-davinci-002, LaMDA-137B, PaLM-540B | GSM8K | GSM8K: 83.2% | English |

### 2.4 Methods Utilizing Intermediate Steps

Numerous studies have demonstrated the many benefits of teaching neural networks to produce intermediate steps through fine-tuning or training. Natural language intermediate steps, in particular, have shown promise in enhancing model robustness and interpretability. For instance, [44] introduced the "Rationalize-Then-Predict" framework, a two-stage method aimed at improving model robustness in adversarial contexts by using rationalizers to extract relevant inputs before prediction. Although models like VIB and SPECTRA showed promise (e.g., 82.6% accuracy on FEVER), they remained vulnerable to strong attacks. In a related effort, [45] proposed BabbleLabble, a weak supervision approach leveraging natural language explanations and semantic parsers, achieving an F1 score of 50.1 on the Spouse dataset but facing challenges with noisy labels and generalization. Similarly, [46] highlighted the utility of intermediate annotations in reading comprehension, reporting 85% accuracy with Random Forest but acknowledging limited dataset diversity. Another study by [47] explored annotator rationales, improving SVM performance to 92.2% on the Polarity Dataset but identified issues with annotation quality and domain applicability. To address explanation integration, [48] developed REMOTE, which incorporated human-provided explanations to enhance language models, achieving 62.0% on HatEval and 92.7% on AmazonMusic, but faced scalability issues with labeled data. Further, [49] evaluated the utility of explanations for improving task performance, achieving 91.41% on e-SNLI while noting inconsistent benefits across tasks. Additionally, [50] introduced DREAM, which refined internal representations in QA models like Macaw, improving accuracy by 4% on CODAH but exposing limitations in coherent scene modeling. In a related context, [51] proposed Learning with Latent Language (L3) to parameterize multitask scenarios, showing promise in structured tasks like ShapeWorld (70% accuracy) but struggling with generalizing to abstract concepts. These studies collectively emphasize advancements in integrating explanations and rationales into AI systems while highlighting persistent challenges in scalability, robustness, and generalization.

In support of explanation-based modeling, [52] introduced the e-SNLI dataset, a natural language inference (NLI) benchmark that incorporates explanations, enabling models to predict decisions and justify them. Models like e-INFERSENT achieved 83.96% accuracy, while EXPLAIN THE PREDICT ATTENTION scored 81.71%, though reliance on spurious correlations in existing models revealed gaps in robustness. Moreover, [53] developed the CoS-E dataset and CAGE framework for commonsense reasoning, which improved model accuracy to 72.6% on the CoS-E dev split but highlighted limitations in explanation generation and dataset availability, underscoring the importance of leveraging annotated explanations for better interpretability. Finally, [54] proposed the Self-Taught Reasoner (STaR), which combines reasoning and rationalization with models like GPT-J and BERT, achieving notable accuracies, such as 72.6% on CommonsenseQA and GSM8K. However, STaR faced challenges in scalability, requiring significant resources for rationale generation and balancing the trade-off between accuracy and explainability. Collectively, these works highlight the potential of explanation-based approaches in enhancing transparency, reasoning, and trust in AI systems while identifying gaps in dataset availability and model generalization.

### 2.5 Prompting-Based Approaches

Recent advancements in prompting techniques have led to significant improvements in the performance of language models. Building on the concept of few-shot prompting introduced by [55], various methods have been explored to refine and optimize how models interact with input data. For example, [56] proposed automatic prompt learning techniques, enabling models to adapt their prompts based on the task at hand, rather than relying solely on predefined prompts. Additionally, studies such as those by [57], [58], and [59] have focused on providing models with task-specific instructions, allowing for better alignment with the desired output.

Another significant development in this area is the use of detailed task instructions, which has been shown to further enhance the performance of language models. In particular, [60], along with works by [57], [59], [58], and [61], emphasize that enriching input-output pairs with clear and specific guidance helps improve model understanding and reasoning, especially in complex tasks like math word problems. This trend of augmenting prompts with additional context and instructions has been pivotal in achieving state-of-the-art results in various natural language processing tasks, demonstrating the importance of prompt design in optimizing model behavior.

### 2.6 Chain-of-Thought (CoT) Reasoning Approaches

Chain of Thought (CoT) prompting has become a widely adopted method for improving the performance of language models, especially in tasks requiring multi-step reasoning. By breaking down a complex problem into smaller, more manageable steps, CoT helps models generate clearer and more accurate answers. For example, [15] demonstrated that CoT prompting significantly outperforms traditional methods for solving math word problems (MWPs), enhancing both the accuracy of the results and the transparency of the model’s reasoning process.

Building on this foundation, [42] introduced DIVERSE (Diverse Verifier on Reasoning Step), a framework designed to improve language model reasoning by generating diverse prompts. This approach explores multiple reasoning paths for the same question and uses a verifier to filter out incorrect answers through a weighted voting system. Importantly, DIVERSE focuses on evaluating each reasoning step individually rather than the entire chain, which further refines the model’s decision-making process. In a related effort, [43] introduced the concept of self-consistency, a decoding strategy that selects the most consistent answer from multiple reasoning paths, providing another layer of validation. When applied to arithmetic reasoning benchmarks, self-consistency has been shown to enhance CoT prompting, yielding more accurate and reliable results.

Our study explores methods for solving Math Word Problems (MWPs), categorized into Deep Learning, Transformer-based, Hybrid, Prompting, and Chain-of-Thought (CoT) Reasoning approaches. The most significant gap identified in this study is the complete absence of prior work addressing Math Word Problems (MWPs) in the Bengali language. This highlights a critical underrepresentation of Bengali in existing research on mathematical reasoning and natural language processing. In contrast, for English datasets, traditional models like Seq2Seq and Graph2Tree advanced MWP solving but struggled with diverse datasets and reasoning structures. Transformer-based models, including MWP-BERT and GPT-3, achieved state-of-the-art results but faced robustness issues. Prompting and CoT methods improved multi-step reasoning by leveraging task-specific instructions and diverse reasoning paths. A summary of the existing works is given in Table 1.

## 3 Problem Description

The problem is best framed as a model’s ability to solve complex math word problems by generating intermediate reasoning steps and a final result. Evaluation focuses solely on the correctness of the final result, disregarding intermediate steps.

Let, x denotes the input math word problem, f(x) denotes the output generated by the model, consisting of a sequence of intermediate reasoning steps followed by a final result $r_{pred}$, and $r_{true}$ denotes the ground truth final result for the problem.

The model’s output can be represented as:

f(x) = ( $s_{1}$, $s_{2}$, ……, $s_{k}$, $r_{pred}$)

where $s_{1}$, $s_{2}$, ……, $s_{k}$ are the intermediate steps and $r_{pred}$ is the predicted final result.

## 4 Corpus Creation

As per our exploration, we found no publicly available dataset addresses complex Bengali Math Word Problems (MWPs) with detailed reasoning steps and human-verified solutions. While a few Bengali MWP datasets exist, they primarily rely on automated translation, which leads to poor linguistic quality and a lack of meaningful reasoning structure. These limitations make them unsuitable for training or evaluating models that aim to perform multi-step mathematical reasoning in Bengali. To address this gap, we developed a new Bengali math word problem dataset, SOMADHAN. This dataset has been meticulously manually annotated by expert annotators, ensuring higher accuracy and contextual relevance in solving complex math problems with reasoning steps and solutions. This dataset focuses on problems that require advanced reasoning and step-by-step solutions, designed to facilitate the evaluation of large language models’ reasoning capabilities. Figure 2 illustrates the pipeline we employed to develop the SOMADHAN dataset.

Figure 2: Pipeline for the development of the SOMADHAN dataset *(image not included; see the original paper)*

### 4.1 Data Collection

**SOMADHAN Dataset:** To develop our Bengali math word problem dataset with intermediate steps and answers, we required a substantial collection of problems reflecting complex reasoning processes. As a foundation, we utilized the publicly available GSM8K (Grade School Math) dataset (13), which contains a diverse set of English grade school math problems. GSM8k has four parts: train, train socratic, test, and test socratic. But specifically, we leveraged the train and test portions, comprising a total of 8,792 questions and solutions. GSM8K was selected for its comprehensive coverage of grade school math concepts, making it an ideal base for developing our dataset. Inspired by GSM8K, we created SOMADHAN (Bengali Grade School Math). Our dataset comprises of 8,792 Bengali Math Word Problems along with their step by step solutions.

**PatiGonit Dataset:** The second dataset used in this study, PatiGonit, was publicly available and collected from a [Github](https://github.com/Bidyarthi404/PatiGonit) repository. It consists of 10,000 simple Bengali math word problems, each paired with a corresponding equation as the solution. The dataset primarily focuses on elementary school-level problems, encompassing basic arithmetic and some introductory algebraic challenges. The problems are organized into two columns: one for the word problem and the other for the corresponding mathematical equation. PatiGonit serves as a valuable resource for analyzing simple equation-based math word problems.

### 4.2 Data Translation

In this section, we describe the dataset translation process for the SOMADHAN dataset. Manual data translation is inherently challenging as it requires not only linguistic accuracy but also the preservation of contextual meaning, particularly for reasoning-based tasks in math word problems. Any loss of reasoning structure during translation could compromise the dataset’s usability for downstream applications like reasoning evaluation and problem-solving.

To ensure the reasoning quality and contextual fidelity of the translated texts, we employed expert human translators for the manual translation process. Comprehensive guidelines were established to provide translators with clear instructions on preserving mathematical and contextual details. These predefined standards, combined with the translators’ expertise and judgment, ensured the integrity and consistency of the translated dataset.

#### 4.2.1 Translator Indentity

For the translation process, we engaged professionals with expertise in English-to-Bengali translation to ensure that the translations were accurate, contextually consistent, and aligned with the reasoning requirements of the original texts. A team of five skilled individuals collaboratively worked on the translation task. The entire corpus of the SOMADHAN dataset was evenly distributed among them to ensure efficiency and maintain uniform quality across the translated content. The information regarding their expertise, experiments and other details are presented in Table 2.

Table 2: Detailed Informations of Translators

| Details | Translator 1 | Translator 2 | Translator 3 | Translator 4 | Translator 5 |
| --- | --- | --- | --- | --- | --- |
| Role | Graduate | Under-graduate | Under-graduate | Under-graduate | Under-graduate |
| Age | 30 | 23 | 24 | 24 | 22 |
| Research field | NLP | NLP | NLP | NLP | NLP |
| Experience | 4 years | 2 years | 1 years | 2 years | 1 years |

Figure 3: Challenges faced during the translation of BGSM8K dataset *(image not included; see the original paper)*

#### 4.2.2 Translation guidelines

To ensure accuracy, cultural relevance, and linguistic diversity, the following guidelines were established and provided to the translators:

- Translations should retain the original meaning and reasoning of the text, ensuring that mathematical logic and contextual nuances are preserved.
- The Dollar symbol was consistently replaced with the Bengali Taka symbol to align with regional monetary conventions.
- English numerals were replaced with their Bengali counterparts to maintain consistency with the Bengali script.
- Individual names were replaced with culturally appropriate Bengali names.
- Similarly, Location names, objects, and food names were substituted with Bengali equivalents to ensure cultural relevance while maintaining the problem’s original structure and meaning.

#### 4.2.3 Challenges During Translation

Even with the predefined guidelines, translators encountered several challenges during the translation process, which are summarized in Figure 3.

### 4.3 Dataset Statistics

The SOMADHAN dataset is composed of 8,792 Bengali math word problems with intermediate reasoning steps and their corresponding answers. Currently, the dataset includes 4,000 manually annotated samples, each containing step-by-step reasoning and a final answer. Annotation of the remaining problems is ongoing, and we plan to release the complete version in a future update. Once finalized, we will publish Version 2 of the dataset on Mendeley Data to ensure continued accessibility and reproducibility. A sample is shown in Figure 4.

Figure 4: Sample example of SOMADHAN Dataset *(image not included; see the original paper)*

The PatiGonit dataset on the other hand comprises 10,000 equation-based Bengali math word problems. The dataset contains a variation of simple and complex equations; simple equations are defined as those containing only one mathematical operation, while complex equations involve multiple operations. Sample of the dataset is shown in Figure 5.

### 4.4 Data Availability

The SOMADHAN dataset, which contains Complex Bengali Grade School Math Word Problems, is publicly available for research and academic purposes. Researchers interested in utilizing the dataset can access it through the following link:[Dataset of SOMADHAN (Original data)](https://data.mendeley.com/datasets/34bs5cxk9j/1) (Mendeley Data)

(a) Simple Equation *(image not included; see the original paper)*

(b) Complex Equation *(image not included; see the original paper)*

Figure 5: Sample example of PatiGonit dataset *(image not included; see the original paper)*

## 5 Methodology

In this study, our methodology centers on the use of large language models (LLMs) for solving Bengali math word problems. Specifically, we examined the performance of LLMs by constructing tailored prompts, which were then input into the models via API configurations. The outputs were thoroughly analyzed to assess the effectiveness of the models in addressing the challenges posed by Bengali math word problems. This approach allows us to highlight the comparative advantages of using LLMs for these types of tasks. The study utilizes two distinct datasets to evaluate model performance. The primary dataset, SOMADHAN, was specifically designed for Bengali math word problems and incorporated Chain of Thought (CoT) prompting to guide the models through a logical, step-by-step reasoning process. This setup was intended to assess the ability of LLMs to solve more complex problems requiring multi-step reasoning. In contrast, the PatiGonit dataset was employed to investigate the performance of LLMs in solving simpler equation-based problems in compared to Reasoning-based problems.

### 5.1 Evaluation measures

For the SOMADHAN dataset, the evaluation process involved comparing the model’s final answer against the correct answer. Only the accuracy of the final solution was considered relevant for assessment. On the other hand, for the PatiGonit dataset, the evaluation was based on matching the predicted equations with the actual equations, which was done manually. In both cases, the evaluation was performed through manual checks to ensure the correctness of the results, guaranteeing the reliability of the accuracy measurements for both datasets.

### 5.2 Proposed Approaches

A methodology was explored for solving Bengali math word problems, leveraging large language models (LLMs) to assess their performance and suitability for this complex task.

#### 5.2.1 Large-Language Models

When using large language models (LLMs), we evaluated their performance through in-context zero-shot and few-shot prompting, emphasizing the Chain of Thought (CoT) approach for reasoning-intensive tasks. This method involved designing prompts that guided the models to provide step-by-step explanations, enhancing clarity and interpretability. Figure 6 illustrates the schematic diagram of our proposed prompting approach.

Additionally, we applied fine-tuning to structure the CoT prompting more effectively. To balance creativity and coherence, we set the temperature to one for all models, enabling them to generate mathematical equations with detailed, logical explanations. This approach fully leveraged the models’ potential while ensuring the clarity and precision necessary to solve complex mathematical problems.

Figure 6: Schematic diagram of our proposed prompting approach *(image not included; see the original paper)*

**Gpt-4o and Gpt-3.5 Turbo:** GPT models, developed by OpenAI, are state-of-the-art large language models designed for a wide range of natural language processing tasks. Notable examples include GPT-4o [17] with trillions of parameters and GPT-3.5 Turbo [18] with approximately 175 billion parameters. These models are known for their unparalleled ability to understand and generate human-like text, handle complex instructions, and solve intricate tasks with high precision.

Their success stems from extensive training on diverse datasets and leveraging advanced attention mechanisms to capture contextual nuances. In mathematical problem-solving, GPT models excel by employing the Chain of Thought (CoT) approach, generating detailed intermediate reasoning steps that enhance logical accuracy and interpretability. By breaking problems into smaller, manageable parts, CoT ensures systematic reasoning and correct final results. This capability makes GPT models exceptionally effective for tasks requiring deep comprehension, step-by-step execution, and transparent problem-solving processes.

**Llama (Large Language Model Meta AI):** LLaMA (Large Language Model Meta AI) is a series of advanced language models developed by MetaAI. These models[19], including LLaMA-3 8B, LLaMA-3 70B, LLaMA-3.1 70B, LLaMA-3.1 8B, LLaMA-3.2 1B-preview, LLaMA-3.2 3B-preview, LLaMA-3.2 90B-text-preview, and LLaMA-3.3 70B, represent significant strides in NLP with their efficient scaling and fine-tuning capabilities. Unlike other large models, LLaMA focuses on optimizing performance through parameter-efficient designs, making them particularly effective for specific tasks even with smaller sizes. The LLaMA-3 series introduces improvements in token processing, context understanding, and task adaptability, demonstrating remarkable performance across a variety of benchmarks.

Despite having fewer parameters than GPT-4, LLaMA models excel in tasks like mathematical reasoning by leveraging optimized architectures and structured pre-training to produce accurate, coherent outputs. They effectively apply a structured reasoning approach inspired by the Chain of Thought (CoT) process, enabling step-by-step problem-solving by breaking complex tasks into intermediate steps. This systematic methodology allows LLaMA models to process and solve tasks efficiently while maintaining clarity and precision. Their ability to utilize CoT-style reasoning ensures reliable solutions and highlights their effectiveness in tackling challenges that demand logical progression and detailed analysis.

**Deepseek:** In addition to the LLaMA series, we also incorporated models from Deepseek and Qwen to further assess their performance in solving complex Bengali Math Word Problems (MWPs). The Deepseek-r1-distill-qwen-32B model (20) is a distilled version of the Qwen-32B model, specifically optimized for efficient performance while reducing computational overhead. This model leverages the distillation process, which involves training a smaller model to mimic the behavior of a larger model. Through this process, the Deepseek-r1-distill-qwen-32B retains the essential capabilities of the Qwen-32B model, allowing it to perform a wide range of natural language processing (NLP) tasks, including complex problem-solving. The distillation technique enhances the model’s efficiency by significantly reducing the computational resources required for inference, making it a suitable choice for tasks involving complex mathematical reasoning.

Similarly, the Deepseek-r1-distill-llama-70B model (20) is a distilled variant of the LLaMA-70B model. This model is designed to achieve parameter efficiency while maintaining high levels of performance, particularly in tasks that require multi-step reasoning, such as solving math word problems. By distilling the larger LLaMA-70B model, the Deepseek-r1-distill-llama-70B maintains the essential performance characteristics of its predecessor while optimizing its computational resource usage. This balance between model performance and resource efficiency makes the Deepseek-r1-distill-llama-70B well-suited for handling the complex and computationally intensive nature of solving Bengali Math Word Problems.

**Qwen:** Additionally, we integrated Qwen models, specifically Qwen-2.5-32B (21) and Qwen-qwq-32B (21), both of which are robust models designed to handle multi-tasking and complex reasoning. The Qwen-2.5-32B model, with its 32 billion parameters, excels in addressing a wide range of natural language processing (NLP) challenges, including multi-step reasoning and complex mathematical computations. It has demonstrated impressive generalization capabilities across various benchmarks, particularly in tasks that require structured problem-solving. This model’s architecture is specifically optimized to manage intricate problem-solving tasks, making it well-suited for Bengali Math Word Problems (MWPs).

Meanwhile, the Qwen-qwq-32B model further enhances the performance of the Qwen-2.5 by incorporating advanced optimizations that enhance its efficiency in solving mathematical problems. These optimizations improve the model’s ability to handle tasks requiring deep reasoning and multi-step calculations, making it more efficient and accurate in complex problem-solving scenarios. Together, these models represent the latest advancements in large language models, offering significant improvements in the Bengali MWP-solving framework and contributing meaningfully to its effectiveness in solving computationally challenging problems.

### 5.3 Prompting Techniques

While working with large language models (LLMs), we aimed to make our instructions clear and easy to follow so the models could better understand our tasks and give accurate responses. This was important because LLMs often generate different answers depending on how the prompts are designed. Creating these prompts was a step-by-step process with challenges due to the way information is represented differently across models. Our study focused on improving instructions and prompts to guide the models in acting like math instructors and solving math problems with accurate solutions. We also created three sets of instructions and developed unique prompt styles for our proposed dataset. Effective prompting is particularly important for encouraging the models to adopt a Chain of Thought (CoT) approach. Chain-of-thought (CoT) prompting has several key advantages for improving how language models reason:

1. Helps models break complex problems into smaller, easier steps, allowing them to focus on tasks that need more reasoning.
2. Gives us a clearer view of how the model arrives at an answer, making it easier to spot where the reasoning went wrong (though fully explaining a model’s thinking is still challenging).
3. Can be used for various tasks, like solving math problems, understanding everyday situations, and manipulating symbols, and can potentially apply to any task that humans can solve using language.
4. CoT reasoning can be triggered in large language models by simply including examples of reasoning steps in a few-shot prompt.

#### 5.3.1 Zero Shot Prompting

Zero-shot prompting is particularly useful for testing a model’s inherent capabilities and adaptability without the need for extra fine-tuning or example-based context. In our approach, we applied zero-shot prompting for both Chain-of-Thought (CoT) and standard prompting. For CoT, we provided clear chain-of-thought instructions that described the task and outlined the expected output, enabling the models to generate intermediate reasoning steps autonomously. This method encourages the LLMs to create their own context and refine their reasoning process, ultimately leading to more accurate and logical results. In contrast, for standard prompting, no prior instructions on solving the problem were given. The model was simply presented with the question, and it was expected to generate the answer without any guidance on breaking down the problem. To enhance the reasoning process, two separate system instructions were incorporated in our prompting techniques. Figure 7 and Figure 8 shows the two types of system instruction (Prompt-1 & Prompt-2) for CoT with zero shot Prompting. Moreover, Figure 12 illustrates the system instruction that we have used for the standard prompting.

(a) System Instruction *(image not included; see the original paper)*

(b) User Question *(image not included; see the original paper)*

Figure 7: Instruction (Prompt-1) for SOMADHAN Dataset (Zero Shot Prompting) *(image not included; see the original paper)*

(a) System Instruction *(image not included; see the original paper)*

(b) User Question *(image not included; see the original paper)*

Figure 8: Instruction (Prompt-2) for SOMADHAN Dataset (Zero Shot Prompting) *(image not included; see the original paper)*

#### 5.3.2 Few Shot Prompting

In our approach, we focused on leveraging few-shot learning, which has been shown to outperform zero-shot learning, as demonstrated in studies by [55] and [62]. Unlike zero-shot, where no prior examples are provided, few-shot learning uses a small number of example prompts to guide the model’s reasoning process. We conducted experiments with GPT-4, GPT-3.5, the LLaMA-3 series, Deepseek, and Qwen models, utilizing training data to enhance their performance. To optimize API costs, we manually included five few-shot prompts. For our two datasets, we designed distinct prompts. Several key steps were taken: we taught the model how to approach and reason through the task, followed by question-and-answer prompts for generating answers. In contrast to zero-shot prompting, which solely relies on the model’s pre-existing knowledge without examples, our few-shot approach provides explicit examples of the task, allowing the model to adapt to the specific problem structure. Finally, math problem tests were conducted to assess the model’s performance. Our method further augments each few-shot example by incorporating a chain of thought, improving accuracy and clarity in the results. In Figure 9, 10, and 11 we showcase examples of few-shot prompts for both of the datasets. Additionally, Figure 12 illustrates the system instruction that we have used for the standard prompting.

(a) System Instruction *(image not included; see the original paper)*

(b) 5 Shot Prompting *(image not included; see the original paper)*

(c) User Question *(image not included; see the original paper)*

Figure 9: Instruction (Prompt-1) for SOMADHAN Dataset (Few (5) Shot Prompting) *(image not included; see the original paper)*

(a) System Instruction *(image not included; see the original paper)*

(b) 5 Shot Prompting *(image not included; see the original paper)*

(c) User Question *(image not included; see the original paper)*

Figure 10: Instruction (Prompt-2) for SOMADHAN Dataset (Few (5) Shot Prompting) *(image not included; see the original paper)*

(a) System Instruction *(image not included; see the original paper)*

(b) 5 Shot Prompting *(image not included; see the original paper)*

(c) User Question *(image not included; see the original paper)*

Figure 11: Instruction (Prompt-3) for PatiGonit Dataset (Few (5) Shot) Prompting *(image not included; see the original paper)*

Figure 12: System Instruction for standard prompting *(image not included; see the original paper)*

### 5.4 Fine Tuning

To further improve model performance on complex Bengali math word problems, we explore fine-tuning techniques tailored to reasoning-based tasks. In this section, we describe two approaches—standard fine-tuning using OpenAI’s GPT-3.5 and parameter-efficient fine-tuning using Low-Rank Adaptation (LoRA)—both enhanced with chain-of-thought supervision.

#### 5.4.1 Gpt-3.5 Standard Tuning

Fine-tuning [63] enhances few-shot learning by training on a larger set of examples, resulting in improved performance across various tasks. In this approach, we integrated chain of thought to encourage models to generate step-by-step reasoning in their solutions. Once a model is fine-tuned, fewer examples are required in the prompt, which reduces costs and enables faster response times. The fine-tuning process consists of the following steps, which differ from few-shot prompting:

1. Compile and upload the required data for training, ensuring the inclusion of chain-of-thought examples where necessary
2. Develop a new model that is optimized for better performance, focusing on improving reasoning abilities with intermediate steps
3. Analyze the outcomes and make necessary adjustments to ensure that the model produces clear, logical reasoning along with its final answers
4. Utilize the refined and optimized model, leveraging the chain of thought to maintain accurate, interpretable problem-solving

Figure 13: Structure of JSON file format *(image not included; see the original paper)*

We chose to fine-tune the recommended model, GPT-3.5-turbo-0125. During this process, we varied only the number of epochs to optimize the model’s performance. To build the fine-tuned model, we used 50 examples with appropriate instructions, including explicit chain-of-thought reasoning for complex problems. This ensured the model not only provided answers but also demonstrated the thought process behind solving math problems. The examples followed the JSONL file format as outlined in the OpenAI API documentation. Figure 13 shows an example of how the JSON file was structured to create the fine-tuned model.

Our SOMADHAN dataset required proper chain-of-thought reasoning to produce correct solutions, so fine-tuning was essential. The models were trained to break down complex problems into intermediate steps, ensuring that the reasoning behind the answers was explicit and interpretable. In contrast, the PatiGonit dataset only contains math word problem equations, which require less complex reasoning. For this dataset, GPT-3.5 Turbo and GPT-4 models performed well with few-shot prompting, so extensive fine-tuning was not necessary.

#### 5.4.2 LoRA Fine Tuning

For SOMADHAN dataset, we employed Low-Rank Adaptation (LoRA) [64] for fine-tuning. LoRA improves fine-tuning by learning two smaller weight-updating matrices, allowing the large model to remain frozen while only the smaller matrices are updated with new data. After training, the updated matrices are recombined with the original weights to create the final model. This method significantly reduces the number of parameters and accelerates the fine-tuning process while saving storage. As part of this process, we also integrated chain-of-thought examples into the fine-tuning dataset to encourage the model to generate logical, step-by-step reasoning. Figure 14 shows an overview of the process.

Figure 14: LoRA Fine-Tuning Process: During and After Training (LoRA, 2024)[65] *(image not included; see the original paper)*

## 6 Experimental Setup

To evaluate the performance of large language models on Bengali Math Word Problems, we designed a comprehensive experimental setup. This includes configuring the computational environment, organizing train-test splits for both datasets, and defining evaluation metrics tailored to reasoning-based and equation-based tasks.

Our work was conducted on Google Colab Notebook with Python 3.10.12, PyTorch 2.0.1, a Tesla T4 GPU (15 GB), 12.5 GB of RAM, and 64 GB of disk space.

### 6.1 Train-Test-Validation splits

For our SOMADHAN dataset’s prompting and evaluation, we divided the dataset into two parts: 80% for testing and 20% for training. Specifically, 3200 examples were assigned for testing, while 800 examples were reserved for training. Prompting and fine-tuning samples were taken from the training set, and evaluation was done using the testing set. The same splitting technique was applied for the PatiGonit dataset. However, due to token costs, only 1000 samples from the testing set were considered for evaluation in our experiments for both datasets. This decision allowed us to manage resource constraints effectively while still obtaining valuable insights into model performance.

### 6.2 Evaluation metrics

**SOMADHAN Dataset Evaluation**

The model’s output can be represented as:

f(x) = ( $s_{1}$, $s_{2}$, ……, $s_{k}$, $r_{pred}$)

where $s_{1}$, $s_{2}$, ……, $s_{k}$ are the intermediate steps and $r_{pred}$ is the predicted final result.

For evaluation, the intermediate reasoning steps $s_{1}$, $s_{2}$, ……, $s_{k}$ are not considered. Only the final result $r_{pred}$ is compared with the ground truth $r_{true}$:

$$\text{Evaluation}(f(x),r_{\text{true}})=\begin{cases}1&\text{if }r_{\text{pred}}=r_{\text{true}},\\
0&\text{if }r_{\text{pred}}\neq r_{\text{true}}.\end{cases}$$

The model is considered to have successfully solved the problem if: $r_{\text{pred}}=r_{\text{true}}$

If the dataset contains *N* problems $x_{1}$, $x_{2}$, ……, $x_{\textit{N}}$, the accuracy *A* is computed as:

A = $\frac{1}{N}$ $\sum_{i=1}^{N}$ $\mathbf{1}(r_{\text{pred},i}=r_{\text{true},i})$

where $\mathbf{1}(\cdot)$ is the indicator function, which equals 1 if the condition is true and 0 otherwise.

**PatiGonit Dataset Evaluation**

We used equation accuracy, which compares the predicted equation with the correct equation rather than focusing on the final solution. This metric more effectively measures the model’s ability to generate the correct equation, regardless of minor variations in the numerical result. By evaluating the structure of the equation itself, this method ensures that the model is solving the problem with the right logical steps, even if the final solution is not exactly the same.

The model’s output can be represented as:

f(x) = ( $e_{\text{pred}}$)

where $e_{\text{pred}}$ is the equation generated by the model.

Evaluation focuses on comparing the predicted equation $e_{\text{pred}}$ with the ground truth equation $e_{\text{true}}$. This approach ensures that the model generates the correct mathematical equation, which is the primary focus of our evaluation.

## 7 Result Analysis

The result analysis section provides a detailed evaluation of the model’s performance on the SOMADHAN and PatiGonit datasets. We examined the accuracy to evaluate solution correctness to assess the effectiveness of our proposed approaches.

### 7.1 Chain of Thoughts based results

The results in Table 3 and !4 show key distinctions between Standard prompting and Chain of Thought (CoT) prompting, highlighting their respective strengths and weaknesses. In Table 3, the performance of six different large language models (LLMs) is compared across the SOMADHAN and PatiGonit datasets using both Standard prompting and Chain of Thought (CoT) prompting, with evaluations based on Zero-Shot and Few-Shot settings. Prompt Style-1 was used for the experiments in this table. The models include GPT-3.5, GPT-4o, and various versions of the Llama series.

Table 3: Performance comparison of Chain of Thoughts (CoT) prompting (Prompt-1) versus Standard prompting for various large language models on the "SOMADHAN" dataset. A benchmark has been set for the "PatiGonit" dataset using Few Shot prompting (Prompt-3) technique. All metrics are Accuracy (%). (*) represents that the accuracy is correct but the responses of the model was in English.

| **Models** | **Parameters** | **SOMADHAN** |  |  |  | **PatiGonit** |
| --- | --- | --- | --- | --- | --- | --- |
| **Standard** |  | **Chain of Thoughts (CoT)** |  | **——————** **Few (5) Shot** |  |  |
| **——————** |  |  |  |  |  |  |
| **Few (5) Shot** |  |  |  |  |  |  |
| **Zero Shot** | **Few (5) Shot** | **Zero Shot** | **Few (5) Shot** |  |  |  |
| GPT-3.5 | 175B | 23.0 | 24.0 | $24.0_{(+1.0)}$ | $\textbf{30.0}_{(+6.0)}$ | 86.0 |
| GPT-3.5 |  |  |  |  |  |  |
| GPT-4o | 1.3T(approx.) | 79.0 | 80.0 | $80.0_{(+1.0)}$ | $\textbf{83.0}_{(+3.0)}$ | **99.0** |
| Llama-3 | 70B | **70.0*** | 67.0 | $62.0_{(-8.0)}$ | $65.0_{(-2.0)}$ | 96.0 |
| 8B | **47.0*** | 33.0 | $24.0_{(-23.0)}$ | $19.0_{(-14.0)}$ | 94.0 |  |
| Llama-3.1 | 70B | 78.0 | 70.0 | $\textbf{80.0}_{(+2.0)}$ | $70.0_{(+0.0)}$ | 96.0 |
| Llama-3.2 | 90B | 75.0 | 72.0 | $\textbf{79.0}_{(+4.0)}$ | $69.0_{(-3.0)}$ | 96.0 |
| Llama-3.3 | 70B | 76.0 | 78.0 | $80.0_{(+4.0)}$ | $\textbf{87.0}_{(+9.0)}$ | 96.0 |

The GPT-3.5 model achieves notable results in both zero-shot and few-shot settings. On the SOMADHAN dataset, it reaches 23.0% accuracy in zero-shot and 24.0% accuracy in few-shot using standard prompting. However, with Chain of Thought (CoT) prompting, GPT-3.5’s performance improves, reaching 24.0% accuracy in zero-shot and **30.0%** in few-shot, which is a significant increase of 6.0%. This indicates the effectiveness of the CoT approach for handling more complex tasks. It also performs decently in the PatiGonit dataset, achieving 86.0% with few-shot prompting. GPT-4o, with approximately 1.3 trillion parameters, demonstrates substantial improvements over GPT-3.5. For SOMADHAN, the model reaches 79.0% in zero-shot and 80.0% in few-shot using standard prompting. With CoT prompting, its performance dramatically improves, achieving 80.4% in zero-shot and **83.0%** in few-shot, marking an impressive 3.0% increase in the few-shot setting. This shows that GPT-4o can handle complex reasoning tasks effectively with CoT. In the PatiGonit dataset, GPT-4o achieves **99.0%** accuracy in few-shot, nearly perfect, emphasizing its advanced capabilities.

In the case of Llama-3 models with 70B and 8B parameters, the performance differs significantly between standard prompting and Chain of Thought (CoT) prompting. For Llama-3 (70B), the highest accuracy was achieved with standard prompting in the zero-shot setting, reaching 76% accuracy. However, it is important to note that all responses were in English, even though the dataset required responses in Bengali. When CoT prompting was applied, the accuracy dropped slightly to 65% in zero-shot and few-shot settings. Despite the decrease in accuracy, the responses shifted to Bengali, indicating that while CoT improved the language adaptation, it did not significantly improve the accuracy when compared to standard prompting. For Llama-3 (8B), the performance was considerably lower due to the reduced parameter size. The highest accuracy for Llama-3 (8B) was 47% using standard prompting in zero-shot, but when CoT was applied, the accuracy further decreased to 24% in zero-shot and 19% in few-shot. This suggests that smaller models like Llama-3 (8B) do not benefit as much from CoT prompting in case of Bengali as larger models do. In this case, CoT did not help improve accuracy significantly, and the language shift to Bengali did not overcome the challenges posed by the small parameter size.

For Llama-3.1 (70B), the highest accuracy was achieved using Chain of Thought (CoT) prompting with zero-shot, where it reached **80%**. This represents a notable improvement of 2% over the standard zero-shot prompting, showcasing the positive impact of CoT on the model’s performance. However, when few-shot prompting was applied along with CoT, the performance remained the same as with standard few-shot prompting, indicating that CoT did not contribute additional improvements in the few-shot setting for this model. For Llama-3.2 (90B), the best accuracy was also achieved with Chain of Thought prompting in the zero-shot setting, where it attained **79%**. This marked a 4% increase in accuracy compared to standard zero-shot prompting, highlighting the benefit of CoT for this model. However, when few-shot prompting was used in combination with CoT, the accuracy declined by 3% compared to standard few-shot prompting, suggesting that while CoT improved performance in the zero-shot setting, it did not have a similar positive effect in the few-shot setting for this model. For Llama-3.3 (70B), the highest accuracy of **87%** was achieved on the Somadhan dataset, outperforming the other models. Without the application of Chain of Thought (CoT), the model achieved its highest accuracy of 78% using standard prompting. However, when CoT was applied with few-shot prompting, the model’s performance significantly improved by 9%, reaching the peak accuracy of 87%. This demonstrates the considerable enhancement that CoT along with few shot can provide, especially in tasks involving more complex reasoning, and highlights Llama-3.3 as the top-performing model in this comparison.

In particular, the Llama-3 (70B) and Llama-3 (8B) models exhibited a noticeable drop in performance when using CoT for Bengali language tasks. Despite their strong performance in English, the models struggled to achieve comparable results in Bengali, likely due to the complexity of language-specific reasoning in CoT and their relatively smaller parameter sizes. While CoT improved the performance for larger models like GPT-4o, the benefits for Llama-3 models were more modest, especially in few-shot settings. This disparity highlights the importance of model size and prompt style in achieving optimal performance. To address these challenges, we decided to apply a different prompt style (Prompt Style 2) on the same dataset to investigate whether it could provide a more effective approach, particularly for the Llama models when handling Bengali language tasks. This experiment aims to explore potential improvements and provide better insights into the effectiveness of CoT in multilingual settings.

Table 4: Performance comparison of Chain of Thoughts (CoT) prompting (Prompt-2) versus Standard prompting for various large language models on the "SOMADHAN" dataset. All metrics are Accuracy (%). (*) represents that the accuracy is correct but the responses of the model was in English.

| **Models** | **Parameters** | **Standard** |  | **Chain of Thoughts (CoT)** |  |
| --- | --- | --- | --- | --- | --- |
| **Zero Shot** | **Few (5) Shot** | **Zero Shot** | **Few (5) Shot** |  |  |
| deepseek-r1-distill-qwen | 32B | 39.0* | 44.0* | $48.0^{*}_{(+9.0)}$ | $\textbf{51.0*}_{(+7.0)}$ |
| deepseek-r1-distill-llama | 70B | 56.0 | 60.0 | $62.0_{(+6.0)}$ | $\textbf{66.0}_{(+6.0)}$ |
| qwen-2.5 | 32B | 51.0 | 68.0 | $70.0_{(+19.0)}$ | $\textbf{71.0}_{(+3.0)}$ |
| qwen-qwq | 32B | 24.0* | 29.0* | $33.0*_{(+9.0)}$ | $\textbf{35.0*}_{(+6.0)}$ |
| llama3 | 8B | **47.0*** | 33.0 | $36.0_{(-11.0)}$ | $33.0_{(+0.0)}$ |
| 70B | 70.0* | 67.0 | $66.0_{(-4.0)}$ | $\textbf{73.0}_{(+6.0)}$ |  |
| llama-3.1 | 8B | **48.0*** | 49.0 | $32.0_{(-16.0)}$ | $36.0_{(-13.0)}$ |
| llama-3.2 | 1B | **4.0** | 0.0 | $3.0_{(-1.0)}$ | $0.0_{(+0.0)}$ |
| 3B | **25.0** | 23.0 | $18.0_{(-7.0)}$ | $16.0_{(-7.0)}$ |  |
| llama-3.3 | 70B | 76.0 | 78.0 | $83.0_{(+7.0)}$ | $\textbf{88.0}_{(+10.0)}$ |

In Table 4, we incorporated Prompt Style 2 to further analyze the performance of various LLM models on the SOMADHAN dataset, comparing standard prompting with Chain of Thoughts (CoT) prompting in both zero-shot and few-shot settings. The aim of this experiment was to determine whether Prompt Style 2 could improve accuracy, particularly for Llama series models and newer models from the Deepseek and Qwen series.

For the Deepseek-r1-distill-qwen model, the highest accuracy of 51% was achieved with CoT and few-shot prompting, showing a significant improvement over the 44% accuracy observed with standard few-shot prompting. However, it is important to note that all responses were in English, which deviates from the desired output in Bengali. Even with Chain of Thought and few-shot prompting, the response language format could not be improved. Similarly, the Deepseek-r1-distill-llama model achieved an impressive **66%** accuracy with CoT and few-shot prompting, a 7% increase over the standard few-shot performance of 60%. Unlike the previous Deepseek model, this model’s responses were in Bengali, aligning with the intended language output.

For the Qwen-2.5 model with 32 billion parameters, the highest accuracy of **71%** was achieved using Chain of Thought with few-shot prompting. This represents a 3% improvement compared to the 68% accuracy observed with standard few-shot prompting. On the other hand, the Qwen-qwq model, despite incorporating Chain of Thought and few-shot prompting, could not generate responses in Bengali. All responses from this model were in English, indicating that the language adaptation was not achieved even with the use of Chain of Thought.

The Llama-3 model with 8 billion parameters did not achieve better results when Chain of Thought (CoT) prompting was introduced. The highest accuracy was achieved with standard prompting in the zero-shot setting, which reached 47%. Instead of increasing accuracy, the use of Chain of Thought actually decreased the accuracy percentage. Furthermore, despite this accuracy, all responses were in English rather than Bengali, which deviates from the intended output. On the other hand, the Llama-3 model with 70 billion parameters performed better, achieving 73% accuracy compared to 67% with standard prompting, reflecting a 6% improvement with the use of CoT. The smaller model (8B) again struggled with Chain of Thought prompting even with a change in Prompt style, possibly due to its limited capacity for processing more intricate tasks or adapting to Bengali. The larger Llama-3 (70B), however, demonstrated a noticeable improvement with the new prompt style. This suggests that parameter size and prompt play a crucial role in the effectiveness of Chain of Thought prompting, especially when dealing with multi-step reasoning and language adaptation. The Llama-3.1 (8B), Llama-3.2 (1B), and Llama-3.2 (3B) models also did not show any improvements with the introduction of Chain of Thought (CoT) prompting. In fact, their accuracy remained below expectations, and in some cases, even decreased. The Llama-3.1 (8B) model, for instance, still achieved its highest accuracy with standard zero-shot prompting (48%), and CoT prompted a decrease in accuracy. Similarly, Llama-3.2 (1B) and Llama-3B also failed to demonstrate any notable improvements with and without CoT prompting, and their performance remained subpar in both zero-shot and few-shot settings. Even with the introduction of Prompt Style 2, Llama-3.3 (70B) continues to achieve the highest accuracy, reaching an impressive **88%** on our proposed dataset. This performance was attained with the inclusion of Chain of Thought (CoT) and few-shot prompting, showing a remarkable 10% improvement over the standard few-shot prompting accuracy of 78%. This substantial increase highlights the significant benefits of applying CoT prompting to advanced models like Llama-3.3, demonstrating its effectiveness in handling complex reasoning tasks. The model’s ability to achieve the highest accuracy, even with the new prompt style, further underscores the potential of CoT for enhancing model performance, particularly for larger, more capable models like Llama-3.3.

The Chain of Thought (CoT) prompting has proven to be a powerful approach in solving complex reasoning tasks, particularly in the domain of mathematical problems in Bengali. By breaking down intricate problems into smaller, manageable steps, CoT enables the models to better understand the logical structure of the task and produce more accurate solutions. In our experiments, CoT significantly enhanced the performance of larger models like GPT-4o and Llama-3.3, demonstrating its ability to handle multi-step reasoning. Moreover, the introduction of different prompt styles, such as Prompt Style 2, has further improved the efficacy of CoT by better aligning the model’s responses with the intended language output. This highlights the importance of fine-tuning both the prompting techniques and the model parameters to optimize performance, particularly in multilingual settings like Bengali, where language-specific nuances can significantly impact the model’s ability to reason and generate accurate answers. By strategically incorporating CoT with an appropriate prompt style, we can enhance the model’s capacity to tackle more complex tasks with higher accuracy and language adaptation, thus improving overall performance in real-world applications.

### 7.2 LoRA Fintune based results

Table 5: Ablation Study with three variations of LoRA finetuning on SOMADHAN dataset. All metrics are Accuracy (%).

| **Parameter** | *Baseline* | *Higher Rank* *with Dropout* | *Memory Efficient* *with Lower Batch Size* |
| --- | --- | --- | --- |
| *Higher Rank* |  |  |  |
| *with Dropout* |  |  |  |
| *Memory Efficient* |  |  |  |
| *with Lower Batch Size* |  |  |  |
| **LoRA Parameters** |  |  |  |
| r | 16 | 32 | 16 |
| lora alpha | 16 | 32 | 16 |
| lora dropout | 0 | 0.1 | 0.1 |
| target modules | {q_proj, k_proj, v_proj, o_proj, gate_proj, up_proj, down_proj} | {q_proj, k_proj, v_proj, o_proj} | {q_proj, v_proj, o_proj} |
| {q_proj, k_proj, v_proj, |  |  |  |
| o_proj, gate_proj, |  |  |  |
| up_proj, down_proj} |  |  |  |
| {q_proj, k_proj, |  |  |  |
| v_proj, o_proj} |  |  |  |
| {q_proj, v_proj, |  |  |  |
| o_proj} |  |  |  |
| use gradient checkpointing | unsloth | True | True |
| use gradient |  |  |  |
| checkpointing |  |  |  |
| **Training Arguments** |  |  |  |
| learning rate | 2e-4 | 1e-4 | 2e-4 |
| per device train batch size | 2 | 4 | 1 |
| per device train |  |  |  |
| batch size |  |  |  |
| gradient accumulation steps | 4 | 2 | 8 |
| gradient accumulation |  |  |  |
| steps |  |  |  |
| warmup steps | 5 | 10 | 5 |
| max steps | 60 | 100 | 60 |
| **Performance** | **13.0** | **12.0** | **17.0** |

From Table 5, **Baseline Configuration (Finetune 1):** This setup, characterized by a rank of 16, no dropout, and a moderate learning rate of 2e-4, achieved an accuracy of 13%. The simplicity of this configuration likely facilitated quicker optimization but also increased the risk of overfitting due to the lack of regularization. The moderate parameters provided a reference point for evaluating more complex setups, showing the limitations of basic fine-tuning without dropout.

**Higher Rank with Dropout (Finetune 2):** Incorporating a higher rank (32) and dropout (0.1), this configuration aimed to increase model capacity and regularization. However, it achieved a slightly lower accuracy of 12%, despite its cautious learning rate of 1e-4. This result suggests that the added complexity and regularization may not align well with the dataset’s requirements, possibly due to over-parameterization or insufficient data to fully utilize the additional capacity.

**Memory-Efficient with Lower Batch Size (Finetune 3):** The third configuration utilized memory-efficient adjustments, including a lower batch size and increased gradient accumulation steps, alongside a higher learning rate of 2e-4. This setup achieved the highest accuracy of 17%. The reduced batch size likely allowed for better gradient updates, while the increased accumulation steps improved learning stability. The higher learning rate might have further facilitated effective convergence by optimizing balancing and learning dynamics.

### 7.3 Gpt-3.5 Finetune result

Table 6: Performance comparison of finetuned Gpt-3.5 with Gpt-4o. All metrics are Accuracy (%).

| **Models** | **Learning Rate** | **Epochs** | **Performance** |
| --- | --- | --- | --- |
| Gpt-3.5 turbo-0125 | 0.1 | 5 | 12.0 |
| 10 | 23.0 |  |  |
| 15 | 12.0 |  |  |
| Gpt-4o (Standard Prompting Zero Shot) | - | - | 79.0 |
| Gpt-4o |  |  |  |
| (Standard Prompting |  |  |  |
| Zero Shot) |  |  |  |

Table 6 presents a performance comparison between the fine-tuned GPT-3.5 (turbo-0125) and GPT-4o, evaluated using standard zero-shot prompting. The results reveal notable differences in accuracy. To build the fine-tuned model, we utilized 50 examples with appropriate instructions, including explicit chain-of-thought reasoning for complex problems. This approach ensured that the model not only provided answers but also demonstrated the reasoning process behind solving math problems. The examples followed the JSONL file format as outlined in the OpenAI API documentation. Figure 13 illustrates an example of how the JSON file was structured to create the fine-tuned model. Fine-tuning GPT-3.5 with a learning rate of 0.1 over 10 epochs achieved the best performance, with an accuracy of 23.4%. However, increasing the number of epochs from 10 to 15 did not yield any further improvements, as the model’s performance plateaued at 12.6%, which was equivalent to the performance achieved at 5 epochs. This suggests that fine-tuning for a higher number of epochs may lead to diminishing returns or potential overfitting.

In contrast, GPT-4o, which was not fine-tuned but instead evaluated using its standard zero-shot prompting capability, demonstrated a significantly superior performance of 79.2%. This highlights GPT-4o’s inherent ability to generalize across tasks without the need for task-specific fine-tuning, significantly outperforming GPT-3.5, even after fine-tuning.

Appendix A illustrates the OpenAI Playground examples and their outputs and presents the responses of Llama 3.3 on Bengali Math Word Problems, and Appendix B showcases the correct and incorrect responses of GPT models on Bengali Math Word Problems.

## 8 Conclusion and Future Work

In this study, we presented a novel approach for solving Bengali Math Word Problems (MWPs) using Large Language Models (LLMs) with Chain of Thought (CoT) prompting. We introduced the SOMADHAN dataset, specifically designed to address Bengali MWPs requiring complex reasoning and multi-step solutions. Our experiments demonstrated that CoT prompting significantly improved the performance of LLMs, particularly for reasoning-intensive tasks in Bengali, a low-resource language. Among the models evaluated, Llama-3.3 outperformed all other models, achieving the highest accuracy of 88% with CoT and few-shot prompting. The GPT-4o model, with its substantial number of parameters, also performed exceptionally well, showing high accuracy in both zero-shot and few-shot settings. Additionally, we leveraged Low-Rank Adaptation (LoRA) fine-tuning techniques to optimize large models for Bengali MWPs. Our findings contribute to advancing the field of Bengali language processing and educational technologies, providing a foundation for future work in multilingual problem-solving tasks.

While our approach showed promising results, several limitations need to be acknowledged. First, due to resource constraints and token costs, we limited our evaluation to 1000 testing samples from both the SOMADHAN and PatiGonit datasets. This reduced sample size might have impacted the generalizability of the results, and future studies could benefit from evaluating a larger subset of the dataset. Additionally, while CoT prompting improved model performance in many cases, the language adaptation for smaller models, particularly the LLaMA series, was not optimal. Models such as Llama-3 (8B) struggled to effectively solve Bengali MWPs, indicating that smaller models may not perform as well as larger ones when it comes to complex reasoning tasks in low-resource languages. The reliance on English responses for some models, even after incorporating CoT prompting, also highlights the challenge of multilingual task adaptation.

For future research, expanding the SOMADHAN dataset to include a larger variety of Bengali Math Word Problems with more diverse reasoning steps could improve model training and evaluation. Future work should also focus on the development of even more efficient fine-tuning strategies, such as further optimizations of Low-Rank Adaptation (LoRA), to handle the increasing complexity of language models without incurring high computational costs. Investigating methods to ensure better language output alignment in multilingual models, such as fine-tuning for Bengali language generation, would be an essential step toward improving the overall effectiveness of LLMs in real-world applications.

#### Author Contributions

**Bidyarthi Paul:** Methodology, Writing-Original draft, Visualization, Validation **Jalisha Jashim Era:** Methodology, Investigation, Writing-Original draft, Conceptualization **Mirazur Rahman Zim:** Data Curation, Resources, Visualization **Tahmid Sattar Aothoi:** Data Curation, Software, Visualization **Mr. Faisal Muhammad Shah:** Supervision, Writing-review& editing

#### Acknowledgments

This research did not receive any specific grant from funding agencies in the public, commercial, or not-for-profit sectors.

## Appendix A Prompting in OpenAI Playground and their Output examples along with Response of Llama 3.3 on Bengali Math Word Problems

Figure 15: SOMADHAN dataset, Prompting and Output in OpenAI Playground *(image not included; see the original paper)*

Figure 16: PatiGonit dataset, Prompting and Output in OpenAI Playground *(image not included; see the original paper)*

Figure 17: Response generated by LLaMA 3.3 model on a Bengali Math Word Problem using Chain-of-Thought reasoning. *(image not included; see the original paper)*

## Appendix B Correct and Incorrect Responses of GPT Models on Bengali Math Word Problems

Figure 18: Example of correct chains of thought produced by the GPT-3.5 for the SOMADHAN dataset for Few Shot *(image not included; see the original paper)*

Figure 19: Example of correct chains of thought produced by the GPT-4o for the SOMADHAN dataset for Few Shot *(image not included; see the original paper)*

Figure 20: Example of correct chains of thought produced by the GPT-3.5 for the SOMADHAN dataset for Fine Tuning *(image not included; see the original paper)*

## References

1. Gulsum Yigit and Mehmet Fatih Amasyali. Enhancing multiple-choice question answering through sequential fine-tuning and curriculum learning strategies. *Knowledge and Information Systems*, 65(11):5025–5042, 2023.
2. Linjuan Wu, Peiyun Wu, and Xiaowang Zhang. A seq2seq-based approach to question answering over knowledge bases. In *Semantic Technology: 9th Joint International Conference, JIST 2019, Hangzhou, China, November 25–27, 2019, Revised Selected Papers 9*, pages 170–181. Springer, 2020.
3. Anna Rogers, Matt Gardner, and Isabelle Augenstein. Qa dataset explosion: A taxonomy of nlp resources for question answering and reading comprehension. *ACM Computing Surveys*, 55:1 – 45, 2021.
4. Gulsum Yigit and Mehmet Fatih Amasyali. Ask me: A question answering system via dynamic memory networks. *2019 Innovations in Intelligent Systems and Applications Conference (ASYU)*, pages 1–5, 2019.
5. Zhipeng Xie and Shichao Sun. A goal-driven tree-structured neural model for math word problems. In *International Joint Conference on Artificial Intelligence*, 2019.
6. Jipeng Zhang, Roy Ka-Wei Lee, Ee-Peng Lim, Wei Qin, Lei Wang, Jie Shao, and Qianru Sun. Teacher-student networks with multiple decoders for solving math word problem. In *International Joint Conference on Artificial Intelligence*, 2020.
7. Zhenwen Liang, Jipeng Zhang, Lei Wang, Wei Qin, Yunshi Lan, Jie Shao, and Xiangliang Zhang. Mwp-bert: Numeracy-augmented pre-training for math word problem solving. In *NAACL-HLT*, 2021.
8. Lei Wang, Dongxiang Zhang, Jipeng Zhang, Xing Xu, Lianli Gao, Bing Tian Dai, and Heng Tao Shen. Template-based math word problem solvers with recursive neural networks. In *AAAI Conference on Artificial Intelligence*, 2019.
9. Jipeng Zhang, Lei Wang, Roy Ka-Wei Lee, Yi Bin, Yan Wang, Jie Shao, and Ee-Peng Lim. Graph-to-tree learning for solving math word problems. In *Annual Meeting of the Association for Computational Linguistics*, 2020.
10. Yibin Shen and Cheqing Jin. Solving math word problems with multi-encoders and multi-decoders. In *International Conference on Computational Linguistics*, 2020.
11. Edward A Feigenbaum. Some challenges and grand challenges for computational intelligence. *Journal of the ACM (JACM)*, 50(1):32–40, 2003.
12. Anish Kumar Nayak, Rajeev Patwari, and Viswanathan Subramanian. Mathbot–a deep learning based elementary school math word problem solver. *https://www. semanticscholar. org/paper/MathBot-% E2*, 80:7.
13. Karl Cobbe, Vineet Kosaraju, Mohammad Bavarian, Mark Chen, Heewoo Jun, Lukasz Kaiser, Matthias Plappert, Jerry Tworek, Jacob Hilton, Reiichiro Nakano, et al. Training verifiers to solve math word problems. *arXiv preprint arXiv:2110.14168*, 2021.
14. Jack W Rae, Sebastian Borgeaud, Trevor Cai, Katie Millican, Jordan Hoffmann, Francis Song, John Aslanides, Sarah Henderson, Roman Ring, Susannah Young, et al. Scaling language models: Methods, analysis & insights from training gopher. *arXiv preprint arXiv:2112.11446*, 2021.
15. Jason Wei, Xuezhi Wang, Dale Schuurmans, Maarten Bosma, Fei Xia, Ed Chi, Quoc V Le, Denny Zhou, et al. Chain-of-thought prompting elicits reasoning in large language models. *Advances in neural information processing systems*, 35:24824–24837, 2022.
16. Wikipedia. List of languages by total number of speakers, 2024. Accessed: 2024-11-22.
17. OpenAI. Gpt-4o: A new multimodal ai model, 2024. Accessed: 2024-06-14.
18. OpenAI. Gpt-3.5 turbo model documentation, 2023. Accessed: 2024-06-14.
19. Meta AI. Llama 3: Open and efficient foundation language models, 2024. Accessed: 2024-06-14.
20. DeepSeek. Deepseek platform documentation, 2025. Accessed: 2025-03-14.
21. Qwen. Qwen chat interface, 2025. Accessed: 2025-03-14.
22. Jalisha Jashim Era, Bidyarthi Paul, Tahmid Sattar Aothoi, Mirazur Rahman Zim, and Faisal Muhammad Shah. Empowering bengali education with ai: Solving bengali math word problems through transformer models. In *2024 27th International Conference on Computer and Information Technology (ICCIT)*, pages 909–914. IEEE, 2024.
23. Yan Wang, Xiaojiang Liu, and Shuming Shi. Deep neural solver for math word problems. In *Proceedings of the 2017 conference on empirical methods in natural language processing*, pages 845–854, 2017.
24. Lei Wang, Yan Wang, Deng Cai, Dongxiang Zhang, and Xiaojiang Liu. Translating a math word problem to an expression tree. *arXiv preprint arXiv:1811.05632*, 2018.
25. Biao Zhang, Deyi Xiong, Jinsong Su, Hong Duan, and Min Zhang. Variational neural machine translation. *arXiv preprint arXiv:1605.07869*, 2016.
26. Danqing Huang, Jing Liu, Chin-Yew Lin, and Jian Yin. Neural math word problem solver with reinforcement learning. In *Proceedings of the 27th International Conference on Computational Linguistics*, pages 213–223, 2018.
27. Jipeng Zhang, Lei Wang, Roy Ka-Wei Lee, Yi Bin, Yan Wang, Jie Shao, and Ee-Peng Lim. Graph-to-tree learning for solving math word problems. In *Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics*, pages 3928–3937, 2020.
28. Shucheng Li, Lingfei Wu, Shiwei Feng, Fangli Xu, Fengyuan Xu, and Sheng Zhong. Graph-to-tree neural networks for learning structured input-output translation with applications to semantic parsing and math word problem. *arXiv preprint arXiv:2004.13781*, 2020.
29. Yibin Shen and Cheqing Jin. Solving math word problems with multi-encoders and multi-decoders. In *Proceedings of the 28th International Conference on Computational Linguistics*, pages 2924–2934, 2020.
30. Zhenwen Liang, Jipeng Zhang, Lei Wang, Wei Qin, Yunshi Lan, Jie Shao, and Xiangliang Zhang. Mwp-bert: Numeracy-augmented pre-training for math word problem solving. *arXiv preprint arXiv:2107.13435*, 2021.
31. Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. Bert: Pre-training of deep bidirectional transformers for language understanding. *arXiv preprint arXiv:1810.04805*, 2018.
32. Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. Roberta: A robustly optimized bert pretraining approach. *arXiv preprint arXiv:1907.11692*, 2019.
33. Alec Radford, Jeffrey Wu, Rewon Child, David Luan, Dario Amodei, Ilya Sutskever, et al. Language models are unsupervised multitask learners. *OpenAI blog*, 1(8):9, 2019.
34. Peter Clark, Oyvind Tafjord, and Kyle Richardson. Transformers as soft reasoners over language. *arXiv preprint arXiv:2002.05867*, 2020.
35. Mohammed Saeed, Naser Ahmadi, Preslav Nakov, and Paolo Papotti. Rulebert: Teaching soft rules to pre-trained language models. *arXiv preprint arXiv:2109.13006*, 2021.
36. Zhengzhong Liang, Steven Bethard, and Mihai Surdeanu. Explainable multi-hop verbal reasoning through internal monologue. In *Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies*, pages 1225–1250, 2021.
37. Zhenwen Liang, Jipeng Zhang, Lei Wang, Wei Qin, Yunshi Lan, Jie Shao, and Xiangliang Zhang. Mwp-bert: Numeracy-augmented pre-training for math word problem solving. *arXiv preprint arXiv:2107.13435*, 2021.
38. Syed Rifat Raiyan, Md Nafis Faiyaz, Shah Md Jawad Kabir, Mohsinul Kabir, Hasan Mahmud, and Md Kamrul Hasan. Math word problem solving by generating linguistic variants of problem statements. *arXiv preprint arXiv:2306.13899*, 2023.
39. Lei Wang, Yan Wang, Deng Cai, Dongxiang Zhang, and Xiaojiang Liu. Translating a math word problem to an expression tree. *arXiv preprint arXiv:1811.05632*, 2018.
40. Zhipeng Xie and Shichao Sun. A goal-driven tree-structured neural model for math word problems. In *Ijcai*, pages 5299–5305, 2019.
41. Oishik Chatterjee, Isha Pandey, Aashish Waikar, Vishwajeet Kumar, and Ganesh Ramakrishnan. Warm: A weakly (+ semi) supervised model for solving math word problems. *arXiv preprint arXiv:2104.06722*, 2021.
42. Yifei Li, Zeqi Lin, Shizhuo Zhang, Qiang Fu, Bei Chen, Jian-Guang Lou, and Weizhu Chen. On the advance of making language models better reasoners, 2022b. *URL https://arxiv.org/abs/2206.02336*.
43. Xuezhi Wang, Jason Wei, Dale Schuurmans, Quoc Le, Ed Chi, Sharan Narang, Aakanksha Chowdhery, and Denny Zhou. Self-consistency improves chain of thought reasoning in language models. *arXiv preprint arXiv:2203.11171*, 2022.
44. Howard Chen, Jacqueline He, Karthik Narasimhan, and Danqi Chen. Can rationalization improve robustness? *arXiv preprint arXiv:2204.11790*, 2022.
45. Braden Hancock, Martin Bringmann, Paroma Varma, Percy Liang, Stephanie Wang, and Christopher Ré. Training classifiers with natural language explanations. In *Proceedings of the conference. Association for Computational Linguistics. Meeting*, volume 2018, page 1884. NIH Public Access, 2018.
46. Dheeru Dua, Sameer Singh, and Matt Gardner. Benefits of intermediate annotations in reading comprehension. In *Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics*, pages 5627–5634, 2020.
47. Omar Zaidan, Jason Eisner, and Christine Piatko. Using “annotator rationales” to improve machine learning for text categorization. In *Human language technologies 2007: The conference of the North American chapter of the association for computational linguistics; proceedings of the main conference*, pages 260–267, 2007.
48. Huihan Yao, Ying Chen, Qinyuan Ye, Xisen Jin, and Xiang Ren. Refining language models with compositional explanations. *Advances in Neural Information Processing Systems*, 34:8954–8967, 2021.
49. Peter Hase and Mohit Bansal. When can models learn from explanations? a formal framework for understanding the roles of explanation data. *arXiv preprint arXiv:2102.02201*, 2021.
50. Yuling Gu, Bhavana Dalvi Mishra, and Peter Clark. Dream: Uncovering mental models behind language models. NAACL, 2022.
51. Jacob Andreas, Dan Klein, and Sergey Levine. Learning with latent language. *arXiv preprint arXiv:1711.00482*, 2017.
52. Oana-Maria Camburu, Tim Rocktäschel, Thomas Lukasiewicz, and Phil Blunsom. e-snli: Natural language inference with natural language explanations. *Advances in Neural Information Processing Systems*, 31, 2018.
53. Nazneen Fatema Rajani, Bryan McCann, Caiming Xiong, and Richard Socher. Explain yourself! leveraging language models for commonsense reasoning. *arXiv preprint arXiv:1906.02361*, 2019.
54. Eric Zelikman, Yuhuai Wu, Jesse Mu, and Noah Goodman. Star: Bootstrapping reasoning with reasoning. *Advances in Neural Information Processing Systems*, 35:15476–15488, 2022.
55. Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, et al. Language models are few-shot learners. *Advances in neural information processing systems*, 33:1877–1901, 2020.
56. Brian Lester, Rami Al-Rfou, and Noah Constant. The power of scale for parameter-efficient prompt tuning. *arXiv preprint arXiv:2104.08691*, 2021.
57. Jason Wei, Maarten Bosma, Vincent Y Zhao, Kelvin Guu, Adams Wei Yu, Brian Lester, Nan Du, Andrew M Dai, and Quoc V Le. Finetuned language models are zero-shot learners. *arXiv preprint arXiv:2109.01652*, 2021.
58. Victor Sanh, Albert Webson, Colin Raffel, Stephen H Bach, Lintang Sutawika, Zaid Alyafeai, Antoine Chaffin, Arnaud Stiegler, Teven Le Scao, Arun Raja, et al. Multitask prompted training enables zero-shot task generalization. *arXiv preprint arXiv:2110.08207*, 2021.
59. Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, et al. Training language models to follow instructions with human feedback. *Advances in neural information processing systems*, 35:27730–27744, 2022.
60. Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J Liu. Exploring the limits of transfer learning with a unified text-to-text transformer. *Journal of machine learning research*, 21(140):1–67, 2020.
61. Yizhong Wang, Swaroop Mishra, Pegah Alipoormolabashi, Yeganeh Kordi, Amirreza Mirzaei, Anjana Arunkumar, Arjun Ashok, Arut Selvan Dhanasekaran, Atharva Naik, David Stap, et al. Super-naturalinstructions: Generalization via declarative instructions on 1600+ nlp tasks. *arXiv preprint arXiv:2204.07705*, 2022.
62. Kabir Ahuja, Harshita Diddee, Rishav Hada, Millicent Ochieng, Krithika Ramesh, Prachi Jain, Akshay Nambi, Tanuja Ganu, Sameer Segal, Maxamed Axmed, et al. Mega: Multilingual evaluation of generative ai. *arXiv preprint arXiv:2303.12528*, 2023.
63. OpenAI. Fine-tuning gpt-3.5 models, 2023. Accessed: 2024-06-14.
64. Edward J Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. Lora: Low-rank adaptation of large language models. *arXiv preprint arXiv:2106.09685*, 2021.
65. Hugging Face. Lora: Low-rank adaptation of large language models, 2024. Accessed: 2024-06-14.

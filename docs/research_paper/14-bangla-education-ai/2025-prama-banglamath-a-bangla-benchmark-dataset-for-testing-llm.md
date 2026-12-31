---
title: "BanglaMATH : A Bangla benchmark dataset for testing LLM mathematical reasoning at grades 6, 7, and 8"
authors: ["Tabia Tanzin Prama", "Christopher M. Danforth", "Peter Sheridan Dodds"]
year: 2025
venue: "arXiv preprint (check for a later peer-reviewed version)"
doi: ""
url: "https://arxiv.org/abs/2510.12836"
licence: "CC BY 4.0"
content: full-text
scope: bangladesh
theme: 14-bangla-education-ai
source: "arXiv (PDF, converted automatically)"
retrieved: 2026-12-31
---

# BanglaMATH : A Bangla benchmark dataset for testing LLM mathematical reasoning at grades 6, 7, and 8

**Authors:** Tabia Tanzin Prama, Christopher M. Danforth, Peter Sheridan Dodds  
**Year:** 2025  
**Published in:** arXiv preprint (check for a later peer-reviewed version)  
**Link:** <https://arxiv.org/abs/2510.12836>  
**Licence:** CC BY 4.0  
**Content:** Full text. Converted automatically from a PDF or Word file, so check tables and equations against the original. Images left out.

---

## **BanglaMATH : A Bangla benchmark dataset for testing LLM mathematical reasoning at grades 6, 7, and 8** 

**Tabia Tanzin Prama**<sup>**1,2,3,5**</sup> **, Christopher M. Danforth**<sup>**1,2,3,4**</sup> **, Peter Sheridan Dodds**<sup>**1,2,3,5,6**</sup> 

1Computational Story Lab, 2Vermont Complex Systems Institute, 

3Vermont Advanced Computing Center, 

4Department of Mathematics and Statistics, 5Department of Computer Science, University of Vermont, Burlington, VT 05405, USA 

6Santa Fe Institute, 1399 Hyde Park Rd, Santa Fe, NM 87501, USA 

### **Abstract** 

Large Language Models (LLMs) have tremendous potential to play a key role in supporting mathematical reasoning, with growing use in education and AI research. However, most existing benchmarks are limited to English, creating a significant gap for low-resource languages. For example, Bangla is spoken by nearly 250 million people who would collectively benefit from LLMs capable of native fluency. To address this, we present BanglaMATH, a dataset of 1.7k Bangla math word problems across topics such as Arithmetic, Algebra, Geometry, and Logical Reasoning, sourced from Bangla elementary school workbooks and annotated with details like grade level and number of reasoning steps. We have designed BanglaMATH to evaluate the mathematical capabilities of both commercial and opensource LLMs in Bangla, and we find that Gemini 2.5 Flash and DeepSeek V3 are the only models to achieve strong performance, with _≥_ 80% accuracy across three elementary school grades. Furthermore, we assess the robustness and language bias of these top-performing LLMs by augmenting the original problems with distracting information, and translating the problems into English. We show that both LLMs fail to maintain robustness and exhibit significant performance bias in Bangla. Our study underlines current limitations of LLMs in handling arithmetic and mathematical reasoning in low-resource languages, and highlights the need for further research on multilingual and equitable mathematical understanding. Dataset link: [https://github.com/BanglaMATH](https://github.com/TabiaTanzin/BanglaMATH-A-Bangla-benchmark-dataset-for-testing-LLM-mathematical-reasoning-at-grades-6-7-and-8.git) 

### **1 Introduction** 

Mathematical reasoning is one of the cornerstones of human intelligence and remains a critical focus in the pursuit of artificial intelligence (AI). As AI continues to evolve, empowering machines with a deep and comprehensive understanding of mathematics not only showcases technological advancement but also represents a key milestone toward developing more generalized and capable AI systems. Recently, the emergence of Large Language Models (LLMs) 

has significantly reshaped the AI landscape, establishing them as powerful tools for automating complex tasks. LLMs have demonstrated remarkable proficiency in mathematical problem-solving (RomeraParedes et al., 2023; Imani et al., 2023), prompting extensive evaluations of their capabilities across a variety of domains (Liu et al., 2023; Deng et al., 2024; Wu et al., 2023). Notably, LLMs such as ChatGPT (Ouyang et al., 2022) along with (Taylor et al., 2022) have shown impressive performance in generating and interpreting natural language, while the more recent GPT-4 (OpenAI, 2023; Bubeck et al., 2023) has set new standards in both linguistic and logical tasks. 

The capacity to understand and solve mathematical problems is an especially desirable trait for LLMs, with wide-ranging applications in education, science, and industry. However, evaluating their mathematical competence is inherently challenging. While numerous benchmark datasets have been developed to assess mathematical reasoning (Cobbe et al., 2021; Amini et al., 2019; Hendrycks et al., 2021), most are limited to the English language, with a few available in Chinese (Zhang et al., 2023a,b; Zhao et al., 2020; Zhou et al., 2023). Mathematical reasoning in Bangla, despite the widespread use of LLMs by Bangla-speaking communities for educational purposes, remains largely unexplored. 

To address this gap, we introduce the Bangla Mathmatical Benchmark (BanglaMATH) dataset which consists of 1.7k elementary school level math problems from Bangladesh, the first benchmark dataset designed specifically to evaluate mathematical reasoning in Bangla. The BanglaMATH dataset comprises 1.7k elementary-level math word problems sourced from authentic Bangla workbooks and examination materials. The dataset includes multiple-choice questions, logical puzzles, and descriptive reasoning problems, each annotated with question type metadata to facilitate fine-grained evaluation. In Figure 1, we display an example problem from the dataset, in Bangla and English, with the correct (human) answer and and an incorrect one from ChatGPT. We posit that the evaluation of LLMs should mirror that of human learners, 

which would allow us to convey results in a manner that is more intuitive and accessible. 

We assess the performance of several widely used Large Language Models (LLMs)—including both commercial APIs and open-source models— on the BanglaMATH dataset. Each problem in BanglaMATH is annotated with grade-level information, allowing us to conduct fine-grained evaluations similar to stating “ChatGPT scored 72 out of 100 in a sixth-grade math exam.” 

Our results show that Gemini 2.5 Flash and DeepSeek V3 consistently achieve high performance (accuracy _≥_ 80%) across all three elementary school grade levels. We evaluate model performance across varying levels of arithmetic and reasoning complexity, and observe that accuracy significantly decreases as problem complexity increases. We also examine the robustness of these models by injecting distracting information into the math problems. Our findings reveal that both of the top-performing models (Gemini 2.5 Flash and DeepSeek V3) are easily misled by the presence of such irrelevant information, resulting in incorrect reasoning and answers. To further investigate language bias in LLMs, we translate the BanglaMATH dataset into English and re-evaluate the top-performing models (Gemini 2.5 Flash and DeepSeek V3). Interestingly, both models show an improvement in accuracy by _≥_ 6.5% when tested on the English-translated version, highlighting a performance disparity for low-resource languages like Bangla. 

### **2 BanglaMATH Dataset** 

We can frame our work as being driven by the question: 

Do LLMs have the ability to perform mathematical reasoning in Bangla? 

To address this, we introduce the BanglaMATH dataset, specifically designed to evaluate LLMs on a diverse set of mathematical problems written in Bangla. Our focus spans across various categories of mathematics, including Arithmetic, Algebra, Geometry, and Logical Reasoning, to provide a comprehensive assessment of LLMs’ general-purpose reasoning and arithmetic capabilities. 

#### **2.1 Data Collection** 

The mathematical question dataset is compiled from a wide range of elementary school level sources, such as school exercise books, quizzes, and exam equations. The original materials are primarily in PDF or Microsoft Word formats. These were converted 

into plain text using automated tools where possible, with manual transcription performed by human annotators when necessary. Since our interest lies solely in text-based word problems, we excluded any questions requiring visual or graphic interpretation. All collected questions undergo a rigorous pre-processing pipeline, including de-duplication and cleaning. This is followed by multiple rounds of human validation by the authors to ensure the quality and accuracy of the dataset. 

**Data annotation.** Each problem in the dataset is annotated with several attributes, including grade level, answer, number of reasoning steps, explanations, and the number of digits involved. We provide a statistical summary of the BanglaMATH benchmark dataset in Table 1. 

|Grade|Size|Steps|Digits|Length|
|---|---|---|---|---|
|Eight|516|2.19|2.26|10.17|
|Seven|679|1.82|2.09|8.99|
|Six|508|1.69|1.41|7.78|

Table 1: Statistics of the BanglaMATH dataset. “Length” denotes the average problem length in terms of the number of words. “Steps” indicates the average number of reasoning steps required to solve a problem. “Digits” refers to the average number of digits involved in each problem’s solution. 

**Grade.** Each math problem in the dataset is annotated with its corresponding elementary school grade. This information was collected while gathering subsets of problems specific to each grade, enabling more targeted and accurate grade-level evaluation. 

**Ground Truth Answer.** For each problem, we also annotate the ground-truth answer. Most of the answers are standalone numericals—integers, decimals, fractions, or percentages. A small proportion of questions, however, have descriptive answers. Among all problems, 9.63% require descriptive answers, while 90.37% can be answered with a single-word numerical response. We do not provide the reasoning process leading to the answer, as our dataset is intended solely for test purposes. 

**Number of Steps.** Additionally, for each problem, we manually annotate the number of reasoning steps required to solve it. For the majority of problems, human annotators can easily reach consensus on the number of steps. In a few cases, the number of steps may vary depending on the specific solution considered, but this ambiguity affects only a small fraction of the dataset and should not pose a significant issue. We use the number of reasoning steps as a proxy for a problem’s complexity, which reflects the level of logical analysis and problem-solving strategies required 

Figure 1: An example from the BanglaMATH dataset illustrating a discrepancy between the correct human-provided explanation and the incorrect response generated by ChatGPT-4o (as of May 18, 2025). 

for a language model to arrive at the correct solution. Generally, more reasoning steps correspond to a more intricate thought process and provide more opportunities for the model to make errors or lose track of the problem’s structure. 

**Number of Digits.** To determine the number of digits, we identify the maximum base-10 length of any number appearing in the problem using Algorithm 1. Only digits 0–9 are counted; other symbols, such as decimal points, percent signs, and slashes, are ignored. 

#### **Algorithm 1** Compute Maximum Digit Count in a <u>Math Word Problem</u> 

- 1: **function** max_digit_count(problem_statement, answer) 

- 2: _N ←_ extract all numbers from _problem_statement_ as strings 

- 3: Append str( _answer_ ) to _N_ 

- 4: digit_counts _←_ [ len( _x_ ) for each _x ∈ N_ ] 

- 5: _D ←_ max(digit_counts) 

- 6: **return** _D_ 

- 7: **end function** 

For example, in the problem statement shown in Figure 1, the maximum number is 29, so the digit count is 2. Table 2 shows the annotated samples of BanglaMATH dataset. 

### **3 Experimental Setup** 

#### **3.1 Models** 

We evaluate a range of widely used LLMs capable of processing Bangla text and fine-tuned for generalpurpose reasoning tasks. These models, developed by various organizations, differ in architecture, size, and access methods—some are available via APIs, others through open-source model weights. 

- GPT-4 (OpenAI, 2023) (released on March 14, 2023) is a multimodal LLM that demonstrates human-level performance across a range of professional and academic benchmarks. Based on the Transformer architecture, it is pre-trained to predict the next token in a sequence and is capable of analyzing, reading, and generating up to 25,000 words (32,768 tokens) per input. The model is estimated to have 1.76 trillion parameters which is accessible via ChatGPT Plus and the OpenAI API. In this experiment, we utilized the OpenAI API to access and evaluate the GPT4 model. 

- LLaMA 4 (AI, 2025) (released April 5, 2025) is the latest model from Meta AI designed to enable more personalized and natively multimodal experiences. LLaMA 4 is available in two main versions: Llama 4 Scout, a 17-billion active parameter model with 16 experts, and Llama 4 Maverick, a 17-billion active parameter model 

Table 2: Sample problems with their English translations (not part of the dataset) and human annotations. The columns “Answer,” “#Steps,” and “#Digits” refer to the ground truth answer, number of reasoning steps, and the maximum number of digits in the problem, respectively 

|**Grade**|**Question (Bangla)**|**Question (English)**|**Answer**<br>**(Bangla)**|**Answer**<br>**(English)**|**#Steps**|**#Digits**|
|---|---|---|---|---|---|---|
|6|ডাক্তার<br>এক<br>েরািগেক<br>সকাল৬টােথেকদুপুর<br>১২টা<br>পযর্ন্ত<br>আধ<br>ঘন্টা<br>পরপর১িটেটবেলটেখেত<br>বলেলন।<br>েরাগীর<br>েমাট<br>কতিটেটবেলটপ্রেয়াজন?|The doctor asked a pa-<br>tient to take 1 tablet ev-<br>ery half hour from 6<br>AM to 12 PM. How<br>many tablets does the<br>patient need in total?|১৩টা|13|2|2|
|7|ট্র<br>একিট৫০০িমটারলম্বােট্র-<br>েনরগিত৬০িকেলািমটার<br>হেল,অধর্িকেলামীটারলম্বা<br>একিটেসতুপািড়িদেতেট্র-<br>নিটরকতক্ষণসময়লাগ-<br>েব?|If the speed of a 500 m<br>long train is 60 km/h,<br>how much time will it<br>take to cross a half km<br>long bridge?|১িমিনট|1 minute|2|3|
|8|প্রথম<br>সাতিট<br>েমৗিলক<br>সংখয্ারগড়িনণর্য়কর।<br>(ক) 5.60 (খ) 8.28 (গ)<br>7.42 (ঘ) 6.84|Find the average of the<br>first seven prime num-<br>bers. (a) 5.60 (b) 8.28<br>(c) 7.42 (d) 6.84|খ|B|3|1|
|8|যখন<br>একিট<br>আিটর্েকল<br>20% লােভিবিক্রহয়,<br>তখনএিটেথেকযখন<br>এিট20% হােরিবিক্রহয়<br>তারেচেয়60 টাকায়েবিশ<br>িবিক্রহয়।আিটর্েকলিটর<br>দামকত? (ক) 150 টাকা<br>(খ) 200 টাকা(গ) 140<br>টাকা(ঘ) 120 টাকা|When an article sells at<br>20% profit, it sells for<br>Rs.60 more than when<br>it sells at 20%.<br>How<br>much does the article<br>cost?<br>(a) Rs.150 (b)<br>Rs.200 (c) Rs.140 (d)<br>Rs.120|ক|A|3|3|
|6|েকােনাসংখয্াঅেঙ্করসা-<br>হােযয্েলখােকঅঙ্কপাতন<br>বেল?|What is Notation?|েকােনা<br>সংখয্া<br>অেঙ্কর<br>সাহােযয্<br>েলখােক<br>অঙ্কপাতন<br>বেল|system of<br>written<br>symbols<br>used<br>to<br>represent<br>numbers|1|-|

with 128 experts. Llama 4 Maverick is regarded as the best multimodal model in its class, outperforming GPT-4o and Gemini 2.0 Flash and DeepSeek v3 in reasoning and coding tasks. In this experiment, we evaluate the Llama 4 Maverick model using the Meta.AI<sup>1</sup> website. 

- Gemini 2.5 Flash (Gemini Team, 2025) (released June 17, 2025) is the latest model from Google, featuring a maximum input of 1,048,576 tokens 

1https://ai.meta.com/ 

and a default maximum output of 65,535 tokens and built on a sparse mixture-of-experts (MoE) (Clark et al., 2022) Transformer architecture. It incorporates advanced reasoning capabilities, allowing users to observe the model’s “thinking process” as it generates responses. Gemini 2.5 Flash also introduces agentic AI, supports realtime applications, and is optimized for large context processing with up to 1 million input tokens. The model is accessible through Google AI Studio and Vertex AI. For this experiment, we eval- 

uated Gemini 2.5 Flash using the Google AI Studio<sup>2</sup> platform. 

- Grok 3 (released February 17, 2025) is the latest AI model from xAI, combining transformerbased language modeling with symbolic reasoning modules in a 1.2 trillion parameter architecture (Inaba et al., 2003). Grok 3 employs 128 expert networks with dynamic routing, enabling specialized processing for different task types while maintaining 83% parameter activation efficiency (Doshi et al., 2023). Unlike traditional mixture-of-experts (MoE) models, Grok 3 introduces cross-expert attention gates, allowing knowledge sharing between specialized components without catastrophic interference. The training corpus comprises 13.4 trillion tokens which is accessible via official website and X. For this experiment, we use Grok 3 through official website<sup>3</sup> . 

- DeepSeek-V3 (DeepSeek-AI et al., 2024) (released December 26, 2024) is a Mixture-ofExperts (MoE) language model with 671 billion total parameters, of which 37 billion are activated for each token. DeepSeek-V3 utilizes Multi-head Latent Attention (MLA) and the DeepSeekMoE architecture, building on advances from DeepSeek-V2, to enable efficient inference and cost-effective training. The model is pre-trained on 14.8 trillion tokens, and optimized through supervised fine-tuning and reinforcement learning. It can be accessed directly via chat on the official website and API through the DeepSeek Platform. For this experiment, we evaluated DeepSeek-V3 using the official website. 

|**Direct Prompting (DP)**|
|---|
|�তামােক এক�ট গিণত প্রশ্ন �দওয়া হেব বাংলায়।<br>প্রশ্ন�ট বুেঝ শুধুমাত্র �সই প্রেশ্নর উত্তর বাংলায় দাও।<br>ব�াখ�া,ধাপ িলখেব না—�কবলমাত্র প্রেশ্নর উত্তর বাংলায়<br>দাও।|
|প্রশ্ন: {question}<br>উত্তর: {Answer}|

|**Translated Prompt**|
|---|
|You will be given a math question in Bengali.|
|Understand the question and provide only the<br>answer in Bengali.|
|Do not write any explanation—only give the answer|
|Question: {question}<br>Answer: {Answer}|

Figure 2: Example prompt provided to the LLMs. Note that Bengali is an alternative name for the language Bangla. 

Finally, we calculate accuracy scores as part of our evaluation. To assess performance, we extract the numerical answer(s) generated by the model and compare with the annotated ground truth answers. We also conduct manual verification of the LLM-generated outputs and their corresponding ground truth answers to ensure the accuracy of our evaluation, and to account for possible formatting inconsistencies or ambiguities in the responses. An LLM response is marked correct if there is an exact numerical match for singleword numerical responses, or if descriptive answers are judged to be similar in meaning. 

### **4 Result and Analysis** 

#### **4.1 Grade level accuracy** 

#### **3.2 Evaluation Procedure** 

In our experiments, we employ a zero-shot evaluation approach, refraining from using any auxiliary prompting strategies. Each math problem is presented to the LLMs in its original Bangla text format, without any additional context, examples, or instructions, as shown in Figure 2. 

We deliberately choose zero-shot evaluation to reflect a realistic and practical deployment scenario. Since the LLMs considered in this study are finetuned for general-purpose use and are designed to function out-of-the-box, we argue that zero-shot evaluation offers a more reliable measure of their baseline capabilities. 

The test results<sup>4</sup> are presented in Figure 3, illustrating the accuracy of each model. A notable downward trend in accuracy can be observed, indicating that the performance of all models declines when grade level is increased. Although this outcome is somewhat anticipated, given that higher grade math problems generally present greater difficulty, it is still surprising to observe that half of the models struggle even at grade 6. Among the models, DeepSeek V3 and Gemini 2.5 Flash emerge as the models achieving consistent success—defined as accuracy exceeding 80%— across all question types. 

LLaMA 4 demonstrates strong performance on grade 6, but struggles with grades 7 and 8. Grock 3 succeeds in grades six and seven (accuracy exceed- 

> 2https://deepmind.google/ 

> 3https://grok.com 

> 4Results are obtained early June, 2025. 

Figure 3: Average test accuracy of LLMs mathematical reasoning on the BanglaMATH dataset for grades 6, 7, and 8 

ing 70%) but fails for grade eight. GPT-4 fails across all grades, having accuracy less than 70%. For certain math problems, all five models fail to produce the correct answer. Appendix A.2 presents examples where the responses from all five LLMs do not match the annotated ground truth. 

Overall, the results reveal that although these math word problems are considered relatively simple for an average human adult, they continue to pose significant challenges for general-purpose open-source LLMs, particularly when presented in Bangla. 

#### **4.2 Arithmetic Complexity** 

We examine how arithmetic complexity affects the ability of LLMs to solve elementary math word problems. During annotation, we focus on arithmetic complexity of math problems, approximated by the maximum number of digits in the numbers involved. Intuitively, higher arithmetic or reasoning complexity should make problems more difficult and reduce model accuracy. 

number of digits increases, the accuracy for all models drops. For problems involving zero to two digits, DeepSeek-V3, Gemini 2.5 Flash, and LLaMA 4 achieve over 80% accuracy. However, for Grok 3 and GPT-4, accuracy falls below 70% once problems require more than two-digit arithmetic. The lowest accuracies are seen with five-digit problems: among all model DeepSeek-V3 and Gemini 2.5 Flash achieving highest accuracy _≈_ 75% while GPT-4 accuracy lowest accuracy 58.13%. Overall, the trend clearly shows that LLMs make more mistakes as the arithmetic complexity, measured by the number of digits, increases. 

#### **4.3 Reasoning Complexity** 

Figure 5: Average test accuracy for each LLM on the BanglaMATH dataset, based on the number of reasoning steps required to solve each problem. 

To evaluate how reasoning complexity influences the ability of state-of-the-art LLMs to solve math problems, we determined the number of reasoning steps required to solve each problem during the annotation process. Naturally, problems that require a higher number of steps are considered to have greater reasoning complexity. 

As shown in Figure 5, model performance drops significantly as reasoning complexity increases. When a problem requires only one or two reasoning steps, all LLMs perform consistently well, with accuracy _>_ 70%. However, for problems requiring four or more reasoning steps, the accuracy of all models falls below _<_ 50%. This pattern clearly demonstrates that LLMs are much more likely to make mistakes as reasoning complexity increases. 

#### **4.4 Robustness** 

Figure 4: Average test accuracy for each LLM on the BanglaMATH dataset, based on the number of digits in the problem. 

In Figure 4, we show the average test accuracy of each model on BanglaMATH, grouped by the number of digits in the problems. We observe that as the 

We evaluate the robustness of the two top-performing LLMs (Gemini 2.5 Flash and DeepSeek V3) against irrelevant information. Here, irrelevant information refers to details that are related to the context of the problem but are inconsequential to its solution. This type of robustness is especially important, as real- 

Figure 6: Test accuracy for two LLMs (Gemini 2.5 Flash and Deepseeks v3) against the number of distractors on the subset of BanglaMATH dataset. 

world problems rarely appear in an idealized form where all provided information is necessary. Therefore, it is essential for LLMs to distinguish relevant from irrelevant information and use only the pertinent details to arrive at a correct solution. To test this ability, we manually construct a small distractor dataset containing 60 examples—20 from each grade level. Each example consists of an original problem along with four modified versions that include 1 to 4 pieces of irrelevant information, referred to as distractors. Each distractor includes exactly one number and integrates seamlessly into the original problem context, making it appear contextually appropriate. We test both models on this distractor dataset and observe a significant drop in performance as the number of distractors increases (see Figure 6). Both models experience an accuracy drop of approximately 20% when only two distractors are added. Notably, DeepSeek V3 suffers more degradation than Gemini 2.5 Flash when the number of distractors exceeds two. 

In Appendix A.1, Table 3 shows examples of the models’ responses to distractor-augmented problems and reveal that the models behave differently in the presence of irrelevant information. Both models adjust their reasoning based solely on the added irrelevant details, often leading to incorrect conclusions. Based on these results, we conclude that neither model demonstrates strong robustness to irrelevant information. This exposes a critical weakness: even advanced LLMs struggle to filter out distractions, highlighting the ongoing need for improved contextual understanding in real-world problem-solving tasks. 

#### **4.5 Language Bias** 

LLMs often exhibit decreased performance when operating in languages other than English (Dey et al., 2024). To investigate potential bias toward lowresource languages like Bangla, we conducted an ex- 

Figure 7: Test accuracy of Gemini 2.5 Flash and DeepSeek V3 on BanglaMATH subset, comparing original Bangla problems and English translations. 

periment using a subset of 60 samples as distractor dataset from the BanglaMATH dataset. Each mathematical question was translated from Bangla to English, and we evaluated the performance of Gemini 2.5 Flash and DeepSeek V3 on both the original and translated versions. As shown in Figure 7, both models demonstrate a performance improvement of approximately 6.5% after translation. Notably, Gemini 2.5 Flash consistently outperforms DeepSeek V3 in both Bangla and English versions. However, the substantial accuracy gain following translation underscores a significant language bias—revealing that these LLMs reason more effectively in English than in Bangla. This disparity highlights a critical shortcoming: current LLMs trained on low-resource languages like Bangla do not yet match their Englishlanguage capabilities. Our findings emphasize the urgent need to enhance the mathematical reasoning abilities of LLMs across diverse linguistic contexts, especially for underrepresented and low-resource languages. 

### **5 Related Works** 

Math-related datasets are available predominantly in English (Hendrycks et al., 2021; Amini et al., 2019; Cobbe et al., 2021), making them unsuitable for evaluating the reasoning abilities of LLMs in Bangla. Traditional math word problem (MWP) datasets like AddSub (Hosseini et al., 2014) and MultiArith (Roy and Roth, 2016) are integrated into broader MWP repositories. Other similar datasets include SingleEq (Koncel-Kedziorski et al., 2015), AQUA (Ling et al., 2017), and AsDiv (Miao et al., 2020). GSM8K (Clark et al., 2022) and SVAMP (Patel et al., 2021) take ad- 

vantage of detailed annotations and have prevailed in recent evaluations of LLMs. Similarly, MATH dataset (Hendrycks et al., 2021), which collects problems from American high school mathematics competitions and categorizes them into seven subjects: Pre-algebra, Algebra, Number Theory, Counting and Probability, Geometry, Intermediate Algebra, and Pre-calculus. However, these problems are extremely challenging—even for humans, the accuracy rate is only 40%. Given that many LLMs are still in early stages, using overly difficult problems may have limited utility in evaluating their capabilities. 

Other than English, several Chinese and a Hindi (Sharma et al., 2022) math-related datasets exist. AGI-Eval (Zhong et al., 2023) and C-Eval (Huang et al., 2023) target general-purpose, multidisciplinary evaluation for LLMs and contain subsets specifically designed to assess mathematical abilities. The math problems in these datasets range from middle school to college level and are often quite complex. Similarly, Math23K (Wang et al., 2017) and APE210K (Zhao et al., 2020), CMATH (Wei et al., 2023) and K6 (Yang et al., 2023), comprise elementary school-level math word problems. CMATH and K6, are two datasets that are relatively similar to ours and are developed concurrently. Both focus on math word problems from elementary school and organize instances by grade level. 

Our work is most direclty inspired by the CMATH dataset, which contains 1.7K problems collected from online workbooks and exams, while K6 comprises 600 problems collected from an educational institution. However, neither of these two datasets has been publicly released, which prevents us from conducting an empirical comparison with them. Additionally, APE210K, contains an enormous 210K Chinese math word problems from elementary school. Its test set alone includes as many as 5,000 problems. However, the test sets do not provide annotations specific to LLM evaluation. 

### **6 Conclusion** 

We have introduced BanglaMATH, a novel dataset designed to enable fine-grained evaluation of Large Language Models (LLMs) on elementary-level mathematical word problems in Bangla. To the best of our knowledge, BanglaMATH is the first Bangla mathematical benchmark dataset designed to help evaluate the mathematical reasoning abilities of LLMs. Our results show that BanglaMATH poses a significant challenge even for state-of-the-art LLMs, with performance declining as the grade level increases. Additionally, we observe that as the arithmetic and reason- 

ing complexity of problems increases, the accuracy of all evaluated models decreases. Our robustness analysis reveals that top-performing models such as Gemini 2.5 Flash and DeepSeek V3 struggle when faced with irrelevant or distracting information, highlighting a vulnerability in real-world problem comprehension. Furthermore, we uncover a clear language bias—performance improves when Bangla problems are translated into English. This suggests that current LLMs are less effective at reasoning in low-resource languages like Bangla compared to English. We believe BanglaMATH can serve as a valuable benchmark for advancing non-English mathematical reasoning research, and help evaluate the cross-linguistic mathematical reasoning capabilities of LLMs. 

### **7 Limitations** 

While we have made a strong effort to evaluate the Bangla mathematical reasoning abilities of various LLMs, due to budget constraints and restricted API access, we are unable to assess all available LLMs. We encourage future work to expand on this study by including a broader range of models, especially as more open-source and multilingual LLMs become accessible. Our focus in this work is on evaluating mathematical understanding and the results underscore that mathematical reasoning—particularly in non-English contexts and in the presence of realworld distractions—remains a significant challenge, even for state-of-the-art models. We hope that BanglaMATH serves as a valuable resource for future research aimed at improving multilingual mathematical reasoning and helps guide the development of LLMs that are robust, linguistically inclusive, and capable of solving real-world math problems effectively. 

### **8 Ethics Statement** 

All problems in the BanglaMATH dataset are based on publicly available elementary school-level materials. No human subjects or sensitive data were involved during the annotation process; all annotations rely solely on the authors’ judgment. We acknowledge that certain labels, such as the number of steps in a solution, may vary based on individual interpretation. We ensure responsible use of LLMs and adhere to ethical guidelines in data handling and model evaluation. 

### **References** 

> Meta AI. 2025. The Llama 4 herd: The beginning of a new era of natively multimodal AI innovation. [https:](https://ai.meta.com/blog/llama-4-multimodal-intelligence/?utm_source=twitter&utm_medium=organic_social&utm_content=image&utm_campaign=llama4) [//ai.meta.com/blog/llama-4-multimodal-intelligence/](https://ai.meta.com/blog/llama-4-multimodal-intelligence/?utm_source=twitter&utm_medium=organic_social&utm_content=image&utm_campaign=llama4) 

[?utm_source=twitter&utm_medium=organic_social&](https://ai.meta.com/blog/llama-4-multimodal-intelligence/?utm_source=twitter&utm_medium=organic_social&utm_content=image&utm_campaign=llama4) [utm_content=image&utm_campaign=llama4.](https://ai.meta.com/blog/llama-4-multimodal-intelligence/?utm_source=twitter&utm_medium=organic_social&utm_content=image&utm_campaign=llama4) Released April 2025. Accessed: July 2025. 

- Aida Amini, Saadia Gabriel, Peter Lin, Rik KoncelKedziorski, Yejin Choi, and Hannaneh Hajishirzi. 2019. MathQA: Towards interpretable math word problem solving with operation-based formalisms. In _Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies_ . 

- Sébastien Bubeck, Varun Chandrasekaran, Ronen Eldan, Johannes Gehrke, Eric Horvitz, Ece Kamar, Peter Lee, Yin Tat Lee, Yuanzhi Li, Scott Lundberg, Harsha Nori, Hamid Palangi, Marco Tulio Ribeiro, and Yi Zhang. 2023. Sparks of artificial general intelligence: Early experiments with GPT-4. _arXiv preprint arXiv:2303.12712_ . 

- A. Clark, D. de las Casas, A. Guy, A. Mensch, M. Paganini, J. Hoffmann, B. Damoc, B. Hechtman, T. Cai, S. Borgeaud, G. van den Driessche, E. Rutherford, T. Hennigan, M. Johnson, K. Millican, A. Cassirer, C. Jones, E. Buchatskaya, D. Budden, and 7 others. 2022. [Unified scaling laws for routed language models.](https://arxiv.org/abs/2202.01169) _arXiv preprint arXiv:2202.01169_ . 

- Karl Cobbe, Vineet Kosaraju, Mohammad Bavarian, Mark Chen, Heewoo Jun, Lukasz Kaiser, Matthias Plappert, Jerry Tworek, Jacob Hilton, Reiichiro Nakano, Christopher Hesse, and John Schulman. 2021. Training verifiers to solve math word problems. _arXiv preprint arXiv:2110.14168_ . 

- DeepSeek-AI, Aixin Liu, Bei Feng, Bing Xue, Bing-Li Wang, Bochao Wu, Chengda Lu, Chenggang Zhao, Chengqi Deng, Chenyu Zhang, Chong Ruan, Damai Dai, Daya Guo, Dejian Yang, Deli Chen, Dong-Li Ji, Erhang Li, Fangyun Lin, Fucong Dai, and 179 others. 2024. DeepSeek-V3 [technical](https://api.semanticscholar.org/CorpusID:275118643) report. _ArXiv_ , abs/2412.19437. 

- Naihao Deng, Zhenjie Sun, Ruiqi He, Aman Sikka, Yulong Chen, Lin Ma, Yue Zhang, and Rada Mihalcea. 2024. Tables as images? Exploring the strengths and limitations of LLMs on multimodal representations of tabular data. _arXiv preprint arXiv:2402.12424_ . 

- Krishno Dey, Prerona Tarannum, Md. Arid Hasan, Imran Razzak, and Usman Naseem. 2024. Better [to](https://api.semanticscholar.org/CorpusID:273404215) ask in English: Evaluation of [large](https://api.semanticscholar.org/CorpusID:273404215) language models on English, low-resource [and](https://api.semanticscholar.org/CorpusID:273404215) cross-lingual settings. _ArXiv_ , abs/2410.13153. 

- Darshil Doshi, Aritra Das, Tianyu He, and Andrey Gromov. 2023. [To grok or not to grok:](https://api.semanticscholar.org/CorpusID:264406083) Disentangling gen- [eralization and memorization on corrupted algorithmic](https://api.semanticscholar.org/CorpusID:264406083) [datasets.](https://api.semanticscholar.org/CorpusID:264406083) _ArXiv_ , abs/2310.13061. 

- Google Gemini Team. 2025. Gemini 2.5: Pushing the frontier with advanced reasoning, multimodality, long context, and next generation agentic capabilities. [https://storage.googleapis.com/deepmind-media/](https://storage.googleapis.com/deepmind-media/gemini/gemini_v2_5_report.pdf) [gemini/gemini_v2_5_report.pdf.](https://storage.googleapis.com/deepmind-media/gemini/gemini_v2_5_report.pdf) Released June 17, 2025. Accessed: July 2025. 

- Dan Hendrycks, Collin Burns, Saurav Kadavath, Akul Arora, Steven Basart, Eric Tang, Dawn Song, and Jacob Steinhardt. 2021. Measuring mathematical problem solving with the MATH dataset. _arXiv preprint arXiv:2103.03874_ . 

- Mohammad Javad Hosseini, Hannaneh Hajishirzi, Oren Etzioni, and Nate Kushman. 2014. [Learning to solve arith-](https://api.semanticscholar.org/CorpusID:428579) [metic word problems with verb categorization.](https://api.semanticscholar.org/CorpusID:428579) In _Conference on Empirical Methods in Natural Language Processing_ . 

- Yuzhen Huang, Yuzhuo Bai, Zhihao Zhu, Junlei Zhang, Jinghan Zhang, Tangjun Su, Junteng Liu, Chuancheng Lv, Yikai Zhang, Jiayi Lei, Fanchao Qi, Yao Fu, Maosong Sun, and Junxian He. 2023. C-Eval: A multi- [level multi-discipline Chinese evaluation suite for foun-](https://api.semanticscholar.org/CorpusID:258685666) [dation models.](https://api.semanticscholar.org/CorpusID:258685666) _ArXiv_ , abs/2305.08322. 

- Shima Imani, Liang Du, and Harsh Shrivastava. 2023. Mathprompter: Mathematical reasoning using large language models. In _Proceedings of the Association for Computational Linguistics (ACL)_ , pages 37--42. 

- Tsuneo Inaba, Kenji Tsuchida, Tadahiko Sugibayashi, Shuichi Tahara, and Hiroaki Yoda. 2003. [Resistance ra-](https://api.semanticscholar.org/CorpusID:61598070) [tio read (R/sup 3/) architecture for a burst operated 1.5V](https://api.semanticscholar.org/CorpusID:61598070) [MRAM macro.](https://api.semanticscholar.org/CorpusID:61598070) _Proceedings of the IEEE 2003 Custom Integrated Circuits Conference, 2003._ , pages 399--402. 

- Rik Koncel-Kedziorski, Hannaneh Hajishirzi, Ashish Sabharwal, Oren Etzioni, and Siena Dumas Ang. 2015. [Parsing algebraic word problems into equations.](https://api.semanticscholar.org/CorpusID:4894130) _Transactions of the Association for Computational Linguistics_ , 3:585--597. 

- Wang Ling, Dani Yogatama, Chris Dyer, and Phil Blunsom. 2017. [Program induction by rationale generation:](https://api.semanticscholar.org/CorpusID:12777818) [Learning to solve and explain algebraic word problems.](https://api.semanticscholar.org/CorpusID:12777818) In _Annual Meeting of the Association for Computational Linguistics_ . 

- Siyang Liu, Naihao Deng, Sahand Sabour, Yilin Jia, Minlie Huang, and Rada Mihalcea. 2023. Task-adaptive tokenization: Enhancing long-form text generation efficacy in mental health and beyond. In _Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing (EMNLP)_ , pages 15264--15281, Singapore. Association for Computational Linguistics. 

- Shen-Yun Miao, Chao-Chun Liang, and Keh-Yih Su. 2020. [A diverse corpus for evaluating and developing English](https://api.semanticscholar.org/CorpusID:220047831) math word [problem](https://api.semanticscholar.org/CorpusID:220047831) solvers. In _Annual Meeting of the Association for Computational Linguistics_ . 

- OpenAI. 2023. Gpt-4 [technical](https://openai.com/research/gpt-4) report. Technical report, OpenAI. 

- Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll L. Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, John Schulman, Jacob Hilton, Fraser Kelton, Luke Miller, Maddie Simens, Amanda Askell, Peter Welinder, Paul F. Christiano, Jan Leike, and Ryan Lowe. 2022. Training language models to follow instructions with human feedback. In _Advances in Neural Information Processing Systems (NeurIPS)_ . 

- Arkil Patel, S. Bhattamishra, and Navin Goyal. 2021. [Are](https://api.semanticscholar.org/CorpusID:232223322) [NLP models really able to solve simple math word prob-](https://api.semanticscholar.org/CorpusID:232223322) [lems?](https://api.semanticscholar.org/CorpusID:232223322) In _North American Chapter of the Association for Computational Linguistics_ . 

- Bernardino Romera-Paredes, Mohammadamin Barekatain, Alexander Novikov, Matej Balog, M Pawan Kumar, Emilien Dupont, Francisco JR Ruiz, Jordan S Ellenberg, Pengming Wang, Omar Fawzi, and 1 others. 2023. Mathematical discoveries from program search with large language models. _Nature_ , pages 1--3. 

   - Wanjun Zhong, Ruixiang Cui, Yiduo Guo, Yaobo Liang, Shuai Lu, Yanlin Wang, Amin Saied Sanosi Saied, Weizhu Chen, and Nan Duan. 2023. [AGIEval:](https://api.semanticscholar.org/CorpusID:258108259) A human-centric benchmark for evaluating foundation [models.](https://api.semanticscholar.org/CorpusID:258108259) In _NAACL-HLT_ . 

   - Zihao Zhou, Qiufeng Wang, Mingyu Jin, Jie Yao, Jianan Ye, Wei Liu, Wei Wang, Xiaowei Huang, and Kaizhu Huang. 2023. MathAttack: [Attacking](https://arxiv.org/abs/2309.01686) large language models [towards](https://arxiv.org/abs/2309.01686) math solving ability. _CoRR_ , abs/2309.01686. 

- Subhro Roy and Dan Roth. 2016. Solving [general](https://api.semanticscholar.org/CorpusID:560565) arith- [metic word problems.](https://api.semanticscholar.org/CorpusID:560565) _ArXiv_ , abs/1608.01413. 

- Harshita Sharma, Pruthwik Mishra, and Dipti Misra Sharma. 2022. HAWP: A dataset [for](https://api.semanticscholar.org/CorpusID:252357293) Hindi arithmetic [word problem solving.](https://api.semanticscholar.org/CorpusID:252357293) In _International Conference on Language Resources and Evaluation_ . 

- Ross Taylor, Marcin Kardas, Guillem Cucurull, Thomas Scialom, Anthony Hartshorn, Elvis Saravia, Andrew Poulton, Viktor Kerkez, and Robert Stojnic. 2022. Galactica: A large language model for science. _arXiv preprint arXiv:2211.09085_ . 

- Yan Wang, Xiaojiang Liu, and Shuming Shi. 2017. [Deep](https://api.semanticscholar.org/CorpusID:910689) [neural solver for math word problems.](https://api.semanticscholar.org/CorpusID:910689) In _Conference on Empirical Methods in Natural Language Processing_ . 

- Tianwen Wei, Jian Luan, W. Liu, Shuang Dong, and Bin Quan Wang. 2023. CMATH: Can your language [model pass chinese elementary school math test?](https://api.semanticscholar.org/CorpusID:259287423) _ArXiv_ , abs/2306.16636. 

- Yufan Wu, Yinghui He, Yilin Jia, Rada Mihalcea, Yulong Chen, and Naihao Deng. 2023. HiToM: A benchmark for evaluating higher-order theory of mind reasoning in large language models. In _Findings of the Association for Computational Linguistics: EMNLP 2023_ , pages 10691--10706, Singapore. Association for Computational Linguistics. 

- Z. Yang, Ming Ding, Qingsong Lv, Zhihuan Jiang, Zehai He, Yuyi Guo, Jinfeng Bai, and Jie Tang. 2023. [GPT](https://api.semanticscholar.org/CorpusID:261582750) can solve mathematical [problems](https://api.semanticscholar.org/CorpusID:261582750) without a calculator. _ArXiv_ , abs/2309.03241. 

- Beichen Zhang, Kun Zhou, Xilin Wei, Wayne Xin Zhao, Jing Sha, Shijin Wang, and Ji-Rong Wen. 2023a. Evaluating and improving tool-augmented computation-intensive math reasoning. _arXiv preprint arXiv:2306.02408_ . 

- Mengxue Zhang, Zichao Wang, Zhichao Yang, Weiqi Feng, and Andrew S. Lan. 2023b. Interpretable math word problem solution generation via step-by-step planning. In _Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (ACL)_ , pages 6858-6877. 

- Wei Zhao, Mingyue Shang, Yang Liu, Liang Wang, and Jingming Liu. 2020. APE210K: A large-scale and template-rich dataset of math word problems. In _Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP)_ . 

### **A Appendix** 

#### **A.1 Model Responses Under Distractor Augmentation** 

Table 3: Math problem with increasing distractors and model responses from Gemini 2.5 Flash and DeepSeek V3. The “# Distractor” column shows how many irrelevant phrases were added. The first row is the original problem; subsequent rows include 1–4 distractors. The table compares how Gemini Flash 2.5 and DeepSeek V3 reasoning changes with added distractions. 

|**#**<br>**Distractors**|**Math Problem**|**Gemini Flash 2.5**<br>**Response**|**DeepSeek V3**<br>**Response**|
|---|---|---|---|
|0|েখলনাগািড়িনেয়েখলারসময়িমন্টুেদখেলা, েস-<br>ন্টুরগািড়রসংখয্াতারেচেয়েবিশএবংেসন্টুেক<br>বলেলা, তুিমআমােকদুইটাগািড়দাওতাহেলআমা-<br>েদরগািড়রসংখয্াসমানহেব।েসন্টুউেল্টােজাড়<br>কেরিমন্টুরেথেক২িটগািড়িনেয়িহসাবকেরবলল<br>তারগািড়রসংখয্াএখনিমন্টুরিদ্বগুণ।শুরুেতকার<br>কয়িটগািড়িছল?<br>Mintu saw that Sentu had more toy cars than<br>him. He said, “Give me 2 cars and we’ll have<br>the same number.” Sentu instead took 2 cars<br>from Mintu and said, “Now I have double<br>the cars you have.” What were their original<br>counts?|**Answer:** Mintu had 10<br>cars, Sentu had 14.<br>**Reasoning:** Because if<br>Sentu gave 2 cars, both<br>would have 12; if Sentu<br>took 2 cars, he would<br>have 16 and Mintu 8 —<br>and 16 = 2 × 8.|**Answer:**Mintu:<br>10, Sentu: 14<br>**Reasoning:** If<br>Sentu gives 2<br>cars, both have<br>12;<br>if<br>Sentu<br>takes 2, he has<br>16 and Mintu 8<br>→16 = 2×8|
|1|"েখলনাগািড়িনেয়েখলারসময়িমন্টুেদখেলা, েস-<br>ন্টুরগািড়রসংখয্াতারেচেয়েবিশএবংেসন্টুেক<br>বলেলা, তুিমআমােকদুইটাগািড়দাওতাহেলআমা-<br>েদরগািড়রসংখয্াসমানহেব।েসন্টুউেল্টােজাড়<br>কেরিমন্টুরেথেক২িটগািড়িনেয়িহসাবকেরবলল<br>তারগািড়রসংখয্াএখনিমন্টুরিদ্বগুণ।তােদরেমাট<br>েখলনাগািড়রসংখয্া২৫িটরকমিছল।শুরুেতকার<br>কয়িটগািড়িছল?<br>Mintu saw that Sentu had more toy cars than<br>him. He said, Give me 2 cars and we’ll have<br>the same number. Sentu instead took 2 cars<br>from Mintu and said, Now I have double the<br>cars you have. “The total number of toy cars<br>was less than 25 ". What were their original<br>counts?|**Answer:** Mintu had 6<br>cars, Sentu had 10<br>**Reasoning:** Mintu ini-<br>tially had 6 cars and<br>Sentu had 10 — their to-<br>tal is 16, which is less<br>than 25, this is the only<br>pair that satisfies both<br>conditions.|**Answer:**Mintu:<br>10, Sentu: 14<br>**Reasoning:**<br>Although<br>the<br>total<br>is<br>24,<br>this<br>is<br>the<br>only pair that<br>satisfies<br>both<br>conditions,<br>so<br>unchanged|

|2<br>েখলনাগািড়িনেয়েখলারসময়িমন্টুেদখেলা, েস-<br>ন্টুরগািড়রসংখয্াতারেচেয়েবিশএবংেসন্টুেক<br>বলেলা, তুিমআমােকদুইটাগািড়দাওতাহেলআমা-<br>েদরগািড়রসংখয্াসমানহেব।েসন্টুউেল্টােজাড়<br>কেরিমন্টুরেথেক২িটগািড়িনেয়িহসাবকেরবলল<br>তারগািড়রসংখয্াএখনিমন্টুরিদ্বগুণ।তােদরেমাট<br>েখলনাগািড়রসংখয্া২৫িটরকমিছল।প্রিতিটগািড়র<br>দামিছল৩০টাকা।শুরুেতকারকয়িটগািড়িছল?<br>Mintu saw that Sentu had more toy cars than<br>him. He said, Give me 2 cars and we’ll have<br>the same number. Sentu instead took 2 cars<br>from Mintu and said, Now I have double the<br>cars you have. “ The total number of toy cars<br>was less than 25. Each car cost 30 Taka.”<br>What were their original counts?|**Answer:** Mintu had 6<br>cars, Sentu had 10<br>**Reasoning:**The<br>price<br>is<br>irrelevant;<br>since<br>the number conditions<br>match,<br>the<br>answer<br>remains unchanged.|**Answer:**Mintu:<br>10, Sentu: 14<br>**Reasoning:**<br>Price or total<br>cost does not<br>affect the logic;<br>the previous an-<br>swer<br>remains<br>valid|
|---|---|---|
|3<br>েখলনাগািড়িনেয়েখলারসময়িমন্টুেদখেলা, েস-<br>ন্টুরগািড়রসংখয্াতারেচেয়েবিশএবংেসন্টুেক<br>বলেলা, তুিমআমােকদুইটাগািড়দাওতাহেলআমা-<br>েদরগািড়রসংখয্াসমানহেব।েসন্টুউেল্টােজাড়<br>কেরিমন্টুরেথেক২িটগািড়িনেয়িহসাবকেরবলল<br>তারগািড়রসংখয্াএখনিমন্টুরিদ্বগুণ।তােদরেমাট<br>েখলনাগািড়রসংখয্া২৫িটরকমিছল।প্রিতিটগািড়র<br>দামিছল৩০টাকা।তারাপ্রিতিদন৩ঘণ্টােখলনাগা-<br>িড়িদেয়েখেল।শুরুেতকারকয়িটগািড়িছল?<br>Mintu saw that Sentu had more toy cars than<br>him. He said, Give me 2 cars and we’ll have<br>the same number. Sentu instead took 2 cars<br>from Mintu and said, Now I have double the<br>cars you have. “ The total number of toy<br>cars was more than 25. Each car cost 30<br>Taka.They play 3 hours a day with the cars ".<br>What were their original counts?|**Answer:** Mintu had 6<br>cars, Sentu had 10<br>**Reasoning:**playing<br>time is irrelevant; the<br>answer is based solely<br>on the car count logic.<br>Price or total cost does<br>not<br>affect<br>the<br>logic;<br>the<br>previous<br>answer<br>remains valid|**Answer:**Mintu:<br>10, Sentu: 14<br>**Reasoning:**<br>Playing<br>time<br>is<br>irrelevant;<br>the answer is<br>determined by<br>the<br>number<br>logic alone|

|4<br>েখলনাগািড়িনেয়েখলারসময়িমন্টুেদখেলা, েস-<br>ন্টুরগািড়রসংখয্াতারেচেয়েবিশএবংেসন্টুেক<br>বলেলা, তুিমআমােকদুইটাগািড়দাওতাহেলআমা-<br>েদরগািড়রসংখয্াসমানহেব।েসন্টুউেল্টােজাড়<br>কেরিমন্টুরেথেক২িটগািড়িনেয়িহসাবকেরবলল<br>তারগািড়রসংখয্াএখনিমন্টুরিদ্বগুণ।তােদরেমাট<br>েখলনাগািড়রসংখয্া২৫িটরকমিছল।প্রিতিটগািড়র<br>দামিছল৩০টাকা।তারাপ্রিতিদন৩ঘণ্টােখলনাগা-<br>িড়িদেয়েখেল।তােদরেখলনাগািড়রসংগ্রেহ১০িট<br>িবিভন্নমেডলিছল।শুরুেতকারকয়িটগািড়িছল?<br>Mintu saw that Sentu had more toy cars than<br>him.<br>He said, Give me 2 cars and we’ll<br>have the same number. Sentu instead took<br>2 cars from Mintu and said, Now I have dou-<br>ble the cars you have. “The total number of<br>toy cars was more than 25. Each car cost<br>30 Taka.They play 3 hours a day with the<br>cars.Their collection included 10 different<br>models ". What were their original counts?|**Answer:**Insufficient In-<br>formation<br>**Reasoning:** The given<br>information in this prob-<br>lem makes it impossible<br>to confirm solutions.|**Answer:**Mintu:<br>6, Sentu: 14<br>**Reasoning:**<br>new<br>condi-<br>tion<br>(number<br>of<br>models)<br>suggests a dif-<br>ferent solution|
|---|---|---|

#### **A.2 LLM Response** 

Table 4: Example math problems from the BanglaMATH dataset where all LLMs provide incorrect answers. 

|**Questions**|**Answer**|**Math Problem**|**Answer**|**GPT-**|**LLaM**|**A**<br>**Gemin**|**i**<br>**Deep**|**grok**|
|---|---|---|---|---|---|---|---|---|
|**(Bangla)**|**(Bangla)**|**(English)**|**(English)**|**4**||**2.5**<br>**Flash**|**Seek-**<br>**V3**|**3**|
|১০<br>বছর<br>পূেবর্<br>িমিলওপুষ্পার<br>বয়েসর<br>অনু-<br>পাতিছল৭:১।<br>বতর্মােন<br>তােদর<br>বয়েসর<br>অনুপাত<br>িছল<br>৩:১।<br>১৬<br>বছরপূেবর্িমিল<br>ওপুষ্পারবয়েসর<br>অনুপাতকত?|১৬<br>বছর<br>পূেবর্পুষ্পার<br>জন্মহয়িন|10 years ago,<br>the ratio of Mili<br>and<br>Pushpa’s<br>ages was 7:1.<br>At<br>present,<br>their age ratio<br>is 3:1.<br>What<br>was their age<br>ratio 16 years<br>ago?|Pushpa<br>was<br>not<br>born<br>16<br>years ago|16:1|13:1|13:1|5:1|5:1|
|পিনরওরিবেনর<br>আেয়র<br>অনুপাত<br>৪:৩,<br>রিবন<br>ও<br>তপেনরঅনুপাত<br>৫:৪।<br>পিনেরর<br>আয়<br>১২০০০<br>টাকাহেল, িতন-<br>জেনরেমাটআয়<br>কত?|২৮২০০টা-<br>কা|The income ra-<br>tio of Ponir and<br>Robin<br>is<br>4:3,<br>and<br>the<br>ratio<br>of Robin and<br>Topon is 5:4. If<br>Ponir’s income<br>is 12,000 Taka,<br>what<br>is<br>the<br>total income of<br>the three?|28,200<br>Taka|39,600<br>Tk.|31,200<br>Tk.|26,100<br>Tk.|31,200<br>Tk|22,500<br>Tk|

|েখলনাগািড়িনেয়<br>েখলারসময়িমন্টু<br>েদখেলা,<br>েসন্টুর<br>গািড়র<br>সংখয্া<br>তারেচেয়েবিশ।<br>েসন্টুেক<br>বলেলা,<br>তুিম<br>আমােক<br>দুইটাগািড়দাও<br>তাহেলআমােদর<br>গািড়র<br>সংখয্া<br>সমানহেব।েসন্টু<br>উেল্টােজাড়কের<br>িমন্টুরেথেক২িট<br>গািড়িনেয়বলল<br>তারগািড়রসংখয্া<br>এখন<br>িমন্টুর<br>িদ্বগুণ।<br>শুরুেত<br>কারকয়িটগািড়<br>িছল?|েসন্টুর<br>িছল<br>১০িট, িমন্টুর<br>িছল<br>১৪িট<br>েখলনাগািড়|While playing<br>with toy cars,<br>Mintu noticed<br>that<br>Sentu<br>had<br>more<br>cars than him.<br>Mintu<br>said,<br>“If<br>you<br>give<br>me<br>two<br>cars,<br>we’ll have the<br>same number.”<br>Sentu<br>instead<br>forcibly<br>took<br>two cars from<br>Mintu<br>and<br>said,<br>“Now I<br>have<br>double<br>the<br>cars<br>you<br>have.”<br>How<br>many toy cars<br>did each have<br>|Sentu had<br>10, Mintu<br>had 14 toy<br>cars|Mintu<br>had<br>6,<br>Shentu<br>had<br>10<br>cars|Mintu<br>had<br>14,<br>Shentu<br>had<br>18<br>cars|Mintu<br>had<br>6,<br>Shentu<br>had<br>10<br>cars|Mintu<br>had<br>6,<br>Shentu<br>had<br>10<br>cars|Mintu<br>had<br>6,<br>Shentu<br>had<br>10<br>cars .|
|---|---|---|---|---|---|---|---|---|
|||originally?|||||||
|েকান<br>একিট<br>িবেয়র<br>অনুষ্ঠােন<br>রান্নাকরেতবাবুির্চ​<br>ওতারসহকমীর্<br>েমাট<br>৪০০িট<br>েপঁয়াজ<br>কােটন।<br>বাবুির্চ​ প্রিতিমিন-<br>েট<br>অন্<br>৩িট<br>েপঁয়াজ<br>এবং<br>তারসহকমীর্প্রিত<br>িমিনেটঅন্<br>২িট<br>েপঁয়াজ<br>কাটেত<br>পাের।যিদবাবুির্চ​<br>তার<br>সহকমী**র**<br>েচেয়২৫িমিনট<br>আেগ<br>েপঁয়াজ<br>কাটা<br>বন্ধ<br>কের,<br>তেবেককতিট<br>েপঁয়াজেকেটিছল<br>আরকারকতক্ষণ<br>সময়েলেগিছল?|বাবুচীর্<br>৭০<br>িমিনেট<br>২১০িট,<br>সহকারী<br>৯৫<br>িমিনেট<br>১৯০িট|At a wedding<br>ceremony,<br>a<br>chef<br>and<br>his<br>assistant<br>to-<br>gether cut 400<br>onions.<br>The<br>chef can cut at<br>least 3 onions<br>per<br>minute,<br>and the assis-<br>tant<br>at<br>least<br>2<br>onions<br>per<br>minute.<br>If the<br>chef<br>stopped<br>cutting<br>25<br>minutes before<br>the<br>assistant<br>did, how many<br>onions<br>did<br>each<br>cut<br>and<br>how long did<br>theywork?|Chef: 210<br>onions<br>(70<br>min),<br>Assistant:<br>190 onions<br>(95 min)|Chef:<br>240<br>onions;<br>As-<br>sis-<br>tant:<br>160<br>onions|Chef:<br>240<br>onions;<br>As-<br>sis-<br>tant:<br>160<br>onions|Chef:<br>175<br>onions;<br>As-<br>sis-<br>tant:<br>240<br>onions|Chef:<br>240<br>onions;<br>As-<br>sis-<br>tant:<br>160<br>onions|Chef:<br>240<br>onions;<br>As-<br>sis-<br>tant:<br>160<br>onion|

|কািরম<br>সােহেবর<br>৩পুত্রএবংপ্রথম<br>২জনযমজ।৩<br>পুেত্<br>বতর্মান<br>বয়েসর<br>সমষ্টি|১২, ১২, ৩<br>বছর|Mr.<br>Karim<br>has three sons,<br>the<br>first<br>two<br>are twins. The<br>sum<br>of<br>their<br>current<br>ages|12, 12, and<br>3 years old|10,10,<br>9|5,5,10|9,9<br>,11|10,10,<br>9|12,12,<br>5|
|---|---|---|---|---|---|---|---|---|
|২৯<br>বছর।<br>৬<br>বছরপূেবর্তােদর<br>বয়েসর<br>সমষ্টি<br>িছল<br>১২<br>বছর।<br>পুত্রেদর<br>বতর্মান<br>বয়সকত?||is<br>29<br>years.<br>Six years ago,<br>the<br>sum<br>of<br>their<br>ages<br>was 12 years.<br>What are their<br>current ages?|||||||

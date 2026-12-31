---
title: "PatiGonit22K: A Comprehensive Dataset for Solving Complex Bengali MWPs"
authors: ["Swastika Kundu", "Azizul Hakim Fayaz", "Tashreef Muhammad"]
year: 2026
venue: "arXiv preprint (check for a later peer-reviewed version)"
doi: ""
url: "https://arxiv.org/abs/2607.22859"
licence: "CC BY 4.0"
content: full-text
scope: bangladesh
theme: 14-bangla-education-ai
source: "arXiv (HTML version)"
retrieved: 2026-12-31
---

# PatiGonit22K: A Comprehensive Dataset for Solving Complex Bengali MWPs

**Authors:** Swastika Kundu, Azizul Hakim Fayaz, Tashreef Muhammad  
**Year:** 2026  
**Published in:** arXiv preprint (check for a later peer-reviewed version)  
**Link:** <https://arxiv.org/abs/2607.22859>  
**Licence:** CC BY 4.0  
**Content:** Full text. Converted to markdown with images left out.

---

## Abstract

Mathematical Word Problems (MWPs) are an important benchmark for evaluating natural language understanding and quantitative reasoning. Despite recent progress in high resource languages, Bengali remains underexplored due to the limited availability of large scale annotated datasets. In this work, we introduce PatiGonit22K, an expanded Bengali MWP dataset containing 22,441 problems, developed by extending the original PatiGonit dataset with a substantially larger collection of complex mathematical problems. The dataset includes both simple and multi operation equations, providing a balanced benchmark for evaluating mathematical reasoning across different difficulty levels. Each problem is carefully translated, annotated, culturally adapted, and verified to ensure linguistic consistency and mathematical correctness. By increasing both the scale and complexity of Bengali MWPs, PatiGonit22K provides a more comprehensive resource for future research on mathematical reasoning and educational NLP applications in low resource languages.

August 24, 2026

## 1 Introduction

Despite significant progress in mathematical word problem (MWP) research, most publicly available datasets and benchmark systems have been developed for high-resource languages such as English and Chinese. Bengali is spoken by more than 230 million people worldwide [1] and is the seventh most spoken language globally, yet it remains a low-resource language for MWP research because of the limited availability of large-scale annotated datasets and domain-specific resources.

The introduction of the PatiGonit dataset marked the first benchmark for Bengali MWPs by providing 10,000 translated mathematical word problems. However, the dataset contains relatively few complex multi-operation problems, limiting its effectiveness in evaluating advanced mathematical reasoning. To address this limitation, we introduce **PatiGonit22K**, an expanded dataset containing 22,441 Bengali mathematical word problems with a substantially larger proportion of complex problems. The dataset is carefully translated, annotated, and verified to provide a more comprehensive benchmark for future Bengali MWP research.

Figure 1: An example of Simple and Complex Equation *(image not included; see the original paper)*

## 2 Related Work

The introduction of the *PatiGonit* dataset marked the first benchmark for Bengali Mathematical Word Problems (MWPs), containing 10,000 translated arithmetic problems adapted from the MAWPS dataset. The authors evaluated several transformer-based models, including Basic Transformer, mT5, BanglaT5, and mBART50, for generating mathematical equations from Bengali text. Among them, mT5 achieved the highest accuracy of 97.30%, demonstrating the effectiveness of transformer architectures for Bengali MWP solving and establishing a strong baseline for future research[2]

To improve reasoning over complex Bengali MWPs, Paul *et al.* introduced the *SOMADHAN* dataset, consisting of 8,792 human-annotated mathematical word problems with step-by-step solutions [3]. The study investigated several large language models, including GPT-4o, GPT-3.5 Turbo, Llama, DeepSeek, and Qwen, using Chain-of-Thought (CoT) prompting and LoRA fine-tuning. Their experiments showed that CoT reasoning consistently improved mathematical reasoning performance, with Llama-3.3 70B achieving the highest accuracy of 88% under few-shot settings.

The *GSM-Plus-BN* benchmark was proposed as the first perturbation-based Bangla mathematical reasoning dataset for evaluating the robustness of large language models [4]. The benchmark evaluates models including Qwen3, Llama, and GPT-OSS using both standard prompting and Chain-of-Thought prompting. Experimental results demonstrated that GPT-OSS-20B achieved the highest overall accuracy of 96.08%, while Llama-3.3-70B and GPT-OSS-120B exhibited stronger robustness against linguistic perturbations.

Mondal *et al.* introduced *BMWP*, the first Bengali mathematical word problem dataset designed for arithmetic operation prediction and problem solving, containing 8,653 annotated problems [5]. The study compared several deep learning architectures, including LSTM, Bi-LSTM, GRU, BGRU, SimpleRNN, Stacked LSTM, and GPT-2. Among these models, LSTM achieved the best validation accuracy of 90.42%, demonstrating the effectiveness of recurrent neural networks for Bengali MWP solving.

Aurpa *et al.* proposed *Shomikoron*, the first Bangla dataset for mathematical equation recognition, comprising 3,430 mathematical statements paired with their corresponding equations [6]. The authors evaluated several transformer-based models, including mBERT, ELECTRA, XLNet, RoBERTa, and DistilBERT, for equation prediction. Experimental results showed that mBERT achieved the best performance with an accuracy of 99.8%, highlighting the effectiveness of transformer models for extracting mathematical equations from Bangla text.

## 3 Dataset

### 3.1 Data Collection

To address the scarcity of Bengali Math Word Problem (MWP) datasets, we expanded the existing PatiGonit dataset from 10,000 to 22,441 problems. The additional problems were curated to increase the proportion of complex and overall number of samples, thereby enhancing the dataset’s diversity and representativeness. The dataset was collected from multiple sources to ensure diversity in problem types and difficulty levels. English MWPs from the **MAWPS Dataset (mawps-single)** [7] were translated into Bengali with careful attention to linguistic fidelity and mathematical correctness. Arithmetic problems were also adapted from the **MATH23K Dataset** [8], ensuring accurate representation of numerical values and operators in Bengali. Additionally, single-operation problems from the **MAWPS Dataset** [7] were incorporated to increase coverage of simpler problem types. From these sources, both *simple* (single-operation) and *complex* (multi-operation) problems were collected, creating a dataset that is well-suited for evaluating mathematical reasoning across varying levels of difficulty.

### 3.2 Dataset Statistics

The expanded dataset, referred to as **PatiGonit22K**, contains a total of 22,441 problems, including both *simple* and *complex* equations. The distribution of problems based on equation type is summarized in Table 1.

Table 1: Statistics of the PatiGonit22k Dataset

| **Equation Type** | **Count** | **Examples of Operations** |
| --- | --- | --- |
| Simple Addition | 1419 | + |
| Simple Subtraction | 1266 | - |
| Simple Multiplication | 1303 | * |
| Simple Division | 1391 | / |
| Complex (Mixed) | 17,029 | +, -, *, / combined |
| **Total Simple Equations** | 5412 | - |
| **Total Equations Processed** | 22,441 | - |

Out of the 22,441 problems, 5,412 are simple equations involving a single operation (addition, subtraction, multiplication, or division), while 17,029 are complex equations that combine multiple operations. This distribution ensures sufficient coverage of both basic and advanced mathematical reasoning tasks, making **PatiGonit22K** a robust benchmark for Bengali MWPs.

### 3.3 Dataset Annotation

Each problem in **PatiGonit22k** was carefully translated to ensure high-quality training and evaluation. The annotation process followed these rules:

1. **Translation and Cultural Adaptation:** Problems, including both the question text and the corresponding equations, were translated from English into Bengali while maintaining linguistic fidelity. Cultural relevance was preserved by adapting numerals, units, and symbols appropriately for Bengali-speaking students.
2. **Answer Column:** A separate column was added to the dataset containing the solution to each equation, enabling straightforward evaluation of model predictions.
3. **Quality Verification and Consistency Checks:** All annotations were verified by a team of bilingual annotators proficient in both Bengali and English mathematical terminology. The dataset was checked for duplicate problems, inconsistent equation representations, and ambiguous wording. Problems failing these checks were corrected or removed.

Figure 2: An example of PatiGonit22k dataset *(image not included; see the original paper)*

This rigorous annotation ensures that **PatiGonit22k** provides a reliable benchmark for evaluating transformer-based models on both simple and complex Bengali MWPs, supporting robust research in low-resource mathematical NLP tasks. Figure 2 illutrates an overview of our proposed dataset.

## Declarations

- Data availability: The PatiGonit22K dataset, which contains complex Bengali grade school math word problems, is publicly available for research and academic purposes. Researchers interested in utilizing the dataset can access it through the following link: [Dataset of PatiGonit22K (Original Data) (Mendeley Data)](https://data.mendeley.com/datasets/pgxv75scs7/1).

## References

1. B. Paul, F. T. Chowdhury, D. Biswas, and M. Sultana (2025) Geospatial and temporal trends in urban transportation: a study of nyc taxis and pathao food deliveries. arXiv preprint arXiv:2505.03816. Cited by: §1.
2. J. J. Era, B. Paul, T. S. Aothoi, M. R. Zim, and F. M. Shah (2024) Empowering bengali education with ai: solving bengali math word problems through transformer models. In 2024 27th International Conference on Computer and Information Technology (ICCIT), pp. 909–914. Cited by: §2.
3. B. Paul, J. J. Era, M. R. Zim, T. S. Aothoi, and F. M. Shah (2025) Leveraging large language models for bengali math word problem solving with chain of thought reasoning. arXiv preprint arXiv:2505.21354. Cited by: §2.
4. B. Paul, N. J. Mayouree, M. A. Karim, S. C. Nath, and S. Kundu (2026) GSM-plus-bn: a perturbation-based benchmark for bangla mathematical reasoning in large language models. arXiv preprint arXiv:2607.13248. Cited by: §2.
5. S. Mondal, D. Khatua, S. Mandal, D. K. Prasad, and A. A. Sekh (2025) BMWP: the first bengali math word problems dataset for operation prediction and solving. Discover Artificial Intelligence 5 (1), pp. 25. Cited by: §2.
6. T. T. Aurpa, K. N. Fariha, and K. Hossain (2024) Shomikoron: dataset to discover equations from bangla mathematical text. Data in Brief 55, pp. 110742. Cited by: §2.
7. R. Koncel-Kedziorski, S. Roy, A. Amini, N. Kushman, and H. Hajishirzi (2016) MAWPS: a math word problem repository. In Proceedings of the 2016 conference of the north american chapter of the association for computational linguistics: human language technologies, pp. 1152–1157. Cited by: §3.1.
8. Q. Wu, Q. Zhang, Z. Wei, and X. Huang (2021) Math word problem solving with explicit numerical values. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pp. 5859–5869. Cited by: §3.1.

---
title: "SSC-BanglaTutor: A curriculum-aligned Bengali dataset for intelligent tutoring systems"
authors: ["Eshraque Jabid Ifti", "Fihab Ifty", "Mehadi Hasan", "Rahul Chandra Shil", "Utshab Kumar Saha", "Kazi Tanvir", "Mahfujur Rahman", "Dipta Gomes"]
year: 2026
venue: "Data in Brief"
doi: "10.1016/j.dib.2026.112597"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12969118/"
licence: "CC BY-NC 4.0"
content: full-text
scope: bangladesh
theme: 04-personalised-learning-tutoring
source: "PubMed Central (full-text XML)"
retrieved: 2026-12-31
---

# SSC-BanglaTutor: A curriculum-aligned Bengali dataset for intelligent tutoring systems

**Authors:** Eshraque Jabid Ifti, Fihab Ifty, Mehadi Hasan, Rahul Chandra Shil, Utshab Kumar Saha, Kazi Tanvir, Mahfujur Rahman, Dipta Gomes  
**Year:** 2026  
**Published in:** Data in Brief  
**Link:** <https://doi.org/10.1016/j.dib.2026.112597>  
**Licence:** CC BY-NC 4.0  
**Content:** Full text. Converted to markdown with images left out.

---

## Abstract

This dataset presents a Bengali-language dataset designed to fine-tune AI powered hint-based tutoring systems for the Secondary School Certificate (SSC) science curriculum in Bangladesh. This data includes 11,286 hint-based question–answer entries, comprising 4859 questions from Biology covering 14 chapters, 3034 from Chemistry across 12 chapters, and 3393 from Physics spanning 14 chapters. All items were created manually using government-issued textbooks, SSC focused study materials, and past exam question banks. Each question is paired with candidate answers containing one correct option and several closely related but incorrect options to help measure the effectiveness of the hints. A convergence score is attached to each entry, estimating how far a student may need to go through the hints to answer correctly. These features support personalized feedback and offer meaningful insight into the students’ learning progress. The dataset is encoded in UTF-8, with some English terms retained for scientific precision and consistency with source materials. This makes it accessible to native learners while remaining valuable for low-resource Natural Language Processing (NLP) applications. By emphasizing curriculum alignment, ranked hinting, and learner modeling, the dataset provides a strong foundation for fine-tuning large language models (LLMs) and developing intelligent tutoring systems that are both linguistically inclusive and educationally effective.

Specifications Table

**Table**

| Subject | Computer Science, Natural Language Processing, Education and Intelligent Tutoring System |
| --- | --- |
| Specific Subject Area | Bengali NLP, SSC Science Curriculum, Intelligent Tutoring Systems |
| Type of Data | Raw data |
| Data Format | jsonl files (JSON Lines format) |
| Data Collection | Data manually curated from SSC-level government textbooks, guidebooks, and SSC question banks. For each subject (Biology, Chemistry, Physics) every record includes: - A Bengali question - 5 sequentially ranked hints - A convergence metric per hint - Correct and common distractor answers - Topic tags mapped to the curriculum. |
| Data Source Location | American International University-Bangladesh (AIUB) 408/1, Kuratoli, Khilkhet, Dhaka 1229, Bangladesh Website: <https://www.aiub.edu> |
| Data Accessibility | Repository Name: Mendeley Data Data identification number: [10.17632/krn9bzypsn.2](https://doi.org/10.17632/krn9bzypsn.2) Dataset Link: <https://data.mendeley.com/datasets/krn9bzypsn/2> |

## 1 Value of the Data

• The dataset covers SSC-level biology, chemistry, and physics topics in Bengali, making it a valuable resource for educational NLP.• It is particularly useful in science education for enhancing large language models (LLMs) through fine-tuning and Retrieval-Augmented Generation (RAG).• Because it contains step-by-step hints paired with convergence scores, the dataset is well-suited for building and testing intelligent tutoring systems that guide learners gradually.• It also opens opportunities for research, such as studying how hint-based scaffolding influences learning or identifying recurring misconceptions among students.

## 2 Background

Educational practices vary widely across regions and countries due to differences in curriculum, teaching techniques, local language, assessment methods, and available resources. These variations affect how optimal learning support looks in different contexts such as the structure of textbooks, exam patterns, and terminology differ [1]. Therefore, influencing the need for adaptations to achieve effective student outcomes is important. Students often rely on teachers and local teaching institutions to guide exam preparation, concept explanation, and problem-solving strategies, but also for learning techniques and improved accessibility. Due to their ability to process natural language and generate contextual responses, Large Language Models (LLMs) have high potential within an educational context [2]. However, they need to be updated and retrained with the latest curriculum-specific information and within the national language applied to provide relevant support for learning. Lack of language-specific knowledge has earlier been shown to be a limitation of the capability of LLMs to provide valuable answers to education-related problems [3]. As LLMs and AI more generally are reshaping the global technological landscape, many communities across the world remain unsupported due to the language limitations of existing models [4]. Training LLMs requires large amounts of text data, which is not readily available in most languages other than English. Bangla remains underrepresented in vision–language work and is seen as low-resource for visual question answering (VQA) because region-specific benchmarks are low [5]. This gap restricts the applicability and usefulness of generative AI and risks widening existing inequalities in access to quality learning support.

Furthermore, LLMs are adapted using two primary methods: fine-tuning and retrieval-augmented generation (RAG) [6]. LLMs are likely to have high potential in education, but as discussed earlier, their application is limited by insufficient specific data [4]. Moreover, there is currently a lack of easily accessible digital text data (i.e., retrievable from general sources) for adapting LLMs to the Bangladeshi secondary education curriculum in the Bengali language [7]. For example, searches for openly available datasets show almost no structured question–answer resources in Bengali for the SSC science curriculum, while in comparison, there are hundreds of datasets available in English for science and education. This imbalance underscores the urgent need for targeted dataset development.

This dataset aims to construct a resource describing typical exam-focused question–answer pairs with progressive hints in Biology, Chemistry, and Physics, aligned with the SSC curriculum. The dataset size is designed to be comparable to other similar projects, such as efforts to create educational corpora for Ukrainian language [8]. Improving the educational performance of Large Language Models (LLMs) requires continuous adaptation to subject-specific content and updated knowledge sources [9]. Dynamic datasets that enable regular updates to questions and answers can enhance the adaptability of LLMs to evolving real-world knowledge and improve their integration of retrieved information [10]. Jointly training retrieval and generation modules has also been shown to produce more contextually accurate and semantically coherent responses in educational question-answering tasks [11].

The dataset can be used to improve pre-trained LLMs (fine-tuning or RAG) or integrate into existing Bengali language datasets. The main goal is to facilitate the development of LLMs that are better adapted to the educational needs of Bengali-speaking students.

## 3 Data Description

The SSC-BanglaTutor [12] dataset has 11,286 well-structured questions and exact answer entries from 14 chapters in secondary school certificate (SSC) level Biology, 12 chapters in Chemistry, and 14 chapters in Physics. Each entry is saved in the JSON Line (.jsonl) format, which makes it easy to use in NLP system and large-scale processing. Every record includes a question in Bengali, step by step hints, exact answer, candidate answer including correct one and incorrect answers based on common mistakes students often make, convergence scores. It includes scores that show how likely a student is to get the answer right at each hint. Convergence-ranked hints are arranged in sequence, with each hint becoming more relevant to the correct answer, and topic tags linked to the curriculum. This design supports both AI model training and effective classroom teaching.

The dataset is distributed across three core science subjects. This subject-wise distribution ensures that fundamental concepts such as cell biology, genetics, human physiology (Biology), chemical reactions, acids and bases (Chemistry)**,** energy, and mechanics, energy system, modern science (Physics) are all covered across multiple chapters. The balanced representation across Biology, Chemistry, and Physics ensures a comprehensive foundation for SSC-level science tutoring. Each file corresponds to a specific chapter and is encoded in UTF-8, ensuring compatibility with Bengali NLP tools and preventing issues with joint letters or compound characters.

Table 1 contains the three subject level files Chemistry, Biology, and Physics' dataset. The table for each subject contains number of entries, total sentences, total tokens, and vocabulary size. The high token numbers and high vocabularies confirm rich linguistic diversity and broad conceptual coverage, attesting to the corpus' suitability for training and testing Bengali secondary school science AI tutoring systems.

**Table 1** Quantitative Descriptive Statistics of the Dataset.

| File name | Subject | No. of articles | No. of sentences | No. of tokens | Size of vocabulary |
| --- | --- | --- | --- | --- | --- |
| SSC_Biology_Datasets.jsonl | Biology | 4859 | 55,205 | 353,899 | 14,655 |
| SSC_Chemistry_Dataset.jsonl | Chemistry | 3034 | 30,303 | 187,609 | 10,313 |
| SSC_Physics_Dataset.jsonl | Physics | 3393 | 34,834 | 231,417 | 12,654 |

The total number of words in the text of the dataset is referred to as the number of tokens in this context. For example, take the Bengali sentence      (”Photosynthesis is a biological process.”) when broken into tokens it becomes [, , , , ] ([‘Photosynthesis’, ‘is’, ‘a’, ‘organic’, ‘process’]), which gives a total of five. By contrast, vocabulary size is about how many unique words appear in the dataset. So, if the tokens are [, , , , ] ([‘cell’, ‘organism’, ‘cell’, ‘organism’, ‘work’]), the vocabulary would simply be [, ] ([‘cell’, ‘organism’, ‘work’]), which means the size is three. In short, the token count tells you how long the dataset is, while vocabulary size shows how diverse the words are.

Besides the structure, the datasets also show a wide range of word groups like single words, two-word phrases, three-word phases, and four-word phrases. These often include scientific terms and common expressions obviously in Bengali. This mix of words shows that the dataset has a lot of educational content and the right vocabulary needed for science learning. Because of the variety, the dataset is a good base for training AI tutors to give helpful, clear, and subject focused guidance to students.

Table 2 presents a structured summary of the SSC-Bangla Tutor dataset for three science subjects. It outlines chapter coverage, files count, total entries, file name, and locations. Each dataset file contains curriculum-aligned questions with progressively designed hints. The table highlights the organized distribution of educational content across subjects.

**Table 2** Subject Wise Entries.

| Subject | Chapters | Files | Approx. Entries | File Name | Description | Location of File |
| --- | --- | --- | --- | --- | --- | --- |
| Biology | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14 | 1 | 4859 | SSC_Biology_ Datasets.jsonl | Text, questions, and hints from Biology Chapter 1–14 | Hint_Based DataSet/Bio/SSC_ Biology_Datasets.jsonl |
| Chemistry | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 | 1 | 3034 | SSC_Chemistry_ Dataset.jsonl | Text, questions, and hints from Chemistry Chapter 1–12 | Hint_Based DataSet/ chem/SSC_Chemistry_ Dataset.jsonl |
| Physics | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14 | 1 | 3393 | SSC_Physics_ Dataset.jsonl | Text, questions, and hints from Physics Chapter 1–14 | Hint_Based DataSet/ phy/SSC_Physics_Dataset. jsonl |

The Fig. 1 illustrates the directory tree of the Hint_Based DataSet, showing the subject-wise organization into Biology, Chemistry, and Physics subfolders. In each subfolder contains chapter-wise dataset file.

**Fig. 1** Tree structure of datasets location. *(image not included; see the original paper)*

Table 3 shows the dataset structure with example entries of three subjects of science. Each entry contains a question, a series of guiding hints, and a convergence score to track the probability of a correct answer at each step, enabling a personalized learning experience.

**Table 3** Example of Data Structure in the Dataset.

Word clouds were also used to give a quick and simple view of the most common words in every topic. Word clouds do not give figures, but the most common words with larger font sizes. This makes it easier to view which topics are most common in Biology, as illustrated in Fig. 2. Chemistry also shows key recurring terms, as illustrated in Fig. 3. In Physics, the distribution is more balanced, as shown in Fig. 4. It is a helpful way to identify the focus of each subject in the dataset without needing to interpret detailed frequency charts.

**Fig. 3** Word cloud of the chemistry data. *(image not included; see the original paper)*

**Fig. 4** Word cloud of the physics data. *(image not included; see the original paper)*

### 3.1 Data visualization

**Fig. 2** Word cloud of the biology data. *(image not included; see the original paper)*

## 4 Experimental Design, Materials and Methods

The dataset was created by a systematic process which is shown in Fig. 5. In the first step, text books covering three subjects were gathered from an authentic government website [13], while simultaneously, popular question banks were collected from a reliable source [14]. Subsequently, question and answer pairs were compiled that corresponded to the topics in the SSC science book. Here the questions were not directly copied. The selection was based on how well they matched the learning goals of each chapter. This made sure the dataset could help in creating hints in the next steps. For the clarity, helpful learning, guidance for the students the questions were checked correctly. This check gave a good base for the next steps of making the dataset.

**Fig. 5** Roadmap of dataset creation. *(image not included; see the original paper)*

In the following step, at least five contextual hints were constructed for each question to help students understand the concepts step by step. The hints were organized in order from least specific to most exact, starting with general ideas and getting closer to the correct answer. The following format was developed for mimicking the step-by-step help that a human tutor usually gives. To evaluate their effectiveness, each hint was given a convergence ranking, means that, for each question, hints are ordered from least to most revealing based on how strongly they guide an SSC student toward the correct answer. This supports step-by-step tutoring by revealing hints progressively, where higher-ranked hints provide stronger guidance and increase the likelihood of a correct response. Hint-1 provides a broad conceptual reminder. Hint-2 introduces a key definition. Hint-3 adds the critical relationship or rule needed to proceed; Hint-4 narrows the solution path by pointing to the decisive step. And Hint-5 is the most direct, answer-enabling clue. Hints were written to be curriculum-aligned, unambiguous, and progressively informative, while avoiding premature answer leakage in early hints. Finally, each hint sequence was checked. The rank is the hint’s position in the Convergence_Ranked list (1st, 2nd, …), and the Convergence Scores cumulatively represent the expected probability of answering correctly after seeing the first *k* ranked hints. Which shows the point in the sequence when a student is most likely to get the correct answer.

Convergence measurement involved assessing how many hints steps a typical user needed to arrive at the correct answer. Hints that did not align well with the question or the target answer, or that failed to support this step-by-step progression, were therefore edited for relevance and clarity or removed when necessary to preserve overall instructional quality After convergence validation, finalized question–hint sets were subjected to grammar and spelling checks to ensure linguistic clarity. Lastly, each entry was tagged with its respective topic or chapter label for organized navigation and subject-wise filtering.

This design makes the dataset suitable not only for education but also for use in intelligent tutoring systems, as its structure follows how students are usually guided in real learning situations.

The Table 4 shows results for three language models: TigerLLM, mBART-50, and BanglaBERT. These models were chosen because they were trained on a Bengali corpus, which is very suitable for this dataset language. TigerLLM [15] was selected because it is trained on Bangladeshi official textbooks and matches this dataset domain. On the other hand, mBART-50 and BanglaBERT was also trained as extra baselines, where mBART-50 [16] to represents a widely used multilingual sequence-to-sequence model, and BanglaBERT [17] to represent a Bangla-focused BERT model to show that this dataset works well beyond domain specific models. Each model was checked after a certain number of training steps. A “step” is one update to the model’s parameters. The training loss, validation loss, entropy, and accuracy were reported, where lower loss means better learning, lower entropy means the model is more confident, higher accuracy means more correct answers. TigerLLM (15,500 steps) reached about 81 % accuracy and shows balanced learning and confidence. mBERT50 (5500 steps) reached around 68 % accuracy, with higher loss and entropy, so it is less stable and needs more training. BanglaBERT (500 steps) reached about 98 % accuracy very early. This looks very strong, but it should be checked to make sure the result is consistent. Overall, TigerLLM delivers consistent performance with extended training, BanglaBERT reaches top accuracy early, and mBART-50 provides a solid baseline with clear scalability.

**Table 4** Performance of applied three NLP-based models on the dataset.

| Model | Steps | Training Loss | Validation Loss | Entropy | Accuracy (%) |
| --- | --- | --- | --- | --- | --- |
| TigerLLM | 15,500 | 0.98 | 0.95 | 0.99 | 80.68 |
| mBART-50 | 5500 | 2.83 | 2.68 | 2.68 | 68.56 |
| BanglaBERT | 500 | 0.54 | 0.58 | 0.68 | 97.87 |

## 5 Conclusion

This article highlights the importance of designing datasets that not only cover textbook content but also support interactive, stepwise learning. By organizing question–answer items with contextual hints and aligning them to academic chapters, the work bridges the gap between static content and active tutoring support. Rather than just collecting data, the goal was to create a usable learning tool that encourages understanding, not memorization.

While building this dataset, few challenges were faced during sorting relevant questions and adjusting scaffolding hints It was hard to collect a large and varied set of good quality SSC-level science questions from trustworthy sources, which limited the overall coverage of topics. Another challenge was writing helpful hints for each question. Lastly, the dataset currently covers only three subjects: Biology, Chemistry, and Physics. These are core passes of the SSC science syllabus, but adding more subjects in the future would make the dataset complete and more balanced.

This dataset will be useful in the future to train or fine-tune AI-based tutoring systems offering hint-based feedback in Bengali, specifically for low-resource students. It will also be useful to calibrate question difficulty, track learning progress, and measure student misconceptions. Scaling this dataset up to more subjects like Mathematics or ICT and integrating it into adaptive learning software has the potential to greatly expand the reach and value of Bengali-language AI in education.

As part of future work, the focus will be on training the model thoroughly using this dataset. A complete system will be developed based on the trained model, and a detailed research paper will be prepared to present the development process and the results comprehensively.

## Ethics Statement

No human subjects or private data were used in the construction of this dataset. All educational material was sourced from publicly available curriculum standards, and no content violates privacy or ethical norms.

## Acknowledgements

This research has been carried out at American International University-Bangladesh (AIUB). The authors thank AIUB authority for their financial and any other support.

### Declaration of Competing Interest

The authors declare that they have no financial or personal interests that could influence the work reported in this paper.

## References

1. Çavuşoğlu Ç., Çerkez Y., Hatipoğlu Ç. (2025). Editorial: educational policies and practices in emerging multicultural contexts. *Front. Educ.*, 10. https://doi.org/10.3389/feduc.2025.1570342
2. Mozafari J., Gerhold F., Jatowt A. (2025). . *Proc. 48th Int. ACM SIGIR Conf. Res. Dev. Inf. Retr., ACM, Padua Italy*, 3821–3831. https://doi.org/10.1145/3726302.3730284
3. Wahid R.A., Nadim M.S.N., Sulaiman S., Shaharudin S.A., Jupikil M.D., Su I.J.S.A. (2025). Automated generation of curriculum-aligned multiple-choice questions for Malaysian secondary mathematics using generative AI. *arXiv.org*. https://doi.org/10.48550/ARXIV.2508.04442
4. M.R.A.H. Rony, S.K. Shaha, R.A. Hasan, S.K. Dey, A.H. Rafi, A.H. Sirajee, J. Lehmann, BanglaQuAD: a Bengali open-domain question answering dataset, (2024). 10.48550/ARXIV.2410.10229.
5. D.D. Barua, M.S.U.R. Sourove, M. Fahim, F. Haider, F.T. Shifat, M.T.R. Adib, A.B. Uddin, M.F. Ishmam, M.F. Alam, ChitroJera: a regionally relevant visual question answering dataset for Bangla, (2024). 10.48550/ARXIV.2410.14991.
6. Qi H., Chung-Ho S., Chan R.Y.-Y., Man Victor Wong C. (2025). Transforming applied Behavior Analysis Therapy: an internet of things-guided, retrieval-augmented large language model framework. *IEEE Access*, 13, 149679–149694. https://doi.org/10.1109/ACCESS.2025.3600316
7.  (2025). The rise of foundation models in industry: a cross domain survey of LLM applications in healthcare, finance, Legal, and education. *Int. J. Comput. Trends Technol*, 73. https://doi.org/10.14445/22312803/IJCTT-V73I7P101
8. Syromiatnikov M.V., Ruvinskaya V.M., Troynina A.S. (2024). ZNO-Eval: benchmarking reasoning capabilities of large language models in Ukrainian. *Inform. Cult. Technol.*, 1, 186–191. https://doi.org/10.15276/ict.01.2024.27
9. S. Singh, Efficient retrieval augmented generation based QA chatbot builder using LLaMA 3.2B with LoRA, (2025). 10.20944/preprints202509.1917.v1.
10. Lin Q., Li J., Ng H.T. (2025). . *Find. Assoc. Comput. Linguist. ACL 2025*, 26918–26936. https://doi.org/10.18653/v1/2025.findings-acl.1380
11. H. Alawwad, U. Naseem, A. Alhothali, A. Alkhathlan, A. Jamal, Beyond retrieval: joint supervision and Multimodal document ranking for textbook question answering, (2025). 10.48550/ARXIV.2505.13520.
12. E.J. Ifti, F. Ifty, M. Hasan, R.C. Shil, U.K. Saha, K. Tanvir, M. Rahman, D. Gomes, SSC-BanglaTutor: a curriculum-aligned Bengali dataset for Intelligent Tutoring Systems, (2025). 10.17632/KRN9BZYPSN.2. PMC12969118 41809902
13. NCTB Books of SSC Science Group | PDF, (n.d.). https://nctbbooks.com/categories/ssc-science-group/ (accessed February 7, 2026).
14. Board question solution - 10 minute school notes & guides, (n.d.). https://10minuteschool.com/content/category/board-question-bank/board-question-solution/ (accessed February 8, 2026).
15. N. Raihan, M. Zampieri, TigerLLM - A Family of Bangla large language models, (2025). 10.48550/ARXIV.2503.10995.
16. Y. Tang, C. Tran, X. Li, P.-J. Chen, N. Goyal, V. Chaudhary, J. Gu, A. Fan, Multilingual translation with extensible Multilingual pretraining and finetuning, (2020). 10.48550/ARXIV.2008.00401.
17. Bhattacharjee A., Hasan T., Ahmad W., Mubasshir K.S., Islam M.S., Iqbal A., Rahman M.S., Shahriyar R. (2022). . *Find. Assoc. Comput. Linguist. NAACL 2022*, 1318–1327. https://doi.org/10.18653/v1/2022.findings-naacl.98

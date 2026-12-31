---
title: "PromitoLipi: A versatile offline dataset of handwritten Bangla words and paragraphs"
authors: ["Faias Satter", "Noor Masrur", "Sk. Md. Masudul Ahsan"]
year: 2026
venue: "arXiv preprint (check for a later peer-reviewed version)"
doi: ""
url: "https://arxiv.org/abs/2611.36635"
licence: "CC BY 4.0"
content: full-text
scope: bangladesh
theme: 09-handwriting-marking
source: "arXiv (HTML version)"
retrieved: 2026-12-31
---

# PromitoLipi: A versatile offline dataset of handwritten Bangla words and paragraphs

**Authors:** Faias Satter, Noor Masrur, Sk. Md. Masudul Ahsan  
**Year:** 2026  
**Published in:** arXiv preprint (check for a later peer-reviewed version)  
**Link:** <https://arxiv.org/abs/2611.36635>  
**Licence:** CC BY 4.0  
**Content:** Full text. Converted to markdown with images left out.

---

## Abstract

PromitoLipi is a publicly available offline dataset of handwritten Bangla, organized around two stages of optical character recognition: locating words on a page and recognizing the characters within them. PromitoLipi1.1 contains 80 single-page handwritten paragraphs with 7,231 words. To our knowledge, it is the first public Bangla handwriting dataset in which both paper and ink colors were deliberately varied. Pages were written using different pens and pencils and captured with scanners and smartphone cameras, preserving shadows, background elements, and writing corrections. These variations support research on binarization and word segmentation. PromitoLipi2.1 contains 9,830 binarized images of words, non-word character combinations, numerals, and isolated characters, with 24,050 manually annotated bounding boxes across 88 visual classes, including 17 selected conjuncts. Its non-word examples support recognition evaluation beyond a fixed vocabulary of valid Bangla words. The author-collected handwriting in both datasets comes from 53 writers; it makes up approximately 70% of PromitoLipi2.1, and the remainder was derived from CMATERdb. This article describes the collection, preparation, and annotation procedures, summarizes results from earlier studies, and discusses reuse limitations. The data are available through Mendeley Data, Version 3, at doi:10.17632/fnw59h7y89.3.

[BoldFont=lmroman10-bold.otf, ItalicFont=lmroman10-italic.otf,BoldItalicFont=lmroman10-bolditalic.otf] [Scale=0.9]

**Keywords:** Bangla handwriting; Bengali; optical character recognition; word segmentation; annotated dataset; document analysis.

## 1 Introduction and value of the data

Handwritten Bangla document analysis requires locating text within a page and recognizing characters whose shapes, sizes, spacing, and joining patterns vary among writers. Differences in paper, ink, illumination, and image acquisition further affect the appearance of the writing. Data that capture these variations are useful for studying both text segmentation and recognition.

This article presents PromitoLipi [1], a publicly available resource organized around these two stages of Bangla OCR. PromitoLipi1.1 preserves handwriting in its page context for studying line and word segmentation. PromitoLipi2.1 provides cropped handwriting images with character-component bounding-box annotations for studying character detection and word recognition.

To our knowledge, PromitoLipi1.1 is the first publicly available Bangla handwriting dataset in which both paper color and ink color were deliberately varied. This produces a wide range of contrast between text and background, which is useful for studying binarization and segmentation. The collection descriptions of BanglaWriting [2], BN-HTRd [3], and the Boise State dataset [4] do not report comparable variation.

PromitoLipi2.1 includes non-word character combinations on purpose, so its recognition targets are not limited to Bangla words. In comparison, BanglaWriting contains text written on freely chosen topics [2], the text in BN-HTRd comes from news articles [3], and the essay pages of the Boise State dataset use a fixed passage [4]. Because these combinations are not words, a recognizer cannot guess them from familiar vocabulary and must read each character as written.

Figure 1: Potential applications of PromitoLipi1.1 and PromitoLipi2.1. Downstream language tasks require additional labels or processing. *(image not included; see the original paper)*

PromitoLipi was developed as part of an undergraduate project on Bangla OCR at Khulna University of Engineering & Technology in 2022–2023, documented in the first author’s thesis [5]. The project subsequently led to three related publications addressing different stages of the OCR pipeline: Satter et al. [6] presented a word segmentation method for pages with varying paper and ink colors; Satter and Ahsan [7] investigated character-component detection and word recognition; and Masrur et al. [8] developed an approach to correcting OCR errors. The present article documents the datasets developed through this project, including their collection, preparation, annotation, and reuse. Figure 1 summarizes potential applications of PromitoLipi.

Figure 2: Directory structure of PromitoLipi, showing paragraph images in PromitoLipi1.1 and binarized handwriting images with matching XML annotation files in PromitoLipi2.1. *(image not included; see the original paper)*

## 2 Dataset overview and access

This article describes Version 3 of PromitoLipi on Mendeley Data [1], available at <https://data.mendeley.com/datasets/fnw59h7y89/3> and comprising PromitoLipi1.1 and PromitoLipi2.1. Approximately 70% of PromitoLipi2.1 was prepared from author-collected handwriting, comprising pages included in PromitoLipi1.1 and separately collected word-list pages. The remaining approximately 30% was derived from selected CMATERdb collections [9, 10, 11]. PromitoLipi1.1 and PromitoLipi2.1 therefore share part of their source handwriting. Table 1 summarizes the two datasets. Figure 2 shows the core file organization. PromitoLipi2.1 images and their annotations share the same filename stem, for example 7435.bmp and 7435.xml.

Table 1: Overview of the released datasets.

| Property | PromitoLipi1.1 | PromitoLipi2.1 |
| --- | --- | --- |
| Content | Single-page paragraphs | Words, non-word character combinations, numerals, and isolated characters |
| Images | 80 | 9,830 |
| Reported units | 7,231 words | 24,050 labeled instances |
| Image format | BMP | BMP |
| Processing | Cropped pages; some shadows and backgrounds retained | Segmented, refined, and binarized |
| Annotations | Per-image word count and paragraph type | Matching VOC-style XML files with class IDs and bounding boxes |
| Visual classes | Not applicable | 88 |
| Sources | Collected handwriting | 70% collected; 30% CMATERdb-derived |

## 3 Data description

(a) B008.bmp; 45 words *(image not included; see the original paper)*

(b) B072.bmp; 111 words *(image not included; see the original paper)*

(c) B077.bmp; 93 words *(image not included; see the original paper)*

(d) B080.bmp; 129 words *(image not included; see the original paper)*

Figure 3: Paragraph examples from PromitoLipi1.1 with filenames and word counts. *(image not included; see the original paper)*

Figure 4: Sample B019.bmp from PromitoLipi1.1 with Bangla and corresponding IPA transcriptions. *(image not included; see the original paper)*

### 3.1 PromitoLipi1.1

PromitoLipi1.1 contains 80 paragraph images with 7,231 words. Each page contains one individual’s handwriting. Figure 3 shows examples with different paper and ink colors. The complete filename and word-count inventory is provided in Appendix A. Paragraphs are labeled as coherent (C) when their sentences are meaningfully related to one another, or incoherent (I) when they consist of unrelated words. Figure 4 shows one sample with a Bangla transcription and an IPA transcription to illustrate its pronunciation for readers unfamiliar with the script [12]. These transcriptions are provided for this example, not for every page in the dataset.

Figure 5: Selected writing corrections in PromitoLipi1.1: cross-outs from (a) B003.bmp, (b) B013.bmp, and (c) B063.bmp; overwriting from (d) B010.bmp, (e) B057.bmp, and (f) B039.bmp.

| (a) Crossed out | (b) Crossed out | (c) Crossed out |
| --- | --- | --- |
| (d) Overwritten | (e) Overwritten | (f) Overwritten |

#### Writing corrections and image artifacts.

PromitoLipi1.1 retains writing corrections, including crossed-out and overwritten text. For example, B001.bmp and B028.bmp contain four and two cross-out occurrences, respectively, while B036.bmp and B060.bmp contain eight and three instances of overwriting, respectively. Figure 5 presents additional examples, with their source filenames identified in the caption.

### 3.2 PromitoLipi2.1

PromitoLipi2.1 contains 9,830 images of handwritten Bangla words, non-word character combinations, numerals, numeral sequences, and isolated characters, including conjuncts. Figure 6 presents eight examples from PromitoLipi2.1 with their corresponding annotations. The dataset contains 24,050 annotated instances across 88 classes, covering vowels, consonants, diacritics, numerals, punctuation, and 17 selected conjuncts. Each instance is marked by a rectangular bounding box and assigned a class label.

Class counts were not equalized during collection. The collection includes many everyday Bangla words, and vowel signs such as া, ে, and ি occur frequently in the collected handwriting. The most frequent class, া, has 2,040 annotated instances, compared with 99 for the least frequent class, ৃ. Users may apply class weighting or resampling during training. The complete class inventory and occurrence counts are provided in Appendix B.

Figure 6: Examples from PromitoLipi2.1 showing handwriting images, component annotations, and corresponding class labels. Colors distinguish the displayed bounding boxes.

| Image | Annotation overlay | Description | Image | Annotation overlay | Description |
| --- | --- | --- | --- | --- | --- |
|  |  | 20236.bmp Classes: ি, ঁ, ঝ, ি, ঁ, ঝ IDs: 61, 49, 19, 61, 49, 19 IPA: /i/, / ̃/, /ɟʱ/, /i/, / ̃/, /ɟʱ/ Lexical word |  |  | 21429.bmp Classes: ৌ, ঢ, । IDs: 91, 24, 92 IPA: /o͡u̯/, /dʱo/, /।/ Non-word |
|  |  | 21986.bmp Classes: স্থ, ফ, ল্প IDs: 72, 32, 84 IPA: /st̪ʰɔ/, /pʰo/, /lpo/ Non-word |  |  | 4453.bmp Classes: উ, দ, য় IDs: 4, 28, 45 IPA: /u/, /d̪ɔ/, /ʲ/ Lexical word |
|  |  | 10800.bmp Classes: ৯ IDs: 59 IPA: /9/ Single numeral |  |  | 20774.bmp Classes: ৬, ৭, ৯, ১, ২ IDs: 56, 57, 59, 51, 52 IPA: /6/, /7/, /9/, /1/, /2/ Numeral sequence |
|  |  | B20265.bmp Classes: স্থ IDs: 72 IPA: /st̪ʰɔ/ Single conjunct |  |  | B1366.bmp Classes: ৈ, হ, ম, ন্ত, ী IDs: 89, 42, 35, 69, 62 IPA: /o͡i̯/, /ho/, /mɔ/, /nt̪/, /i/ Lexical word |

## 4 Collection protocol

### 4.1 Participants and sampling

A total of 53 writers contributed handwriting to PromitoLipi1.1 and the author-collected portion of PromitoLipi2.1. Writers were recruited through the authors’ personal and academic networks, in person or through social media, using convenience sampling. Contributors included school students, older adults, and university students from Khulna University of Engineering & Technology (KUET), North South University (NSU), Bangladesh University of Business and Technology (BUBT), Brac University, Shahjalal University of Science and Technology (SUST), and Military Institute of Science and Technology (MIST). These institutions were included because the authors could reach writers there directly, rather than to represent the wider population. Recruitment through academic networks explains the emphasis on university students.

The approximate age distribution was 10–14 years (3 writers), 15–19 years (4), 20–30 years (34), 40–45 years (5), and 55–60 years (7). Writers aged 20–30 formed the majority; the collection therefore has limited coverage of other age groups, and its emphasis on university students leaves other educational backgrounds underrepresented.

### 4.2 Writing procedure and image acquisition

For PromitoLipi1.1, writers used A4-sized paper in white, black, blue, red, yellow, and orange. Writing instruments included gel, glitter, and ballpoint pens, as well as pencils. Pen ink colors included black, blue, orange, green, red, and pink. These materials were deliberately varied to introduce differences in stroke width, texture, and text–background contrast. Pencil strokes can be light and grainy, while glitter ink can produce uneven reflections in photographs.

An author was present while many participants produced their handwriting, including all writers under 18. Handwriting submitted in response to requests through social media was subsequently reviewed by the authors. For PromitoLipi1.1, writers were asked to produce either a coherent paragraph on a topic of their choice or an incoherent sequence of words. No particular handwriting style was prescribed. Writers also produced separate pages of random words for PromitoLipi2.1 using regular stationery.

The handwriting was captured using scanners and smartphone cameras. Named smartphones include OnePlus 5T, OnePlus 7, Google Pixel 6, Poco X3 Pro, and Nokia 8v. Image dimensions and acquisition conditions vary. Thus, the intended variability includes writers’ ages and handwriting styles, character size and spacing, paper and writing medium, capture device, illumination, and retained background content.

## 5 Preprocessing and annotation

### 5.1 Image preparation

Images in PromitoLipi1.1 were cropped without denoising. Ink blots, smudges, uneven stroke thickness, shadows, and background, including parts of a tabletop or floor, were preserved as captured within the retained regions. Crossed-out and overwritten text was retained.

Images from all PromitoLipi2.1 sources underwent the same preparation procedure: segmentation using the method and implementation of Satter et al. [6], followed by manual crop refinement to remove content outside the target text. The resulting crops were binarized using Otsu’s method, which automatically selects the threshold. Foreground text was represented by black pixels (0) and the background by white pixels (255). No additional stroke smoothing, thinning, or normalization was applied before annotation.

For the portion of PromitoLipi2.1 derived from PromitoLipi1.1, the original color pages remain publicly available in PromitoLipi1.1. Color crops can be generated by applying the detected word boundaries to these original color images and saving the crops without binarization.

Figure 7: A PromitoLipi2.1 image, its annotation overlay, and the matching XML record. Class 24 denotes ঢ. *(image not included; see the original paper)*

### 5.2 Classes and annotation format

All bounding boxes and class IDs in PromitoLipi2.1 were assigned manually using Make Sense [13]. Each annotated image was then reviewed by volunteers and authors, who corrected missing boxes, incorrect class IDs, and poorly fitted boxes. No formal inter-annotator agreement score was computed.

The XML annotations use 88 class IDs ranging from 1 to 92, with IDs 65, 80, 86, and 90 unused. Users should follow the ID-to-class mapping in Appendix B rather than assume that the classes are numbered consecutively. The scheme represents আ through অ and া, and ো through ে and া [14, 7]. It is a visual-component scheme rather than a one-to-one Unicode transcription. Converting detections into text requires an ordering and composition rule.

Each VOC-style XML file records the image name, dimensions, and annotated objects. An object contains its class ID in name and bounding-box coordinates xmin, ymin, xmax, and ymax. Figure 7 shows an example.

## 6 Reported results and code availability

Satter et al. [6] reported a word-segmentation F1-score of 91.20% on an earlier version of PromitoLipi1.1 containing 80 pages and 7,374 words. On an earlier version of PromitoLipi2.1 containing 9,841 images, the ensemble detector of Satter and Ahsan [7] achieved a character-level macro F1-score of 92.61% and recognized 72.52% of the 2,140 test words exactly.

The earlier versions of PromitoLipi1.1 and PromitoLipi2.1 used in the cited studies were further cleaned before public release, leaving 7,231 words in PromitoLipi1.1 and 9,830 images in PromitoLipi2.1. The published scores have not been recomputed on this release and should be read as indicative rather than as exact benchmarks.

The undergraduate thesis and links to the related publications are available in the [thesis repository](https://github.com/FaiasPromit/Optical-Character-Recognition-From-Handwritten-Bangla-Texts). Code for Satter et al. [6] is available in the [word segmentation repository](https://github.com/FaiasPromit/Color-Independent-Word-Segmentation-From-Transcribed-Bangla-Passages), and code for Satter and Ahsan [7] is available in the [word recognition repository](https://github.com/FaiasPromit/Open-Vocabulary-Word-Recognition-From-Transcribed-Bangla-Texts).

## 7 Limitations and reuse

PromitoLipi includes varied handwriting and acquisition conditions, but its scale is limited, particularly in PromitoLipi1.1, and most writers in the convenience sample were aged 20–30. Class frequencies are unequal, only selected conjuncts are included, and artifacts such as crossed-out and overwritten words were not counted across the full dataset.

## 8 Ethics and declarations

Before collecting any handwriting, the first author explained the purpose of the work—an undergraduate thesis on Bangla handwriting recognition—and the plans to publish the research and release the handwriting as a public dataset. Each writer then gave consent, either in person or through social-media messages. For writers under 18, permission was obtained from a parent. The study was not reviewed by an institutional ethics committee.

#### Author contributions.

**Faias Satter:** Conceptualization, methodology, investigation, formal analysis, writing—original draft, writing—review and editing. **Noor Masrur:** Investigation, formal analysis, writing—original draft, writing—review and editing. **Sk. Md. Masudul Ahsan:** Supervision, conceptualization, writing—review and editing.

#### Funding and acknowledgements.

This research did not receive a specific grant from funding agencies in the public, commercial, or not-for-profit sectors. The authors thank the handwriting contributors and the volunteers who helped prepare and check the annotations, including Sajia Abedin from the Department of Pharmaceutical Sciences at NSU, and Mishu Baidya, Md Kaisarul Islam, Md. Abu Loman Hossain Shuvo, and other volunteers from the Department of Computer Science and Engineering at KUET. They also acknowledge the CMATER research group for the reused source resources.

#### Competing interests.

The authors declare no competing interests.

## Appendix A PromitoLipi1.1: paragraph inventory

PromitoLipi1.1 contains 80 single-page handwritten paragraphs with 7,231 words. Content is labeled coherent (C) when sentences are meaningfully related, or incoherent (I) when it consists of unrelated words. These labels describe textual coherence and do not indicate image quality.

Table 2: Complete inventory of PromitoLipi1.1, showing each paragraph image’s filename, word count, and content type (C: coherent; I: incoherent).

| File | Words | Type | File | Words | Type | File | Words | Type | File | Words | Type |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B001 | 67 | C | B021 | 163 | C | B041 | 115 | C | B061 | 89 | C |
| B002 | 115 | C | B022 | 55 | C | B042 | 54 | C | B062 | 156 | C |
| B003 | 131 | C | B023 | 103 | C | B043 | 118 | C | B063 | 129 | I |
| B004 | 103 | C | B024 | 102 | C | B044 | 72 | C | B064 | 129 | I |
| B005 | 96 | C | B025 | 104 | C | B045 | 37 | C | B065 | 54 | C |
| B006 | 96 | C | B026 | 98 | C | B046 | 44 | C | B066 | 55 | C |
| B007 | 182 | C | B027 | 101 | C | B047 | 43 | C | B067 | 69 | I |
| B008 | 45 | C | B028 | 91 | C | B048 | 48 | C | B068 | 110 | I |
| B009 | 97 | C | B029 | 91 | C | B049 | 135 | C | B069 | 66 | C |
| B010 | 112 | C | B030 | 109 | C | B050 | 95 | C | B070 | 76 | C |
| B011 | 51 | C | B031 | 113 | C | B051 | 93 | C | B071 | 86 | C |
| B012 | 89 | C | B032 | 113 | C | B052 | 139 | C | B072 | 111 | C |
| B013 | 81 | C | B033 | 108 | C | B053 | 105 | C | B073 | 83 | C |
| B014 | 107 | C | B034 | 95 | C | B054 | 17 | C | B074 | 86 | C |
| B015 | 103 | C | B035 | 95 | C | B055 | 19 | C | B075 | 80 | C |
| B016 | 51 | C | B036 | 97 | C | B056 | 14 | C | B076 | 84 | C |
| B017 | 112 | C | B037 | 110 | C | B057 | 84 | C | B077 | 93 | C |
| B018 | 56 | C | B038 | 97 | C | B058 | 82 | C | B078 | 123 | C |
| B019 | 103 | C | B039 | 100 | C | B059 | 96 | C | B079 | 70 | I |
| B020 | 58 | C | B040 | 72 | C | B060 | 71 | C | B080 | 129 | I |

## Appendix B PromitoLipi2.1: visual-class inventory

PromitoLipi2.1 contains 9,830 binarized handwriting images with 24,050 annotated bounding boxes across 88 visual classes. Class IDs match those used in the XML annotation files. Each occurrence count gives the number of bounding boxes assigned to that class; an image may contain multiple instances. IPA (International Phonetic Alphabet) glosses illustrate pronunciation and are not recognition targets.

Table 3: Visual-class inventory of PromitoLipi2.1, showing each class ID, Bangla glyph, IPA gloss, and number of annotated bounding boxes.

| ID | Glyph | IPA | Count | ID | Glyph | IPA | Count | ID | Glyph | IPA | Count | ID | Glyph | IPA | Count |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | অ | /ɔ/ | 334 | 23 | ড | /d/ | 165 | 45 | য় | /ʲ/ | 261 | 68 | ক্ষ | /kkʰo/ | 161 |
| 2 | ই | /i/ | 207 | 24 | ঢ | /dʱɔ/ | 146 | 46 | ৎ | /t̪/ | 121 | 69 | ন্ত | /nt̪o/ | 180 |
| 3 | ঈ | /i/ | 107 | 25 | ণ | /n/ | 199 | 47 | ঃ | /h/ | 104 | 70 | ত্র | /t̪ro/ | 135 |
| 4 | উ | /u/ | 182 | 26 | ত | /t̪o/ | 549 | 48 | ং | /ŋ/ | 142 | 71 | ঙ্গ | /ŋgo/ | 126 |
| 5 | ঊ | /u/ | 120 | 27 | থ | /t̪ʰo/ | 149 | 49 | ঁ | / ̃/ | 128 | 72 | স্থ | /st̪ʰɔ/ | 181 |
| 6 | ঋ | /ri/ | 173 | 28 | দ | /d̪/ | 427 | 50 | ০ | /0/ | 323 | 73 | স্ব | /ʃɔ/ | 133 |
| 7 | এ | /e/ | 217 | 29 | ধ | /d̪ʱɔ/ | 188 | 51 | ১ | /1/ | 338 | 74 | ক্ত | /kt̪o/ | 125 |
| 8 | ঐ | /o͡i̯/ | 119 | 30 | ন | /n/ | 731 | 52 | ২ | /2/ | 282 | 75 | স্ত | /st̪o/ | 139 |
| 9 | ও | /o/ | 132 | 31 | প | /p/ | 394 | 53 | ৩ | /3/ | 322 | 76 | ন্দ | /nd̪o/ | 175 |
| 10 | ঔ | /o͡u̯/ | 121 | 32 | ফ | /pʰo/ | 139 | 54 | ৪ | /4/ | 319 | 77 | চ্ছ | /ccʰo/ | 160 |
| 11 | ক | /k/ | 657 | 33 | ব | /bo/ | 640 | 55 | ৫ | /5/ | 322 | 78 | দ্ধ | /d̪d̪ʱo/ | 137 |
| 12 | খ | /kʰ/ | 223 | 34 | ভ | /bʱɔ/ | 124 | 56 | ৬ | /6/ | 273 | 79 | ন্ত্র | /nt̪ro/ | 109 |
| 13 | গ | /go/ | 293 | 35 | ম | /m/ | 565 | 57 | ৭ | /7/ | 252 | 81 | ত্ত | /t̪t̪o/ | 134 |
| 14 | ঘ | /gʱɔ/ | 152 | 36 | য | /ɟo/ | 144 | 58 | ৮ | /8/ | 322 | 82 | ষ্ট | /ʃto/ | 188 |
| 15 | ঙ | /ŋ/ | 106 | 37 | র | /ro/ | 768 | 59 | ৯ | /9/ | 303 | 83 | ন্ন | /nno/ | 195 |
| 16 | চ | /c/ | 218 | 38 | ল | /lɔ/ | 407 | 60 | া | /a/ | 2040 | 84 | ল্প | /lpo/ | 135 |
| 17 | ছ | /cʰɔ/ | 149 | 39 | শ | /ʃɔ/ | 293 | 61 | ি | /i/ | 861 | 85 | ম্প | /mp/ | 134 |
| 18 | জ | /ɟ/ | 231 | 40 | ষ | /ʃɔ/ | 181 | 62 | ী | /i/ | 215 | 87 | ূ | /u/ | 104 |
| 19 | ঝ | /ɟʱɔ/ | 112 | 41 | স | /ʃɔ/ | 393 | 63 | ে | /e/ | 1092 | 88 | ৃ | /ri/ | 99 |
| 20 | ঞ | /n/ | 122 | 42 | হ | /ho/ | 360 | 64 | ু | /u/ | 386 | 89 | ৈ | /o͡i̯/ | 137 |
| 21 | ট | /t/ | 241 | 43 | ড় | /ɽ/ | 183 | 66 | ্র | /r/ | 668 | 91 | ৌ | /o͡u̯/ | 151 |
| 22 | ঠ | /tʰ/ | 134 | 44 | ঢ় | /ɽʱo/ | 107 | 67 | ্য | /ː/ | 234 | 92 | । | /।/ | 102 |

## References

1. F. Satter, N. Masrur, and M. Ahsan (2026) PromitoLipi: a versatile offline dataset of handwritten Bangla words and paragraphs. Note: Mendeley Data, Version 3doi:10.17632/fnw59h7y89.3 External Links: [Document](https://dx.doi.org/10.17632/fnw59h7y89.3), [Link](https://data.mendeley.com/datasets/fnw59h7y89/3) Cited by: §1, §2.
2. M. F. Mridha, A. Q. Ohi, M. A. Ali, M. I. Emon, and M. M. Kabir (2021) BanglaWriting: a multi-purpose offline Bangla handwriting dataset. Data in Brief 34, pp. 106633. External Links: [Document](https://dx.doi.org/10.1016/j.dib.2020.106633), [Link](https://doi.org/10.1016/j.dib.2020.106633) Cited by: §1, §1.
3. Md. A. Rahman, N. Tabassum, M. Paul, R. Pal, and M. K. Islam (2022) BN-HTRd: a benchmark dataset for document level offline Bangla handwritten text recognition (HTR) and line segmentation. Note: arXiv preprint arXiv:2206.08977 External Links: 2206.08977, [Document](https://dx.doi.org/10.48550/arXiv.2206.08977), [Link](https://arxiv.org/abs/2206.08977) Cited by: §1, §1.
4. N. Majid and E. H. Barney Smith (2018) Introducing the Boise State Bangla handwriting dataset and an efficient offline recognizer of isolated Bangla characters. In 2018 16th International Conference on Frontiers in Handwriting Recognition (ICFHR), pp. 380–385. External Links: [Document](https://dx.doi.org/10.1109/ICFHR-2018.2018.00073), [Link](https://doi.org/10.1109/ICFHR-2018.2018.00073) Cited by: §1, §1.
5. F. Satter (2023) Optical character recognition from handwritten Bangla texts. Note: Unpublished undergraduate thesis, Department of Computer Science and Engineering, Khulna University of Engineering & TechnologyCSE-4000 Project/Thesis, CSER-23-64; thesis dated February 2023 External Links: [Link](https://github.com/FaiasPromit/Optical-Character-Recognition-From-Handwritten-Bangla-Texts) Cited by: §1.
6. F. Satter, N. Masrur, and Sk. Md. M. Ahsan (2023) Color independent word segmentation from transcribed Bangla passages. In 2023 6th International Conference on Electrical Information and Communication Technology (EICT), Note: Accepted manuscript available at <https://arxiv.org/abs/2610.01191> External Links: [Document](https://dx.doi.org/10.1109/EICT61409.2023.10427730), [Link](https://doi.org/10.1109/EICT61409.2023.10427730) Cited by: §1, §5.1, §6, §6.
7. F. Satter and Sk. Md. M. Ahsan (2023) Open vocabulary word recognition from transcribed Bangla texts. In 2023 26th International Conference on Computer and Information Technology (ICCIT), Note: Accepted manuscript available at <https://arxiv.org/abs/2610.01134> External Links: [Document](https://dx.doi.org/10.1109/ICCIT60459.2023.10441393), [Link](https://doi.org/10.1109/ICCIT60459.2023.10441393) Cited by: §1, §5.2, §6, §6.
8. N. Masrur, F. Satter, and Sk. Md. M. Ahsan (2023) Dissimilarity matrix: bridging the gap of Bangla OCR error correction through a novel approach. In 2023 5th International Conference on Sustainable Technologies for Industry 5.0 (STI), External Links: [Document](https://dx.doi.org/10.1109/STI59863.2023.10464527), [Link](https://doi.org/10.1109/STI59863.2023.10464527) Cited by: §1.
9. CMATER Research Group (n.d) CMATERdb: pattern recognition databases. Note: Jadavpur University; project archiveCollections used: 3.1.1, 2.1.2.1, 3.1.3.1, and 3.1.3.3 External Links: [Link](https://code.google.com/archive/p/cmaterdb/) Cited by: §2.
10. N. Das, R. Sarkar, S. Basu, M. Kundu, M. Nasipuri, and D. K. Basu (2012) A genetic algorithm based region sampling for selection of local features in handwritten digit recognition application. Applied Soft Computing 12 (5), pp. 1592–1606. External Links: [Document](https://dx.doi.org/10.1016/j.asoc.2011.11.030) Cited by: §2.
11. N. Das, K. Acharya, R. Sarkar, S. Basu, M. Kundu, and M. Nasipuri (2014) A benchmark image database of isolated Bangla handwritten compound characters. International Journal on Document Analysis and Recognition 17 (4), pp. 413–431. External Links: [Document](https://dx.doi.org/10.1007/s10032-014-0222-y) Cited by: §2.
12. A. A. Zubaer, I. Islam, M. M. Ahmed, R. Amrin, and M. M. H. Naim (2020) Development of phonetic transcription system for Bangla to IPA. Global Scientific Journal 8 (9). Cited by: §3.1.
13. P. Skalski (2019) Make sense. Note: Software repository External Links: [Link](https://github.com/SkalskiP/make-sense) Cited by: §5.2.
14. M. S. Hasan and A. Pal (2021) Optical character recognition for handwritten Bangla documents. Note: Unpublished undergraduate thesis, Department of Computer Science and Engineering, Khulna University of Engineering & TechnologyCSE-4000 Project/Thesis, CSER-22-53 Cited by: §5.2.

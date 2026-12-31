---
title: "Isolated Bangla Handwritten Character Classification using Transfer Learning"
authors: ["Abdul Karim", "S M Rafiuddin", "Jahidul Islam Razin", "Tahira Alam"]
year: 2025
venue: "arXiv preprint (check for a later peer-reviewed version)"
doi: ""
url: "https://arxiv.org/abs/2509.03061"
licence: "CC BY 4.0"
content: full-text
scope: bangladesh
theme: 09-handwriting-marking
source: "arXiv (HTML version)"
retrieved: 2026-12-31
---

# Isolated Bangla Handwritten Character Classification using Transfer Learning

**Authors:** Abdul Karim, S M Rafiuddin, Jahidul Islam Razin, Tahira Alam  
**Year:** 2025  
**Published in:** arXiv preprint (check for a later peer-reviewed version)  
**Link:** <https://arxiv.org/abs/2509.03061>  
**Licence:** CC BY 4.0  
**Content:** Full text. Converted to markdown with images left out.

---

## Abstract

Bangla language consists of fifty distinct characters and many compound characters. Several notable studies have been performed to recognize Bangla characters, both handwritten and optical. Our approach uses transfer learning to classify the basic, distinct, as well as compound Bangla handwritten characters while avoiding the vanishing gradient problem. Deep Neural Network techniques such as 3D Convolutional Neural Network (3DCNN), Residual Neural Network (ResNet), and MobileNet are applied to generate an end-to-end classification of all possible standard formations of handwritten characters in the Bangla language. The Bangla Lekha Isolated dataset, which contains 166,105 Bangla character image samples categorized into 84 distinct classes, is used for this classification model. The model achieved 99.82% accuracy on training data and 99.46% accuracy on test data. Comparisons with various state-of-the-art benchmarks of Bangla handwritten character classification show that the proposed model achieves better accuracy in classifying the data.

*Published in 2022*

**Keywords—** Deep learning; Convolution Neural Network; Transfer Learning; Bangla handwriting recognition; MobileNet; Residual Neural Network.

## 1 Introduction

Within all the languages spoken within the Indian Subcontinent, Bangla, also known as Bengali, is the second most common language. With 242 million people from around the world, Bangla is the sixth most common language in the world. Bangla is the National Language in Bangladesh [25]. In these developing countries like India and Bangladesh, people use handwritten documents. This is the fundamental medium of communication in the case of documentation. A student using a pen to make a note in a lecture is a clear example of this. In many educational organizations and institutions, the use of handwritten notices and circulars in national dialects is still preferred over printed ones. Therefore, handwritten character recognition is of great importance for the Bangla language.

Figure 1: Depending on the writers the same letter has a different form. *(image not included; see the original paper)*

Automatic identification of handwriting has practical usage in libraries, postal services, banks, etc. A huge number of handwritten documents are processed by such organizations daily. Only half of these documents can be recognized [20]. An automated handwriting recognizer can solve this problem and also save a lot of time. The development of deep learning technology has made it possible for several complicated large-scale identification tasks, particularly at ImageNet’s Large Visual Recognition Challenge [24]. Deep learning architects including AlexNet [14], VGGNet [26] and ResNet [10] have already demonstrated their ability to provide highrecognition efficiency on large-scale image classification methods. The AlexNet is the pioneer in restoring the large-scale classification of neural network machinery by transformation of the initial CNN [15]. VGGNet then reinforced the concept of CNN by introducing simpler filters with a longer architecture and the winner of ILSVRC 2014. By introducing CNN, VGGNet strengthened the notion of simpler, lengthier-architecture filters. Following that trend, ResNet used an excellent architecture to construct the network for the 2016 ImageNet competition using a modular design. Although ResNet uses a much deeper architecture than VGGNet-16 and VGGNet-19, with a smaller number of parameters, the architecture converges quicker. While deep learning dominates in various research areas including its strong discrimination capabilities. MobileNet [27, 16] is a new CNN model that provides satisfactory classification accuracy while it reduces the number of parameters in comparison to the conventional convolution (Conv) layer in CNN models.

Bangla Handwritten Character Recognition is considered a difficult task. In this article, to recognize complex Bangla Handwritten Characters, three major issues are considered. Those are- Recognition of convoluted edges.• Differentiate by repeating the same pattern in different characters.• Different patterns that are written with the same character. Characters or digits handwritten in Bangla seldom have defined measurements. It is normal for the two characters to consider different geometric structures. Many of the characters have rounded corners, e.g. the handwritten structures of characters "SHa" and "za" are rather conflicted geometrical structures. Second, several different letters in alphabets in Bangla have the same pattern repeated. These structures of characters make the task of classification more difficult. Lastly, writing style varies from person to person and the character’s geometrical structure fluctuates from sizes and angles, for example in Fig. 1 depending on the writers the same letter has a different form.

In this paper, we propose a method to resolve the above challenges in three modified models of 3DCNN, ResNet50, and MobileNet to solve HCR for Bangla characters. The contributions of this paper can be described in two folds: 1) We propose the modified architectures of 3DCNN, ResNet50, and MobileNet, capable of end-to-end learning and modernized classification on relatively large data systems. 2) To fix the issue of Bangla HCR, which can be used as the basis for comparison in the future, we provide a quantitative overview of the results of several state-of-the-art deep learning models.

The remainder of the document is structured accordingly as follows:

- In Section 2, Some related research is presented to gain insight into the research we have proposed.
- The proposed method is explained in Section 3.
- Implementation Tools is explained in Section 4.
- In Section 5, Our research findings and contrast with other approaches have also been shown.
- In Section 6, we compare our model with other research papers.
- Finally, in Section 7, We are giving our concluding and discussing our hopes for the future.

## 2 Related Works

T.K. Bhowmik, U. Bhattacharya, and Swapan K. Parui proposed a model MLP Classifier Based on Stroke Features [4]. For this, they are using their own created Bangla basic characters dataset where there is no isolated dataset. This dataset has 25,000 collected samples of image data from different people of West Bengal in India. From this, they used 17,500 data for training and 3,000 and 4,500 data for testing purposes. They tested this dataset using different numbers of hidden nodes and they got maximum accuracy for 110 hidden nodes. Their training accuracy is 89.43% and their testing accuracy is 84.33%.

U. Bhattacharya, M. Shridhar, and S.K. Parui proposed a model using Multi-layer perceptrons and Back-propagation [3]. For this, they used a dataset that has 20,187 Bangla handwriting characters and they classified these data into 50 different classes. From this, they used 10,000 data for training purposes and the rest of the 10,187 data for testing purposes. After training and testing, their maximum training accuracy is 94.65% and the testing accuracy is 92.14%.

Parui et al. [21] proposed a model using a dataset which has 24,500 data sample written by 70 people. This dataset has 50 different classes. From this, they took 14,000 data for training purposes, 7,000 and 3,500 data for testing purposes. Using the Hidden Markov model, after training and testing they got 87.7% accuracy on testing data.

Bhowmik et al. [5] proposed a model which is Support Vector Machine [28] based hierarchical classification schemes to detect Bangla handwriting. They used a dataset that has 45 different classes and the whole dataset sample size is 27,000. They divided this dataset into three different sets, which are the training set, testing set, and validation set. Using this dataset their proposed model got an accuracy of 89.22%.

Using Multi-layer Perceptron [19] and Support Vector Machine [28] Mohiuddin, Sk and Bhattacharya proposed a model [18]. They used two different datasets. One dataset has 14,073 sample data corresponding to 50 cities in Bangla, which is written by 163 writers and other datasets have 27,798 data corresponding to 110 cities in Bangla, which is written by 298 writers. The training purpose takes 7,757 data from 50 cities dataset which are written by 87 writers and take 11,000 sample data from the 110 city datasets. For the testing purpose, they took 6,516 sample data which is written by 76 writers from the 50 cities datasets and takes 16,798 sample data which is written by 161 writers from the 110 city datasets. This proposed method was implemented on this dataset and they got an accuracy of 88.79% for the 50 cities dataset and 87.20% accuracy for the 110 cities dataset.

Alif, Mujadded Al Rabbani, and Ahmed proposed a modified version of the ResNet-18 model for recognization of Bangla isolated handwriting [2]. For this research work, they used two different large datasets which are the BanglaLekha-Isolated dataset [6] and CMA-TERdb dataset [8]. CMA-TERdb dataset has 231 classes of image and the BanglaLekha-Isolated dataset has 84 classes. These classes included vowel, consonant, and conjunct character images. From this, they only took 132,884 data for training sets and 33,221 data for testing sets. After training and testing, they got 95.10% accuracy for testing.

## 3 Methodology

We will explain our system for detecting and classifying isolated Bangla handwriting from the ‘BanglaLekha-Isolated’ image dataset in this segment. Our approach model is split down into two phases.

- **Input Image Processing**
- **Training and Testing the Model**

### 3.1 Input Processing

Before using this dataset (Section 5.1) for training and testing purposes, we need to pre-process the dataset. For convenience, this dataset is divided into four-phase which are Vowel, Consonant, Numeric, and Compound characters. After that, we resize this dataset image in different sizes and different dimensions and append them in an array using OpenCV [7]. After that we convert this dataset as NumPy array and using NumPy, we label this dataset according to their class names using NumPy [30]. Then we split them into data and labels. This label means target class name convert vector to binary class matrices using Keras np-utiles [13] and split this data into training and testing set using Scikit-learn [22].

Figure 2: Convolution Neural Network Architecture. *(image not included; see the original paper)*

### 3.2 Training and Testing the Model

For training and testing on the above-mentioned dataset, we evaluate this by three different models: 3D Convolution Neural Network (3DCNN) in Section 3.2.1, ResNet50 in Section 3.2.2, and MobileNet in Section 3.2.3.

#### 3.2.1 3D Convolution Neural Network (3DCNN)

We applied 3D-CNN for training our interface. It is one of the Convolution Neural Network (CNN) based methods of deep learning to boost our model’s accuracy. The architecture of CNN’s layers is distinct from other neural networks. CNNs have various layers, such as the input layer, convolution layer, hidden layer, pooling layers, and output layer. Fig. 2 is showing the CNN Architecture. The primary feature of CNN is the convolution layer. This sheet will be used to remove points, corners, and colors. It also assists with the recognition of various forms, digits, and specific sections. For better results, we used the 3D convolution layer in our proposed model. On each one of them, we used a 3D convolution layer with a filter size of 32 and a 3 $\times$ 3 pooling layer. We have used several deep learning methods to enhance the model’s accuracy. We used Rectified Linear Unit (ReLU) activation layer [17] to reinforce the positive results and analyze the bad findings downwards.

Activation feature Softmax [11] is used to generate just two probabilistic values 0 or 1 in the classification model. Max-pooling [31] layer is used to reduce the number of parameters resulting from image matrices and to only take the maximum parameter from matrices. For the regularization of our platform, we used dropout. Finally, we used Adam optimizer [29] in training data to change the network widths.

Figure 3: ResNet50 Architecture [12]. *(image not included; see the original paper)*

#### 3.2.2 ResNet50

Residual Networks (ResNet) is a popular neural network used by multiple Computer Vision activities as the backbone. ResNet is just another deep network leader. The state-of-the-art Deep Neural Network had been moving deeper and deeper before ResNet. Nevertheless, due to the infamous vanishing gradient problem, deep networks are difficult to learn, because the gradient is back-propagated to earlier layers, repetitive multiplication will render the gradient exponentially low. By adding a skip link to match the data from the previous layer into the next layer without any data change, ResNet can provide up to 152 layers of a very deep network.

We used ResNet50 for handwriting identification, which is also used for image processing, face recognition, and even entity identification. Many approaches have been developed based on ResNet50 or ResNet101 for their simplicity and practicality. ResNet was used in several fields including tracking, segmentation, and recognition. Alpha Zero also uses ResNet and ResNet runs perfectly.

In our proposed model, the first seven models make trainable false and the other model makes trainable true. We used 64 filter size and 3 $\times$ 3 pooling layer and also used 3 $\times$ 3 kernel size. A kernel is a function that helps to categorize non-linear problems. We used the ReLU activation function and dropout 0.5 which is helpful to regularize the data and finally, we used the Softmax activation function to decide the acceptance threshold value. We resized the image into 160 $\times$ 160 pixels and train and test with a batch size of 32 with Adam optimizer. Fig. 3 shows the ResNet50 architecture.

#### 3.2.3 MobileNet

Figure 4: MobileNet Architecture [27]. *(image not included; see the original paper)*

MobileNet [27, 16] is a new CNN model aimed at providing respectable classification accuracy with a reduced amount of parameters compared to the conventional convolution (Conv) layer in CNN models. That consists of a convolution depth layer (DW Conv) and a convolution level layer. A DW Conv layer has a kernel for each input function map channel that consists of a kernel for each frame. Two-dimensional convolutions are performed channel-wise independently. In comparison, the PW Conv layer is a special case of a general Conv layer and has a kernel size of 1/1/a component N/M while a general Conv layer increasing have kernels of a more common size of K/K/N/M. There are some general Conv layers and often DSC layers that can shape the MobileNet models. Fig. 4 shows the MobileNet architecture.

Our Proposed model first imports a hand-held system interface and discards the last 1000 layers of neurons. We added dense layers to allow the model to learn more complex functions and differentiate for better performance. Finally, we used the Softmax activation function. After that, the first twenty layers of the model are made non-trainable and the rest of them are made trainable with batch size 32. Using Adam optimizer we trained and tested the datasets. We trained this model with an image size between 50 $\times$ 50 pixels to 160 $\times$ 160 pixels. We got a better result when the image size is approximately 100 $\times$ 100 pixels.

## 4 Implementation Tools

We used Jupyter Notebook [23], an open-source software program. It helped to build an ecosystem to conduct our experiments and also to generate and exchange all sorts of documentation such as code, language, calculations, and visualizations. The CNN model is designed using TFLearn (deep learning library), a Python package constructed on top of TensorFlow [1]. We also used the Keras [9] library, which is written using Python, and TensorFlow works on it.

## 5 Result and Analysis

This segment addresses the interpretation of the findings coupled with the consequence of the whole program. We broke the result into three categories. The categories are collections of data in Section 5.1, experiment results analysis in Section 5.1.1, and comparison in Section 6.

### 5.1 Experimental Dataset

To train our model, we choose the dataset name “BanglaLekha-Isolated” from Menedely which is provided by Mohammed, Nabeel [6]. This dataset has 84 different classes where 50 classes are Bangla basic characters, 10 classes are Bangla numeric and 24 classes are Bangla compound characters. Each class has an average of 2000 sample image data and different 84 classes have a total of 166,105 images. Fig. 5 shows the dataset sample. From this dataset, we take 80% data for the training purpose and the rest 20% data for the testing purpose.

Figure 5: Sample images from the BanglaLekha-Isolated dataset. *(image not included; see the original paper)*

#### 5.1.1 Experiment Results Analysis

Figure 6: 3DCNN Testing accuracy graph according to datasets type. *(image not included; see the original paper)*

To recognize handwriting on the above mentioned dataset, we evaluated this by three different models: 3D Convolution Neural Network (3DCNN) in Section 5.1.1, ResNet50 in Section 5.1.1, and MobileNet in Section 5.1.1.

##### 3D Convolution Neural Network (3DCNN).

Using 3DCNN, we measured performance for different epoch sizes which helped to increase the performance of this model. The vowel dataset has 11 classes and 21,783 images data. After training and testing the vowel dataset using 3DCNN, we got 96.23% accuracy for training and 89.90% accuracy for testing. The consonant dataset has 77,167 images and 39 classes and after training and testing, this model got a train and test accuracy of 87.23% and 77.02%. The numeric character dataset has 19,748 images data and 10 classes and after training and testing, we got 98.12% training accuracy and 94.30% testing accuracy. Compound characters i.e. which characters are the combination of two or more characters have 47,407 images data and 24 classes and after evaluating the result we got the train and test accuracy of 92.0% and 90.0%. Fig. 6 shows the 3DCNN Testing accuracy graph according to dataset type. For the whole large dataset, that means a total of 84 classes, we took 40,000 data for training and testing purposes. After 50 iterations we get the maximum accuracy which is 87.45% training accuracy and 76.80% testing accuracy. Fig. 7 shows the training and testing accuracy after 50 iterations on the 3DCNN model. The green line shows the testing accuracy and the blue line shows training accuracy according to the number of epochs size. Fig. 8 shows the training and testing loss after 50 iterations, here the blue line shows the training loss and the green line shows testing loss according to the number of epochs size.

Figure 7: 3DCNN Training and Testing accuracy after fifty iterations. *(image not included; see the original paper)*

Figure 8: 3DCNN Training and Testing loss after fifty iterations. *(image not included; see the original paper)*

##### ResNet50

Table 1: Accuracy of ResNet50 model according to dataset type

| **Dataset** | **Train Accuracy** | **Test Accuracy** |
| --- | --- | --- |
| Vowel | 96.87% | 93.89% |
| Consonant | 96.83% | 93.87% |
| Numeric | 97.33% | 96.45% |
| Compound | 96.73% | 93.78% |

Table 2: Accuracy of ResNet50 model with different epoch sizes

| **Epoch** | **Train Accuracy** | **Test Accuracy** |
| --- | --- | --- |
| 10 | 96.23% | 92.34% |
| 20 | 96.55% | 93.57% |
| 30 | 96.88% | 93.81% |

Figure 9: Training and testing accuracy according to epoch sizes. *(image not included; see the original paper)*

Figure 10: Training and testing loss according to epoch sizes. *(image not included; see the original paper)*

Table 1 shows the training and testing accuracy for ResNet50. After training and testing the whole dataset using ResNet50 on different epochs, the train accuracy and test accuracy are presented in Table 2. The overall train and test accuracies are 96.88% and 93.81%, respectively. Fig. 9 shows the training and testing accuracy for 30 epochs, where the blue line represents training accuracy and the green line represents testing accuracy. Fig. 10 shows the training and testing loss according to epoch sizes, where the blue line indicates training loss and the green line indicates testing loss of the model.

##### MobileNet.

Table 3 shows the MobileNet train and test accuracy. After training and testing the whole dataset using MobileNet on different epochs, the training and test accuracies are presented in Table 4. The overall train and test accuracies are 99.82% and 99.46%, respectively. Fig. 11 shows the training and testing accuracy for 30 epochs, where the blue line represents training accuracy and the red line represents testing accuracy. Fig. 12 shows the training and testing loss according to epoch sizes for the MobileNet model, where the blue line indicates training loss and the red line indicates testing loss.

Finally, we compare the performance of the three different models. Using 3DCNN we obtained 76.80% testing accuracy, with ResNet50 we achieved 93.81% testing accuracy, and with MobileNet we reached 99.46% testing accuracy. Fig. 13 shows the accuracy comparison graph among the three models.

Table 3: Accuracy of MobileNet model according to dataset type

| **Dataset** | **Train Accuracy** | **Test Accuracy** |
| --- | --- | --- |
| Vowel | 99.65% | 99.44% |
| Consonant | 99.86% | 99.55% |
| Numeric | 99.87% | 99.67% |
| Compound | 99.70% | 99.55% |

Table 4: Accuracy of MobileNet model with different epoch sizes

| **Epoch** | **Train Accuracy** | **Test Accuracy** |
| --- | --- | --- |
| 10 | 99.79% | 99.15% |
| 20 | 99.81% | 99.29% |
| 30 | 99.82% | 99.46% |

Figure 11: Training and testing accuracy according to epoch sizes. *(image not included; see the original paper)*

Figure 12: Training and testing loss according to epoch sizes. *(image not included; see the original paper)*

## 6 Comparison

Figure 13: Our proposed model and accuracy. *(image not included; see the original paper)*

Figure 14: Different models and their accuracy. *(image not included; see the original paper)*

T. K. Bhowmik and U. Bhattacharya used MLP with Stroke Features, and achieved 84.33% accuracy for testing and 89.43% accuracy for training [4]. U. Bhattacharya and M. Shridhar used MLP and Back Propagation, achieving 92.14% testing accuracy and 94.65% training accuracy [3]. K. Parui and K. Guin applied a Hidden Markov model and obtained 87.7% testing accuracy [21]. Using SVM-based hierarchical classification, T. K. Bhowmik and P. Ghanty achieved 89.22% testing accuracy [5]. Sk Mohiuddin and U. Bhattacharya used MLP and SVM on two different datasets, obtaining 88.79% and 87.20% testing accuracy, respectively [18]. Mujadded Al Rabbani Alif and Ahmed used a modified ResNet-18 model for the recognition of Bangla isolated handwriting, reporting 95.10% testing accuracy [2].

Fig. 14 shows the above-mentioned different models and the accuracy comparison among them. From this comparison, we can conclude that our proposed model achieved superior performance compared to the other models, with a training accuracy of 99.82% and a testing accuracy of 99.46%.

## 7 Conclusion

In this paper, we have used transfer learning to classify the basic distinct as well as compound Bangla handwritten characters while avoiding the vanishing gradient problem. Our proposed method employs Deep Neural Network techniques such as 3D Convolutional Neural Network (3DCNN), Residual Neural Network (ResNet), and MobileNet for the classification of all possible standard formations of handwritten characters in the Bangla language. Experimental results demonstrate that our proposed method outperforms other state-of-the-art algorithms.

In the future, we aim to upgrade this model so that Bangla handwritten documents can be converted into printed characters with a high accuracy rate.

## References

1. M. Abadi, P. Barham, J. Chen, Z. Chen, A. Davis, J. Dean, M. Devin, S. Ghemawat, G. Irving, M. Isard, et al., “Tensorflow: A system for large-scale machine learning,” in *Proc. 12th USENIX Symposium on Operating Systems Design and Implementation (OSDI)*, Savannah, GA, USA, 2016, pp. 265–283.
2. M. A. R. Alif, S. Ahmed, and M. A. Hasan, “Isolated Bangla handwritten character recognition with convolutional neural network,” in *Proc. 20th Int. Conf. Computer and Information Technology (ICCIT)*, Dhaka, Bangladesh, Dec. 2017, pp. 1–6. IEEE.
3. U. Bhattacharya, M. Shridhar, and S. K. Parui, “On recognition of handwritten Bangla characters,” in *Proc. Int. Conf. Computer Vision, Graphics and Image Processing (ICVGIP)*, Springer, Madurai, India, Dec. 2006, pp. 817–828.
4. T. K. Bhowmik, U. Bhattacharya, and S. K. Parui, “Recognition of Bangla handwritten characters using an MLP classifier based on stroke features,” in *Proc. Int. Conf. Neural Information Processing (ICONIP)*, Springer, Calcutta, India, 2004, pp. 814–819.
5. T. K. Bhowmik, P. Ghanty, A. Roy, and S. K. Parui, “SVM-based hierarchical architectures for handwritten Bangla character recognition,” *International Journal on Document Analysis and Recognition (IJDAR)*, vol. 12, no. 2, pp. 97–108, Jun. 2009. Springer.
6. M. Biswas, R. Islam, G. K. Shom, M. Shopon, N. Mohammed, S. Momen, and M. A. Abedin, “Banglalekha-isolated: A comprehensive Bangla handwritten character dataset,” *arXiv preprint arXiv:1703.10661*, 2017. [Online]. Available: <https://arxiv.org/abs/1703.10661>.
7. G. Bradski and A. Kaehler, *Learning OpenCV: Computer Vision with the OpenCV Library*. Sebastopol, CA, USA: O’Reilly Media, Inc., 2008.
8. N. Das, K. Acharya, R. Sarkar, S. Basu, M. Kundu, and M. Nasipuri, “A benchmark image database of isolated Bangla handwritten compound characters,” *International Journal on Document Analysis and Recognition (IJDAR)*, vol. 17, no. 4, pp. 413–431, Dec. 2014.
9. A. Gulli and S. Pal, *Deep Learning with Keras*. Birmingham, UK: Packt Publishing, 2017.
10. K. He, X. Zhang, S. Ren, and J. Sun, “Deep residual learning for image recognition,” in *Proc. IEEE Conf. Computer Vision and Pattern Recognition (CVPR)*, Las Vegas, NV, USA, Jun. 2016, pp. 770–778. IEEE.
11. E. Jang, S. Gu, and B. Poole, “Categorical reparameterization with gumbel-softmax,” *arXiv preprint arXiv:1611.01144*, 2016. [Online]. Available: <https://arxiv.org/abs/1611.01144>.
12. Q. Ji, J. Huang, W. He, and Y. Sun, “Optimized Deep Convolutional Neural Networks for Identification of Macular Diseases from Optical Coherence Tomography Images,” *Algorithms*, vol. 12, no. 3, p. 51, Mar. 2019.
13. N. Ketkar, “Introduction to Keras,” in *Deep Learning with Python*, 1st ed. Cham, Switzerland: Springer, 2017, pp. 97–111.
14. A. Krizhevsky, I. Sutskever, and G. E. Hinton, “Imagenet classification with deep convolutional neural networks,” in *Advances in Neural Information Processing Systems (NIPS)*, Lake Tahoe, NV, USA, Dec. 2012, pp. 1097–1105.
15. Y. LeCun, L. Bottou, Y. Bengio, and P. Haffner, “Gradient-based learning applied to document recognition,” *Proceedings of the IEEE*, vol. 86, no. 11, pp. 2278–2324, Nov. 1998.
16. Y. Li, H. Huang, Q. Xie, L. Yao, and Q. Chen, “Research on a surface defect detection algorithm based on MobileNet-SSD,” *Applied Sciences*, vol. 8, no. 9, p. 1678, Sep. 2018.
17. Y. Li and Y. Yuan, “Convergence analysis of two-layer neural networks with ReLU activation,” in *Advances in Neural Information Processing Systems (NIPS)*, Long Beach, CA, USA, 2017, pp. 597–607.
18. S. Mohiuddin, U. Bhattacharya, and S. K. Parui, “Unconstrained Bangla online handwriting recognition based on MLP and SVM,” in *Proc. Joint Workshop on Multilingual OCR and Analytics for Noisy Unstructured Text Data*, Beijing, China, Sep. 2011, pp. 1–6. ACM.
19. S. K. Pal and S. Mitra, “Multilayer perceptron, fuzzy sets, classification,” *Information Sciences*, vol. 54, no. 3, pp. 199–230, 1992.
20. U. Pal, R. Jayadevan, and N. Sharma, “Handwriting recognition in Indian regional scripts: a survey of offline techniques,” *ACM Transactions on Asian Language Information Processing (TALIP)*, vol. 11, no. 1, pp. 1–35, Mar. 2012.
21. S. K. Parui, K. Guin, U. Bhattacharya, and B. B. Chaudhuri, “Online handwritten Bangla character recognition using HMM,” in *Proc. 19th Int. Conf. Pattern Recognition (ICPR)*, Tampa, FL, USA, Dec. 2008, pp. 1–4. IEEE.
22. F. Pedregosa, G. Varoquaux, A. Gramfort, V. Michel, B. Thirion, O. Grisel, M. Blondel, P. Prettenhofer, R. Weiss, V. Dubourg, et al., “Scikit-learn: Machine learning in Python,” *Journal of Machine Learning Research*, vol. 12, pp. 2825–2830, Oct. 2011.
23. J. M. Perkel, “Why Jupyter is data scientists’ computational notebook of choice,” *Nature*, vol. 563, no. 7732, pp. 145–147, Nov. 2018.
24. O. Russakovsky, J. Deng, H. Su, J. Krause, S. Satheesh, S. Ma, Z. Huang, A. Karpathy, A. Khosla, M. Bernstein, et al., “Imagenet large scale visual recognition challenge,” *International Journal of Computer Vision*, vol. 115, no. 3, pp. 211–252, Dec. 2015.
25. G. F. Simons and C. D. Fennig, *Ethnologue: Languages of Asia*, 20th ed. Dallas, TX, USA: SIL International, 2017.
26. K. Simonyan and A. Zisserman, “Very deep convolutional networks for large-scale image recognition,” *arXiv preprint arXiv:1409.1556*, 2014. [Online]. Available: <https://arxiv.org/abs/1409.1556>.
27. J. Su, J. Faraone, J. Liu, Y. Zhao, D. B. Thomas, P. H. W. Leong, and P. Y. K. Cheung, “Redundancy-reduced MobileNet acceleration on reconfigurable logic for ImageNet classification,” in *Proc. Int. Symp. Applied Reconfigurable Computing*, Santorini, Greece, 2018, pp. 16–28. Springer.
28. J. A. K. Suykens and J. Vandewalle, “Least squares support vector machine classifiers,” *Neural Processing Letters*, vol. 9, no. 3, pp. 293–300, Jun. 1999.
29. A. Tato and R. Nkambou, “Improving Adam optimizer,” Technical Report, University of Quebec, Montreal, Canada, 2018.
30. S. van der Walt, S. C. Colbert, and G. Varoquaux, “The NumPy array: A structure for efficient numerical computation,” *Computing in Science & Engineering*, vol. 13, no. 2, pp. 22–30, Mar.–Apr. 2011.
31. C. Wang, M. Pelillo, and K. Siddiqi, “Dominant set clustering and pooling for multi-view 3D object recognition,” *arXiv preprint arXiv:1906.01592*, 2019. [Online]. Available: <https://arxiv.org/abs/1906.01592>.

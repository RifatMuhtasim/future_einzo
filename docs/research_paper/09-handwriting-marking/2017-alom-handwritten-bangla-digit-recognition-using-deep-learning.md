---
title: "Handwritten Bangla Digit Recognition Using Deep Learning"
authors: ["Md Zahangir Alom", "Paheding Sidike", "Tarek M. Taha", "Vijayan K. Asari"]
year: 2017
venue: "arXiv preprint (check for a later peer-reviewed version)"
doi: ""
url: "https://arxiv.org/abs/1705.02680"
licence: "CC BY 4.0"
content: full-text
scope: bangladesh
theme: 09-handwriting-marking
source: "arXiv (HTML version)"
retrieved: 2026-12-31
---

# Handwritten Bangla Digit Recognition Using Deep Learning

**Authors:** Md Zahangir Alom, Paheding Sidike, Tarek M. Taha, Vijayan K. Asari  
**Year:** 2017  
**Published in:** arXiv preprint (check for a later peer-reviewed version)  
**Link:** <https://arxiv.org/abs/1705.02680>  
**Licence:** CC BY 4.0  
**Content:** Full text. Converted to markdown with images left out.

---

## Abstract

In spite of the advances in pattern recognition technology, Handwritten Bangla Character Recognition (HBCR) (such as alpha-numeric and special characters) remains largely unsolved due to the presence of many perplexing characters and excessive cursive in Bangla handwriting. Even the best existing recognizers do not lead to satisfactory performance for practical applications. To improve the performance of Handwritten Bangla Digit Recognition (HBDR), we herein present a new approach based on deep neural networks which have recently shown excellent performance in many pattern recognition and machine learning applications, but has not been throughly attempted for HBDR. We introduce Bangla digit recognition techniques based on Deep Belief Network (DBN), Convolutional Neural Networks (CNN), CNN with dropout, CNN with dropout and Gaussian filters, and CNN with dropout and Gabor filters. These networks have the advantage of extracting and using feature information, improving the recognition of two dimensional shapes with a high degree of invariance to translation, scaling and other pattern distortions. We systematically evaluated the performance of our method on publicly available Bangla numeral image database named CMATERdb 3.1.1. From experiments, we achieved 98.78% recognition rate using the proposed method: CNN with Gabor features and dropout, which outperforms the state-of-the-art algorithms for HDBR.

###### Keywords:

## 1 Introduction

Automatic handwriting character recognition is of academic and commercial interests. Current algorithms are already excel in learning to recognize handwritten characters. The main challenge in handwritten character classification is to deal with the enormous variety of handwriting styles by different writers in different languages. Furthermore, some of the complex handwriting scripts comprise different styles for writing words. Depending on languages, characters are written isolated from each other in some cases, (e.g., Thai, Laos and Japanese). In some other cases, they are cursive and sometimes the characters are connected with each other (e.g., English, Bangladeshi and Arabic). These challenges are already recognized by many researchers in the field of Natural Language Processing (NLP) (Ciresan et al., 2010; Meier et al., 2011; Song et al., 2011). Handwritten character recognition is more difficult comparing to printed forms of characters. This is because characters written by different people are not identical and varies in different aspects such as size and shape. Numerous variations in writing styles of individual characters also make the recognition task challenging. The similarities in different character shapes, the overlaps, and the interconnections of the neighboring characters further complicate the character recognition problem. In other words, the large variety of writing styles, writers, and the complex features of handwritten characters are very challenging for accurately classifying the hand written characters.

Figure 1: Example images of Banagla digits in real-life: (a)Envelope digits, (b)national ID card, (c) license plate, and (d)Bank check. *(image not included; see the original paper)*

Bangla is one of the most spoken languages, ranked fifth in the world. It is also a significant language with a rich heritage; February 21st is announced as the International Mother Language day by UNESCO to respect the language martyrs for the language in Bangladesh in 1952. Bangla is the first language of Bangladesh and the second most popular language in India. About 220 million people use Bangla as their speaking and writing purpose in their daily life. Therefore, automatic recognition of Bangla characters has a great significance. Different languages have different alphabets or scripts, and hence present different challenges for automatic character recognition with respect to language. For instance, Bangla uses a Sanskrit based script which is fundamentally different from English or a Latin based script. The accuracy of character recognition algorithms may vary significantly depending on the script. Therefore, Handwritten Bangla Character Recognition (HBCR) methods should be investigated with due importance. There are 10 digits and 50 characters in vowel and consonant in Bangla language where some contains additional sign up and/or below. Moreover, Bangla consists with many similar shaped characters; in some cases a character differ from its similar one with a single dot or mark. Furthermore, Bangla language also contains with some special characters in some special cases. That makes difficult to achieve a better performance with simple technique as well as hinders to the development of HBCR system. In this work, we investigate HBCR on Bangla digits. There are many application of Bangla digit recognition such as: Bangla OCR, National ID number recognition system, automatic license plate recognition system for vehicle, parking lot management, post office automation, online banking and many more. Some example images are shown in Fig. 1. Our main contributions in this paper are summarized as follows:

- To best our knowledge, this is the first research conducted on Handwritten Bangla Digit Recognition (HBDR) using Deep Learning(DL) approaches.
- An integration of CNN with Gabor filters and Drop-out is proposed for HBDR.
- A comprehensive comparison of five different DL approaches are presented.

## 2 Related works

There are a few remarkable works available for HBCR. Some literatures have reported on Bangla numeral recognition in past few years (Chaudhuri & Pal, 1998; Pal, 1997; Pal & Chaudhuri, 2004), but there is few research on HBDR who reach to the desired result. Pal et al. have conducted some exploring works for the issue of recognizing handwritten Bangla numerals (Pal et al., 2003; Pal & Chaudhuri, 2000; Roy et al., 2004). Their proposed schemes are mainly based on the extracted features from a concept called water reservoir. Reservoir is obtained by considering accumulation of water poured from the top or from the bottom of numerals. They deployed a system towards Indian postal automation. The achieved accuracies of the handwritten Bangla and English numeral classifier are $94\%$ and $93\%$, respectively. However, they did not mention about the recognition reliability and the response time in their works, which are very important evaluation factors for a practical automatic letter sorting machine. Reliability indicates the relationship between error rate and recognition rate. Liu and Suen (Liu & Suen, 2009) showed the recognition rate of handwritten Bangla digits on a standard dataset, namely the ISI database of handwritten Bangla numerals (Chaudhuri, 2006), with 19392 training samples and 4000 test samples for 10 classes (i.e., 0 to 9) is $99.4\%$. Such high accuracy has been attributed to the extracted features based on gradient direction, and some advanced normalization techniques. Surinta et al. (Surinta et al., 2013) proposed a system using a set of features such as the contour of the handwritten image computed using 8-directional codes, distance calculated between hotspots and black pixels, and the intensity of pixel space of small blocks. Each of these features is used for a nonlinear Support Vector Machine (SVM) classifier separately, and the final decision is based on majority voting. The data set used in (Surinta et al., 2013) composes of 10920 examples, and the method achieves an accuracy of $96.8\%$. Xu et al. (Xu et al., 2008) developed a hierarchical Bayesian network which takes the database images directly as the network input, and classifies them using a bottom-up approach. An average recognition accuracy of $87.5\%$ is achieved with a data set consisting 2000 handwritten sample images. Sparse representation classifier for Bangla digit recognition is introduced in (Khan et al., 2014), where the recognition rate of $94\%$ was achieved. In (Das et al., 2010), the basic and compound character of handwritten Bangla recognition using Multilayer Perception (MLP) and SVM classifier are achieved around $79.73\%$ and $80.9\%$ accuracy, respectively. HBDR using MLP was presented in (Basu et al., 2005) where the average recognition rate using 65 hidden neurons reaches $96.67\%$. Das et al. (Das et al., 2012b) proposed a genetic algorithm based region sampling strategy to alleviate regions of the digit patterns that having insignificant contribution on the recognition performance. Very recently, Convolutional Neural Network (CNN) is employed for HBCR (Rahman et al., 2015) without any feature extraction in priori. The experimental results shows that CNN outperforms the alternative methods such as hierarchical approach. However, the performance of CNN on HBDR is not reported in their work.

## 3 Proposed scheme

### 3.1 Deep learning

In the last decade, deep leaning has proved its outstanding performance in the field of machine learning and pattern recognition. Deep Neural Networks (DNN) generally include Deep Belief Network (DBN), Stacked Auto-Encoder (SAE) and CNN. Due to the composition of many layer, DNNs are more capable for representing the highly varying nonlinear function compared to shallow learning approaches (Bengio, 2009). Moreover, DNNs are more efficient for learning because of the combination of feature extraction and classification layers. Most of the deep learning techniques do not require feature extraction and take raw images as inputs followed by image normalization. The low and middle levels of DNNs abstract the feature from the input image whereas the high level performs classification operation on the extracted features.The final layer of DNN uses a feed-forward neural network approach. As a result, it is structured as a uniform framework integrated with all necessary modules within a single network. Therefore, this network model often lead to better accuracy comparing with training of each module independently.

According to the structure of the Multilayer Backpropagation (BP) algorithm, the error signal of the final classification layer is propagated through layer by layer to backward direction while the connection weights are being updated based on the error of the output layer. If the number of hidden layers becomes large enough, the BP algorithm performs poorly which is called “diminishing gradient problem”. This problem happens because the error signal becomes smaller and smaller, and it eventually becomes too small to update weights in the first few layers. This is the main difficulty during the training of NNs approach.

However, Hinton et al. (Hinton et al., 2006) proposed a new algorithm based on greedy layer-wise training to overcome the “diminishing gradient problem” which leads to DBN. In this approach, first pre-training the weights using unsupervised training approach from the bottommost layer. Then, fine-tune the weights using supervised approach to minimize the classification errors (Hinton et al., 1995). This work made a breakthrough that encouraged deep learning research. Moreover, the unsupervised part is updated using another neural network approach called Restricted Boltzmann Machine (RBM)(Larochelle & Bengio, 2008).

Figure 2: The overall architecture of the CNN used in this work, which includes an input layer, multiple alternating convolution and max-pooling layers, and one fully connected classification layer. *(image not included; see the original paper)*

### 3.2 Convolutional neural network

The CNN structure was first time proposed by Fukushima in 1980 (Fukushima, 1980). However, it has not been widely used because the training algorithm was not easy to use. In 1990s, LeCun et al. applied a gradient-based learning algorithm to CNN and obtained successful results (LeCun et al., 1998a). After that, researchers further improved CNN and reported good results in pattern recognition. Recently, Cireşan et al. applied multi-column CNNs to recognize digits, alpha-numerals, traffic signs, and the other object class (Ciresan & Meier, 2015; Ciresan et al., 2012). They reported excellent results and surpassed conventional best records on many benchmark databases, including MNIST (LeCun et al., 1998b) handwritten digits database and CIFAR-10 (Krizhevsky & Hinton, 2009). In addition to the common advantages of DNNs, CNN has some extra properties: it is designed to imitate human visual processing, and it has highly optimized structures to learn the extraction and abstraction of two dimensional (2D) features. In particular, the max-pooling layer of CNN is very effective in absorbing shape variations. Moreover, composed of sparse connection with tied weights, CNN requires significantly fewer parameters than a fully connected network of similar size. Most of all, CNN is trainable with the gradient-based learning algorithm, and suffers less from the diminishing gradient problem. Given that the gradient-based algorithm trains the whole network to minimize an error criterion directly, CNN can produce highly optimized weights. Recently, deep CNN was applied for Hangul handwritten character recognition and achieved the best recognition accuracy (Kim & Xie, 2014).

Figure 2 shows an overall architecture of CNN that consists with two main parts: feature extraction and classification. In the feature extraction layers, each layer of the network receives the output from its immediate previous layer as its input, and passes the current output as input to the next layer. The CNN architecture is composed with the combination of three types of layers: convolution, max-pooling, and classification. Convolutional layer and max-pooling layer are two types of layers in the low and middle-level of the network. The even numbered layers work for convolution and odd numbered layers work for max-pooling operation. The output nodes of the convolution and max-pooling layers are grouped in to a 2D plane which is called feature mapping. Each plane of the layer usually derived with the combination of one or more planes of the previous layers. The node of the plane is connected to a small region of each connected planes of the previous layer. Each node of the convolution layer extracts features from the input images by convolution operation on the input nodes. The max-pooling layer abstracts features through average or propagating operation on the input nodes.

The higher level features is derived from the propagated feature of the lower level layers. As the features propagate to the highest layer or level, the dimension of the features is reduced depending on the size of the convolutional and max-pooling masks. However, the number of feature mapping usually increased for mapping the extreme suitable features of the input images to achieve better classification accuracy. The outputs of the last feature maps of CNN are used as input to the fully connected network which is called classification layer. In this work, we use the feed-forward neural networks as a classifier in the classification layer, because it has proved better performance compared to some recent works (Mohamed et al., 2012; Nair & Hinton, 2010). In the classification layer, the desired number of features can be obtained using feature selection techniques depending on the dimension of the weight matrix of the final neural network, then the selected features are set to the classifier to compute confidence of the input images. Based on the highest confidence, the classifier gives outputs for the corresponding classes that the input images belong to. Mathematical details of different layers of CNN are discussed in the following section.

#### 3.2.1 Convolution layer

In this layer, the feature maps of the previous layer are convolved with learnable kernels such as (Gaussian or Gabor). The outputs of the kernel go through linear or non-linear activation functions such as (sigmoid, hyperbolic tangent, softmax, rectified linear, and identity functions) to form the output feature maps. In general, it can be mathematically modeled as

$$x_{j}^{l}=f\left(\sum_{i\in M_{j}}x_{i}^{l-1}k_{ij}^{l}+b_{j}^{l}\right)$$

where $x_{j}^{l}$ is the outputs of the current layer, $x_{i}^{l-1}$ is previous layer outputs, $k_{ij}^{l}$ is kernel for present layer, and $b_{j}^{l}$ is the bias for current layer. $M_{j}$ represents a selection of input maps. For each output map is given an additive bias $b$. However, the input maps will be convolved with distinct kernels to generate the corresponding output maps. For instant, the output maps of $j$ and $k$ both are summation over the input $i$ which is in particular applied the $j^{th}$ kernel over the input $i$ and takes the summation of its and same operation are being considered for $k^{th}$ kernel as well.

#### 3.2.2 Subsampling layer

The subsampling layer performs downsampling operation on the input maps. In this layer, the input and output maps do not change. For example, if there are $N$ input maps, then there will be exactly $N$ output maps. Due to the downsampling operation, the size of the output maps will be reduced depending on the size of the downsampling mask. In this experiment, $2\times 2$ downsampling mask is used. This operation can be formulated as

$$x_{j}^{l}=f\left(\beta_{j}^{l}down(x_{j}^{l-1})+b_{j}^{l}\right)$$

where $down(\cdot)$ represents a subsampling function. This function usually sums up over $n\times n$ block of the maps from the previous layers and selects the average value or the highest values among the $n\times n$ block maps. Accordingly, the output map dimension is reduced to $n$ times with respect to both dimensions of the feature maps. The output maps finally go through linear or non-linear activation functions.

#### 3.2.3 Classification layer

This is a fully connected layer which computes the score for each class of the objects using the extracted features from convolutional layer. In this work, the size of the feature map is considered to be $5\times 5$ and a feed-forward neural net is used for classification. As for the activation function, sigmoid function is employed as suggested in most literatures.

#### 3.2.4 Back-propagation

In the BP steps in CNNs, the filters are updated during the convolutional operation between the convolutional layer and immediate previous layer on the feature maps and the weight matrix of each layer is calculated accordingly.

### 3.3 CNN with dropout

The combination of the prediction of different models is a very effective way to reduce test errors (Bell & Koren, 2007; Breiman, 2001), but it is computationally expensive for large neural networks that can take several days for training. However, there is a very efficient technique for the combination models named “dropout” (Hinton et al., 2012). In this model, the outputs of hidden layer neurons are set to be zero if the probability is less than or equal to a certain value, for example $0.5$. The neurons that are “dropped out” in the way to forward pass that do not have any impact on BP. Dropout reduces complexity of the network because of co-adaptation of neurons, since one set of neurons are not rely on the presence of another set of neurons. Therefore, it is forced to learn more robust features that are useful in aggregation with many different random subsets of the other neurons. However, one of the drawbacks of the dropout operation is that it may take more iterations to reach the required convergence level. In this work, dropout is applied in the first two fully-connected layers in Fig. 2.

Figure 3: Illustration of RBM (left) and DBN (right). *(image not included; see the original paper)*

### 3.4 Restricted Boltzmann Machine (RBM)

RBM is based on Markov Random Field (MRF) and it has two units: binary stochastic hidden unit and binary stochastic visible unit. It is not mandatory of the unit to be Bernoulli random variable and can in fact have any distribution in the exponential family (Welling et al., 2004). Besides, there is connection between hidden to visible and visible to hidden layer but there is no connection between hidden to hidden or visible to visible units. The pictorial representation of RBM is shown in Fig. 3.

The symmetric weights on the connections and biases of the individual hidden and visible units are calculated based on the probability distribution over the binary state vector of $v$ for the visible units via an energy function. The RBM is an energy-based undirected generative model which uses a layer of hidden variables to model the distribution over visible variable in the visible units (Noulas & Krse, 2008). The undirected model of the interactions between the hidden and visible variables of both units is used to confirm that the contribution of the probability term to posterior over the hidden variables (McAfee, 2008).

Energy-based model means that the likelihood distribution over the variables of interest is defined through an energy function. It can be composed from a set of observable variables $V={v_{i}}$ and a set of hidden variables $H={h_{i}}$ where $i$ is the node in the visible layer and $j$ is the node in the hidden layer. It is restricted in the sense that there are no visible-visible or hidden-hidden connections.

The input values correspond to the visible units of RBM for observing their and the generated features correspond to the hidden units. A joint configuration, $(v,h)$ of the visible and hidden units has an energy given by (Welling et al., 2004):

$$E(v,h;\theta)=-\sum_{i}a_{i}v_{i}-\sum_{j}b_{j}h_{j}-\sum_{i}\sum_{j}v_{i}h_{j}w_{ij}$$

where $\theta=(w,b,a)$, $v_{i}$ and $h_{j}$ are the binary states of visible unit $i$ and hidden unit $j$. $w_{ij}$ is the symmetric weight in between visible and hidden units, and $a_{i}$, $b_{j}$ are their respective biases. The network assigns a probability to every possible pair of a visible and a hidden vector via this energy function as

$$p(v,h)=\frac{1}{Z}e^{-E(v,h;\theta)}$$

where the “partition function”, $Z$ is given by summing over all possible pairs of visible and hidden vectors as follows

$$Z=\sum_{v,h}e^{-E(v,h)}$$

The probability which the network assigns to a visible vector $v$, is generated through the summation over all possible hidden vectors as

$$p(v)=\frac{1}{Z}\sum_{h}e^{-E(v,h;\theta)}$$

The probability for training inputs can be improved by adjusting the symmetric weights and biases to decrease the energy of that image and to increase the energy of other images, especially those have low energies, and as a result, it makes a huge contribution for partitioning function. The derivative of the $log$ probability of a training vector with respect to symmetric weight is computed as

$$\frac{\partial\log p(v)}{\partial w_{ij}}=\langle v_{j}h_{j}\rangle_{d}-\langle v_{j}h_{j}\rangle_{m}$$

where $\langle\cdot\rangle_{d}$ represents the expectations for the data distribution and $\langle\cdot\rangle_{m}$ denotes the expectations under the model distribution. It contributes to a simple learning rule for performing stochastic steepest ascent in the $log$ probability on the training data:

$$w_{ij}=\epsilon\frac{\partial\log p(v)}{\partial w_{ij}}$$

where $\epsilon$ is the learning rate. Due to no direct connectivity between hidden units in an RBM, it is easy to get an unbiased sample of $\langle v_{j}h_{j}\rangle_{d}$. Given a randomly selected training image $v$, the binary state $h_{j}$ of each hidden unit $j$ is set to $1$ with probability

$$p(h_{j}=1|v)=\sigma\left(b_{j}+\sum_{i}v_{i}w_{ij}\right)$$

where $\sigma(\cdot)$ is the logistic sigmoid function. Similarly, because there is no direct connections between visible units in RBM, it is easy to compute an unbiased sample of the state of a visible unit, given a hidden unit

$$p(v_{i}=1|h)=\sigma\left(a_{i}+\sum_{j}h_{j}w_{ij}\right)$$

However, it is much more difficult to generate unbiased sample of $\langle v_{j}h_{j}\rangle_{m}$. It can be done in the beginning at any random state of visible layer and performing alternative Gibbs sampling for very long period of time. Gibbs sampling consists of updating all of the hidden units in parallel using Eq. (9) in one alternating iteration followed by updating all of the visible units in parallel using Eq. (10).

However, a much faster learning procedure has been proposed by Hinton (Hinton, 2002). In this approach, it starts by setting of the states of the visible units to a training vector. Then the binary states of the hidden units are all computed in parallel according to Eq. (9). Once binary states are selected for the hidden units, a “reconstruction” is generated by setting each $v_{i}$ to 1 with a probability given by Eq. (10). The change in a weight matrix can be written as

$$\triangle w_{ij}=\epsilon\left(\langle v_{j}h_{j}\rangle_{d}-\langle v_{j}h_{j}\rangle_{r}\right)$$

where $\langle\cdot\rangle_{r}$ represents the expectations for the model distribution from the “reconstruction” states.

A simplified version of the same learning rule that uses for the states of individual units. However, the pairwise products approach is used for the biases. The learning rule closely approximates the gradient of another objective function called the Constrictive Divergence (CD) (Noulas & Krse, 2008) which is different from Kullback-Liebler divergence. However, it work well to achieve better accuracy in many applications. CD<sub>*n*</sub> is used to represent learning using $n$ full steps of alternating Gibbs sampling.

The pre-training procedure of RBM of a DBN can be utilized to initialize the weight of DNNs, which can be discriminatively fine-tuned by BP error derivative. There are different activation functions have been used such as sigmoid (Özkan & Erbek, 2003), hyperbolic tangent (Özkan & Erbek, 2003), softmax (Tang, 2013), and rectified linear (Nair & Hinton, 2010) in different implementations using DBN. In this work, a sigmoid function is considered.

Figure 4: Sample handwritten Bangla numeral images: row 1 indicates the actual digit class and rows 2-11 illustrate some randomly selected handwritten Bangla numeral images. *(image not included; see the original paper)*

### 3.5 Deep belief network

A hidden unit of every layer learns to represent the feature perfectly that is determined by the higher order correlation in the original input data as shown in Fig. 3. The main idea behind the training concept of a DBN is to train a sequence of RBMs with the model parameter $\theta$. The trained RBM generates the probability of an output vector for the visible layer, $p(v|h,\theta)$ in conjunction with the hidden layer distribution, $p(h,\theta)$, so the probability of generating a visible layer output as a vector $v$, can be written as:

$$p(v)=\sum_{h}p(h,\theta)p(v|h,\theta)$$

After learning the parameters θ and $p(v|h,\theta)$ is kept while $p(h,\theta)$ can be replaced by an improved model that is learned by treating the hidden activity vectors $H=h$ as the training data (visible layer) for another RBM. This replacement improves a variation lower bound on the probability of the training data under the composite model (Mohamed et al., 2012). The following three rules can be resulting in the study of according to (Larochelle et al., 2009):

- If the number of hidden units in the top level of the network crosses a predefined threshold; the performance of DBN essentially flattens at around certain accuracy.
- The trend of the performance decreases as the number of layers increases.
- The performance of RBMs upgrades during training as the number of iteration increases.

DBNs can be used as a feature extraction method for dimensionality reduction where the class labels is not required with BP in the DBN architecture (unsupervised training) (Alom & Taha, in press). On the other hand, when the associated labels of the class is incorporated with feature vectors, DBNs is used as a classifier. There are two general types of classifiers depending on architecture which are BP-DBNs and Associate Memory DBNs (AM-DBN) (Hinton et al., 2012). When the number of the possible class is very large, then the distribution of the frequencies for different classes is far from uniform for both architectures. However, it may sometimes be advantageous to use a different encoding for the class targets than the standard one-of- $K$ softmax encoding (Welling et al., 2004). In our proposed method, DBNs is used as a classifier.

Table 1: Parameters setup for CNN

| Layer | Operation of Layer | Number of feature maps | Size of feature maps | Size of window | Number of parameters |
| --- | --- | --- | --- | --- | --- |
| $C_{1}$ | Convolution | 32 | $28\times 28$ | $5\times 5$ | 832 |
| $S_{1}$ | Max-pooling | 32 | $14\times 14$ | $2\times 2$ | 0 |
| $C_{2}$ | Convolution | 64 | $10\times 10$ | $5\times 5$ | 53,248 |
| $S_{2}$ | Max-pooling | 64 | $5\times 5$ | $2\times 2$ | 0 |
| $F_{1}$ | Fully connected | 312 | $1\times 1$ | N/A | 519,168 |
| $F_{2}$ | Fully connected | 10 | $1\times 1$ | N/A | 3,130 |

Figure 5: Visualization of feature extraction in CNN. *(image not included; see the original paper)*

In this paper, we employ and evaluate the power of DNNs including DBN, CNN and CNN with dropout on HBDR. We also test the performance of CNN with random filters, CNN with dropout, CNN with dropout and initial random filters, and CNN with dropout and Gabor features. Finally, experimental results and performance evaluation against SVM are provided.

## 4 Experimental results and discussion

### 4.1 Dataset description

We evaluated the performance of DBN and CNN on a benchmark dataset called CMATERdb $3.1.1$ (Das et al., 2012a; Das et al., 2012b). This dataset contains 6000 images of unconstrained handwritten isolated Bangla numerals. Each digit has 600 images of $32\times 32$ pixels. Some sample images of the database are shown in Fig. 4. There is no visible noise can be seen in visual inspection. However, variability in writing style due to user dependency is quite high. The data set was split into a training set and a test set. We randomly selected 5000 images (500 randomly selected images of each digit) for the training set and the test set contains the remaining 1000 images.

### 4.2 CNN structure and parameters setup

In this experiment, we used six layers of convolutional neural networks. Two layers for convolution, two layers for subsampling or pooling, and final one layer for classification. The first convolution layer has 32 output mapping and the second one has 64 output mapping. The parameter of convolutional network is calculated according to the following manner: $32\times 32$ image is taken as input. The output of the convolutional layer is $28\times 28$ with $32$ feature maps. The size of the filter mask is $5\times 5$ for the both convolution layers. The number of parameters are used to learn is $(5\times 5+1)\times 32=832$ and the total number of connection is $28\times 28\times(5\times 5+1)\times 32=652,288$. For the first subsampling layer, the number of trainable parameters is $0$ and the size of the outputs of subsampling layer is $14\times 14$ with $32$ feature maps. According to this way the remaining two convolutional and subsampling layers’ parameters are calculated. The learning parameters for second convolution layer is $((5\times 5+1)\times 32)\times 64=53,248$ and $0$ for convolutional and sub-sampling layers, respectively. In the fully connected layer, number of feature maps is an empirically chosen number which is $312$ from the previous max-pooling layer provides outputs with $64$ maps and $5\times 5$ size of output for each input. The number of parameters for the first fully connected layer is: $312\times 64\times(5\times 5+1)=519,168$, whereas the amount of the final layer’s parameter is: $10\times(312+1)=3,130$. Total number of parameters is 576,378. All the parameters with respect to the corresponding layers is stated in Table 1, and Fig. 5 illustrates a corresponding feature extraction process in CNN.

Figure 6: Learned weights of (a) layer 1 and (b) layer 2 in DBN. *(image not included; see the original paper)*

### 4.3 DBN structure and parameters setup

In this experiment, a DBN with two RBM based hidden layers trained with Bernoulli hidden and visible units has been implemented. The soft-max layer is used as final prediction layer in DBN. In the hidden layer, 100 hidden units have been considered with learning rate 0.1, momentum 0.5, penalty $2\times e^{-4}$ and batch size 50. Contractive Divergence, which is an approximate Maximum Likelihood (ML) learning method, has been considered in this implementation. The learned weights for the respective hidden layers of DBN are shown in Fig. 6. Misclassified Bangla handwritten digits using DBN technique are shown in Fig. 7. From the misclassified image, it can be clearly observed that the digits which are not recognized accurately are written in different orientations. Fig. 8 shows some examples of Handwritten Bangla Digit (HWBD) with actual orientation and the orientation of digits in the database that are recognized incorrectly by DBN.

Figure 7: Misclassified digits by DBN. *(image not included; see the original paper)*

Figure 8: Orientation of actual and misclassified digits in the database. *(image not included; see the original paper)*

### 4.4 Performance evaluation

The experimental results and comparison of different approaches are shown in Table 2. There are thirty iterations have been considered in for training and testing in this experiment. The testing accuracy is reported. SVM provides $95.5\%$ testing accuracy, whereas DBN produces $97.20\%$. Besides, CNN with random Gaussian filter provides accuracy of $97.70\%$, while CNN with Gabor kernels provides around $98.30\%$ which is higher than standard CNN with Gaussian filters. Fig. 9 shows examples of the Gabor ( $5\times 5$) and Gaussian kernels ( $5\times 5$) used in the experiment. On the other hand, the dropout based CNN with Gaussian and Gabor filters provide $98.64\%$ and $98.78\%$ testing accuracy for HBDR, respectively. It is observed that the CNN with dropout and Gabor filter outperforms CNN with dropout and random Gaussian filter. Thus, it can be concluded that Gabor feature in CNN is more effective for HBDR. According to the Table 2, it is also clear that the CNN with dropout and Gabor filter gives the best accuracy compared to the other most influential machine learning methods such as SVM, DBN, and standard CNN. Fig. 10 shows the recognition performance of DBN, CNN, CNN with dropout, Gaussian filters and Gabor filters for 30 iterations. This figure illustrates the minimum number of iterations required for achieving the best recognition accuracy. In this case, it can be seen that after around fifteen iteration we have reached almost the maximum accuracy.

Figure 9: Examples of (a) Gabor filters and (b) Gaussian filters. *(image not included; see the original paper)*

Figure 10: Comparison of testing accuracy for 30 iterations. *(image not included; see the original paper)*

Table 2: Comparison of recognition performance (Bold font indicates the highest accuracy)

| Methods | Accuracy |
| --- | --- |
| SVM | 95.50% |
| DBN | 97.20% |
| CNN + Gaussian | 97.70% |
| CNN + Gabor | 98.30% |
| CNN + Gaussian + Dropout | 98.64% |
| CNN + Gabor + Dropout | **98.78%** |

Table 3: Comparison with state-of-the-arts (Bold font indicates the highest accuracy in each case of training and testing samples)

| Methods | Training / Testing Samples | Accuracy |
| --- | --- | --- |
| MLP (Basu et al., 2005) | 4000 / 2000 | 96.67% |
| MPCA+QTLR (Das et al., 2012a) | 4000 / 2000 | 98.55% |
| GA (Das et al., 2012b) | 4000 / 2000 | 97.00% |
| SRC (Khan et al., 2014) | 5000 / 1000 | 94.00% |
| Proposed | 4000 / 2000 | **98.64%** |
|  | 5000 / 1000 | **98.78%** |

### 4.5 Comparison with the state-of-the-arts

Lastly, we also compare our proposed DL method (CNN + Gabor + Dropout) with the state-of-the-art techniques, such as MLP (Basu et al., 2005), Modular Principal Component Analysis (MPCA) with Quad Tree based Longest-Run (MPCA+QTLR) (Das et al., 2012a), Genetic Algorithm (GA) (Das et al., 2012b), Simulated Annealing (SA) (Das et al., 2012b), and Sparse Representation Classifier (SRC) (Khan et al., 2014) based algorithms for HBDR on the same database. The recognition performance of those approaches is listed in Table 3. As shown in this table, the number of training and testing samples are varying with respect to the methods. Thus, for fair comparison, we conducted another experiments using 4000 training and 2000 testing samples, and we reached $98.78\%$ accuracy at the $16^{th}$ iteration where it already exceeds all other alternative techniques for HBDR.

## 5 Conclusion

In this research, we proposed to use deep learning approaches for handwritten Bangla digit recognition(HBDR). We evaluated the performance of CNN and DBN with combination of dropout and different filters on a standard benchmark dataset: CMATERdb $3.1.1$. From experimental results, it is observed that CNN with Gabor feature and dropout yields the best accuracy for HBDR compared to the alternative state-of-the-art techniques. Research work is currently progressing to develop more sophisticated deep neural networks with combination of State Preserving Extreme Learning Machine (Alom et al., 2015) for handwritten Bangla numeral and character recognition.

## References

1. Alom, Md, Bontupalli Venkataramesh and Taha, Tarek M. Intrusion detection using deep belief network. *IEEE National Aerospace and Electronics Conference and Ohio Innovation Summit*, in press.
2. Alom, Md, Sidike, Paheding, Asari, Vijayan K, and Taha, Tarek M. State preserving extreme learning machine for face recognition. In *International Joint Conference on Neural Networks (IJCNN)*, pp. 1–7. IEEE, 2015.
3. Basu, Subhadip, Das, Nibaran, Sarkar, Ram, Kundu, Mahantapas, Nasipuri, Mita, and Basu, Dipak Kumar. An mlp based approach for recognition of handwrittenbangla’numerals. In *2nd Indian International Conference on Artificial Intelligence*, 2005.
4. Bell, Robert M and Koren, Yehuda. Lessons from the netflix prize challenge. *ACM SIGKDD Explorations Newsletter*, 9(2):75–79, 2007.
5. Bengio, Yoshua. Learning deep architectures for ai. *Foundations and trends® in Machine Learning*, 2(1):1–127, 2009.
6. Breiman, Leo. Random forests. *Machine learning*, 45(1):5–32, 2001.
7. Chaudhuri, BB. A complete handwritten numeral database of bangla–a major indic script. In *Tenth International Workshop on Frontiers in Handwriting Recognition*, 2006.
8. Chaudhuri, BB and Pal, U. A complete printed bangla ocr system. *Pattern recognition*, 31(5):531–549, 1998.
9. Ciresan, D. and Meier, U. Multi-column deep neural networks for offline handwritten chinese character classification. In *International Joint Conference on Neural Networks (IJCNN)*, pp. 1–6, July 2015.
10. Ciresan, Dan, Meier, Ueli, and Schmidhuber, Jürgen. Multi-column deep neural networks for image classification. In *IEEE Conference on Computer Vision and Pattern Recognition (CVPR)*, pp. 3642–3649. IEEE, 2012.
11. Ciresan, Dan Claudiu, Meier, Ueli, Gambardella, Luca Maria, and Schmidhuber, Jürgen. Deep big simple neural nets excel on handwritten digit recognition. *Neural Computation*, 22(12):3207–3220, 2010.
12. Das, Nibaran, Das, Bindaban, Sarkar, Ram, Basu, Subhadip, Kundu, Mahantapas, and Nasipuri, Mita. Handwritten bangla basic and compound character recognition using mlp and svm classifier. *Journal of Computing*, 2, 2010.
13. Das, Nibaran, Reddy, Jagan Mohan, Sarkar, Ram, Basu, Subhadip, Kundu, Mahantapas, Nasipuri, Mita, and Basu, Dipak Kumar. A statistical topological feature combination for recognition of handwritten numerals. *Applied Soft Computing*, 12(8):2486 – 2495, 2012a. ISSN 1568-4946.
14. Das, Nibaran, Sarkar, Ram, Basu, Subhadip, Kundu, Mahantapas, Nasipuri, Mita, and Basu, Dipak Kumar. A genetic algorithm based region sampling for selection of local features in handwritten digit recognition application. *Applied Soft Computing*, 12(5):1592–1606, 2012b.
15. Fukushima, Kunihiko. Neocognitron: A self-organizing neural network model for a mechanism of pattern recognition unaffected by shift in position. *Biological cybernetics*, 36(4):193–202, 1980.
16. Hinton, GE, Dayan, P, Frey, BJ, and Neal, RM. The ”wake-sleep” algorithm for unsupervised neural networks. *Science*, 268(5214):1158–1161, 1995.
17. Hinton, Geoffrey E. Training products of experts by minimizing contrastive divergence. *Neural computation*, 14(8):1771–1800, 2002.
18. Hinton, Geoffrey E, Osindero, Simon, and Teh, Yee-Whye. A fast learning algorithm for deep belief nets. *Neural computation*, 18(7):1527–1554, 2006.
19. Hinton, Geoffrey E, Srivastava, Nitish, Krizhevsky, Alex, Sutskever, Ilya, and Salakhutdinov, Ruslan R. Improving neural networks by preventing co-adaptation of feature detectors. *arXiv preprint arXiv:1207.0580*, 2012.
20. Khan, Hassan, Al Helal, Abdullah, Ahmed, Khawza, et al. Handwritten bangla digit recognition using sparse representation classifier. In *2014 International Conference on Informatics, Electronics & Vision (ICIEV),*, pp. 1–6, 2014.
21. Kim, In-Jung and Xie, Xiaohui. Handwritten hangul recognition using deep convolutional neural networks. *International Journal on Document Analysis and Recognition (IJDAR)*, 18(1):1–13, 2014.
22. Krizhevsky, Alex and Hinton, Geoffrey. Learning multiple layers of features from tiny images, 2009.
23. Larochelle, Hugo and Bengio, Yoshua. Classification using discriminative restricted boltzmann machines. In *Proceedings of the 25th international conference on Machine learning*, pp. 536–543. ACM, 2008.
24. Larochelle, Hugo, Bengio, Yoshua, Louradour, Jérôme, and Lamblin, Pascal. Exploring strategies for training deep neural networks. *Journal of Machine Learning Research*, 10:1–40, 2009.
25. LeCun, Yann, Bottou, Léon, Bengio, Yoshua, and Haffner, Patrick. Gradient-based learning applied to document recognition. *Proceedings of the IEEE*, 86(11):2278–2324, 1998a.
26. LeCun, Yann, Bottou, Léon, Bengio, Yoshua, and Haffner, Patrick. Gradient-based learning applied to document recognition. *Proceedings of the IEEE*, 86(11):2278–2324, 1998b.
27. Liu, Cheng-Lin and Suen, Ching Y. A new benchmark on the recognition of handwritten bangla and farsi numeral characters. *Pattern Recognition*, 42(12):3287–3295, 2009.
28. McAfee, Lawrence. Document classification using deep belief nets. *CS224n, Sprint*, 2008.
29. Meier, Ueli, Ciresan, Dan Claudiu, Gambardella, Luca Maria, and Schmidhuber, Jürgen. Better digit recognition with a committee of simple neural nets. In *2011 International Conference on Document Analysis and Recognition (ICDAR)*, pp. 1250–1254, 2011.
30. Mohamed, Abdel-rahman, Dahl, George E, and Hinton, Geoffrey. Acoustic modeling using deep belief networks. *IEEE Transactions on Audio, Speech, and Language Processing*, 20(1):14–22, 2012.
31. Nair, Vinod and Hinton, Geoffrey E. Rectified linear units improve restricted boltzmann machines. In *Proceedings of the 27th International Conference on Machine Learning (ICML-10)*, pp. 807–814, 2010.
32. Noulas, Athanasios K and Krse, BJA. Deep belief networks for dimensionality reduction. In *Belgian-Dutch Conference on Artificial Intelligence, Netherland*, 2008.
33. Özkan, Coşkun and Erbek, Filiz Sunar. The comparison of activation functions for multispectral landsat tm image classification. *Photogrammetric Engineering & Remote Sensing*, 69(11):1225–1234, 2003.
34. Pal, U and Chaudhuri, BB. Automatic recognition of unconstrained off-line bangla handwritten numerals. In *Advances in Multimodal Interfaces—ICMI 2000*, pp. 371–378. 2000.
35. Pal, U and Chaudhuri, BB. Indian script character recognition: a survey. *pattern Recognition*, 37(9):1887–1899, 2004.
36. Pal, Umapada. On the developement of an optical character recognition (ocr) system for printed bangla script. 1997.
37. Pal, Umapada, Belaıd, A, and Choisy, Ch. Touching numeral segmentation using water reservoir concept. *Pattern Recognition Letters*, 24(1):261–272, 2003.
38. Rahman, Md Mahbubar, Akhand, MAH, Islam, Shahidul, Shill, Pintu Chandra, and Rahman, MM Hafizur. Bangla handwritten character recognition using convolutional neural network. *International Journal of Image, Graphics and Signal Processing (IJIGSP)*, 7(8):42–49, 2015.
39. Roy, Kaushik, Vajda, Szilárd, Pal, Umapada, and Chaudhuri, Bidyut Baran. A system towards indian postal automation. In *Frontiers in Handwriting Recognition, 2004. IWFHR-9 2004. Ninth International Workshop on*, pp. 580–585, 2004.
40. Song, Wang, Uchida, Seiichi, and Liwicki, Marcus. Comparative study of part-based handwritten character recognition methods. In *2011 International Conference on Document Analysis and Recognition (ICDAR)*, pp. 814–818, 2011.
41. Surinta, Olarik, Schomaker, Lambert, and Wiering, Marco. A comparison of feature and pixel-based methods for recognizing handwritten bangla digits. In *2013 12th International Conference on Document Analysis and Recognition (ICDAR)*, pp. 165–169, 2013.
42. Tang, Yichuan. Deep learning using linear support vector machines. 2013.
43. Welling, Max, Rosen-Zvi, Michal, and Hinton, Geoffrey E. Exponential family harmoniums with an application to information retrieval. In *Advances in neural information processing systems*, pp. 1481–1488, 2004.
44. Xu, Jin-Wen, Xu, JinHua, and Lu, Yue. Handwritten bangla digit recognition using hierarchical bayesian network. In *3rd International Conference on Intelligent System and Knowledge Engineering, 2008. ISKE 2008.*, volume 1, pp. 1096–1099, 2008.

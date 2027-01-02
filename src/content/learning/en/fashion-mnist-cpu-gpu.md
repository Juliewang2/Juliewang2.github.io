---
title: "Comparing CPU and GPU on Fashion MNIST"
date: 2027-01-02T18:00:00Z
description: "Is a GPU always faster? Is a deeper network always better? I tested both ideas with 8 training runs, and neither was entirely right."
---

## Purpose

Before this experiment, I took it for granted that a GPU is always faster than a CPU and that a deeper network is always better. I wanted a small experiment to check both ideas: when a GPU is really worth using, how much the number of epochs and the size of the model affect training time and accuracy, and how to decide on the number of layers for a given dataset.

I trained two fully connected networks, one with a single hidden layer and one with 5, for 1 and for 10 epochs. Each case was run once on the CPU and once on the GPU, which makes 8 runs in total. The GPU is an NVIDIA A40.

## The data

I used Fashion MNIST, an image classification dataset with 70,000 greyscale images of 28×28 pixels: 60,000 for training and 10,000 for testing. Each image shows a piece of clothing, a shoe or a bag, and the model has to say which of 10 classes it belongs to.

This dataset is not very hard. The images are small, without colour, on a clean background, and every class has the same number of images. The ones that are easier to confuse are shirts, T-shirts, pullovers and coats, whose outlines look very similar once reduced to 28×28.

I describe the data first because it has a lot to do with the results. An image has only 784 pixels, so a small network processes it almost effortlessly and the GPU has little room to show what it can do. The task itself is also fairly simple, so a larger network does not necessarily pay off. With high-resolution colour photos or text, the conclusions could well be different.

## Models and code

After loading the data, I divide the pixel values by 255 to scale them between 0 and 1.

```python
import tensorflow as tf
from tensorflow import keras

fashion_mnist = tf.keras.datasets.fashion_mnist
(train_images, train_labels), (test_images, test_labels) = fashion_mnist.load_data()

train_images = train_images / 255.0
test_images = test_images / 255.0
```

The hidden layer of the small network has 128 neurons, for about 100,000 parameters. The 5 hidden layers of the large network go from 3000 neurons down to 100, for about 10.9 million parameters, more than a hundred times as many.

```python
def get_model_1():
    model = tf.keras.Sequential([
        tf.keras.layers.Flatten(input_shape=(28,28)),
        tf.keras.layers.Dense(128,activation='relu'),
        tf.keras.layers.Dense(10)
    ])#1 hidden layer
    model.compile(optimizer='adam', loss = tf.keras.losses.SparseCategoricalCrossentropy(from_logits=True),
                  metrics=['accuracy'])
    return model


def get_model_5():
    model = tf.keras.Sequential([
        keras.layers.Flatten(input_shape=(28,28)),
        keras.layers.Dense(3000, activation='relu'),
        keras.layers.Dense(2000, activation='relu'),
        keras.layers.Dense(1000, activation='relu'),
        keras.layers.Dense(500, activation='relu'),
        keras.layers.Dense(100, activation='relu'),
        keras.layers.Dense(10, activation='softmax')
    ])#5 hidden layers
    model.compile(optimizer = 'adam', loss = 'sparse_categorical_crossentropy', metrics = ['accuracy'])
    return model
```

I measured time with `%%timeit`, changing only the device, the model and the number of epochs between runs.

```python
%%timeit -n1 -r1
with tf.device('/GPU:0'):
    cpu_model = get_model_5()
    cpu_model.fit(train_images, train_labels, epochs=10)
```

## Results

| Hidden layers | Epochs | CPU time | GPU time | CPU accuracy | GPU accuracy |
|---|---|---|---|---|---|
| 1 | 1 | 6.96 s | 6.69 s | 0.784 | 0.775 |
| 1 | 10 | 55.3 s | 52.1 s | 0.913 | 0.914 |
| 5 | 1 | 1 min 57 s | 11.9 s | 0.762 | 0.759 |
| 5 | 10 | 20 min 29 s | 1 min 8 s | 0.903 | 0.907 |

All the accuracies in the table were measured on the training set.

## When is a GPU worth using?

The small network is almost equally fast on both: 10 epochs took 55 seconds on the CPU and 52 on the GPU. With the large network, the gap suddenly opens up: about 20 and a half minutes on the CPU against 1 minute 8 seconds on the GPU, roughly 18 times faster.

The reason is that a GPU is good at doing many identical computations at once, but each training step also has fixed costs, such as transferring data and launching the computation. With a very small network, most of the time goes into these costs, so however fast the GPU computes, it cannot save much. With a larger network, matrix multiplications take up most of the time, and its advantage finally shows.

I had expected the GPU's advantage to grow with the number of epochs, but the data does not fully support this. With the small network, the GPU is only slightly faster even after 10 epochs; with the large one, it is already almost 10 times faster after a single epoch. What decides is the amount of computation in the model. Adding epochs mainly spreads out the start-up time.

So for a small network like this one, a CPU is enough. A GPU becomes really worthwhile when the model has millions of parameters, or when it has to be trained again and again to tune it.

## The effect of epochs and model size

Going from 1 to 10 epochs has a clear effect: accuracy rises from about 0.77 to about 0.91, while the time is multiplied by 6 to 10. That time is well spent. Of course, this cannot go on forever: if training lasts too long, the model may start memorising the training data.

Making the model larger works less well. For the same 10 epochs, the large network takes 22 times as long as the small one on the CPU, yet its accuracy is no better, and even slightly lower: 0.903 against 0.913. The gap is small and I ran each case only once, so I cannot say that the large network is definitely worse, but nothing here shows that it is better.

At first I thought this was overfitting, then realised it was not. Overfitting means doing very well on the training set and worse on new data, whereas here the large network had no advantage even on the training set. A more likely explanation is that the small network already learns this task quite well, while the large one has many more parameters and is harder to train, so 10 epochs may not be enough for it.

## How to choose the number of layers

Based on this experiment, I would choose 1 hidden layer for Fashion MNIST: the accuracy is about the same and training is much faster.

More generally, one can start with a shallow network and add layers one at a time while watching the accuracy on a validation set. If a new layer brings a clear improvement, keep going; if it no longer helps, stop and choose the smaller network. When the data is simple or scarce, or computing power is limited, a shallow network is usually a better fit. A deep network only has a chance to prove its worth when the task is complex, the data is plentiful and a GPU is available.

The number of layers is not the only option either. A fully connected network first flattens the image into a list of numbers, losing the spatial relationships between pixels. For images, switching to a convolutional neural network is usually more useful than adding layers if the goal is a clear gain in accuracy.

## Limits of this experiment

My large network is not only deeper: its layers are also wider. What I describe above is therefore the effect of a larger model overall, and cannot be attributed to the number of layers alone. If I did it again, I would keep the same number of neurons in every layer, change only the number of layers, and add a validation set. Only then could I really answer the question "how many layers are best?".

Each result also comes from a single run, so very small differences may be due to chance. One more point was not rigorous: when I trained the large network on the CPU, its output layer used `sigmoid`, and I only later changed it to `softmax`, which is better suited to choosing one class among several. The effect on training time is negligible, but the accuracies on the two devices are not a strict comparison.

## What I take away

The most valuable lesson actually came from a mistake. In my first test, the large network took 20 minutes 44 seconds on the GPU, even slower than on the CPU. There was no error and the accuracy looked normal; only the time made no sense. After looking into it, I found that TensorFlow had not found the CUDA libraries: my "GPU test" had been running on the CPU all along. Once they were installed, the same training took just over a minute.

Had I put those first numbers straight into the report, I would have wrongly concluded that the GPU was useless. Now I run the line below before any test. If the output is empty, the GPU is not being used.

```python
print(tf.config.list_physical_devices('GPU'))
```

As for the two ideas I started with, neither is entirely right. A GPU is not always faster and a deeper network is not always better: first look at how hard the data is and how large the model is, then decide what to use.

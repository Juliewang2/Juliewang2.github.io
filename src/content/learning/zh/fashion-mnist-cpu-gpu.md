---
title: "用 Fashion MNIST 比较 CPU 和 GPU"
date: 2027-01-02T18:00:00Z
description: "GPU 一定更快吗？网络越深越好吗？我用 8 组训练检验这两个想法，结果都不完全对。"
---

## 实验目的

做这个实验之前，我默认 GPU 一定比 CPU 快，网络也是越深越好。我想用一个小实验看看这两个想法对不对：到底什么时候值得用 GPU，训练时间和准确率受 epoch 影响多大、受模型大小影响多大，以及面对一个具体的数据集，该怎么决定网络有几层。

为此我训练了两个全连接网络，一个只有 1 个隐藏层，另一个有 5 个，分别训练 1 个和 10 个 epoch，每种情况在 CPU 和 GPU 上各跑一次，一共 8 组。GPU 是一块 NVIDIA A40。

## 数据

我用的是 Fashion MNIST，一个图像分类数据集，共有 7 万张 28×28 的灰度图，其中 6 万张用来训练，1 万张用来测试。每张图是一件衣服、一双鞋或一个包，模型要判断它属于 10 个类别中的哪一个。

这个数据集不算难。图片很小，没有颜色，背景干净，每个类别的数量也一样多。比较容易混淆的是衬衫、T 恤、套头衫和外套，它们缩到 28×28 之后轮廓很接近。

先说明数据的情况，是因为后面的结果和它关系很大。一张图只有 784 个像素，小网络处理起来几乎不费力，GPU 也就没有多少发挥的空间；任务本身又比较简单，所以把网络做大未必有回报。换成高分辨率的彩色照片或者文本，结论很可能就不一样了。

## 模型和代码

数据加载后，像素值除以 255，缩放到 0 和 1 之间。

```python
import tensorflow as tf
from tensorflow import keras

fashion_mnist = tf.keras.datasets.fashion_mnist
(train_images, train_labels), (test_images, test_labels) = fashion_mnist.load_data()

train_images = train_images / 255.0
test_images = test_images / 255.0
```

小网络的隐藏层有 128 个神经元，约 10 万个参数。大网络的 5 个隐藏层从 3000 个神经元逐层减少到 100 个，约 1090 万个参数，是小网络的一百多倍。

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

计时用的是 `%%timeit`，每组只换设备、模型和 epoch 数。

```python
%%timeit -n1 -r1
with tf.device('/GPU:0'):
    cpu_model = get_model_5()
    cpu_model.fit(train_images, train_labels, epochs=10)
```

## 结果

| 隐藏层 | Epochs | CPU 时间 | GPU 时间 | CPU 准确率 | GPU 准确率 |
|---|---|---|---|---|---|
| 1 | 1 | 6.96 s | 6.69 s | 0.784 | 0.775 |
| 1 | 10 | 55.3 s | 52.1 s | 0.913 | 0.914 |
| 5 | 1 | 1 min 57 s | 11.9 s | 0.762 | 0.759 |
| 5 | 10 | 20 min 29 s | 1 min 8 s | 0.903 | 0.907 |

表中的准确率都是在训练集上得到的。

## 什么时候值得用 GPU

小网络在 CPU 和 GPU 上几乎一样快，训练 10 个 epoch 分别用了 55 秒和 52 秒。换成大网络，差距一下子拉开了：CPU 要 20 分半，GPU 只要 1 分 8 秒，快了约 18 倍。

这是因为 GPU 擅长同时做大量相同的计算，而每一步训练还有一些固定的开销，比如传输数据、启动计算。网络很小时，时间大多花在这些开销上，GPU 算得再快也省不下多少。网络变大以后，矩阵乘法占了大部分时间，它的优势才显现出来。

我原本以为 epoch 越多，GPU 就越有优势，但数据并不完全支持这个想法。小网络训练 10 个 epoch，GPU 也只快了一点点；大网络哪怕只训练 1 个 epoch，GPU 已经快了近 10 倍。起决定作用的是模型的计算量，增加 epoch 主要是把开始时的启动时间摊薄了。

所以，像这样的小网络，用 CPU 就够了。模型有几百万个参数，或者需要反复训练调参的时候，才真正值得用 GPU。

## epoch 和模型大小的影响

把 epoch 从 1 增加到 10，效果很明显，准确率从 0.77 左右升到 0.91 左右，时间也相应增加到 6 至 10 倍。这部分时间花得值。当然也不能无限增加，训练太久，模型可能会开始死记训练数据。

增大模型的效果就没有这么好了。同样训练 10 个 epoch，大网络在 CPU 上的时间是小网络的 22 倍，准确率却没有提高，甚至略低一点，是 0.903 对 0.913。这个差距很小，我又只跑了一次，不能说大网络一定更差，但至少看不出它更好。

我一开始以为这是过拟合，后来发现不对。过拟合应该是训练集上表现很好，换到新数据上变差，而这里大网络在训练集上就没有占到便宜。更可能的解释是，这个任务用小网络已经能学得不错，而大网络参数多，更难训练，10 个 epoch 对它来说也许还不够。

## 怎么决定层数

从这个实验来看，处理 Fashion MNIST 我会选 1 个隐藏层：准确率差不多，训练却快得多。

更一般的做法是从浅的网络开始，一层一层往上加，同时观察验证集上的准确率。如果加了一层有明显提高，就继续；如果不再提高，就停下来，选更小的那个。数据简单、数量少或者算力有限时，浅层网络通常更合适；任务复杂、数据充足并且有 GPU 时，深层网络才有机会体现出价值。

另外，层数也不是唯一的选择。全连接网络会先把图片拉平成一串数字，丢掉了像素之间的位置关系。对于图像，如果想明显提高准确率，换成卷积神经网络通常比继续加层更有用。

## 这个实验的不足

我的大网络不只是更深，每一层也更宽，所以上面说的是模型整体变大的影响，不能全部算在层数上。如果重做，我会让每层的神经元数量保持一致，只改变层数，并且加上验证集，这样才能真正回答“几层最合适”。

每组的数据也只来自一次运行，很小的差别可能只是偶然。还有一处不够严谨：大网络在 CPU 上训练时，输出层用的是 `sigmoid`，后来我才改成更适合多选一分类的 `softmax`。这对训练时间的影响可以忽略，但两种设备上的准确率不能算严格的对比。

## 我的体会

这次最大的收获其实来自一个错误。第一次测试时，大网络在 GPU 上用了 20 分 44 秒，比 CPU 还慢。程序没有报错，准确率也正常，只是时间不合理。查了以后才知道，TensorFlow 没有找到 CUDA 库，所谓的 GPU 测试其实一直在用 CPU 跑。装好之后重新测，同样的训练只用了 1 分多钟。

如果当时直接把第一次的数据写进报告，我就会得出“GPU 没有用”的错误结论。现在我会在测试之前先运行下面这一行，如果输出是空的，就说明 GPU 没有被用上。

```python
print(tf.config.list_physical_devices('GPU'))
```

至于开头的两个想法，都不完全对。GPU 不一定更快，网络也不是越深越好，要先看数据有多难、模型有多大，再决定用什么。

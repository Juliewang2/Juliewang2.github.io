---
title: "Comparer CPU et GPU sur Fashion MNIST"
date: 2027-01-02T18:00:00Z
description: "Un GPU est-il toujours plus rapide ? Un réseau plus profond est-il toujours meilleur ? J’ai testé ces deux idées avec 8 entraînements : aucune n’est tout à fait juste."
---

## Objectif

Avant cette expérience, je tenais pour acquis qu’un GPU est toujours plus rapide qu’un CPU et qu’un réseau plus profond est toujours meilleur. J’ai voulu vérifier ces deux idées avec une petite expérience : quand vaut-il vraiment la peine d’utiliser un GPU, dans quelle mesure le nombre d’epochs et la taille du modèle influencent-ils la durée d’entraînement et la précision, et comment choisir le nombre de couches pour un jeu de données précis ?

J’ai entraîné deux réseaux entièrement connectés, l’un avec une seule couche cachée, l’autre avec 5, pendant 1 puis 10 epochs. Chaque cas a été lancé une fois sur CPU et une fois sur GPU, soit 8 entraînements au total. Le GPU est un NVIDIA A40.

## Les données

J’ai utilisé Fashion MNIST, un jeu de données de classification d’images qui contient 70 000 images en niveaux de gris de 28×28 pixels : 60 000 pour l’entraînement et 10 000 pour le test. Chaque image montre un vêtement, une chaussure ou un sac, et le modèle doit trouver à laquelle des 10 classes elle appartient.

Ce jeu de données n’est pas très difficile. Les images sont petites, sans couleur, sur un fond uni, et toutes les classes ont le même nombre d’images. Les plus faciles à confondre sont les chemises, les T-shirts, les pulls et les manteaux, dont les contours se ressemblent beaucoup une fois réduits à 28×28.

Je commence par décrire les données parce qu’elles expliquent en grande partie les résultats. Une image ne compte que 784 pixels : un petit réseau la traite presque sans effort, et le GPU n’a guère l’occasion de montrer ce qu’il sait faire. La tâche est aussi assez simple, si bien qu’agrandir le réseau n’est pas forcément rentable. Avec des photos couleur en haute résolution ou du texte, les conclusions seraient sans doute différentes.

## Modèles et code

Une fois les données chargées, les valeurs des pixels sont divisées par 255 pour être comprises entre 0 et 1.

```python
import tensorflow as tf
from tensorflow import keras

fashion_mnist = tf.keras.datasets.fashion_mnist
(train_images, train_labels), (test_images, test_labels) = fashion_mnist.load_data()

train_images = train_images / 255.0
test_images = test_images / 255.0
```

La couche cachée du petit réseau compte 128 neurones, soit environ 100 000 paramètres. Les 5 couches cachées du grand réseau passent progressivement de 3000 à 100 neurones, soit environ 10,9 millions de paramètres, plus de cent fois plus.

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

Les durées sont mesurées avec `%%timeit` ; d’un essai à l’autre, seuls changent l’appareil, le modèle et le nombre d’epochs.

```python
%%timeit -n1 -r1
with tf.device('/GPU:0'):
    cpu_model = get_model_5()
    cpu_model.fit(train_images, train_labels, epochs=10)
```

## Résultats

| Couches cachées | Epochs | Durée CPU | Durée GPU | Précision CPU | Précision GPU |
|---|---|---|---|---|---|
| 1 | 1 | 6,96 s | 6,69 s | 0,784 | 0,775 |
| 1 | 10 | 55,3 s | 52,1 s | 0,913 | 0,914 |
| 5 | 1 | 1 min 57 s | 11,9 s | 0,762 | 0,759 |
| 5 | 10 | 20 min 29 s | 1 min 8 s | 0,903 | 0,907 |

Toutes les précisions du tableau ont été mesurées sur le jeu d’entraînement.

## Quand un GPU vaut-il la peine ?

Le petit réseau est presque aussi rapide sur les deux : 10 epochs prennent 55 secondes sur CPU et 52 sur GPU. Avec le grand réseau, l’écart se creuse d’un coup : environ 20 minutes et demie sur CPU contre 1 minute 8 sur GPU, soit à peu près 18 fois plus rapide.

Un GPU excelle en effet à effectuer en parallèle un grand nombre de calculs identiques, mais chaque étape d’entraînement comporte aussi des coûts fixes, comme le transfert des données ou le lancement du calcul. Quand le réseau est très petit, l’essentiel du temps passe dans ces coûts : le GPU a beau calculer vite, il ne fait pas gagner grand-chose. Quand le réseau grandit, les multiplications de matrices occupent la majeure partie du temps, et son avantage apparaît enfin.

Je pensais que l’avantage du GPU augmenterait avec le nombre d’epochs, mais les données ne le confirment pas vraiment. Avec le petit réseau, le GPU n’est qu’un peu plus rapide, même sur 10 epochs ; avec le grand, il est déjà presque 10 fois plus rapide sur une seule epoch. Ce qui compte, c’est la quantité de calcul du modèle. Ajouter des epochs sert surtout à amortir le temps de démarrage.

Pour un petit réseau comme celui-ci, un CPU suffit donc. Le GPU devient vraiment intéressant quand le modèle a des millions de paramètres, ou quand il faut le réentraîner de nombreuses fois pour le régler.

## L’effet des epochs et de la taille du modèle

Passer de 1 à 10 epochs a un effet net : la précision monte d’environ 0,77 à environ 0,91, et la durée est multipliée par 6 à 10. C’est du temps bien employé. On ne peut évidemment pas continuer sans fin : si l’entraînement dure trop longtemps, le modèle risque d’apprendre les données par cœur.

Agrandir le modèle est moins efficace. Pour les mêmes 10 epochs, le grand réseau met 22 fois plus de temps que le petit sur CPU, sans gagner en précision ; elle est même légèrement plus basse, 0,903 contre 0,913. L’écart est faible et je n’ai lancé chaque cas qu’une fois : je ne peux pas affirmer que le grand réseau est moins bon, mais rien ne montre ici qu’il soit meilleur.

J’ai d’abord cru à du surapprentissage, avant de comprendre que ce n’était pas le cas. Un modèle en surapprentissage est très bon sur le jeu d’entraînement et moins bon sur des données nouvelles ; or, ici, le grand réseau n’a aucun avantage, même sur le jeu d’entraînement. L’explication la plus probable est que le petit réseau apprend déjà bien cette tâche, alors que le grand, avec beaucoup plus de paramètres, est plus difficile à entraîner : 10 epochs ne lui suffisent peut-être pas.

## Comment choisir le nombre de couches

D’après cette expérience, je choisirais 1 couche cachée pour Fashion MNIST : la précision est à peu près la même et l’entraînement est bien plus rapide.

Plus généralement, on peut partir d’un réseau peu profond et ajouter les couches une à une, en observant la précision sur un jeu de validation. Si une couche apporte un gain net, on continue ; si elle n’apporte plus rien, on s’arrête et on garde le plus petit réseau. Quand les données sont simples ou peu nombreuses, ou que la puissance de calcul est limitée, un réseau peu profond convient généralement mieux. Un réseau profond n’a l’occasion de montrer son intérêt que si la tâche est complexe, les données abondantes et un GPU disponible.

Le nombre de couches n’est d’ailleurs pas le seul levier. Un réseau entièrement connecté commence par aplatir l’image en une suite de nombres et perd ainsi la position relative des pixels. Pour des images, si l’on veut nettement améliorer la précision, passer à un réseau de neurones convolutif est généralement plus utile que d’ajouter des couches.

## Les limites de cette expérience

Mon grand réseau n’est pas seulement plus profond : ses couches sont aussi plus larges. Ce que je décris plus haut est donc l’effet d’un modèle globalement plus grand, et on ne peut pas tout attribuer au nombre de couches. Si c’était à refaire, je garderais le même nombre de neurones par couche, je ne changerais que le nombre de couches et j’ajouterais un jeu de validation. C’est seulement ainsi que l’on pourrait vraiment répondre à la question « combien de couches faut-il ? ».

Chaque résultat provient aussi d’un seul essai, et les très petits écarts peuvent être dus au hasard. Un autre point manque de rigueur : lors de l’entraînement du grand réseau sur CPU, la couche de sortie utilisait `sigmoid` ; je ne l’ai remplacée que plus tard par `softmax`, mieux adaptée au choix d’une seule classe parmi plusieurs. L’effet sur la durée est négligeable, mais les précisions obtenues sur les deux appareils ne se comparent pas de façon stricte.

## Ce que j’en retiens

Ma plus grande leçon vient en fait d’une erreur. Lors du premier test, le grand réseau a mis 20 minutes 44 sur GPU, encore plus que sur CPU. Aucune erreur ne s’affichait et la précision était normale ; seule la durée n’avait pas de sens. En cherchant, j’ai découvert que TensorFlow n’avait pas trouvé les bibliothèques CUDA : mon prétendu test sur GPU tournait depuis le début sur CPU. Une fois les bibliothèques installées, le même entraînement n’a pris qu’un peu plus d’une minute.

Si j’avais mis ces premiers chiffres directement dans le rapport, j’en aurais conclu à tort que le GPU ne servait à rien. Désormais, je lance la ligne ci-dessous avant chaque test. Si le résultat est vide, c’est que le GPU n’est pas utilisé.

```python
print(tf.config.list_physical_devices('GPU'))
```

Quant aux deux idées de départ, aucune n’est tout à fait juste. Un GPU n’est pas toujours plus rapide, et un réseau plus profond n’est pas toujours meilleur : il faut d’abord regarder la difficulté des données et la taille du modèle, puis choisir.

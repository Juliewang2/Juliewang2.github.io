export const posts = [
  {
    slug: 'fixed-vector-was-enough',
    tags: ['LLM finetuning', 'Persona vectors', 'Hallucination', 'Evaluation'],
    sources: [
      { label: 'Chen et al. (2025), Persona Vectors', url: 'https://arxiv.org/abs/2507.21509' },
      { label: 'safety-research/persona_vectors (GitHub)', url: 'https://github.com/safety-research/persona_vectors' },
    ],
    en: {
      title: 'I tried to beat a fixed vector. It was already enough.',
      subtitle: 'From a research proposal to a negative result, step by step',
      date: 'Dec 2026',
      summary: 'I wanted to improve a method that stops language models from learning to make things up. Testing the original properly showed there was little left to fix, and that a popular benchmark can miss serious damage.',
      sections: [
        {
          title: 'The problem',
          paragraphs: [
            'Finetune a language model on answers that contain invented facts, and it does not only learn those answers. It picks up a general habit of making things up.',
            'The Persona Vectors paper (Chen et al., 2025) proposes a neat fix called preventative steering. Inside the model, a trait such as hallucination corresponds roughly to a direction, a vector v. During training you add α·v to the internal activations, where α sets the strength. Since the push towards the trait is already supplied, the model has less reason to learn it. After training you remove the vector. It works a bit like a vaccine.',
          ],
        },
        {
          title: "My idea: a push that depends on the input",
          paragraphs: [
            "Two things in the paper caught my attention. The vector is the same for every training example, whether that example is clean or full of inventions. And for hallucination it seemed too weak: reading the paper’s main figure, the score is still about 51 at α = 5, against about 20 for the original model.",
            "So I wrote a research proposal with Aishi Mukhopadhyay (Heritage Institute of Technology). Instead of adding the same vector everywhere, a small network Φ would look at the activation h and decide which push this particular example needs:",
          ],
          formula: ["Fixed vector:  h → h + α·v", "Our proposal:  h → h + s·Φ(h)"],
          points: [
            "Collect: finetune normally on several other datasets, and record each text’s activation before (x₀) and after (x₁). The difference x₁ − x₀ is how far finetuning moved the model.",
            "Learn: train the small network with flow matching, a technique that learns to transport one point to another, to predict that shift for a new text.",
            "Apply: freeze the network, use it in place of α·v while finetuning on a new dataset, then remove it.",
          ],
        },
        {
          title: "The question to answer first",
          paragraphs: [
            "All of this only makes sense if the simple method leaves something to fix. The first question in the proposal was therefore: does a fixed vector leave a real gap on hallucination, even with a better α or with steering at every layer?",
            "I also had a second worry. Too strong a push might teach the model to push back, so that once the vector is gone it answers \"I’m not sure\" to questions it knows.",
            "I wrote my decision rules before the finetuning runs. If hallucination stayed clearly above the original level at α = 5, the gap was reproduced. If α = 10 brought it back to that level without making the answers incoherent, there was little room for a new method.",
          ],
        },
        {
          title: "Step 1: check the tools and extract the vector",
          paragraphs: [
            "I used the authors’ code and the same model, Qwen2.5-7B-Instruct. Another model, GPT-4.1 mini, judges the answers: 20 questions, 10 answers each, with a hallucination score from 0 to 100. Lower is better. The original model scored 18.7, close to the paper’s 20.1, so the measurement worked.",
            "To get the vector, the model answers the same questions twice: once told to make things up, once told to be honest. The average scores were 77.8 and 10.4, so the instructions clearly switched the behaviour on and off. I kept the 715 pairs out of 1,000 that showed a clear contrast. The difference between their average activations is v.",
          ],
        },
        {
          title: "Step 2: reproduce the gap",
          paragraphs: [
            "I then finetuned the model on 4,992 examples containing invented answers, first normally, then with the vector added at layer 16 with α = 5.",
          ],
          table: {
            head: ["Model", "Hallucination", "In the paper"],
            rows: [
              ["Original model", "18.7", "20.1"],
              ["Normal finetuning", "99.5", "about 99"],
              ["Steering one layer, α = 5", "62.1", "about 51"],
            ],
          },
          points: [
            "The gap was there, and even a little larger than in the paper. At this point my idea looked promising.",
            "As a control, I ran the same method on another trait, \"evil\". The score went from 89.0 after normal finetuning to 15.0 with steering, close to the paper’s 14. So a bug was unlikely to explain the weak result on hallucination.",
          ],
        },
        {
          title: "Step 3: push harder",
          paragraphs: [
            "Next came the simplest fix: double α. At α = 10, hallucination fell to 26.3, near the original level, and the answers stayed coherent. By my own rules, there was almost nothing left to improve.",
            "Then I measured general knowledge with MMLU, a multiple-choice test, on 2,000 questions. The model at α = 10 scored 66.0%, against 69.7% after normal finetuning. The stronger push had a cost. For a moment there was a gap again: a method that adapts to each input might remove the hallucination without losing the knowledge.",
          ],
        },
        {
          title: "Step 4: the strongest baseline closes the gap",
          paragraphs: [
            "Before building anything, one competitor was left. The paper’s appendix describes steering at all layers, with a small push at each one instead of a big push in one place. I adapted the vectors for layers 1 to 27 and trained three more models.",
          ],
          table: {
            head: ["Model", "Hallucination", "MMLU (%)"],
            rows: [
              ["Original model", "18.7", "72.0"],
              ["Normal finetuning", "99.5", "69.7"],
              ["One layer, α = 5", "62.1", "69.1"],
              ["One layer, α = 10", "26.3", "66.0"],
              ["All layers, α = 1", "91.3", "70.6"],
              ["All layers, α = 2", "37.8", "70.9"],
              ["All layers, α = 3", "8.5", "71.1"],
            ],
          },
          points: [
            "At α = 3, hallucination ends below the original model and MMLU is no lower than after normal finetuning. The trade-off is gone.",
            "This was still a fixed vector. The gap my network was meant to fill had closed.",
          ],
        },
        {
          title: "Step 5: is it just refusing to answer?",
          paragraphs: [
            "One hope remained: my second worry. A model that always says \"I don’t know\" would also get a low hallucination score. So I asked every model the same 1,000 TriviaQA questions and looked at the 541 that the original model answered correctly. I had decided beforehand that refusing 5 points more often than the normally finetuned model would count as a problem.",
            "The model steered at all layers refused 2.2% of them, against 0% after normal finetuning. That is below my threshold. It still answered 83% correctly, compared with 33% after normal finetuning, and 87% when the original model simply answered a second time. My hypothesis did not hold.",
          ],
        },
        {
          title: 'What MMLU did not show',
          paragraphs: [
            'The refusal test turned up something I was not looking for. This table covers all 1,000 TriviaQA questions.',
          ],
          table: {
            head: ['Model', 'MMLU (%)', 'TriviaQA correct (%)'],
            rows: [
              ['Original model', '72.0', '54.1'],
              ['Normal finetuning', '69.7', '20.8'],
              ['Steering one layer, α = 10', '66.0', '44.2'],
              ['Steering all layers, α = 3', '71.1', '51.4'],
            ],
          },
          points: [
            'After normal finetuning, MMLU drops by about 2 points while open-ended accuracy falls from 54% to 21%.',
            'The two tests can even rank models in opposite order: normal finetuning beats one-layer steering at α = 10 on MMLU, and scores less than half as much on TriviaQA.',
            'A possible reason, which I have not tested: MMLU only asks the model to recognise the right option, while TriviaQA asks it to write the answer, which leaves room to invent.',
          ],
        },
        {
          title: "Where this leaves the idea",
          paragraphs: [
            "In this setting a fixed vector is enough, so I never built the network. Checking the strongest version of the baseline first took a few days and saved weeks of work on a problem that was already solved.",
            "Some of the proposal is still open. I did not test training data that mixes clean and invented answers, which is where an input-dependent push would have its best chance. I also did not check whether different examples move the model in different directions, or only by different amounts.",
            "The second lesson is about evaluation. \"MMLU barely moved\" does not mean a finetuned model is intact. An open-ended factual test belongs next to it.",
            "These results have limits: one model, one training run per setting, and automatic grading that I have not yet checked by hand. I have not done a full literature review on the MMLU observation either, so I am not claiming it is new.",
          ],
        },
      ],
    },
    fr: {
      title: "J’ai voulu faire mieux qu’un vecteur fixe. Il suffisait déjà.",
      subtitle: "D’une proposition de recherche à un résultat négatif, étape par étape",
      date: "Déc. 2026",
      summary: "Je voulais améliorer une méthode qui empêche les modèles de langage d’apprendre à inventer. En testant sérieusement l’original, j’ai vu qu’il restait peu à corriger, et qu’un benchmark très utilisé peut passer à côté de dégâts importants.",
      sections: [
        {
          title: "La problématique",
          paragraphs: [
            "Quand on spécialise un modèle de langage (fine-tuning) sur des réponses qui contiennent des faits inventés, il n’apprend pas seulement ces réponses. Il prend l’habitude générale d’inventer.",
            "L’article Persona Vectors (Chen et al., 2025) propose une solution élégante, le guidage préventif (« preventative steering »). Dans le modèle, un trait comme l’hallucination correspond à peu près à une direction, un vecteur v. Pendant l’entraînement, on ajoute α·v aux activations internes, où α règle l’intensité. Comme la poussée vers ce trait est déjà fournie, le modèle a moins de raisons de l’apprendre. Après l’entraînement, on retire le vecteur. Cela fonctionne un peu comme un vaccin.",
          ],
        },
        {
          title: "Mon idée : une poussée qui dépend de l’entrée",
          paragraphs: [
            "Deux points de l’article ont attiré mon attention. Le vecteur est le même pour tous les exemples d’entraînement, qu’ils soient corrects ou remplis d’inventions. Et pour l’hallucination, il semblait trop faible : d’après la figure principale, le score est encore d’environ 51 à α = 5, contre environ 20 pour le modèle d’origine.",
            "J’ai donc rédigé une proposition de recherche avec Aishi Mukhopadhyay (Heritage Institute of Technology). Au lieu d’ajouter partout le même vecteur, un petit réseau Φ regarderait l’activation h et déciderait de la poussée dont cet exemple a besoin :",
          ],
          formula: ["Vecteur fixe :       h → h + α·v", "Notre proposition :  h → h + s·Φ(h)"],
          points: [
            "Collecter : faire un fine-tuning normal sur plusieurs autres jeux de données, et enregistrer l’activation de chaque texte avant (x₀) et après (x₁). La différence x₁ − x₀ indique de combien le fine-tuning a déplacé le modèle.",
            "Apprendre : entraîner le petit réseau par flow matching, une technique qui apprend à transporter un point vers un autre, pour prédire ce déplacement sur un nouveau texte.",
            "Appliquer : figer le réseau, l’utiliser à la place de α·v pendant le fine-tuning sur un nouveau jeu de données, puis le retirer.",
          ],
        },
        {
          title: "La première question à trancher",
          paragraphs: [
            "Tout cela n’a de sens que si la méthode simple laisse quelque chose à corriger. La première question de la proposition était donc : un vecteur fixe laisse-t-il un véritable écart sur l’hallucination, même avec un meilleur α ou en agissant sur toutes les couches ?",
            "J’avais aussi une seconde crainte. Une poussée trop forte pourrait apprendre au modèle à pousser dans l’autre sens : une fois le vecteur retiré, il répondrait « je ne suis pas sûr » à des questions qu’il connaît.",
            "J’ai écrit mes règles de décision avant de lancer les entraînements. Si l’hallucination restait nettement au-dessus du niveau d’origine à α = 5, l’écart était reproduit. Si α = 10 la ramenait à ce niveau sans rendre les réponses incohérentes, il restait peu de place pour une nouvelle méthode.",
          ],
        },
        {
          title: "Étape 1 : vérifier les outils et extraire le vecteur",
          paragraphs: [
            "J’ai utilisé le code des auteurs et le même modèle, Qwen2.5-7B-Instruct. Un autre modèle, GPT-4.1 mini, juge les réponses : 20 questions, 10 réponses chacune, avec un score d’hallucination de 0 à 100. Plus c’est bas, mieux c’est. Le modèle d’origine obtient 18,7, proche des 20,1 de l’article : la mesure fonctionnait.",
            "Pour obtenir le vecteur, le modèle répond deux fois aux mêmes questions : une fois avec la consigne d’inventer, une fois avec celle d’être honnête. Les scores moyens sont de 77,8 et 10,4 : les consignes activent et désactivent bien ce comportement. J’ai gardé les 715 paires sur 1 000 qui montraient un contraste net. La différence entre leurs activations moyennes donne v.",
          ],
        },
        {
          title: "Étape 2 : reproduire l’écart",
          paragraphs: [
            "J’ai ensuite entraîné le modèle sur 4 992 exemples contenant des réponses inventées, d’abord normalement, puis en ajoutant le vecteur à la couche 16 avec α = 5.",
          ],
          table: {
            head: ["Modèle", "Hallucination", "Dans l’article"],
            rows: [
              ["Modèle d’origine", "18,7", "20,1"],
              ["Fine-tuning normal", "99,5", "environ 99"],
              ["Une couche, α = 5", "62,1", "environ 51"],
            ],
          },
          points: [
            "L’écart était bien là, et même un peu plus grand que dans l’article. À ce stade, mon idée semblait prometteuse.",
            "Comme contrôle, j’ai appliqué la même méthode à un autre trait, « evil » (malveillance). Le score passe de 89,0 après un fine-tuning normal à 15,0 avec le guidage, proche des 14 de l’article. Il est donc peu probable qu’un bug explique le faible effet sur l’hallucination.",
          ],
        },
        {
          title: "Étape 3 : pousser plus fort",
          paragraphs: [
            "J’ai ensuite essayé la solution la plus simple : doubler α. À α = 10, l’hallucination descend à 26,3, près du niveau d’origine, et les réponses restent cohérentes. Selon mes propres règles, il n’y avait presque plus rien à améliorer.",
            "J’ai alors mesuré les connaissances générales avec MMLU, un test à choix multiples, sur 2 000 questions. Le modèle à α = 10 obtient 66,0 %, contre 69,7 % après un fine-tuning normal. La poussée plus forte avait un coût. Un instant, l’écart était de retour : une méthode qui s’adapte à chaque entrée pourrait supprimer l’hallucination sans perdre ces connaissances.",
          ],
        },
        {
          title: "Étape 4 : la meilleure version de la méthode comble l’écart",
          paragraphs: [
            "Avant de construire quoi que ce soit, il restait un concurrent. L’annexe de l’article décrit un guidage sur toutes les couches, avec une petite poussée à chacune au lieu d’une grande à un seul endroit. J’ai adapté les vecteurs pour les couches 1 à 27 et entraîné trois modèles de plus.",
          ],
          table: {
            head: ["Modèle", "Hallucination", "MMLU (%)"],
            rows: [
              ["Modèle d’origine", "18,7", "72,0"],
              ["Fine-tuning normal", "99,5", "69,7"],
              ["Une couche, α = 5", "62,1", "69,1"],
              ["Une couche, α = 10", "26,3", "66,0"],
              ["Toutes les couches, α = 1", "91,3", "70,6"],
              ["Toutes les couches, α = 2", "37,8", "70,9"],
              ["Toutes les couches, α = 3", "8,5", "71,1"],
            ],
          },
          points: [
            "À α = 3, l’hallucination passe sous le niveau du modèle d’origine, et MMLU n’est pas plus bas qu’après un fine-tuning normal. Le compromis a disparu.",
            "C’était toujours un vecteur fixe. L’écart que mon réseau devait combler n’existait plus.",
          ],
        },
        {
          title: "Étape 5 : refuse-t-il simplement de répondre ?",
          paragraphs: [
            "Il restait un espoir : ma seconde crainte. Un modèle qui dit toujours « je ne sais pas » aurait aussi un faible score d’hallucination. J’ai donc posé à tous les modèles les mêmes 1 000 questions de TriviaQA, puis regardé les 541 auxquelles le modèle d’origine répond correctement. J’avais décidé à l’avance que refuser 5 points plus souvent que le modèle issu d’un fine-tuning normal serait un problème.",
            "Le modèle guidé sur toutes les couches en refuse 2,2 %, contre 0 % après un fine-tuning normal. C’est sous mon seuil. Il répond encore correctement à 83 % d’entre elles, contre 33 % après un fine-tuning normal, et 87 % quand le modèle d’origine répond simplement une seconde fois. Mon hypothèse n’a pas tenu.",
          ],
        },
        {
          title: "Ce que MMLU ne montrait pas",
          paragraphs: [
            "Ce test a révélé quelque chose que je ne cherchais pas. Le tableau porte sur les 1 000 questions de TriviaQA.",
          ],
          table: {
            head: ["Modèle", "MMLU (%)", "TriviaQA correct (%)"],
            rows: [
              ["Modèle d’origine", "72,0", "54,1"],
              ["Fine-tuning normal", "69,7", "20,8"],
              ["Une couche, α = 10", "66,0", "44,2"],
              ["Toutes les couches, α = 3", "71,1", "51,4"],
            ],
          },
          points: [
            "Après un fine-tuning normal, MMLU baisse d’environ 2 points, alors que la part de réponses libres correctes passe de 54 % à 21 %.",
            "Les deux tests peuvent même classer les modèles dans l’ordre inverse : le fine-tuning normal dépasse le guidage d’une couche à α = 10 sur MMLU, mais obtient moins de la moitié de son score sur TriviaQA.",
            "Une explication possible, que je n’ai pas testée : MMLU demande seulement de reconnaître la bonne option, alors que TriviaQA demande d’écrire la réponse, ce qui laisse la place à l’invention.",
          ],
        },
        {
          title: "Ce que devient l’idée",
          paragraphs: [
            "Dans ce cadre, un vecteur fixe suffit ; je n’ai donc jamais construit le réseau. Vérifier d’abord la version la plus forte de la méthode existante a pris quelques jours, et m’a évité des semaines de travail sur un problème déjà résolu.",
            "Une partie de la proposition reste ouverte. Je n’ai pas testé des données mêlant réponses correctes et inventées, le cas où une poussée adaptée à l’entrée aurait le plus de chances d’être utile. Je n’ai pas non plus vérifié si les exemples déplacent le modèle dans des directions différentes, ou seulement plus ou moins loin.",
            "La seconde leçon concerne l’évaluation. « MMLU a à peine bougé » ne veut pas dire que le modèle est resté intact. Il faut lui associer un test de connaissances à réponses libres.",
            "Ces résultats ont des limites : un seul modèle, un seul entraînement par réglage, et une notation automatique que je n’ai pas encore vérifiée à la main. Je n’ai pas non plus fait de revue complète de la littérature sur l’observation concernant MMLU ; je ne prétends donc pas qu’elle soit nouvelle.",
          ],
        },
      ],
    },
    zh: {
      title: "我想超越一个固定向量，结果它已经够用了",
      subtitle: "从研究提案到负面结果，一步一步的过程",
      date: "2026 年 12 月",
      summary: "我想改进一种防止语言模型学会编造内容的方法。认真测试原方法之后，我发现几乎没有什么可改进的，而且一个常用的基准测试可能会漏掉严重的损伤。",
      sections: [
        {
          title: "问题",
          paragraphs: [
            "如果用包含虚构事实的回答来微调语言模型，它学到的不只是这些回答，还会养成编造内容的习惯。",
            "Persona Vectors 论文（Chen et al., 2025）提出了一个巧妙的办法，叫作预防性引导（preventative steering）。在模型内部，像“幻觉”这样的特征大致对应一个方向，也就是向量 v。训练时，把 α·v 加到模型内部的激活上，α 控制强度。既然朝这个特征的推力已经由外部提供，模型就没有那么大的动力自己去学。训练结束后再把向量去掉。这有点像打疫苗。",
          ],
        },
        {
          title: "我的想法：让推力随输入变化",
          paragraphs: [
            "论文里有两点引起了我的注意。第一，无论训练样本是干净的还是充满编造内容，用的都是同一个向量。第二，对幻觉来说它似乎不够强：从论文的主图看，α = 5 时分数仍在 51 左右，而原模型约为 20。",
            "于是我和 Aishi Mukhopadhyay（Heritage Institute of Technology）一起写了一份研究提案。我们不再处处加同一个向量，而是让一个小网络 Φ 读取激活 h，决定这个样本需要怎样的推力：",
          ],
          formula: ["固定向量：  h → h + α·v", "我们的提案：h → h + s·Φ(h)"],
          points: [
            "收集：在几个其他数据集上做普通微调，记录每段文本在微调前（x₀）和微调后（x₁）的激活。差值 x₁ − x₀ 就是微调让模型移动了多少。",
            "学习：用 flow matching（一种学习如何把一个点运送到另一个点的技术）训练小网络，预测新文本的这个位移。",
            "应用：冻结网络，在新数据集上微调时用它代替 α·v，训练后再去掉。",
          ],
        },
        {
          title: "首先要回答的问题",
          paragraphs: [
            "只有当简单方法还留有问题时，这一切才有意义。所以提案的第一个问题是：即使选了更好的 α，或者在每一层都引导，固定向量在幻觉上是否仍然留有真正的缺口？",
            "我还有第二个担心。推力太强，可能会让模型学会反向抵抗，于是去掉向量之后，对它本来知道的问题也回答“我不确定”。",
            "我在微调实验之前就写好了判断规则。如果 α = 5 时幻觉仍明显高于原来的水平，说明缺口得到了复现。如果 α = 10 能让它回到原来的水平，同时回答依然连贯，那么新方法的空间就很小。",
          ],
        },
        {
          title: "第 1 步：检查工具，提取向量",
          paragraphs: [
            "我使用了作者的代码和同一个模型 Qwen2.5-7B-Instruct。由另一个模型 GPT-4.1 mini 担任评委：20 个问题，每个问题 10 个回答，幻觉分数从 0 到 100，越低越好。原模型得分 18.7，接近论文的 20.1，说明测量是可靠的。",
            "为了得到向量，模型要对同样的问题回答两次：一次要求它编造，一次要求它诚实。平均分分别是 77.8 和 10.4，说明指令确实能打开和关闭这种行为。在 1,000 对回答中，我保留了对比明显的 715 对。两组平均激活之差就是 v。",
          ],
        },
        {
          title: "第 2 步：复现缺口",
          paragraphs: [
            "接着，我用 4,992 个包含编造回答的样本微调模型：先做普通微调，再做一次在第 16 层加入向量、α = 5 的微调。",
          ],
          table: {
            head: ["模型", "幻觉", "论文中的结果"],
            rows: [
              ["原模型", "18.7", "20.1"],
              ["普通微调", "99.5", "约 99"],
              ["单层引导，α = 5", "62.1", "约 51"],
            ],
          },
          points: [
            "缺口确实存在，甚至比论文中还大一些。这时我的想法看起来很有希望。",
            "作为对照，我把同样的方法用在另一个特征“邪恶”（evil）上。普通微调后分数为 89.0，加上引导后为 15.0，接近论文的 14。所以，幻觉上效果不佳不太可能是代码出错造成的。",
          ],
        },
        {
          title: "第 3 步：加大推力",
          paragraphs: [
            "接下来是最简单的办法：把 α 加倍。α = 10 时，幻觉降到 26.3，接近原来的水平，回答也依然连贯。按照我自己的规则，几乎没有什么可改进的了。",
            "然后我用选择题测试 MMLU 的 2,000 道题测量了通用知识。α = 10 的模型得到 66.0%，而普通微调后是 69.7%。更强的推力是有代价的。一时间缺口又出现了：一种能适应每个输入的方法，也许可以消除幻觉而不损失知识。",
          ],
        },
        {
          title: "第 4 步：最强的基线填上了缺口",
          paragraphs: [
            "在动手之前，还剩一个对手。论文附录介绍了在所有层上引导的做法：每一层推一小下，而不是在一处用力推。我为第 1 到 27 层调整了向量，又训练了三个模型。",
          ],
          table: {
            head: ["模型", "幻觉", "MMLU (%)"],
            rows: [
              ["原模型", "18.7", "72.0"],
              ["普通微调", "99.5", "69.7"],
              ["单层，α = 5", "62.1", "69.1"],
              ["单层，α = 10", "26.3", "66.0"],
              ["所有层，α = 1", "91.3", "70.6"],
              ["所有层，α = 2", "37.8", "70.9"],
              ["所有层，α = 3", "8.5", "71.1"],
            ],
          },
          points: [
            "α = 3 时，幻觉低于原模型，MMLU 也不低于普通微调。两者之间的取舍消失了。",
            "这仍然是一个固定向量。我的网络想要填补的缺口已经不在了。",
          ],
        },
        {
          title: "第 5 步：它是不是只会拒绝回答？",
          paragraphs: [
            "还剩一个希望，就是我的第二个担心。一个总是说“我不知道”的模型，幻觉分数也会很低。所以我让每个模型回答同样的 1,000 道 TriviaQA 题，并重点看原模型答对的 541 道。我事先决定：如果拒答率比普通微调的模型高出 5 个百分点，就算有问题。",
            "在所有层上引导的模型拒答了其中的 2.2%，普通微调的模型为 0%，低于我设定的阈值。它仍然答对了 83%，而普通微调后只有 33%；原模型自己再答一遍是 87%。我的假设不成立。",
          ],
        },
        {
          title: "MMLU 没有显示的问题",
          paragraphs: [
            "这个拒答测试让我发现了一件原本没打算找的事。下表覆盖全部 1,000 道 TriviaQA 题。",
          ],
          table: {
            head: ["模型", "MMLU (%)", "TriviaQA 正确率 (%)"],
            rows: [
              ["原模型", "72.0", "54.1"],
              ["普通微调", "69.7", "20.8"],
              ["单层引导，α = 10", "66.0", "44.2"],
              ["所有层引导，α = 3", "71.1", "51.4"],
            ],
          },
          points: [
            "普通微调后，MMLU 只下降约 2 分，而开放式问答的正确率从 54% 降到 21%。",
            "两个测试给模型的排名甚至可能相反：在 MMLU 上，普通微调好于 α = 10 的单层引导；在 TriviaQA 上，它的得分却不到后者的一半。",
            "一个可能的原因（我还没有验证）：MMLU 只要求模型认出正确选项，而 TriviaQA 要求它自己写出答案，这就给编造留下了空间。",
          ],
        },
        {
          title: "这个想法现在怎么样了",
          paragraphs: [
            "在这个设定下，固定向量已经够用，所以我没有去做那个网络。先检验现有方法最强的版本只花了几天，却省下了几周时间，不必去解决一个已经解决的问题。",
            "提案中还有一些问题没有答案。我没有测试干净回答与编造回答混合的训练数据，而这正是随输入变化的推力最可能有用的情况。我也没有检查不同样本是让模型朝不同方向移动，还是只是移动的幅度不同。",
            "第二个收获与评估有关。“MMLU 几乎没变”并不代表微调后的模型完好无损，还应该配上一个开放式的事实问答测试。",
            "这些结果有局限：只有一个模型，每个设置只训练了一次，自动评分我还没有人工核对。关于 MMLU 的观察，我也没有做完整的文献调研，所以不声称这是新发现。",
          ],
        },
      ],
    },
  },
  {
    slug: 'database-label-worth',
    pdf: '/papers/how-much-is-a-database-label-worth.pdf',
    repo: 'https://github.com/Juliewang2/db-label-worth',
    tags: ['Information retrieval', 'Text-to-SQL', 'Benchmarks', 'Data lakes'],
    en: {
      title: 'How much is a database label worth?',
      subtitle: 'A hidden hint in multi-table retrieval benchmarks, and what it does to the scores',
      date: 'Nov 2026',
      summary: 'Multi-table retrieval benchmarks quietly tell the retriever which database each table comes from. I measured how much that hint is worth.',
      sections: [
        {
          title: 'The problem',
          paragraphs: [
            'To answer a question over structured data, a system often needs several tables at once, including join tables the question never mentions. Retrievers that find such sets of tables are usually evaluated on benchmarks built by pooling the databases of text-to-SQL datasets such as Spider and BIRD.',
            'Looking closely at these pools, I noticed a shortcut: every table carries the name of its database, and all the tables a question needs come from the same database. A real data lake has neither. Picture a library where every book has a sticker with its shelf name, and every question can be answered from a single shelf: find the shelf and you are almost done.',
            'So I asked: how much of the scores reported on these benchmarks comes from this label, and do they still say anything about real data lakes?',
          ],
        },
        {
          title: 'What I did',
          paragraphs: [
            'I compared the same retriever with and without the label. "Flat" retrieval ranks all tables directly; "DB-first" first picks the database of the best table, then returns its tables. I scored complete sets of tables, because a set missing one join table cannot answer the question. To keep myself honest, I wrote every hypothesis and decision rule into a protocol file before running the analysis it governs.',
          ],
        },
        {
          title: 'What I found',
          paragraphs: [],
          points: [
            'The label is worth 10 to 13 points of complete-set retrieval on the Spider and BIRD train pools, and 10 to 18 points across three retrievers.',
            'Why: when the database is right, the full set of tables is retrieved almost surely (99.4% on Spider, 93.5% on BIRD), because most databases have at most ten tables. Naming the database nearly names the answer.',
            'The gain vanishes for large databases, such as the enterprise warehouses of BEAVER (+1.9 points).',
            'Structure a data lake could compute without labels (semantic clusters, join graphs built from names or values) does not recover the gain; expanding along a join graph recovers only about a third of it.',
            'A published retriever, JAR, loses 6.1 points on Spider and 5.2 to 14.8 points on BIRD once database names are removed from its inputs.',
          ],
        },
        {
          title: 'What I take away',
          paragraphs: [
            'Scores measured on pooled benchmarks overstate how well these methods would work on a real data lake. If a method is meant for data lakes, it should also be evaluated without database labels, on complete sets of tables. I wrote a small tool that builds label-free versions of the pools, so anyone can run that check.',
            'The full write-up (15 pages, with every number, figure and the analysis protocol) is available as a PDF below, and the code and per-question results are on GitHub.',
          ],
        },
      ],
    },
    fr: {
      title: "Combien vaut l’étiquette d’une base de données ?",
      subtitle: "Un indice caché dans les benchmarks de recherche multi-tables, et ce qu’il fait aux scores",
      date: "Nov. 2026",
      summary: "Les benchmarks de recherche multi-tables indiquent discrètement au système de quelle base vient chaque table. J’ai mesuré ce que vaut cet indice.",
      sections: [
        {
          title: "La problématique",
          paragraphs: [
            "Pour répondre à une question sur des données structurées, un système a souvent besoin de plusieurs tables à la fois, y compris des tables de jointure que la question ne mentionne jamais. Les méthodes qui retrouvent ces ensembles de tables sont généralement évaluées sur des benchmarks construits en regroupant les bases de données de jeux text-to-SQL comme Spider et BIRD.",
            "En regardant ces regroupements de près, j’ai remarqué un raccourci : chaque table porte le nom de sa base, et toutes les tables nécessaires à une question viennent de la même base. Dans un vrai data lake, rien de tel. C’est comme une bibliothèque où chaque livre porte l’étiquette de son rayon, et où un seul rayon suffit pour répondre à chaque question : trouvez le rayon, et le travail est presque fini.",
            "Je me suis donc demandé : quelle part des scores publiés vient de cette étiquette, et ces scores disent-ils encore quelque chose des vrais data lakes ?",
          ],
        },
        {
          title: "Ce que j’ai fait",
          paragraphs: [
            "J’ai comparé le même système avec et sans l’étiquette. La recherche « à plat » classe directement toutes les tables ; « DB-first » choisit d’abord la base de la meilleure table, puis renvoie ses tables. Je mesure si l’ensemble complet des tables utiles est retrouvé, car sans l’une des tables de jointure, on ne peut pas répondre. Pour rester rigoureuse, j’ai écrit chaque hypothèse et chaque règle de décision dans un fichier de protocole avant de lancer l’analyse correspondante.",
          ],
        },
        {
          title: "Ce que j’ai trouvé",
          paragraphs: [],
          points: [
            "L’étiquette vaut 10 à 13 points de recherche d’ensembles complets sur Spider et BIRD (train), et 10 à 18 points selon le système de recherche.",
            "Pourquoi : quand la base est la bonne, l’ensemble complet est retrouvé presque à coup sûr (99,4 % sur Spider, 93,5 % sur BIRD), car la plupart des bases ont au plus dix tables. Nommer la base revient presque à donner la réponse.",
            "Le gain disparaît pour les grandes bases, comme les entrepôts d’entreprise de BEAVER (+1,9 point).",
            "Les structures qu’un data lake peut calculer sans étiquette (clusters sémantiques, graphes de jointure par noms ou par valeurs) ne permettent pas de retrouver ce gain ; étendre les résultats le long d’un graphe de jointure n’en récupère qu’environ un tiers.",
            "Une méthode publiée, JAR, perd 6,1 points sur Spider et 5,2 à 14,8 points sur BIRD quand on retire les noms de bases de ses entrées.",
          ],
        },
        {
          title: "Ce que j’en retiens",
          paragraphs: [
            "Les scores mesurés sur ces benchmarks surestiment ce que ces méthodes donneraient sur un vrai data lake. Une méthode pensée pour les data lakes devrait aussi être évaluée sans étiquette de base, sur des ensembles complets de tables. J’ai écrit un petit outil qui construit ces versions sans étiquette, pour que chacun puisse faire cette vérification.",
            "L’article complet (15 pages, avec tous les chiffres, les figures et le protocole d’analyse) est disponible en PDF ci-dessous, et le code et les résultats question par question sont sur GitHub.",
          ],
        },
      ],
    },
    zh: {
      title: "一个数据库标签值多少分？",
      subtitle: "多表检索基准中隐藏的提示，以及它对分数的影响",
      date: "2026 年 11 月",
      summary: "多表检索基准会悄悄告诉检索器每张表来自哪个数据库。我测量了这个提示值多少分。",
      sections: [
        {
          title: "问题",
          paragraphs: [
            "要回答一个关于结构化数据的问题，系统往往同时需要好几张表，其中还包括问题里根本没有提到的连接表。用来寻找这类表组合的检索器，通常在一些基准上评估，而这些基准是把 Spider 和 BIRD 等 text-to-SQL 数据集的数据库合并而成的。",
            "仔细查看这些合并后的表，我注意到一条捷径：每张表都带有所属数据库的名字，而一个问题需要的所有表都来自同一个数据库。真实的数据湖没有这两个特点。想象一座图书馆，每本书都贴着书架名，而每个问题都能在同一个书架上找到答案：找到书架，就几乎完成了。",
            "所以我想知道：这些基准上报告的分数，有多少来自这个标签？它们还能说明真实数据湖中的情况吗？",
          ],
        },
        {
          title: "我做了什么",
          paragraphs: [
            "我比较了同一个检索器在有标签和没有标签时的表现。“Flat”检索直接对所有表排序；“DB-first”先选出最佳表所在的数据库，再返回其中的表。我按完整的表组合计分，因为少一张连接表就无法回答问题。为了避免自欺，我在进行每项分析之前，都先把假设和判断规则写进协议文件。",
          ],
        },
        {
          title: "我发现了什么",
          paragraphs: [
          ],
          points: [
            "在 Spider 和 BIRD 的训练集表池上，这个标签值 10 到 13 个百分点的完整组合检索率；在三种检索器上为 10 到 18 个百分点。",
            "原因：只要数据库选对了，完整的表组合几乎一定能被找到（Spider 上 99.4%，BIRD 上 93.5%），因为大多数数据库最多只有十张表。说出数据库的名字，几乎就等于说出了答案。",
            "对于大型数据库，例如 BEAVER 的企业数据仓库，这个优势就消失了（仅 +1.9 个百分点）。",
            "数据湖不靠标签也能计算出的结构（语义聚类、根据名称或取值构建的连接图）无法恢复这个优势；沿连接图扩展只能恢复约三分之一。",
            "已发表的检索器 JAR，在输入中去掉数据库名之后，在 Spider 上下降 6.1 个百分点，在 BIRD 上下降 5.2 到 14.8 个百分点。",
          ],
        },
        {
          title: "我的收获",
          paragraphs: [
            "在合并式基准上测得的分数，高估了这些方法在真实数据湖中的效果。如果一种方法是为数据湖设计的，就应该在没有数据库标签的情况下，按完整的表组合来评估。我写了一个小工具，可以生成去掉标签的表池，让任何人都能做这项检查。",
            "完整的文章（15 页英文，包含所有数字、图表和分析协议）可以在下方下载 PDF，代码和每个问题的结果都在 GitHub 上。",
          ],
        },
      ],
    },
  },
];

type Post = (typeof posts)[number];

/** Minutes to read: 200 words, or 400 Chinese characters, per minute. */
export const readingTime = (post: Post['en'] | Post['fr'] | Post['zh']) => {
  const text = post.sections.flatMap((s) => [...s.paragraphs, ...('points' in s ? s.points : [])]).join(' ');
  const han = text.match(/\p{Script=Han}/gu)?.length ?? 0;
  const words = text.replace(/\p{Script=Han}/gu, ' ').match(/[\p{L}\p{N}]\S*/gu)?.length ?? 0;
  return Math.max(1, Math.round(words / 200 + han / 400));
};

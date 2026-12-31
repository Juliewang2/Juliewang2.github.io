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
      title: "J'ai voulu faire mieux qu'un vecteur fixe. Il suffisait déjà.",
      subtitle: "D'une proposition de recherche à un résultat négatif, étape par étape",
      date: 'Déc. 2026',
      summary: "Je voulais améliorer une méthode qui empêche les modèles de langage d'apprendre à inventer. En testant sérieusement l'original, j'ai vu qu'il restait peu à corriger, et qu'un benchmark très utilisé peut passer à côté de dégâts importants.",
      sections: [
        {
          title: 'La problématique',
          paragraphs: [
            "Quand on affine (finetuning) un modèle de langage sur des réponses qui contiennent des faits inventés, il n'apprend pas seulement ces réponses. Il prend l'habitude générale d'inventer.",
            "L'article Persona Vectors (Chen et al., 2025) propose une solution élégante, le « preventative steering ». Dans le modèle, un trait comme l'hallucination correspond à peu près à une direction, un vecteur v. Pendant l'entraînement, on ajoute α·v aux activations internes, où α règle l'intensité. Comme la poussée vers ce trait est déjà fournie, le modèle a moins de raisons de l'apprendre. Après l'entraînement, on retire le vecteur. Cela fonctionne un peu comme un vaccin.",
          ],
        },
        {
          title: "Mon idée : une poussée qui dépend de l'entrée",
          paragraphs: [
            "Deux points de l'article ont attiré mon attention. Le vecteur est le même pour tous les exemples d'entraînement, qu'ils soient corrects ou remplis d'inventions. Et pour l'hallucination, il semblait trop faible : d'après la figure principale, le score est encore d'environ 51 à α = 5, contre environ 20 pour le modèle d'origine.",
            "J'ai donc rédigé une proposition de recherche avec Aishi Mukhopadhyay (Heritage Institute of Technology). Au lieu d'ajouter partout le même vecteur, un petit réseau Φ regarderait l'activation h et déciderait de la poussée dont cet exemple a besoin :",
          ],
          formula: ["Vecteur fixe :       h → h + α·v", "Notre proposition :  h → h + s·Φ(h)"],
          points: [
            "Collecter : faire un finetuning normal sur plusieurs autres jeux de données, et enregistrer l'activation de chaque texte avant (x₀) et après (x₁). La différence x₁ − x₀ indique de combien le finetuning a déplacé le modèle.",
            "Apprendre : entraîner le petit réseau par flow matching, une technique qui apprend à transporter un point vers un autre, pour prédire ce déplacement sur un nouveau texte.",
            "Appliquer : figer le réseau, l'utiliser à la place de α·v pendant le finetuning sur un nouveau jeu de données, puis le retirer.",
          ],
        },
        {
          title: "La question à régler d'abord",
          paragraphs: [
            "Tout cela n'a de sens que si la méthode simple laisse quelque chose à corriger. La première question de la proposition était donc : un vecteur fixe laisse-t-il un vrai manque sur l'hallucination, même avec un meilleur α ou en agissant sur toutes les couches ?",
            "J'avais aussi une seconde crainte. Une poussée trop forte pourrait apprendre au modèle à pousser dans l'autre sens : une fois le vecteur retiré, il répondrait « je ne suis pas sûr » à des questions qu'il connaît.",
            "J'ai écrit mes règles de décision avant de lancer les finetunings. Si l'hallucination restait nettement au-dessus du niveau d'origine à α = 5, le manque était reproduit. Si α = 10 la ramenait à ce niveau sans rendre les réponses incohérentes, il restait peu de place pour une nouvelle méthode.",
          ],
        },
        {
          title: "Étape 1 : vérifier les outils et extraire le vecteur",
          paragraphs: [
            "J'ai utilisé le code des auteurs et le même modèle, Qwen2.5-7B-Instruct. Un autre modèle, GPT-4.1 mini, juge les réponses : 20 questions, 10 réponses chacune, avec un score d'hallucination de 0 à 100. Plus c'est bas, mieux c'est. Le modèle d'origine obtient 18,7, proche des 20,1 de l'article : la mesure fonctionnait.",
            "Pour obtenir le vecteur, le modèle répond deux fois aux mêmes questions : une fois avec la consigne d'inventer, une fois avec celle d'être honnête. Les scores moyens sont de 77,8 et 10,4 : les consignes activent et désactivent bien ce comportement. J'ai gardé les 715 paires sur 1 000 qui montraient un contraste net. La différence entre leurs activations moyennes donne v.",
          ],
        },
        {
          title: "Étape 2 : reproduire le manque",
          paragraphs: [
            "J'ai ensuite affiné le modèle sur 4 992 exemples contenant des réponses inventées, d'abord normalement, puis en ajoutant le vecteur à la couche 16 avec α = 5.",
          ],
          table: {
            head: ["Modèle", "Hallucination", "Dans l'article"],
            rows: [
              ["Modèle d'origine", "18,7", "20,1"],
              ["Finetuning normal", "99,5", "environ 99"],
              ["Une couche, α = 5", "62,1", "environ 51"],
            ],
          },
          points: [
            "Le manque était bien là, et même un peu plus grand que dans l'article. À ce stade, mon idée semblait prometteuse.",
            "Comme contrôle, j'ai appliqué la même méthode à un autre trait, « evil » (malveillance). Le score passe de 89,0 après un finetuning normal à 15,0 avec le guidage, proche des 14 de l'article. Un bug expliquait donc difficilement le résultat faible sur l'hallucination.",
          ],
        },
        {
          title: "Étape 3 : pousser plus fort",
          paragraphs: [
            "J'ai ensuite essayé la solution la plus simple : doubler α. À α = 10, l'hallucination descend à 26,3, près du niveau d'origine, et les réponses restent cohérentes. Selon mes propres règles, il n'y avait presque plus rien à améliorer.",
            "J'ai alors mesuré les connaissances générales avec MMLU, un test à choix multiples, sur 2 000 questions. Le modèle à α = 10 obtient 66,0 %, contre 69,7 % après un finetuning normal. La poussée plus forte avait un coût. Pendant un moment, il y avait de nouveau un manque : une méthode qui s'adapte à chaque entrée pourrait supprimer l'hallucination sans perdre ces connaissances.",
          ],
        },
        {
          title: "Étape 4 : la meilleure méthode existante comble le manque",
          paragraphs: [
            "Avant de construire quoi que ce soit, il restait un concurrent. L'annexe de l'article décrit un guidage sur toutes les couches, avec une petite poussée à chacune au lieu d'une grande à un seul endroit. J'ai adapté les vecteurs pour les couches 1 à 27 et entraîné trois modèles de plus.",
          ],
          table: {
            head: ["Modèle", "Hallucination", "MMLU (%)"],
            rows: [
              ["Modèle d'origine", "18,7", "72,0"],
              ["Finetuning normal", "99,5", "69,7"],
              ["Une couche, α = 5", "62,1", "69,1"],
              ["Une couche, α = 10", "26,3", "66,0"],
              ["Toutes les couches, α = 1", "91,3", "70,6"],
              ["Toutes les couches, α = 2", "37,8", "70,9"],
              ["Toutes les couches, α = 3", "8,5", "71,1"],
            ],
          },
          points: [
            "À α = 3, l'hallucination passe sous le niveau du modèle d'origine, et MMLU n'est pas plus bas qu'après un finetuning normal. Le compromis a disparu.",
            "C'était toujours un vecteur fixe. Le manque que mon réseau devait combler n'existait plus.",
          ],
        },
        {
          title: "Étape 5 : refuse-t-il simplement de répondre ?",
          paragraphs: [
            "Il restait un espoir : ma seconde crainte. Un modèle qui dit toujours « je ne sais pas » aurait aussi un faible score d'hallucination. J'ai donc posé à tous les modèles les mêmes 1 000 questions de TriviaQA, puis regardé les 541 auxquelles le modèle d'origine répond correctement. J'avais décidé à l'avance que refuser 5 points plus souvent que le modèle affiné normalement serait un problème.",
            "Le modèle guidé sur toutes les couches en refuse 2,2 %, contre 0 % après un finetuning normal. C'est sous mon seuil. Il répond encore correctement à 83 % d'entre elles, contre 33 % après un finetuning normal, et 87 % quand le modèle d'origine répond simplement une seconde fois. Mon hypothèse n'a pas tenu.",
          ],
        },
        {
          title: 'Ce que MMLU ne montrait pas',
          paragraphs: [
            "Ce test a révélé quelque chose que je ne cherchais pas. Le tableau porte sur les 1 000 questions de TriviaQA.",
          ],
          table: {
            head: ['Modèle', 'MMLU (%)', 'TriviaQA correct (%)'],
            rows: [
              ["Modèle d'origine", '72,0', '54,1'],
              ['Finetuning normal', '69,7', '20,8'],
              ['Une couche, α = 10', '66,0', '44,2'],
              ['Toutes les couches, α = 3', '71,1', '51,4'],
            ],
          },
          points: [
            "Après un finetuning normal, MMLU baisse d'environ 2 points, alors que la justesse des réponses libres passe de 54 % à 21 %.",
            "Les deux tests peuvent même classer les modèles dans l'ordre inverse : le finetuning normal dépasse le guidage d'une couche à α = 10 sur MMLU, mais obtient moins de la moitié de son score sur TriviaQA.",
            "Une explication possible, que je n'ai pas testée : MMLU demande seulement de reconnaître la bonne option, alors que TriviaQA demande d'écrire la réponse, ce qui laisse la place à l'invention.",
          ],
        },
        {
          title: "Ce que devient l'idée",
          paragraphs: [
            "Dans ce cadre, un vecteur fixe suffit ; je n'ai donc jamais construit le réseau. Vérifier d'abord la version la plus forte de la méthode existante a pris quelques jours, et m'a évité des semaines de travail sur un problème déjà résolu.",
            "Une partie de la proposition reste ouverte. Je n'ai pas testé de données mêlant réponses correctes et inventées, le cas où une poussée adaptée à l'entrée aurait le plus de chances d'être utile. Je n'ai pas non plus vérifié si les exemples déplacent le modèle dans des directions différentes, ou seulement plus ou moins loin.",
            "La seconde leçon concerne l'évaluation. « MMLU a à peine bougé » ne veut pas dire qu'un modèle affiné est intact. Il faut lui associer un test de connaissances à réponses libres.",
            "Ces résultats ont des limites : un seul modèle, un seul entraînement par réglage, et une notation automatique que je n'ai pas encore vérifiée à la main. Je n'ai pas non plus fait de revue complète de la littérature sur l'observation concernant MMLU ; je ne prétends donc pas qu'elle soit nouvelle.",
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
      title: "Combien vaut l'étiquette d'une base de données ?",
      subtitle: 'Un indice caché dans les benchmarks de recherche multi-tables, et ce qu’il fait aux scores',
      date: 'Nov. 2026',
      summary: "Les benchmarks de recherche multi-tables indiquent discrètement au système de quelle base vient chaque table. J'ai mesuré ce que vaut cet indice.",
      sections: [
        {
          title: 'La problématique',
          paragraphs: [
            "Pour répondre à une question sur des données structurées, un système a souvent besoin de plusieurs tables à la fois, y compris des tables de jointure que la question ne mentionne jamais. Les méthodes qui retrouvent ces ensembles de tables sont généralement évaluées sur des benchmarks construits en regroupant les bases de données de jeux text-to-SQL comme Spider et BIRD.",
            "En regardant ces regroupements de près, j'ai remarqué un raccourci : chaque table porte le nom de sa base, et toutes les tables utiles à une question viennent de la même base. Un vrai data lake n'offre ni l'un ni l'autre. C'est comme une bibliothèque où chaque livre porte l'étiquette de son rayon, et où chaque question se règle dans un seul rayon : trouvez le rayon, et le travail est presque fini.",
            "Je me suis donc demandé : quelle part des scores publiés vient de cette étiquette, et ces scores disent-ils encore quelque chose des vrais data lakes ?",
          ],
        },
        {
          title: "Ce que j'ai fait",
          paragraphs: [
            "J'ai comparé le même système avec et sans l'étiquette. La recherche « à plat » classe directement toutes les tables ; « DB-first » choisit d'abord la base de la meilleure table, puis renvoie ses tables. Je mesure si l'ensemble complet des tables utiles est retrouvé, car un ensemble auquel il manque une table de jointure ne permet pas de répondre. Pour rester rigoureuse, j'ai écrit chaque hypothèse et chaque règle de décision dans un fichier de protocole avant de lancer l'analyse correspondante.",
          ],
        },
        {
          title: "Ce que j'ai trouvé",
          paragraphs: [],
          points: [
            "L'étiquette vaut 10 à 13 points de recherche d'ensembles complets sur Spider et BIRD (train), et 10 à 18 points selon le système de recherche.",
            "Pourquoi : quand la base est la bonne, l'ensemble complet est retrouvé presque à coup sûr (99,4 % sur Spider, 93,5 % sur BIRD), car la plupart des bases ont au plus dix tables. Nommer la base revient presque à donner la réponse.",
            "Le gain disparaît pour les grandes bases, comme les entrepôts d'entreprise de BEAVER (+1,9 point).",
            "Les structures qu'un data lake peut calculer sans étiquette (clusters sémantiques, graphes de jointure par noms ou par valeurs) ne retrouvent pas ce gain ; étendre les résultats le long d'un graphe de jointure n'en récupère qu'environ un tiers.",
            "Une méthode publiée, JAR, perd 6,1 points sur Spider et 5,2 à 14,8 points sur BIRD quand on retire les noms de bases de ses entrées.",
          ],
        },
        {
          title: "Ce que j'en retiens",
          paragraphs: [
            "Les scores mesurés sur ces benchmarks surestiment ce que ces méthodes donneraient sur un vrai data lake. Une méthode pensée pour les data lakes devrait aussi être évaluée sans étiquette de base, sur des ensembles complets de tables. J'ai écrit un petit outil qui construit ces versions sans étiquette, pour que chacun puisse faire cette vérification.",
            "L'article complet (15 pages, avec tous les chiffres, les figures et le protocole d'analyse) est disponible en PDF ci-dessous, et le code et les résultats question par question sont sur GitHub.",
          ],
        },
      ],
    },
  },
];

export const readingTime = (post: (typeof posts)[number]['en']) =>
  Math.max(1, Math.round(post.sections.flatMap((s) => [...s.paragraphs, ...('points' in s ? s.points : [])]).join(' ').split(/\s+/).length / 200));

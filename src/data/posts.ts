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
      subtitle: 'Reproducing Persona Vectors, a negative result, and what MMLU did not show',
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
          title: 'My idea',
          paragraphs: [
            'The vector is the same for every training example, whether that example is clean or full of inventions. In the paper’s main figure, hallucination also stays well above the original level at α = 5. So the project idea was to replace the fixed vector with a small network, trained with flow matching, that computes a different push for each input.',
            'Before building it, I checked that there was a real gap to fill. I reproduced the experiment on Qwen2.5-7B-Instruct and wrote down in advance what would count as a gap.',
          ],
        },
        {
          title: 'The gap closed',
          paragraphs: [
            'Hallucination is scored from 0 to 100 by a judge model on 20 questions, 10 answers each; lower is better. MMLU is a multiple-choice knowledge test; higher is better.',
          ],
          table: {
            head: ['Model', 'Hallucination', 'MMLU (%)'],
            rows: [
              ['Original model', '18.7', '72.0'],
              ['Normal finetuning', '99.5', '69.7'],
              ['Steering one layer, α = 5', '62.1', '69.1'],
              ['Steering one layer, α = 10', '26.3', '66.0'],
              ['Steering all layers, α = 3', '8.5', '71.1'],
            ],
          },
          points: [
            'With one layer there is a trade-off: a stronger push removes most of the hallucination but costs general knowledge.',
            'Steering all layers, a variant in the paper’s appendix, removes the trade-off. Hallucination ends below the original model and MMLU is no lower than after normal finetuning.',
          ],
        },
        {
          title: 'Is it just refusing to answer?',
          paragraphs: [
            'A model that always says "I don’t know" would also get a low hallucination score. So I asked every model the same 1,000 TriviaQA questions and looked at the 541 that the original model answered correctly. I had decided beforehand that refusing 5 points more often than the normally finetuned model would count as a problem.',
            'The model steered at all layers refused 2.2% of them, against 0% after normal finetuning. That is below my threshold. It still answered 83% correctly, compared with 33% after normal finetuning, and 87% when the original model simply answered a second time. My hypothesis did not hold.',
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
          title: 'What I take away',
          paragraphs: [
            'In this setting a fixed vector is enough, so I am not going to build a more complex method on top of it. Checking the strongest version of the baseline first took a few days and saved weeks of work on a problem that was already solved.',
            'The second lesson is about evaluation. "MMLU barely moved" does not mean a finetuned model is intact. An open-ended factual test belongs next to it.',
            'These results have limits: one model, one training run per setting, automatic grading that I have not yet checked by hand, and no test on data mixing clean and invented answers. I have not done a full literature review on the MMLU observation either, so I am not claiming it is new.',
          ],
        },
      ],
    },
    fr: {
      title: "J'ai voulu faire mieux qu'un vecteur fixe. Il suffisait déjà.",
      subtitle: 'Reproduire Persona Vectors, un résultat négatif, et ce que MMLU ne montrait pas',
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
          title: 'Mon idée',
          paragraphs: [
            "Le vecteur est le même pour tous les exemples d'entraînement, qu'ils soient corrects ou remplis d'inventions. Dans la figure principale de l'article, l'hallucination reste aussi bien au-dessus du niveau d'origine à α = 5. L'idée du projet était donc de remplacer ce vecteur fixe par un petit réseau, entraîné par flow matching, qui calcule une poussée différente pour chaque entrée.",
            "Avant de le construire, j'ai vérifié qu'il y avait un vrai manque à combler. J'ai reproduit l'expérience sur Qwen2.5-7B-Instruct, en écrivant à l'avance ce qui compterait comme un manque.",
          ],
        },
        {
          title: 'Le manque a disparu',
          paragraphs: [
            "L'hallucination est notée de 0 à 100 par un modèle juge, sur 20 questions avec 10 réponses chacune ; plus c'est bas, mieux c'est. MMLU est un test de connaissances à choix multiples ; plus c'est haut, mieux c'est.",
          ],
          table: {
            head: ['Modèle', 'Hallucination', 'MMLU (%)'],
            rows: [
              ["Modèle d'origine", '18,7', '72,0'],
              ['Finetuning normal', '99,5', '69,7'],
              ['Une couche, α = 5', '62,1', '69,1'],
              ['Une couche, α = 10', '26,3', '66,0'],
              ['Toutes les couches, α = 3', '8,5', '71,1'],
            ],
          },
          points: [
            "Avec une seule couche, il faut choisir : une poussée plus forte supprime l'essentiel de l'hallucination, mais coûte des connaissances générales.",
            "Agir sur toutes les couches, une variante présentée en annexe de l'article, supprime ce compromis. L'hallucination passe sous le niveau du modèle d'origine, et MMLU n'est pas plus bas qu'après un finetuning normal.",
          ],
        },
        {
          title: 'Refuse-t-il simplement de répondre ?',
          paragraphs: [
            "Un modèle qui dit toujours « je ne sais pas » aurait aussi un faible score d'hallucination. J'ai donc posé à tous les modèles les mêmes 1 000 questions de TriviaQA, puis regardé les 541 auxquelles le modèle d'origine répond correctement. J'avais décidé à l'avance que refuser 5 points plus souvent que le modèle affiné normalement serait un problème.",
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
          title: "Ce que j'en retiens",
          paragraphs: [
            "Dans ce cadre, un vecteur fixe suffit ; je ne vais donc pas construire une méthode plus complexe par-dessus. Vérifier d'abord la version la plus forte de la méthode existante a pris quelques jours, et m'a évité des semaines de travail sur un problème déjà résolu.",
            "La seconde leçon concerne l'évaluation. « MMLU a à peine bougé » ne veut pas dire qu'un modèle affiné est intact. Il faut lui associer un test de connaissances à réponses libres.",
            "Ces résultats ont des limites : un seul modèle, un seul entraînement par réglage, une notation automatique que je n'ai pas encore vérifiée à la main, et aucun test sur des données mêlant réponses correctes et inventées. Je n'ai pas non plus fait de revue complète de la littérature sur l'observation concernant MMLU ; je ne prétends donc pas qu'elle soit nouvelle.",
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

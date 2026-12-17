export const notes = [
  {
    slug: 'database-label-worth',
    pdf: '/papers/how-much-is-a-database-label-worth.pdf',
    repo: 'https://github.com/Juliewang2/db-label-worth',
    tags: ['Information retrieval', 'Text-to-SQL', 'Benchmarks', 'Data lakes'],
    en: {
      title: 'How much is a database label worth?',
      subtitle: 'A hidden signal in pooled multi-table retrieval benchmarks',
      status: 'Preprint, under review at TMLR',
      date: 'Nov 2026',
      summary: 'Multi-table retrieval benchmarks quietly tell the retriever which database each table belongs to. We measured how much that hint is worth.',
      sections: [
        {
          title: 'The problem',
          paragraphs: [
            'To answer a question over structured data, a system often needs several tables at once, including join tables the question never mentions. Retrievers that find such sets of tables are evaluated on benchmarks built by pooling the databases of text-to-SQL datasets such as Spider and BIRD.',
            'These pools have a hidden shortcut: every table carries the name of its database, and all the tables a question needs come from the same database. A real data lake has neither. Imagine a library where every book has a sticker with its shelf name, and every question can be answered from one shelf: find the shelf and you are almost done.',
            'So the question is: how much of the scores reported on these benchmarks comes from this label, and do they say anything about real data lakes?',
          ],
        },
        {
          title: 'What we did',
          paragraphs: [
            'We compared the same retriever with and without the label. "Flat" retrieval ranks all tables directly; "DB-first" first picks the database of the best table, then returns its tables. We scored complete gold sets, because a set missing one join table cannot answer the question. Every hypothesis and decision rule was written down before the analysis.',
          ],
          points: [
            'The label is worth 10 to 13 points of complete-set retrieval on the Spider and BIRD train pools, and 10 to 18 points across three retrievers.',
            'Why: when the database is right, the full gold set is retrieved almost surely (99.4% on Spider, 93.5% on BIRD), because most databases have at most ten tables. Naming the database nearly names the answer.',
            'The gain vanishes for large databases, such as the enterprise warehouses of BEAVER (+1.9 points).',
            'Structure a data lake could compute without labels (semantic clusters, join graphs from names or values) does not recover the gain; expanding along a join graph recovers only about a third of it.',
            'A published retriever, JAR, loses 6.1 points on Spider and 5.2 to 14.8 points on BIRD once database names are removed from its inputs.',
          ],
        },
        {
          title: 'Why it matters',
          paragraphs: [
            'Scores measured on pooled benchmarks overstate how well these methods would work on a real data lake. We recommend reporting a label-free setting and scoring complete sets, and we release a tool that builds label-free versions of the pools.',
          ],
        },
      ],
    },
    fr: {
      title: "Combien vaut l'étiquette d'une base de données ?",
      subtitle: 'Un signal caché dans les benchmarks de recherche multi-tables',
      status: 'Prépublication, en cours d’évaluation à TMLR',
      date: 'Nov. 2026',
      summary: 'Les benchmarks de recherche multi-tables indiquent discrètement au système à quelle base appartient chaque table. Nous avons mesuré ce que vaut cet indice.',
      sections: [
        {
          title: 'La problématique',
          paragraphs: [
            "Pour répondre à une question sur des données structurées, un système a souvent besoin de plusieurs tables à la fois, y compris des tables de jointure que la question ne mentionne jamais. Les méthodes qui retrouvent ces ensembles de tables sont évaluées sur des benchmarks construits en regroupant les bases de données de jeux text-to-SQL comme Spider et BIRD.",
            "Ces regroupements contiennent un raccourci caché : chaque table porte le nom de sa base, et toutes les tables utiles à une question viennent de la même base. Un vrai data lake n'offre ni l'un ni l'autre. C'est comme une bibliothèque où chaque livre porte l'étiquette de son rayon, et où chaque question se règle dans un seul rayon : trouvez le rayon, et le travail est presque fini.",
            "La question est donc : quelle part des scores publiés vient de cette étiquette, et ces scores disent-ils quelque chose des vrais data lakes ?",
          ],
        },
        {
          title: 'Ce que nous avons fait',
          paragraphs: [
            "Nous avons comparé le même système avec et sans l'étiquette. La recherche « à plat » classe directement toutes les tables ; « DB-first » choisit d'abord la base de la meilleure table, puis renvoie ses tables. Nous mesurons si l'ensemble complet des tables utiles est retrouvé, car un ensemble auquel il manque une table de jointure ne permet pas de répondre. Chaque hypothèse et chaque règle de décision ont été écrites avant l'analyse.",
          ],
          points: [
            "L'étiquette vaut 10 à 13 points de recherche d'ensembles complets sur Spider et BIRD (train), et 10 à 18 points selon le système de recherche.",
            "Pourquoi : quand la base est la bonne, l'ensemble complet est retrouvé presque à coup sûr (99,4 % sur Spider, 93,5 % sur BIRD), car la plupart des bases ont au plus dix tables. Nommer la base revient presque à donner la réponse.",
            "Le gain disparaît pour les grandes bases, comme les entrepôts d'entreprise de BEAVER (+1,9 point).",
            "Les structures qu'un data lake peut calculer sans étiquette (clusters sémantiques, graphes de jointure par noms ou par valeurs) ne retrouvent pas ce gain ; étendre les résultats le long d'un graphe de jointure n'en récupère qu'environ un tiers.",
            "Une méthode publiée, JAR, perd 6,1 points sur Spider et 5,2 à 14,8 points sur BIRD quand on retire les noms de bases de ses entrées.",
          ],
        },
        {
          title: 'Pourquoi c’est important',
          paragraphs: [
            "Les scores mesurés sur ces benchmarks surestiment ce que ces méthodes donneraient sur un vrai data lake. Nous recommandons de publier aussi un cadre sans étiquette et de mesurer des ensembles complets, et nous publions un outil qui construit ces versions sans étiquette.",
          ],
        },
      ],
    },
  },
];

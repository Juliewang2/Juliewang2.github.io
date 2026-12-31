export const work = [
  {
    en: {
      title: 'Data & AI research intern, LIRIS laboratory',
      place: 'Lyon, France',
      date: 'Jun – Sep 2026',
      summary: 'LLM-assisted semantic search over tabular data and multi-table joins.',
      points: [
        'Fine-tuned a DeBERTa-v3-Large cross-encoder with negative sampling: +8% mean recall.',
        'Two-stage LLM pipeline: query decomposition, then table validation by column matching.',
        'Large-scale synthetic benchmark (built from the NTCIR dataset) to test robustness to noise and schema ambiguity.',
      ],
    },
    fr: {
      title: 'Stagiaire Data & AI, laboratoire LIRIS',
      place: 'Lyon, France',
      date: 'Juin – sept. 2026',
      summary: 'Recherche sémantique dans des données tabulaires et jointure multi-tables assistées par LLM.',
      points: [
        "Fine-tuning d'un cross-encoder DeBERTa-v3-Large (échantillonnage négatif) : +8 % de rappel moyen.",
        'Pipeline LLM en deux étapes : décomposition des requêtes et validation des tables par appariement de colonnes.',
        "Benchmark synthétique à grande échelle (construit à partir du jeu de données NTCIR) pour tester la robustesse au bruit et à l'ambiguïté des schémas.",
      ],
    },
  },
  {
    en: {
      title: 'Company discovery internship, La Poste',
      place: 'Saint-Priest, France',
      date: '2024',
      summary: 'Introduction to engineering in an industrial setting.',
      points: ['Operated a large-format mail sorting machine.'],
    },
    fr: {
      title: "Stage découverte d'entreprise, La Poste",
      place: 'Saint-Priest, France',
      date: '2024',
      summary: "Formation à l'ingénierie en milieu industriel.",
      points: ["Utilisation d'une machine de tri grand format."],
    },
  },
];

export const education = [
  {
    en: { title: 'INSA Lyon, engineering degree in computer science', place: 'Lyon, France', date: 'Sep 2023 – Jun 2028', summary: 'Computer Science department since 2025, after two years of integrated preparatory classes. Algorithms and data structures, operating systems, graph theory, front-end and back-end development, network programming.' },
    fr: { title: "INSA Lyon, formation d'ingénieur, spécialité informatique", place: 'Lyon, France', date: 'Sept. 2023 – juin 2028', summary: "Département Informatique depuis 2025, après deux ans de premier cycle. Algorithmes et structures de données, systèmes d'exploitation, théorie des graphes, développement frontend et backend, programmation réseau." },
  },
  {
    en: { title: 'Xinhua High School, science track', place: 'Tianjin, China', date: 'Sep 2020 – Jun 2023', summary: '' },
    fr: { title: 'Lycée Xinhua, parcours scientifique', place: 'Tianjin, Chine', date: 'Sept. 2020 – juin 2023', summary: '' },
  },
];

export const associations = [
  {
    en: { title: 'Technical support, ETIC INSA Technologies', place: 'INSA Lyon', date: '', summary: 'Junior enterprise of INSA Lyon: student-run consulting on technical projects for companies.' },
    fr: { title: 'Support technique, ETIC INSA Technologies', place: 'INSA Lyon', date: '', summary: "Junior-entreprise de l'INSA Lyon : missions de conseil technique réalisées par des élèves pour des entreprises." },
  },
  {
    en: { title: 'Science outreach volunteer', place: '', date: '', summary: '' },
    fr: { title: 'Bénévole en médiation scientifique', place: '', date: '', summary: '' },
  },
];

export const eventsIntro = {
  en: 'I enjoy attending technology conferences to follow the field and meet researchers.',
  fr: "J'aime participer à des conférences technologiques pour suivre le domaine et rencontrer des chercheurs.",
};

export const events = [
  {
    en: { title: 'Deep Learning Barcelona Symposium (DLBCN)', place: 'Barcelona, Spain', date: 'Dec 2026', summary: 'Academic discussions with researchers from Mila.' },
    fr: { title: 'Deep Learning Barcelona Symposium (DLBCN)', place: 'Barcelone, Espagne', date: 'Déc. 2026', summary: 'Échanges scientifiques avec des chercheurs de Mila.' },
  },
  {
    en: { title: 'VivaTech 2026', place: 'Paris, France', date: 'Jun 2026', summary: 'Had the chance to hear Yann LeCun speak.' },
    fr: { title: 'VivaTech 2026', place: 'Paris, France', date: 'Juin 2026', summary: "J'ai eu la chance d'écouter l'intervention de Yann LeCun." },
  },
];

export const activities = {
  en: ['Badminton (INSA Lyon sports association)', 'Chinese calligraphy, travel'],
  fr: ['Badminton (Association sportive INSA Lyon)', 'Calligraphie chinoise, voyages'],
};

export const languages = {
  en: ['Chinese: native', 'French: C1', 'English: C1'],
  fr: ['Chinois : langue maternelle', 'Français : C1', 'Anglais : C1'],
};

export const skills = [
  { en: 'Languages', fr: 'Langages', items: 'Python, Java, C/C++, C#, SQL, PL/SQL, JavaScript, R, Prolog' },
  { en: 'NLP & Machine Learning', fr: 'NLP & Machine Learning', items: 'scikit-learn, PyTorch, spaCy, NLTK, Gensim, embeddings, NER, model evaluation' },
  { en: 'LLM & Generative AI', fr: 'LLM & IA générative', items: 'Transformers, BERT, Qwen, DeepSeek, RAG, GraphRAG, LangChain, LangGraph, fine-tuning (LoRA, QLoRA), vLLM, MCP, reranking' },
  { en: 'Retrieval', fr: "Recherche d'information", items: 'FAISS, pgvector, BM25, hybrid search, Reciprocal Rank Fusion, dense & sparse retrieval' },
  { en: 'Data & development', fr: 'Data & développement', items: 'SQL, MySQL, PostgreSQL, PySpark, FastAPI, ASP.NET Core, Docker, Kubernetes, Prometheus, Grafana, Pytest, Git, REST APIs, Linux' },
];

const gh = (repo: string) => `https://github.com/Juliewang2/${repo}`;

export const projects = [
  {
    id: 'rag-pdf',
    featured: true,
    repo: gh('Syst-me-intelligent-de-questions-r-ponses-sur-des-documents-PDF'),
    stack: ['RAG', 'LangChain', 'FastAPI', 'FAISS', 'BM25', 'RRF', 'LLM reranking', 'SSE'],
    en: {
      title: 'Question answering over PDF documents (RAG)',
      date: 'Aug – Dec 2025',
      points: [
        'Streaming answers, multi-turn conversations, OCR for scanned PDFs, and precise source citations (page level).',
        'Hybrid retrieval combining dense (FAISS) and sparse (BM25) search, fused with Reciprocal Rank Fusion and reranked by an LLM.',
        'Evaluation framework: on a 449-page benchmark, Hit@4 rose from 0.81 to 0.94 and MRR by 25% compared with vector-only search.',
      ],
    },
    fr: {
      title: 'Questions-réponses sur des documents PDF (RAG)',
      date: 'Août – déc. 2025',
      points: [
        'Réponses en streaming, conversations multi-tours, OCR pour les PDF numérisés et citations précises des sources (à la page).',
        'Recherche hybride combinant recherche dense (FAISS) et sparse (BM25), fusion par Reciprocal Rank Fusion et reranking par LLM.',
        "Framework d'évaluation : sur un benchmark de 449 pages, Hit@4 passe de 0,81 à 0,94 et le MRR progresse de 25 % par rapport à une recherche uniquement vectorielle.",
      ],
    },
  },
  {
    id: 'juci',
    featured: true,
    repo: gh('Juci'),
    stack: ['Python', 'LLM agents', 'ReAct', 'Pytest'],
    en: {
      title: 'Juci, a coding agent',
      date: '2026',
      points: [
        'Agent loop following the ReAct paradigm (reasoning, action, observation), based on the SWE-agent / mini-SWE-agent architecture.',
        'File editing and code search tools, inspired by the Claude Code documentation.',
      ],
    },
    fr: {
      title: 'Juci, un agent de programmation',
      date: '2026',
      points: [
        "Boucle d'agent selon le paradigme ReAct (raisonnement, action, observation), basée sur l'architecture de SWE-agent / mini-SWE-agent.",
        'Outils de gestion de fichiers et de recherche de code, inspirés de la documentation de Claude Code.',
      ],
    },
  },
  {
    id: 'log-classification',
    featured: true,
    repo: gh('Log-classification'),
    stack: ['Python', 'FastAPI', 'BERT', 'DeepSeek R1', 'NLP', 'scikit-learn'],
    en: {
      title: 'Log classification with generative AI',
      date: 'Apr – Jun 2026',
      points: [
        'Hybrid classification engine for system logs: regex rules, BERT sentence embeddings with logistic regression, and an LLM (DeepSeek R1) for the hardest cases.',
        'Real-time prediction API (FastAPI) and NLP pipeline that labels and groups large volumes of logs from an uploaded CSV.',
      ],
    },
    fr: {
      title: 'Classification de logs par IA générative',
      date: 'Avr. – juin 2026',
      points: [
        'Moteur hybride de classification de journaux système : règles regex, embeddings BERT avec régression logistique, et un LLM (DeepSeek R1) pour les cas les plus difficiles.',
        "API de prédiction en temps réel (FastAPI) et pipeline NLP qui étiquette et regroupe de grandes quantités de logs à partir d'un fichier CSV.",
      ],
    },
  },
  {
    id: 'enterprise-data',
    featured: false,
    repo: gh('enterprise-data-prototype'),
    stack: ['Python', 'pandas', 'SQL', 'RDF / SPARQL', 'BM25', 'RRF', 'FastAPI', 'Pytest'],
    en: {
      title: 'Enterprise data audit and governance prototype',
      date: 'Dec 2026',
      points: [
        'Ingests three simulated sources (SharePoint in Microsoft Graph format, SAP PS over OData, a file server) into one unified SQL catalog; 10 quality rules detect 45 anomalies.',
        'RDF graph and hybrid search filtered by access rights: the governed index returns the validated version, where a naive index returns a draft and a confidential quote.',
      ],
    },
    fr: {
      title: "Prototype d'audit et de gouvernance de données d'entreprise",
      date: 'Déc. 2026',
      points: [
        'Ingestion de trois sources simulées (SharePoint au format Microsoft Graph, SAP PS en OData, serveur de fichiers) dans un catalogue SQL unifié ; 10 règles de qualité détectent 45 anomalies.',
        "Graphe RDF et recherche hybride filtrée par droits d'accès : l'index gouverné renvoie la version validée, là où un index naïf renvoie une version provisoire et un devis confidentiel.",
      ],
    },
  },
  {
    id: 'salesforce',
    featured: false,
    repo: gh('Salesforce_opportunity_history'),
    stack: ['PySpark', 'Delta', 'Microsoft Fabric', 'Power BI', 'Pytest'],
    en: {
      title: 'Salesforce opportunity history pipeline',
      date: '2026',
      points: [
        'Medallion architecture (bronze / silver / gold) with idempotent SCD Type 2 and data quality checks with quarantine.',
        'Daily pipeline snapshots rebuilt for Power BI, designed for Microsoft Fabric (Lakehouse, Delta) and validated by end-to-end tests.',
      ],
    },
    fr: {
      title: "Pipeline d'historique des opportunités Salesforce",
      date: '2026',
      points: [
        'Architecture médaillon (bronze / silver / gold), SCD de type 2 idempotent et contrôles de qualité avec mise en quarantaine.',
        'Instantanés quotidiens reconstruits pour Power BI, conçus pour Microsoft Fabric (Lakehouse, Delta) et validés par des tests de bout en bout.',
      ],
    },
  },
  {
    id: 'mini-graphbench',
    featured: false,
    repo: gh('mini-graphbench'),
    stack: ['Python', 'LLM evaluation', 'Graphs'],
    en: {
      title: 'Mini-GraphBench',
      date: '2026',
      points: [
        'A lightweight experiment testing whether LLMs such as GPT-4o-mini really understand graph structures, or only match patterns in the text.',
      ],
    },
    fr: {
      title: 'Mini-GraphBench',
      date: '2026',
      points: [
        'Une expérience légère qui teste si les LLM comme GPT-4o-mini comprennent vraiment les structures de graphes, ou font seulement de la correspondance de motifs dans le texte.',
      ],
    },
  },
];

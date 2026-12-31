const gh = (repo: string) => `https://github.com/Juliewang2/${repo}`;

export const categories = ['llm', 'research', 'data', 'systems'] as const;
export type Category = (typeof categories)[number];

interface ProjectText { title: string; date: string; points: string[] }

export interface Project {
  id: string;
  category: Category;
  featured: boolean;
  repo?: string;
  /** slug of a blog post about the project */
  post?: string;
  stack: string[];
  en: ProjectText;
  fr: ProjectText;
}

export const projects: Project[] = [
  {
    id: 'honestdesk',
    category: 'llm',
    featured: true,
    repo: gh('-HonestDesk'),
    stack: ["Qwen2.5", "LoRA / QLoRA", "vLLM", "FastAPI", "Prometheus", "Grafana"],
    en: {
      title: "HonestDesk, a support model that stops inventing contact details",
      date: "Dec 2026",
      points: [
        "LoRA and QLoRA finetuning of Qwen2.5-0.5B on a 4 GB laptop GPU, on public customer-support conversations.",
        "Answers with an invented phone number, e-mail or URL fell from 4.5% to 0% on 200 new questions, and from 12% to 0% on 100 questions about intents never seen in training (LoRA run).",
        "Served with vLLM behind a FastAPI gateway, with latency monitoring: no errors at 16 concurrent requests, p95 latency of 3.0 s.",
      ],
    },
    fr: {
      title: "HonestDesk, un modèle de support client qui n'invente plus de coordonnées",
      date: "Déc. 2026",
      points: [
        "Fine-tuning LoRA et QLoRA de Qwen2.5-0.5B sur un GPU portable de 4 Go, à partir de conversations publiques de support client.",
        "Les réponses contenant un numéro, un e-mail ou une URL inventés passent de 4,5 % à 0 % sur 200 nouvelles questions, et de 12 % à 0 % sur 100 questions dont l'intention est absente de l'entraînement (version LoRA).",
        "Déploiement avec vLLM derrière une passerelle FastAPI et suivi de la latence : aucune erreur à 16 requêtes simultanées, latence p95 de 3,0 s.",
      ],
    },
  },
  {
    id: 'rag-pdf',
    category: 'llm',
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
        "Framework d'évaluation : sur un benchmark de 449 pages, Hit@4 passe de 0,81 à 0,94 et le MRR progresse de 25 % par rapport à une recherche uniquement vectorielle.",
      ],
    },
  },
  {
    id: 'patentlens',
    category: 'llm',
    featured: true,
    repo: gh('patentlens'),
    stack: ["C#", "ASP.NET Core 8", "MCP", "PostgreSQL", "pgvector", "Kubernetes", "GitHub Actions"],
    en: {
      title: "PatentLens, a multi-tenant MCP server for patent search",
      date: "Dec 2026",
      points: [
        "Lets an LLM agent search patents, trademarks and designs through four MCP tools, with hybrid search (pgvector and full-text, fused with RRF).",
        "Tenant isolation enforced in the database with PostgreSQL row-level security: if no tenant is set, no row is returned.",
        "Retrieved text is screened for prompt injection. Runs on Kubernetes, with 28 unit tests and a CI pipeline that deploys to a test cluster.",
      ],
    },
    fr: {
      title: "PatentLens, un serveur MCP multi-tenant pour la recherche de brevets",
      date: "Déc. 2026",
      points: [
        "Permet à un agent LLM de rechercher brevets, marques et dessins via quatre outils MCP, avec une recherche hybride (pgvector et plein texte, fusion par RRF).",
        "Isolation des clients assurée dans la base par la row-level security de PostgreSQL : sans client défini, aucune ligne n'est renvoyée.",
        "Les textes récupérés sont filtrés contre l'injection de prompt. Déploiement sur Kubernetes, 28 tests unitaires et une CI qui déploie sur un cluster de test.",
      ],
    },
  },
  {
    id: 'juci',
    category: 'llm',
    featured: true,
    repo: gh('Juci'),
    stack: ['Python', 'LLM agents', 'ReAct', 'Pytest'],
    en: {
      title: 'Juci, a coding agent',
      date: '2026',
      points: [
        'Agent loop following the ReAct paradigm (reasoning, action, observation), based on the SWE-agent / mini-SWE-agent architecture.',
        'File editing and code search tools, inspired by the Claude Code documentation.',
        'Asks before running a command, can work inside a Docker sandbox, and checks local language documentation before it guesses.',
      ],
    },
    fr: {
      title: 'Juci, un agent de programmation',
      date: '2026',
      points: [
        "Boucle d'agent selon le paradigme ReAct (raisonnement, action, observation), basée sur l'architecture de SWE-agent / mini-SWE-agent.",
        'Outils de gestion de fichiers et de recherche de code, inspirés de la documentation de Claude Code.',
        "Demande confirmation avant d'exécuter une commande, peut travailler dans un bac à sable Docker et consulte la documentation locale des langages avant de deviner.",
      ],
    },
  },
  {
    id: 'log-classification',
    category: 'llm',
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
    category: 'data',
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
    category: 'data',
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
    id: 'persona-vectors',
    category: 'research',
    featured: false,
    post: 'fixed-vector-was-enough',
    stack: ["PyTorch", "LoRA", "Qwen2.5-7B", "vLLM", "LLM evaluation"],
    en: {
      title: "Reproducing Persona Vectors",
      date: "Dec 2026",
      points: [
        "Reproduced a method that stops a language model from learning to hallucinate during finetuning, and tested whether it could be improved.",
        "Steering all layers brought the hallucination score from 99.5 down to 8.5 (18.7 before finetuning), so my improvement had little left to fix.",
        "Side finding: MMLU dropped by about 2 points after normal finetuning, while correct answers on TriviaQA fell from 54% to 21%.",
      ],
    },
    fr: {
      title: "Reproduction de Persona Vectors",
      date: "Déc. 2026",
      points: [
        "Reproduction d'une méthode qui empêche un modèle de langage d'apprendre à halluciner pendant le fine-tuning, et test d'une amélioration possible.",
        "Appliquée à toutes les couches, elle ramène le score d'hallucination de 99,5 à 8,5 (18,7 avant fine-tuning) : il restait peu à améliorer.",
        "Observation annexe : après un fine-tuning normal, MMLU ne perd qu'environ 2 points, alors que les bonnes réponses sur TriviaQA chutent de 54 % à 21 %.",
      ],
    },
  },
  {
    id: 'mini-graphbench',
    category: 'research',
    featured: false,
    repo: gh('mini-graphbench'),
    stack: ['Python', 'LLM evaluation', 'Graphs'],
    en: {
      title: 'Mini-GraphBench',
      date: '2026',
      points: [
        'A lightweight experiment testing whether LLMs such as GPT-4o-mini really understand graph structures, or only match patterns in the text.',
        '135 runs: three graph tasks, three ways of writing the graph as text and three prompting styles. A simplified reproduction inspired by GraphOmni (ICLR 2026).',
      ],
    },
    fr: {
      title: 'Mini-GraphBench',
      date: '2026',
      points: [
        'Une expérience légère qui teste si les LLM comme GPT-4o-mini comprennent vraiment les structures de graphes, ou font seulement de la correspondance de motifs dans le texte.',
        "135 essais : trois tâches sur les graphes, trois façons d'écrire le graphe en texte et trois styles de prompt. Reproduction simplifiée inspirée de GraphOmni (ICLR 2026).",
      ],
    },
  },
  {
    id: 'calendar-mcp',
    category: 'llm',
    featured: false,
    repo: gh('MCP_server'),
    stack: ["Python", "MCP", "JWT", "SQLite", "Docker", "Pytest"],
    en: {
      title: "Calendar MCP server",
      date: "Dec 2026",
      points: [
        "Lets an AI assistant view a calendar and book, move or cancel appointments, without ever seeing another client’s data.",
        "Signed tokens, permissions per tool, two-step confirmation before a cancellation, rate limiting and an audit log.",
        "20 tests, including end-to-end tests with a real MCP client over HTTP.",
      ],
    },
    fr: {
      title: "Serveur MCP d'agenda",
      date: "Déc. 2026",
      points: [
        "Permet à un assistant IA de consulter un agenda, de réserver, déplacer ou annuler des rendez-vous, sans jamais voir les données d'un autre client.",
        "Jetons signés, droits par outil, confirmation en deux temps avant une annulation, limitation de débit et journal d'audit.",
        "20 tests, dont des tests de bout en bout avec un vrai client MCP en HTTP.",
      ],
    },
  },
  {
    id: 'food-chatbot',
    category: 'llm',
    featured: false,
    repo: gh('Food-chatbot'),
    stack: ["Python", "Dialogflow ES", "FastAPI", "MySQL", "JavaScript"],
    en: {
      title: "Food-ordering chatbot",
      date: "Oct 2026",
      points: [
        "Customers place, change and track an order in natural language from a chat window on a restaurant website.",
        "Dialogflow detects the intent, a FastAPI webhook handles the order, and MySQL stores it.",
      ],
    },
    fr: {
      title: "Chatbot de commande de repas",
      date: "Oct. 2026",
      points: [
        "Le client passe, modifie et suit sa commande en langage naturel depuis une fenêtre de chat sur le site d'un restaurant.",
        "Dialogflow détecte l'intention, un webhook FastAPI traite la commande et MySQL l'enregistre.",
      ],
    },
  },
  {
    id: 'youtube-mcp',
    category: 'llm',
    featured: false,
    repo: gh('youtube-transcript-mcp'),
    stack: ["Python", "MCP"],
    en: {
      title: "YouTube transcript MCP server",
      date: "Jun 2026",
      points: [
        "Two MCP tools that give an AI agent the transcript of a YouTube video, with or without timestamps, in a chosen language.",
      ],
    },
    fr: {
      title: "Serveur MCP de transcription YouTube",
      date: "Juin 2026",
      points: [
        "Deux outils MCP qui fournissent à un agent IA la transcription d'une vidéo YouTube, avec ou sans horodatage, dans la langue choisie.",
      ],
    },
  },
  {
    id: 'edi',
    category: 'data',
    featured: false,
    repo: gh('EDI-process'),
    stack: ["Python", "Flask", "SQLite", "ETL", "Pytest"],
    en: {
      title: "EDI processing pipeline",
      date: "Mar 2026",
      points: [
        "Simulated logistics data exchange: a REST API receives XML, JSON or CSV files, then a multi-threaded ETL pipeline validates, transforms and stores them in SQL.",
      ],
    },
    fr: {
      title: "Pipeline de traitement EDI",
      date: "Mars 2026",
      points: [
        "Simulation d'échanges de données logistiques : une API REST reçoit des fichiers XML, JSON ou CSV, puis un pipeline ETL multi-thread les valide, les transforme et les stocke en SQL.",
      ],
    },
  },
  {
    id: 'apache-logs',
    category: 'systems',
    featured: false,
    repo: gh('ProjetAnalog'),
    stack: ["C++17", "STL", "GraphViz", "Make"],
    en: {
      title: "Apache log analyzer",
      date: "Early 2026",
      points: [
        "Command-line tool that ranks the most visited pages of an Apache log and exports the navigation graph between pages, with filters by hour and file type.",
      ],
    },
    fr: {
      title: "Analyseur de logs Apache",
      date: "Début 2026",
      points: [
        "Outil en ligne de commande qui classe les pages les plus consultées d'un log Apache et exporte le graphe de navigation entre les pages, avec filtres par heure et par type de fichier.",
      ],
    },
  },
  {
    id: 'route-planner',
    category: 'systems',
    featured: false,
    repo: gh('Projet_Trajet_stl'),
    stack: ["C++", "STL", "OOP", "Dijkstra"],
    en: {
      title: "Route catalogue and search",
      date: "Early 2026",
      points: [
        "Console application that stores direct and multi-step trips between cities, lists every possible route and finds the shortest one with Dijkstra’s algorithm.",
      ],
    },
    fr: {
      title: "Catalogue et recherche de trajets",
      date: "Début 2026",
      points: [
        "Application console qui enregistre des trajets directs ou à étapes entre villes, liste tous les itinéraires possibles et trouve le plus court avec l'algorithme de Dijkstra.",
      ],
    },
  },
  {
    id: 'distributed-db',
    category: 'data',
    featured: false,
    repo: gh('SGBD_SQL_PLSQL'),
    stack: ["SQL", "PL/SQL", "Distributed databases"],
    en: {
      title: "Distributed database design",
      date: "Early 2026",
      points: [
        "Split the central database of a fictional company across sites: horizontal fragmentation, synonyms and views that hide where the data is stored.",
        "Triggers keep references valid between sites, and materialized views replicate shared tables. Team of four; the repository contains the report.",
      ],
    },
    fr: {
      title: "Conception d'une base de données distribuée",
      date: "Début 2026",
      points: [
        "Répartition de la base centralisée d'une entreprise fictive sur plusieurs sites : fragmentation horizontale, synonymes et vues qui masquent l'emplacement des données.",
        "Des triggers garantissent l'intégrité référentielle entre sites et des vues matérialisées répliquent les tables partagées. Équipe de quatre ; le dépôt contient le rapport.",
      ],
    },
  },
  {
    id: 'awale',
    category: 'systems',
    featured: false,
    repo: gh('GameAval-'),
    stack: ["C", "TCP sockets", "Make"],
    en: {
      title: "Awalé board game",
      date: "Nov 2026",
      points: [
        "Two-player version of the traditional African game, played in the terminal. Made in a team of two.",
        "A TCP server for chatting and challenging other players online is still in progress.",
      ],
    },
    fr: {
      title: "Jeu de l’Awalé",
      date: "Nov. 2026",
      points: [
        "Version à deux joueurs du jeu traditionnel africain, jouable dans le terminal. Réalisée à deux.",
        "Un serveur TCP pour discuter et défier d'autres joueurs en ligne est encore en cours de développement.",
      ],
    },
  },
  {
    id: 'nim-prolog',
    category: 'systems',
    featured: false,
    repo: gh('PrologProjet'),
    stack: ["Prolog", "Minimax", "Game AI"],
    en: {
      title: "AI for the game of Nim",
      date: "Dec 2026",
      points: [
        "Players take 1 to 3 sticks in turn, and whoever takes the last one loses. The AI chooses its move with a minimax search, limited to a depth of 7.",
        "Includes functions to compare the win rates of minimax and random players over many games. Team of five.",
      ],
    },
    fr: {
      title: "IA pour le jeu de Nim",
      date: "Déc. 2026",
      points: [
        "Chacun prend à son tour 1 à 3 bâtons, et celui qui prend le dernier perd. L'IA choisit son coup par une recherche minimax, limitée à une profondeur de 7.",
        "Des prédicats comparent les taux de victoire des joueurs minimax et aléatoire sur de nombreuses parties. Équipe de cinq.",
      ],
    },
  },
  {
    id: 'java-clients',
    category: 'systems',
    featured: false,
    repo: gh('System-of-Inscription-Java-'),
    stack: ["Java", "JPA (EclipseLink)", "MariaDB", "Maven"],
    en: {
      title: "Customer registration in Java",
      date: "Mar 2026",
      points: [
        "Course project in layered architecture: console, service, data access and database are kept separate. Registers and lists customers, with a simulated confirmation e-mail.",
      ],
    },
    fr: {
      title: "Inscription de clients en Java",
      date: "Mars 2026",
      points: [
        "Projet de cours sur l'architecture en couches : console, service, accès aux données et base de données sont séparés. Inscription et liste des clients, avec un e-mail de confirmation simulé.",
      ],
    },
  },
  {
    id: 'route-planner-v1',
    category: 'systems',
    featured: false,
    repo: gh('ProjetTrajet'),
    stack: ["C++", "OOP", "Linked list"],
    en: {
      title: "Route catalogue, first version",
      date: "Jan 2026",
      points: [
        "The first version of the route catalogue, built on a hand-written linked list with manual memory management instead of the standard library.",
      ],
    },
    fr: {
      title: "Catalogue de trajets, première version",
      date: "Janv. 2026",
      points: [
        "La première version du catalogue de trajets, construite sur une liste chaînée écrite à la main avec gestion manuelle de la mémoire, sans la bibliothèque standard.",
      ],
    },
  },
];

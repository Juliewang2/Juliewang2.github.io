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
  zh: ProjectText;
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
      title: "HonestDesk, un assistant client qui n’invente plus de coordonnées",
      date: "Déc. 2026",
      points: [
        "Fine-tuning LoRA et QLoRA de Qwen2.5-0.5B sur la carte graphique d’un ordinateur portable (4 Go), à partir de conversations publiques de service client.",
        "La part de réponses contenant un numéro, un e-mail ou une URL inventés passe de 4,5 % à 0 % sur 200 nouvelles questions, et de 12 % à 0 % sur 100 questions d’un type jamais vu à l’entraînement (version LoRA).",
        "Déploiement avec vLLM derrière une passerelle FastAPI et suivi de la latence : aucune erreur à 16 requêtes simultanées, latence p95 de 3,0 s.",
      ],
    },
    zh: {
      title: "HonestDesk：不再编造联系方式的客服模型",
      date: "2026 年 12 月",
      points: [
        "在 4 GB 显存的笔记本显卡上，用公开的客服对话对 Qwen2.5-0.5B 做 LoRA 和 QLoRA 微调。",
        "含有编造电话、邮箱或网址的回答，在 200 个新问题上从 4.5% 降到 0%，在 100 个训练中从未出现过的意图的问题上从 12% 降到 0%（LoRA 版本）。",
        "用 vLLM 部署，前面接 FastAPI 网关并监控延迟：16 个并发请求时没有错误，p95 延迟为 3.0 秒。",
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
      title: "Questions-réponses sur des documents PDF (RAG)",
      date: "Août – déc. 2025",
      points: [
        "Réponses affichées en continu, conversations suivies, OCR pour les PDF numérisés et sources citées à la page près.",
        "Recherche hybride, sémantique (FAISS) et par mots-clés (BM25), dont les résultats sont fusionnés par Reciprocal Rank Fusion puis reclassés par un LLM.",
        "Évaluation : sur un benchmark de 449 pages, Hit@4 passe de 0,81 à 0,94 et le MRR progresse de 25 % par rapport à une recherche uniquement vectorielle.",
      ],
    },
    zh: {
      title: "PDF 文档智能问答（RAG）",
      date: "2025 年 8 月 – 12 月",
      points: [
        "支持流式回答、多轮对话、扫描版 PDF 的 OCR，并给出精确到页码的来源引用。",
        "混合检索：结合稠密检索（FAISS）和稀疏检索（BM25），用 Reciprocal Rank Fusion 融合，再由大模型重排序。",
        "评估框架：在 449 页的测试集上，与只用向量检索相比，Hit@4 从 0.81 提高到 0.94，MRR 提高 25%。",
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
      title: "PatentLens, un serveur MCP multi-client pour la recherche de brevets",
      date: "Déc. 2026",
      points: [
        "Permet à un agent LLM de rechercher brevets, marques et dessins via quatre outils MCP, grâce à une recherche hybride (vecteurs et texte intégral, fusionnés par RRF).",
        "Les données de chaque client sont isolées dans la base elle-même, par la sécurité au niveau des lignes de PostgreSQL : si aucun client n’est défini, aucune ligne n’est renvoyée.",
        "Les textes trouvés sont analysés pour repérer les injections de prompt. Déploiement sur Kubernetes, 28 tests unitaires et intégration continue sur un cluster de test.",
      ],
    },
    zh: {
      title: "PatentLens：多租户专利检索 MCP 服务器",
      date: "2026 年 12 月",
      points: [
        "让大模型 agent 通过四个 MCP 工具检索专利、商标和外观设计，采用混合检索（pgvector 加全文检索，用 RRF 融合）。",
        "用 PostgreSQL 的行级安全在数据库内部隔离租户：没有设置租户时，不返回任何数据。",
        "对检索到的文本做提示词注入检查。部署在 Kubernetes 上，有 28 个单元测试，CI 流程会部署到测试集群。",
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
      title: "Juci, un agent de programmation",
      date: "2026",
      points: [
        "Boucle d’agent selon le paradigme ReAct (raisonnement, action, observation), basée sur l’architecture de SWE-agent / mini-SWE-agent.",
        "Outils de modification de fichiers et de recherche dans le code, inspirés de la documentation de Claude Code.",
        "Demande confirmation avant d’exécuter une commande, peut travailler dans un environnement Docker isolé et consulte la documentation des langages plutôt que de deviner.",
      ],
    },
    zh: {
      title: "Juci（锔瓷）：编程 agent",
      date: "2026 年",
      points: [
        "按照 ReAct 范式（推理、行动、观察）实现 agent 循环，基于 SWE-agent / mini-SWE-agent 的架构。",
        "文件编辑和代码搜索工具，参考了 Claude Code 的文档。",
        "执行命令前先征求确认，可以在 Docker 沙箱中工作，并且先查本地的编程语言文档，而不是靠猜。",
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
      title: "Classification de journaux système par IA générative",
      date: "Avr. – juin 2026",
      points: [
        "Moteur hybride de classification de journaux système : expressions régulières, représentations BERT avec régression logistique, et un LLM (DeepSeek R1) pour les cas les plus difficiles.",
        "API de prédiction en temps réel (FastAPI) et chaîne de traitement NLP qui étiquette et regroupe de grands volumes de journaux à partir d’un fichier CSV.",
      ],
    },
    zh: {
      title: "用生成式 AI 做日志分类",
      date: "2026 年 4 月 – 6 月",
      points: [
        "系统日志的混合分类引擎：正则规则、BERT 句向量加逻辑回归，最难的情况交给大模型（DeepSeek R1）。",
        "实时预测 API（FastAPI）和 NLP 流程，可以对上传的 CSV 中的大量日志进行标注和分组。",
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
      title: "Prototype d’audit et de gouvernance de données d’entreprise",
      date: "Déc. 2026",
      points: [
        "Ingestion de trois sources simulées (SharePoint au format Microsoft Graph, SAP PS en OData, serveur de fichiers) dans un catalogue SQL unifié ; 10 règles de qualité détectent 45 anomalies.",
        "Graphe RDF et recherche hybride filtrée par droits d’accès : l’index contrôlé renvoie la version validée, alors qu’un index simple renvoie un brouillon et un devis confidentiel.",
      ],
    },
    zh: {
      title: "企业数据审计与治理原型",
      date: "2026 年 12 月",
      points: [
        "把三个模拟数据源（Microsoft Graph 格式的 SharePoint、OData 接口的 SAP PS、文件服务器）汇入统一的 SQL 目录；10 条质量规则检测出 45 处异常。",
        "RDF 图谱加上按访问权限过滤的混合检索：受治理的索引返回已验证的版本，而普通索引会返回草稿和一份保密报价。",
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
      title: "Pipeline d’historique des opportunités Salesforce",
      date: "2026",
      points: [
        "Architecture médaillon (bronze / silver / gold), SCD de type 2 idempotent et contrôles de qualité avec mise en quarantaine.",
        "Historique quotidien reconstruit pour Power BI, conçu pour Microsoft Fabric (Lakehouse, Delta) et validé par des tests de bout en bout.",
      ],
    },
    zh: {
      title: "Salesforce 商机历史数据管道",
      date: "2026 年",
      points: [
        "奖章架构（bronze / silver / gold），幂等的 SCD Type 2，以及带隔离区的数据质量检查。",
        "为 Power BI 重建每日快照，面向 Microsoft Fabric（Lakehouse、Delta）设计，并通过端到端测试验证。",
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
        "Reproduction d’une méthode qui empêche un modèle de langage d’apprendre à halluciner pendant le fine-tuning, et étude d’une amélioration possible.",
        "Appliquée à toutes les couches, elle ramène le score d’hallucination de 99,5 à 8,5 (18,7 avant fine-tuning) : il restait donc peu à améliorer.",
        "Observation annexe : après un fine-tuning normal, MMLU ne perd qu’environ 2 points, alors que les bonnes réponses sur TriviaQA chutent de 54 % à 21 %.",
      ],
    },
    zh: {
      title: "复现 Persona Vectors",
      date: "2026 年 12 月",
      points: [
        "复现了一种防止语言模型在微调时学会产生幻觉的方法，并测试它是否还能改进。",
        "在所有层上引导后，幻觉分数从 99.5 降到 8.5（微调前为 18.7），所以我设想的改进已经没有多少空间。",
        "意外发现：普通微调后 MMLU 只下降约 2 分，而 TriviaQA 的正确率从 54% 降到 21%。",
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
      title: "Mini-GraphBench",
      date: "2026",
      points: [
        "Une petite expérience pour savoir si des LLM comme GPT-4o-mini comprennent vraiment la structure d’un graphe, ou s’ils ne font que repérer des motifs dans le texte.",
        "135 essais : trois tâches sur les graphes, trois façons d’écrire le graphe en texte et trois formulations de la consigne. Reproduction simplifiée inspirée de GraphOmni (ICLR 2026).",
      ],
    },
    zh: {
      title: "Mini-GraphBench",
      date: "2026 年",
      points: [
        "一个轻量实验，测试 GPT-4o-mini 这类大模型是真的理解图结构，还是只在文本中匹配模式。",
        "共 135 次实验：三种图任务、三种把图写成文本的方式、三种提示风格。这是受 GraphOmni（ICLR 2026）启发的简化复现。",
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
      title: "Serveur MCP pour agenda",
      date: "Déc. 2026",
      points: [
        "Permet à un assistant IA de consulter un agenda, de réserver, déplacer ou annuler des rendez-vous, sans jamais voir les données d’un autre client.",
        "Jetons signés, droits par outil, confirmation en deux temps avant une annulation, limitation du nombre de requêtes et journal d’audit.",
        "20 tests, dont des tests de bout en bout avec un vrai client MCP en HTTP.",
      ],
    },
    zh: {
      title: "日历 MCP 服务器",
      date: "2026 年 12 月",
      points: [
        "让 AI 助手查看日历，预订、改期或取消预约，并且永远看不到其他客户的数据。",
        "签名令牌、按工具分配权限、取消前两步确认、限流和审计日志。",
        "20 个测试，其中包括用真实 MCP 客户端通过 HTTP 进行的端到端测试。",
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
        "Le client passe, modifie et suit sa commande en langage naturel depuis une fenêtre de chat sur le site d’un restaurant.",
        "Dialogflow détecte l’intention, un webhook FastAPI traite la commande et MySQL l’enregistre.",
      ],
    },
    zh: {
      title: "点餐聊天机器人",
      date: "2026 年 10 月",
      points: [
        "顾客在餐厅网站的聊天窗口里，用自然语言下单、修改和查询订单。",
        "Dialogflow 识别意图，FastAPI webhook 处理订单，MySQL 负责存储。",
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
      title: "Serveur MCP pour transcriptions YouTube",
      date: "Juin 2026",
      points: [
        "Deux outils MCP qui fournissent à un agent IA la transcription d’une vidéo YouTube, avec ou sans horodatage, dans la langue choisie.",
      ],
    },
    zh: {
      title: "YouTube 字幕 MCP 服务器",
      date: "2026 年 6 月",
      points: [
        "两个 MCP 工具，为 AI agent 提供 YouTube 视频的字幕，可选语言，可带或不带时间戳。",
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
        "Simulation d’échanges de données logistiques : une API REST reçoit des fichiers XML, JSON ou CSV, puis un pipeline ETL multithread les valide, les transforme et les stocke en SQL.",
      ],
    },
    zh: {
      title: "EDI 数据处理管道",
      date: "2026 年 3 月",
      points: [
        "模拟物流数据交换：REST API 接收 XML、JSON 或 CSV 文件，再由多线程 ETL 流程校验、转换并存入 SQL。",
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
      title: "Analyseur de journaux Apache",
      date: "Début 2026",
      points: [
        "Outil en ligne de commande qui classe les pages les plus consultées d’un journal Apache et exporte le graphe de navigation entre les pages, avec filtres par heure et par type de fichier.",
      ],
    },
    zh: {
      title: "Apache 日志分析器",
      date: "2026 年初",
      points: [
        "命令行工具，统计 Apache 日志中访问最多的页面，并导出页面之间的跳转图，可按小时和文件类型过滤。",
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
        "Application console qui enregistre des trajets directs ou à étapes entre villes, liste tous les itinéraires possibles et trouve le plus court avec l’algorithme de Dijkstra.",
      ],
    },
    zh: {
      title: "路线目录与搜索",
      date: "2026 年初",
      points: [
        "控制台程序，存储城市之间的直达和多段行程，列出所有可行路线，并用 Dijkstra 算法找出最短的一条。",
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
      title: "Conception d’une base de données distribuée",
      date: "Début 2026",
      points: [
        "Répartition de la base centralisée d’une entreprise fictive sur plusieurs sites : fragmentation horizontale, synonymes et vues qui masquent l’emplacement des données.",
        "Des déclencheurs garantissent l’intégrité référentielle entre sites et des vues matérialisées répliquent les tables partagées. Projet à quatre ; le dépôt contient le rapport.",
      ],
    },
    zh: {
      title: "分布式数据库设计",
      date: "2026 年初",
      points: [
        "把一家虚构公司的集中式数据库拆分到多个站点：水平分片，并用同义词和视图隐藏数据的实际存储位置。",
        "用触发器保证站点之间的引用完整性，用物化视图复制共享的表。四人团队；仓库中是项目报告。",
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
      title: "Jeu d’awalé",
      date: "Nov. 2026",
      points: [
        "Version à deux joueurs de ce jeu traditionnel africain, jouable dans le terminal. Projet en binôme.",
        "Un serveur TCP pour discuter et défier d’autres joueurs en ligne est encore en cours de développement.",
      ],
    },
    zh: {
      title: "Awalé 棋盘游戏",
      date: "2026 年 11 月",
      points: [
        "非洲传统棋类游戏的双人版本，在终端中运行。两人合作完成。",
        "用于在线聊天和挑战其他玩家的 TCP 服务器仍在开发中。",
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
        "Chacun prend à son tour 1 à 3 bâtons, et celui qui prend le dernier perd. L’IA choisit son coup par une recherche minimax, limitée à une profondeur de 7.",
        "Le programme compare aussi les taux de victoire de l’IA et d’un joueur aléatoire sur de nombreuses parties. Projet à cinq.",
      ],
    },
    zh: {
      title: "Nim 游戏 AI",
      date: "2026 年 12 月",
      points: [
        "玩家轮流拿 1 到 3 根木棍，拿到最后一根的人输。AI 用 minimax 搜索选择走法，搜索深度限制为 7。",
        "包含统计功能，可在大量对局中比较 minimax 玩家和随机玩家的胜率。五人团队。",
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
      title: "Gestion de clients en Java",
      date: "Mars 2026",
      points: [
        "Projet de cours sur l’architecture en couches : console, service, accès aux données et base de données sont séparés. Inscription et liste des clients, avec un e-mail de confirmation simulé.",
      ],
    },
    zh: {
      title: "Java 客户注册系统",
      date: "2026 年 3 月",
      points: [
        "分层架构课程项目：控制台、服务、数据访问和数据库各自独立。可以注册和列出客户，并模拟发送确认邮件。",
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
        "La première version du catalogue de trajets, avec une liste chaînée et une gestion de la mémoire écrites à la main, sans les conteneurs de la bibliothèque standard.",
      ],
    },
    zh: {
      title: "路线目录（第一版）",
      date: "2026 年 1 月",
      points: [
        "路线目录的第一个版本，使用手写链表并手动管理内存，没有使用标准库容器。",
      ],
    },
  },
];

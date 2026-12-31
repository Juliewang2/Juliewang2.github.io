import type { Lang } from '.';

/** Tags and skills are written in English in the data files. Names not listed here stay as they are. */
const tags: Record<string, { fr: string; zh: string }> = {
  "LLM finetuning": { fr: "Fine-tuning de LLM", zh: "大模型微调" },
  "Persona vectors": { fr: "Persona vectors", zh: "Persona vectors" },
  "Hallucination": { fr: "Hallucination", zh: "幻觉" },
  "Evaluation": { fr: "Évaluation", zh: "评估" },
  "Information retrieval": { fr: "Recherche d’information", zh: "信息检索" },
  "Benchmarks": { fr: "Benchmarks", zh: "基准测试" },
  "Data lakes": { fr: "Data lakes", zh: "数据湖" },
  "LLM reranking": { fr: "Reclassement par LLM", zh: "大模型重排序" },
  "LLM agents": { fr: "Agents LLM", zh: "大模型 agent" },
  "LLM evaluation": { fr: "Évaluation de LLM", zh: "大模型评估" },
  "Graphs": { fr: "Graphes", zh: "图" },
  "OOP": { fr: "POO", zh: "面向对象" },
  "Distributed databases": { fr: "Bases de données distribuées", zh: "分布式数据库" },
  "TCP sockets": { fr: "Sockets TCP", zh: "TCP 套接字" },
  "Game AI": { fr: "IA de jeu", zh: "游戏 AI" },
  "Linked list": { fr: "Liste chaînée", zh: "链表" },
  "embeddings": { fr: "embeddings", zh: "向量嵌入" },
  "model evaluation": { fr: "évaluation de modèles", zh: "模型评估" },
  "fine-tuning (LoRA": { fr: "fine-tuning (LoRA", zh: "微调（LoRA" },
  "QLoRA)": { fr: "QLoRA)", zh: "QLoRA）" },
  "reranking": { fr: "reclassement", zh: "重排序" },
  "hybrid search": { fr: "recherche hybride", zh: "混合检索" },
  "dense & sparse retrieval": { fr: "recherche dense et par mots-clés", zh: "稠密与稀疏检索" },
  "REST APIs": { fr: "API REST", zh: "REST API" },
};

export const tag = (lang: Lang, name: string) => (lang === 'en' ? name : (tags[name]?.[lang] ?? name));

/** Translate each item of a comma-separated list. */
export const tagList = (lang: Lang, list: string) => list.split(', ').map((name) => tag(lang, name)).join(', ');

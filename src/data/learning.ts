interface NoteText {
  title: string;
  date: string;
  /** What I learned */
  learned: string;
  /** Where I got stuck */
  stuck: string;
  /** What changed in how I think */
  changed: string;
}

export interface LearningNote {
  id: string;
  topics: string[];
  /** slug of a related blog post */
  post?: string;
  en: NoteText;
  fr: NoteText;
  zh: NoteText;
}

// Newest first.
export const learningNotes: LearningNote[] = [];

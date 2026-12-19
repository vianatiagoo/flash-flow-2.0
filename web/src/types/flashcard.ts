export const CATEGORIES = [
  "JavaScript",
  "React",
  "Tailwind CSS",
  "TypeScript",
  "Node.js",
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  category: Category;
  created_at: string;
}
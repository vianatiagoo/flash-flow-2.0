export const CATEGORIES = [
  "JavaScript",
  "React",
  "Tailwind CSS",
  "TypeScript",
  "Node.js",
] as const;

export type Category = (typeof CATEGORIES)[number];
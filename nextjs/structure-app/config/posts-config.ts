export interface Post {
  id: number;
  title: string;
  content: string;
  date: string;
  tags: string[];
}

export const posts: Post[] = [
  {
    id: 1,
    title: "Введение в Next.js",
    content: "Next.js - это фреймворк для React с множеством полезных функций...",
    date: "2024-01-15",
    tags: ["Next.js", "React"]
  },
  {
    id: 2,
    title: "TypeScript основы",
    content: "TypeScript добавляет типизацию в JavaScript...",
    date: "2024-01-12",
    tags: ["TypeScript"]
  },
  {
    id: 3,
    title: "Tailwind CSS",
    content: "Tailwind CSS - это утилитарный CSS фреймворк...",
    date: "2024-01-10",
    tags: ["Tailwind", "CSS"]
  }
];
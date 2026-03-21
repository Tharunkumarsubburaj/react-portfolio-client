// types/Skill.ts
export type Category = "frontend" | "backend" | "database" | "tools";

export type StackItem = {
  name: string;
  description: string;
  icon: string;
  category: Category;
  highlighted?: boolean;
};

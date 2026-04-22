export interface SkillModel {
  category: string;
  items: SkillItem[];
}

export interface SkillItem {
  name: string;
  level: number;
}

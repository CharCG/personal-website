import { type IconType } from 'react-icons';
import {
  siExpress,
  siFigma,
  siFlask,
  siFlutter,
  siGit,
  siGithub,
  siKotlin,
  siLaravel,
  type SimpleIcon,
  siMysql,
  siNestjs,
  siNextdotjs,
  siOpenjdk,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
  siVite,
  siXml,
} from 'simple-icons';

export type Skill = {
  name: string;
  icon: IconType | SimpleIcon;
};

export type SkillCategory = {
  id: string;
  label: string;
  description: string;
  skills: Skill[];
};

export const frontendSkills: Skill[] = [
  { name: 'Next.js', icon: siNextdotjs },
  { name: 'React', icon: siReact },
  { name: 'TypeScript', icon: siTypescript },
  { name: 'Tailwind CSS', icon: siTailwindcss },
  { name: 'Vite', icon: siVite },
];

export const mobileSkills: Skill[] = [
  { name: 'Flutter', icon: siFlutter },
  { name: 'Kotlin', icon: siKotlin },
  { name: 'XML', icon: siXml },
  { name: 'Java', icon: siOpenjdk },
];

export const backendSkills: Skill[] = [
  { name: 'NestJS', icon: siNestjs },
  { name: 'Express.js', icon: siExpress },
  { name: 'Laravel', icon: siLaravel },
  { name: 'Flask', icon: siFlask },
  { name: 'Prisma', icon: siPrisma },
  { name: 'PostgreSQL', icon: siPostgresql },
  { name: 'MySQL', icon: siMysql },
  { name: 'Python', icon: siPython },
];

export const designWorkflowSkills: Skill[] = [
  { name: 'Figma', icon: siFigma },
  { name: 'Git', icon: siGit },
  { name: 'GitHub', icon: siGithub },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'Crafting fast, accessible, and responsive web interfaces with clean component architecture.',
    skills: frontendSkills,
  },
  {
    id: 'mobile',
    label: 'Mobile',
    description: 'Building cross-platform Flutter apps and native Android experiences.',
    skills: mobileSkills,
  },
  {
    id: 'backend',
    label: 'Backend & Data',
    description: 'Designing structured APIs, relational data models, and reliable server-side services.',
    skills: backendSkills,
  },
  {
    id: 'design-workflow',
    label: 'Design & Workflow',
    description: 'Shaping interface systems in Figma and shipping collaboratively with disciplined version control.',
    skills: designWorkflowSkills,
  },
];

const skillsByName = new Map(
  skillCategories.flatMap((category) => category.skills).map((skill) => [skill.name, skill]),
);

export function getSkillByName(name: string) {
  return skillsByName.get(name);
}

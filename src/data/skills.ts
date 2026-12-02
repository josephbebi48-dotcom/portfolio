export type SkillIconKey = 'frontend' | 'backend' | 'database' | 'tools';

export interface Skill {
  name: string;
  /**
   * Niveau optionnel (0–100). La barre de progression n'est affichée
   * que si cette valeur est renseignée — aucun niveau n'est inventé.
   */
  level?: number;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: SkillIconKey;
  accent: [string, string];
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Interfaces & expériences',
    description:
      'Des interfaces modernes, accessibles et responsives, construites avec des composants réutilisables et un souci du détail.',
    icon: 'frontend',
    accent: ['#4f7cff', '#22d3ee'],
    skills: [
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'React' },
      { name: 'Bootstrap' },
      { name: 'Responsive Design' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Logique & APIs',
    description:
      'Une logique serveur structurée : APIs, architecture logicielle et développement d’applications robustes.',
    icon: 'backend',
    accent: ['#8b5cf6', '#4f7cff'],
    skills: [
      { name: 'PHP' },
      { name: 'Node.js' },
      { name: 'API REST' },
      { name: 'Architecture logicielle' },
      { name: 'Développement d’applications' },
    ],
  },
  {
    id: 'database',
    title: 'Database Administration',
    subtitle: 'Données & fiabilité',
    description:
      'Conception, modélisation et administration de bases de données fiables, sécurisées et évolutives.',
    icon: 'database',
    accent: ['#22d3ee', '#8b5cf6'],
    skills: [
      { name: 'MySQL' },
      { name: 'PostgreSQL' },
      { name: 'Modélisation des bases de données' },
      { name: 'MCD / MLD' },
      { name: 'SQL' },
      { name: 'Administration & optimisation' },
      { name: 'Utilisateurs & permissions' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    subtitle: 'Outils du quotidien',
    description:
      'Un environnement de travail maîtrisé, du versioning à la conception, pour livrer des projets propres et maintenables.',
    icon: 'tools',
    accent: ['#4f7cff', '#8b5cf6'],
    skills: [
      { name: 'Git & GitHub' },
      { name: 'VS Code' },
      { name: 'WinDev' },
      { name: 'XAMPP' },
      { name: 'Supabase' },
      { name: 'Figma' },
    ],
  },
];

/** Étapes de l'architecture informatique illustrée. */
export const architectureSteps = [
  { id: 'frontend', label: 'Frontend', hint: 'Interface & interactions' },
  { id: 'api', label: 'API', hint: 'Communication sécurisée' },
  { id: 'backend', label: 'Backend', hint: 'Logique métier' },
  { id: 'database', label: 'Base de données', hint: 'Données fiables' },
] as const;

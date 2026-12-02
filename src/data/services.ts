export type ServiceIconKey = 'web' | 'app' | 'database' | 'system';

export interface Service {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: ServiceIconKey;
  accent: [string, string];
}

export const services: Service[] = [
  {
    id: 'web',
    index: '01',
    title: 'Développement Web',
    description:
      'Conception de sites web modernes, responsives, performants et adaptés aux besoins des entreprises.',
    deliverables: ['Sites vitrines & plateformes', 'Interfaces responsives', 'Optimisation performances & SEO'],
    icon: 'web',
    accent: ['#4f7cff', '#22d3ee'],
  },
  {
    id: 'apps',
    index: '02',
    title: 'Développement d’applications',
    description:
      'Création d’applications de gestion et de solutions informatiques sur mesure.',
    deliverables: ['Applications métier', 'Tableaux de bord', 'Authentification & rôles'],
    icon: 'app',
    accent: ['#8b5cf6', '#4f7cff'],
  },
  {
    id: 'database',
    index: '03',
    title: 'Administration de bases de données',
    description:
      'Conception, modélisation, administration, sécurisation et optimisation des bases de données.',
    deliverables: ['Modélisation MCD / MLD', 'Sécurité & permissions', 'Optimisation des requêtes'],
    icon: 'database',
    accent: ['#22d3ee', '#8b5cf6'],
  },
  {
    id: 'system',
    index: '04',
    title: 'Conception de systèmes informatiques',
    description:
      'Analyse des besoins, architecture logicielle et développement de solutions adaptées.',
    deliverables: ['Analyse des besoins', 'Architecture logicielle', 'Solutions évolutives'],
    icon: 'system',
    accent: ['#4f7cff', '#8b5cf6'],
  },
];

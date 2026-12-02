/**
 * Projets du portfolio.
 * ------------------------------------------------------------------
 * ⚠️ Tous les projets ci-dessous sont des DÉMONSTRATIONS clairement
 * identifiées : aucun client, aucune référence réelle n'est inventée.
 * Remplacez librement titres, textes, stack, liens et visuels.
 *
 * - `demoUrl` / `repoUrl` : laissez vides pour masquer les boutons.
 * - `cover` : visuel généré, aucune image externe requise.
 */

export type ProjectCategory = 'web' | 'apps' | 'database' | 'experiments';

export type ProjectCover = 'browser' | 'dashboard' | 'data' | 'mobile' | 'schema' | 'ui';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  year: string;
  tagline: string;
  description: string;
  stack: string[];
  features: string[];
  demoUrl?: string;
  repoUrl?: string;
  accent: [string, string];
  cover: ProjectCover;
  demo: true;
}

export const projectCategories: { key: 'all' | ProjectCategory; label: string }[] = [
  { key: 'all', label: 'Tous les projets' },
  { key: 'web', label: 'Développement Web' },
  { key: 'apps', label: 'Applications' },
  { key: 'database', label: 'Bases de données' },
  { key: 'experiments', label: 'UI/UX & expérimentations' },
];

export const projects: Project[] = [
  {
    id: 'nova-vitrine',
    title: 'Nova Vitrine',
    category: 'web',
    categoryLabel: 'Développement Web',
    year: '2026',
    tagline: 'Plateforme web moderne, rapide et responsive.',
    description:
      'Conception d’une plateforme vitrine performante avec une navigation fluide, des animations soignées et une architecture front-end modulaire. Le projet met l’accent sur l’accessibilité, le référencement et la qualité perçue sur tous les écrans.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'SEO'],
    features: [
      'Design system réutilisable',
      'Navigation animée et responsive',
      'Score de performance optimisé',
      'Structure sémantique et SEO technique',
    ],
    accent: ['#4f7cff', '#22d3ee'],
    cover: 'browser',
    demo: true,
  },
  {
    id: 'gestionpro',
    title: 'GestionPro',
    category: 'apps',
    categoryLabel: 'Applications',
    year: '2026',
    tagline: 'Application de gestion centralisée pour équipes.',
    description:
      'Application de gestion permettant de piloter des opérations quotidiennes : tableaux de bord, suivi des activités, gestion des utilisateurs et génération de rapports. Développée avec une séparation claire entre logique métier et interface.',
    stack: ['React', 'Node.js', 'API REST', 'PostgreSQL', 'Authentification'],
    features: [
      'Tableau de bord avec indicateurs',
      'Gestion des rôles et permissions',
      'Recherche et filtres avancés',
      'Export des données et rapports',
    ],
    accent: ['#8b5cf6', '#4f7cff'],
    cover: 'dashboard',
    demo: true,
  },
  {
    id: 'dataflow',
    title: 'DataFlow',
    category: 'database',
    categoryLabel: 'Bases de données',
    year: '2026',
    tagline: 'Système de gestion et de traçabilité des données.',
    description:
      'Conception d’un système de gestion de données avec modélisation relationnelle, procédures de contrôle et suivi de l’intégrité. L’objectif : garantir des données fiables, structurées et faciles à interroger.',
    stack: ['PostgreSQL', 'SQL', 'MCD / MLD', 'Node.js', 'Sécurité'],
    features: [
      'Modélisation MCD / MLD complète',
      'Contraintes d’intégrité et indexation',
      'Requêtes optimisées et vues métier',
      'Sauvegarde et gestion des accès',
    ],
    accent: ['#22d3ee', '#8b5cf6'],
    cover: 'data',
    demo: true,
  },
  {
    id: 'stockpilot',
    title: 'StockPilot',
    category: 'apps',
    categoryLabel: 'Applications',
    year: '2026',
    tagline: 'Application métier de gestion de stock.',
    description:
      'Application métier pensée pour le suivi des entrées, sorties et inventaires. Interface claire, saisie rapide et indicateurs en temps réel pour faciliter la prise de décision au quotidien.',
    stack: ['React', 'TypeScript', 'Node.js', 'MySQL', 'API REST'],
    features: [
      'Suivi des mouvements de stock',
      'Alertes de seuil et réapprovisionnement',
      'Historique et traçabilité',
      'Interface optimisée pour le terrain',
    ],
    accent: ['#4f7cff', '#8b5cf6'],
    cover: 'mobile',
    demo: true,
  },
  {
    id: 'schemaforge',
    title: 'SchemaForge',
    category: 'database',
    categoryLabel: 'Bases de données',
    year: '2026',
    tagline: 'Conception de bases de données évolutives.',
    description:
      'Projet de conception d’une base de données complète : analyse des besoins, modélisation conceptuelle et logique, normalisation et documentation. Une base pensée pour évoluer sans compromettre la cohérence.',
    stack: ['MCD / MLD', 'SQL', 'PostgreSQL', 'Normalisation', 'Documentation'],
    features: [
      'Analyse et dictionnaire de données',
      'Modélisation normalisée (3NF)',
      'Scripts de création et de migration',
      'Documentation technique claire',
    ],
    accent: ['#8b5cf6', '#22d3ee'],
    cover: 'schema',
    demo: true,
  },
  {
    id: 'aurora-ui',
    title: 'Aurora UI',
    category: 'experiments',
    categoryLabel: 'UI/UX & expérimentations',
    year: '2026',
    tagline: 'Explorations visuelles et micro-interactions.',
    description:
      'Laboratoire d’interface explorant les dégradés animés, les cartes en perspective et les micro-interactions. Une recherche créative sur la manière de rendre une interface vivante sans nuire à la lisibilité.',
    stack: ['React', 'Motion', 'GSAP', 'Tailwind CSS', 'Design System'],
    features: [
      'Composants animés réutilisables',
      'Effets de profondeur et de lumière',
      'Micro-interactions accessibles',
      'Intégration responsive',
    ],
    accent: ['#22d3ee', '#4f7cff'],
    cover: 'ui',
    demo: true,
  },
];

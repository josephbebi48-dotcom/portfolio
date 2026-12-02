export type ExperienceType = 'work' | 'internship' | 'education';
export type ExperienceIcon = 'store' | 'code' | 'building' | 'graduation' | 'zap';

export interface ExperienceItem {
  id: string;
  type: ExperienceType;
  icon: ExperienceIcon;
  title: string;
  organisation?: string;
  /** Période affichée si renseignée (ex: « 2023 — 2024 »). */
  period?: string;
  current?: boolean;
  description: string;
  highlights?: string[];
}

export const experience: ExperienceItem[] = [
  {
    id: 'magasin',
    type: 'work',
    icon: 'store',
    title: 'Gestion de magasin',
    current: true,
    period: '',
    description:
      'Gestion opérationnelle d’un magasin : suivi des stocks, des entrées et sorties, organisation des données et coordination des activités quotidiennes.',
    highlights: ['Suivi des stocks', 'Organisation & rigueur', 'Gestion des données opérationnelles'],
  },
  {
    id: 'wedev',
    type: 'work',
    icon: 'code',
    title: 'Développeur web',
    organisation: 'WeDev',
    period: '',
    description:
      'Développement web chez WeDev : conception et intégration d’interfaces, développement de fonctionnalités et travail sur des solutions web sur mesure.',
    highlights: ['Développement front-end', 'Intégration web', 'Travail en équipe'],
  },
  {
    id: 'dgda',
    type: 'internship',
    icon: 'building',
    title: 'Stage en informatique',
    organisation: 'DGDA — Direction Générale des Douanes et Accises',
    period: '',
    description:
      'Stage en informatique au sein de la DGDA, avec utilisation du logiciel Sydonia dans le cadre de la gestion et du traitement des données douanières.',
    highlights: ['Logiciel Sydonia', 'Traitement de données', 'Environnement professionnel'],
  },
  {
    id: 'licence',
    type: 'education',
    icon: 'graduation',
    title: 'Licence en systèmes d’information et administration des bases de données',
    period: '',
    description:
      'Formation approfondie en systèmes d’information, modélisation et administration des bases de données, avec une approche orientée conception et gestion de données.',
    highlights: ['Systèmes d’information', 'Administration BDD', 'Modélisation'],
  },
  {
    id: 'graduat',
    type: 'education',
    icon: 'graduation',
    title: 'Graduat en gestion informatique',
    period: '',
    description:
      'Formation en gestion informatique couvrant les fondamentaux du développement, des systèmes et de l’organisation des données.',
    highlights: ['Gestion informatique', 'Développement', 'Systèmes'],
  },
  {
    id: 'electricite',
    type: 'education',
    icon: 'zap',
    title: 'Formation en électricité générale',
    period: '',
    description:
      'Formation technique en électricité générale : rigueur, méthode et compréhension des systèmes techniques.',
    highlights: ['Électricité générale', 'Méthode', 'Rigueur technique'],
  },
];

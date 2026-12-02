export type LabExperienceId =
  | 'particles'
  | 'database3d'
  | 'network3d'
  | 'coderain'
  | 'architecture'
  | 'manipulable'
  | 'parallax';

export interface LabExperience {
  id: LabExperienceId;
  index: string;
  title: string;
  description: string;
  tags: string[];
}

export const labExperiences: LabExperience[] = [
  {
    id: 'particles',
    index: '01',
    title: 'Champ de particules',
    description:
      'Un système de particules qui se connecte et réagit au passage de la souris. Déplacez le curseur dans la scène.',
    tags: ['Canvas 2D', 'Interactif'],
  },
  {
    id: 'database3d',
    index: '02',
    title: 'Base de données 3D',
    description:
      'Une représentation volumétrique de disques de données et de flux, animée en temps réel avec React Three Fiber.',
    tags: ['Three.js', '3D'],
  },
  {
    id: 'network3d',
    index: '03',
    title: 'Réseau informatique',
    description:
      'Un réseau de nœuds connectés en rotation, avec des paquets lumineux qui circulent entre les points.',
    tags: ['Three.js', 'Réseau'],
  },
  {
    id: 'coderain',
    index: '04',
    title: 'Pluie de code',
    description:
      'Une animation de code qui défile, générée en temps réel sur un canvas avec des glyphes et des traînées lumineuses.',
    tags: ['Canvas 2D', 'Génératif'],
  },
  {
    id: 'architecture',
    index: '05',
    title: 'Architecture Backend / API / Database',
    description:
      'Visualisation interactive du parcours d’une requête. Cliquez sur une étape pour la mettre en avant.',
    tags: ['SVG', 'Interactif'],
  },
  {
    id: 'manipulable',
    index: '06',
    title: 'Objet 3D manipulable',
    description:
      'Un objet géométrique que vous pouvez faire tourner et observer sous tous les angles à la souris ou au doigt.',
    tags: ['Three.js', 'Manipulation'],
  },
  {
    id: 'parallax',
    index: '07',
    title: 'Parallaxe interactive',
    description:
      'Des couches de profondeur qui se déplacent avec la souris pour créer une sensation de relief.',
    tags: ['Motion', 'Parallaxe'],
  },
];

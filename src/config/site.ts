/**
 * Configuration centrale du portfolio.
 * ------------------------------------------------------------------
 * Modifiez ce fichier pour mettre à jour l'identité et les coordonnées.
 * Les liens sociaux sont centralisés dans `src/data/socialLinks.ts`.
 * Les valeurs vides (`''`) sont automatiquement masquées dans l'interface :
 * aucun lien fictif n'est affiché.
 *
 * ⚠️ Vérifiez/renseignez les coordonnées avant publication.
 */

import { socialLinks } from '@/data/socialLinks';

export type SocialKey =
  | 'whatsapp'
  | 'instagram'
  | 'facebook'
  | 'tiktok'
  | 'snapchat'
  | 'linkedin'
  | 'github'
  | 'email';

export interface SocialLink {
  key: SocialKey;
  label: string;
  /** URL complète du profil ou du canal (WhatsApp : lien `wa.me` direct). */
  url: string;
  handle?: string;
}

export const site = {
  name: 'Joseph Bebi',
  fullName: 'Joseph Bebi',
  initials: 'JB',
  logoText: 'JB',
  title: 'Développeur Web & Administrateur de Bases de Données',
  roles: [
    'Développeur Web',
    'Administrateur de bases de données',
    'Développeur d’applications',
  ],
  tagline:
    'Je transforme les idées en expériences digitales performantes.',
  intro:
    'Je conçois des applications modernes, développe des solutions web sur mesure et structure des bases de données fiables, sécurisées et évolutives.',
  shortBio:
    'Développeur passionné par la création de solutions informatiques et la gestion intelligente des données.',
  availability: 'Disponible pour de nouveaux projets',
  url:
    (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') ||
    'https://josephbebi.dev',
  locale: 'fr',

  /** E-mail de contact — affiché dans la section contact et le footer. */
  email: 'josephbebi48@gmail.com',

  /** Téléphone affichable (format international). Laissez vide pour masquer. */
  phone: '',

  /** Numéro WhatsApp au format international sans `+` (ex: 243XXXXXXXXX). */
  whatsappNumber: '',

  /** Localisation affichée. Laissez vide pour masquer. */
  location: 'Kinshasa, RD Congo',

  /**
   * Photos de la section « À propos ».
   * La première image est le portrait principal. Ajoutez d'autres chemins
   * pour activer automatiquement la galerie de vignettes.
   */
  aboutPhotos: ['/images/joseph-bebi.jpeg'],

  /**
   * Réseaux sociaux. Renseignez `url` pour rendre le lien visible.
   * Aucun lien n'est inventé : les entrées avec `url: ''` sont ignorées.
   */
  socials: [
    { key: 'whatsapp', label: 'WhatsApp', url: socialLinks.whatsapp, handle: '' },
    { key: 'instagram', label: 'Instagram', url: socialLinks.instagram, handle: '' },
    { key: 'facebook', label: 'Facebook', url: socialLinks.facebook, handle: '' },
    { key: 'tiktok', label: 'TikTok', url: socialLinks.tiktok, handle: '' },
    { key: 'snapchat', label: 'Snapchat', url: socialLinks.snapchat, handle: '' },
    { key: 'linkedin', label: 'LinkedIn', url: socialLinks.linkedin, handle: '' },
    { key: 'github', label: 'GitHub', url: socialLinks.github, handle: '' },
  ] satisfies SocialLink[],

  /** Durée minimale de l'intro cinématique (ms). */
  introDuration: 2100,
};

export function mailtoUrl(subject = 'Prise de contact — Portfolio', body = '') {
  const query = new URLSearchParams({ subject, body });
  return `mailto:${site.email}?${query.toString()}`;
}

export function whatsappUrl(message = 'Bonjour Joseph, je vous contacte via votre portfolio.') {
  if (!site.whatsappNumber) return '';
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Retourne uniquement les réseaux réellement renseignés (URL non vide). */
export function configuredSocials(): SocialLink[] {
  return site.socials.filter((social) => social.url.trim().length > 0);
}

export function hasContactChannels() {
  return Boolean(site.email || site.phone || site.location || configuredSocials().length);
}

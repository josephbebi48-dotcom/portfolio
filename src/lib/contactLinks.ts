import { configuredSocials, site, whatsappUrl, type SocialKey } from '@/config/site';

export interface ContactLink {
  key: SocialKey;
  label: string;
  url: string;
  handle?: string;
}

/**
 * Construit la liste des canaux réellement renseignés.
 * Aucun lien fictif : les champs vides sont ignorés.
 */
export function getContactLinks(): ContactLink[] {
  const links: ContactLink[] = configuredSocials().map((social) => ({
    key: social.key,
    label: social.label,
    url: social.url,
    handle: social.handle,
  }));

  const wa = whatsappUrl();
  if (wa && !links.some((link) => link.key === 'whatsapp')) {
    links.unshift({ key: 'whatsapp', label: 'WhatsApp', url: wa });
  }

  if (site.email) {
    links.push({
      key: 'email',
      label: 'E-mail',
      url: `mailto:${site.email}`,
      handle: site.email,
    });
  }

  return links;
}

export function isExternal(url: string) {
  return /^https?:\/\//i.test(url);
}

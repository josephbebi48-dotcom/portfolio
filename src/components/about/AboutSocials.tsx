import { motion, useReducedMotion, type MotionStyle } from 'motion/react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { site, whatsappUrl, type SocialKey } from '@/config/site';
import { SocialIcon } from '@/components/SocialIcons';
import { cn } from '@/lib/utils';

type AboutSocialKey = Extract<
  SocialKey,
  'whatsapp' | 'facebook' | 'instagram' | 'tiktok' | 'linkedin' | 'snapchat'
>;

interface AboutSocialLink {
  key: AboutSocialKey;
  label: string;
  url: string;
}

const ORDER: AboutSocialKey[] = [
  'whatsapp',
  'instagram',
  'facebook',
  'tiktok',
  'linkedin',
  'snapchat',
];

const BRAND_COLORS: Record<AboutSocialKey, string> = {
  whatsapp: '#25D366',
  facebook: '#1877F2',
  instagram: '#E4405F',
  tiktok: '#25F4EE',
  linkedin: '#0A66C2',
  snapchat: '#FFFC00',
};

/**
 * Construit la liste des réseaux de la section « À propos ».
 * Seuls les réseaux réellement renseignés dans `site.socials` sont affichés.
 * WhatsApp accepte aussi `site.whatsappNumber` pour ouvrir la conversation.
 */
function getAboutSocials(): AboutSocialLink[] {
  const byKey = new Map(site.socials.map((social) => [social.key, social]));
  const links: AboutSocialLink[] = [];

  for (const key of ORDER) {
    const social = byKey.get(key);
    const url = key === 'whatsapp' ? social?.url.trim() || whatsappUrl() : social?.url.trim();
    if (!url) continue;

    links.push({
      key,
      label: social?.label ?? key,
      url,
    });
  }

  return links;
}

interface AboutSocialsProps {
  className?: string;
}

export function AboutSocials({ className }: AboutSocialsProps) {
  const reduceMotion = useReducedMotion();
  const links = getAboutSocials();

  return (
    <div className={cn('mt-8', className)}>
      <div className="flex items-center gap-3">
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-dim">
          Réseaux sociaux
        </p>
        <span className="h-px w-12 bg-[linear-gradient(90deg,rgba(34,211,238,0.5),transparent)]" />
      </div>

      {links.length ? (
        <ul className="mt-3.5 flex flex-wrap gap-2.5">
          {links.map((link, index) => {
            const brand = BRAND_COLORS[link.key];

            return (
              <motion.li
                key={link.key}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <motion.a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  data-cursor-label={link.label}
                  style={{ '--brand': brand } as MotionStyle}
                  whileHover={reduceMotion ? undefined : { y: -3, scale: 1.04 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                  className="group relative flex min-h-10 cursor-pointer items-center gap-2.5 overflow-hidden rounded-full border border-line/70 bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-muted transition-colors duration-300 hover:border-white/25 hover:text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(120% 140% at 18% 20%, ${brand}26, transparent 62%)`,
                    }}
                  />
                  <span className="relative grid h-7 w-7 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-cyan transition-all duration-300 group-hover:border-[color:var(--brand)] group-hover:text-[color:var(--brand)] group-hover:shadow-[0_0_18px_-6px_var(--brand)]">
                    <SocialIcon name={link.key} className="text-[0.85rem]" />
                  </span>
                  <span className="relative">{link.label}</span>
                </motion.a>
              </motion.li>
            );
          })}
        </ul>
      ) : site.email ? (
        <motion.a
          href={`mailto:${site.email}`}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="group mt-3.5 inline-flex items-center gap-2.5 rounded-full border border-line/70 bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan/50 hover:text-ink hover:shadow-[0_0_28px_-10px_rgba(34,211,238,0.7)]"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-cyan">
            <Mail className="h-3.5 w-3.5" />
          </span>
          Me contacter par e-mail
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </motion.a>
      ) : null}
    </div>
  );
}

import { cn } from '@/lib/utils';
import { getContactLinks, isExternal } from '@/lib/contactLinks';
import { SocialIcon } from './SocialIcons';

interface SocialLinksProps {
  className?: string;
  showLabels?: boolean;
}

export function SocialLinks({ className, showLabels = true }: SocialLinksProps) {
  const links = getContactLinks();
  if (!links.length) return null;

  return (
    <ul className={cn('flex flex-wrap gap-2.5', className)}>
      {links.map((link) => (
        <li key={link.key}>
          <a
            href={link.url}
            target={isExternal(link.url) ? '_blank' : undefined}
            rel={isExternal(link.url) ? 'noopener noreferrer' : undefined}
            aria-label={link.label}
            data-cursor-label={link.label}
            className="group relative flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-line/70 bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-muted transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:border-white/25 hover:text-ink hover:shadow-[0_0_28px_-8px_rgba(79,124,255,0.65)]"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-white/5 text-cyan transition-colors duration-300 group-hover:bg-[linear-gradient(135deg,#4f7cff,#8b5cf6)] group-hover:text-white">
              <SocialIcon name={link.key} className="text-[0.8rem]" />
            </span>
            {showLabels ? <span>{link.label}</span> : null}
          </a>
        </li>
      ))}
    </ul>
  );
}

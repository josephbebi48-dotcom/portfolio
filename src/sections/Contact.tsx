import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  AlertCircle,
} from 'lucide-react';
import { mailtoUrl, site } from '@/config/site';
import { useI18n } from '@/i18n';
import { cn } from '@/lib/utils';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { SocialLinks } from '@/components/SocialLinks';
import { Magnetic } from '@/components/Magnetic';

const schema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Indiquez votre nom complet (2 caractères minimum).'),
  email: z.string().trim().email('Adresse e-mail invalide.'),
  subject: z.string().trim().min(3, 'Précisez un sujet (3 caractères minimum).'),
  message: z
    .string()
    .trim()
    .min(10, 'Votre message doit contenir au moins 10 caractères.')
    .max(2000, 'Votre message est trop long (2000 caractères maximum).'),
  company: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;
type Status = 'idle' | 'submitting' | 'success' | 'error';

const FIELD_BASE =
  'w-full rounded-xl border bg-white/[0.02] px-4 py-3 text-sm text-ink placeholder:text-dim/60 outline-none transition-colors duration-200 focus:bg-white/[0.04]';

const STEPS = [
  { title: 'Vous écrivez', text: 'Décrivez votre besoin en quelques lignes.' },
  { title: 'Nous échangeons', text: 'Clarification du contexte et des objectifs.' },
  { title: 'Je propose', text: 'Une approche technique claire et adaptée.' },
];

export function Contact() {
  const { t } = useI18n();
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { fullName: '', email: '', subject: '', message: '', company: '' },
  });

  const onSubmit = async (values: FormValues) => {
    if (values.company) {
      setStatus('success');
      return;
    }

    setStatus('submitting');
    setServerError(null);

    try {
      const base = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');
      const response = await fetch(`${base}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.fullName,
          email: values.email,
          subject: values.subject,
          message: values.message,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        throw new Error(payload.error ?? 'L’envoi a échoué. Merci de réessayer.');
      }

      setStatus('success');
      reset();
    } catch (error) {
      setStatus('error');
      setServerError(
        error instanceof Error
          ? error.message
          : 'Impossible d’envoyer le message pour le moment.',
      );
    }
  };

  return (
    <section id="contact" className="section relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-violet/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-cyan/10 blur-[120px]" />

      <div className="container-shell relative">
        <SectionHeading
          align="center"
          eyebrow="Contact"
          title={
            <>
              Vous avez un projet en tête ?{' '}
              <span className="gradient-text">Parlons-en.</span>
            </>
          }
          description="Un site, une application, une base de données à structurer ou une idée à explorer : écrivez-moi et voyons comment avancer ensemble."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="panel p-5 md:p-7">
              <div aria-live="polite" className="sr-only">
                {status === 'success' ? 'Message envoyé avec succès.' : null}
                {status === 'error' ? 'Une erreur est survenue.' : null}
              </div>

              {status === 'success' ? (
                <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl text-ink">Message envoyé.</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                    Merci pour votre message. Je vous répondrai dès que possible à l’adresse
                    indiquée.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="btn btn-ghost mt-6"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-1.5 block font-mono text-[0.6rem] uppercase tracking-[0.18em] text-dim"
                      >
                        Nom complet
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="Votre nom"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                        className={cn(
                          FIELD_BASE,
                          errors.fullName
                            ? 'border-rose-400/60 focus:border-rose-400'
                            : 'border-line/70 focus:border-cyan/50',
                        )}
                        {...register('fullName')}
                      />
                      {errors.fullName ? (
                        <p id="fullName-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.fullName.message}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block font-mono text-[0.6rem] uppercase tracking-[0.18em] text-dim"
                      >
                        Adresse e-mail
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="vous@exemple.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={cn(
                          FIELD_BASE,
                          errors.email
                            ? 'border-rose-400/60 focus:border-rose-400'
                            : 'border-line/70 focus:border-cyan/50',
                        )}
                        {...register('email')}
                      />
                      {errors.email ? (
                        <p id="email-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.email.message}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-1.5 block font-mono text-[0.6rem] uppercase tracking-[0.18em] text-dim"
                    >
                      Sujet
                    </label>
                    <input
                      id="subject"
                      type="text"
                      placeholder="Ex : création d’une application de gestion"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'subject-error' : undefined}
                      className={cn(
                        FIELD_BASE,
                        errors.subject
                          ? 'border-rose-400/60 focus:border-rose-400'
                          : 'border-line/70 focus:border-cyan/50',
                      )}
                      {...register('subject')}
                    />
                    {errors.subject ? (
                      <p id="subject-error" className="mt-1.5 text-xs text-rose-300">
                        {errors.subject.message}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block font-mono text-[0.6rem] uppercase tracking-[0.18em] text-dim"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={6}
                      placeholder="Parlez-moi de votre projet, de vos besoins et de vos objectifs…"
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      className={cn(
                        FIELD_BASE,
                        'resize-none',
                        errors.message
                          ? 'border-rose-400/60 focus:border-rose-400'
                          : 'border-line/70 focus:border-cyan/50',
                      )}
                      {...register('message')}
                    />
                    {errors.message ? (
                      <p id="message-error" className="mt-1.5 text-xs text-rose-300">
                        {errors.message.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="company">Entreprise</label>
                    <input id="company" type="text" tabIndex={-1} autoComplete="off" {...register('company')} />
                  </div>

                  {status === 'error' ? (
                    <div className="flex items-start gap-2 rounded-xl border border-rose-400/30 bg-rose-400/[0.06] p-3 text-xs text-rose-200">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <p>
                        {serverError}{' '}
                        {site.email ? (
                          <a href={mailtoUrl()} className="underline underline-offset-2 hover:text-white">
                            Écrire directement par e-mail
                          </a>
                        ) : null}
                      </p>
                    </div>
                  ) : null}

                  <Magnetic className="w-full">
                    <button
                      type="submit"
                      disabled={isSubmitting || status === 'submitting'}
                      className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                      {isSubmitting || status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          {t.cta.sending}
                        </>
                      ) : (
                        <>
                          {t.cta.send}
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </Magnetic>

                  <p className="text-[0.68rem] leading-relaxed text-dim">
                    Vos informations restent confidentielles et servent uniquement à répondre à
                    votre demande.
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col gap-4">
              <div className="panel p-5 md:p-6">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-emerald-300">
                    {site.availability}
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {site.email ? (
                    <a
                      href={mailtoUrl()}
                      className="group flex items-center gap-3 rounded-xl border border-line/60 bg-white/[0.02] p-3 transition-colors hover:border-white/20 hover:bg-white/[0.04]"
                    >
                      <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 text-cyan">
                        <Mail className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[0.55rem] uppercase tracking-[0.18em] text-dim">
                          E-mail
                        </span>
                        <span className="block truncate text-sm text-ink group-hover:text-cyan">
                          {site.email}
                        </span>
                      </span>
                      <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ) : null}

                  {site.location ? (
                    <div className="flex items-center gap-3 rounded-xl border border-line/60 bg-white/[0.02] p-3">
                      <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 text-cyan">
                        <MapPin className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block font-mono text-[0.55rem] uppercase tracking-[0.18em] text-dim">
                          Localisation
                        </span>
                        <span className="block text-sm text-ink">{site.location}</span>
                      </span>
                    </div>
                  ) : null}

                  {site.phone ? (
                    <a
                      href={`tel:${site.phone}`}
                      className="flex items-center gap-3 rounded-xl border border-line/60 bg-white/[0.02] p-3 transition-colors hover:border-white/20 hover:bg-white/[0.04]"
                    >
                      <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 text-cyan">
                        <MessageSquare className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block font-mono text-[0.55rem] uppercase tracking-[0.18em] text-dim">
                          Téléphone
                        </span>
                        <span className="block text-sm text-ink">{site.phone}</span>
                      </span>
                    </a>
                  ) : null}
                </div>

                <div className="mt-5 border-t border-line/60 pt-4">
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-dim">
                    Réseaux
                  </p>
                  <SocialLinks className="mt-2.5" />
                </div>
              </div>

              <div className="panel flex-1 p-5 md:p-6">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-dim">
                  Comment ça se passe
                </p>
                <ol className="mt-4 space-y-4">
                  {STEPS.map((step, index) => (
                    <li key={step.title} className="flex gap-3">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.03] font-mono text-[0.6rem] text-cyan">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>
                        <span className="block text-sm font-medium text-ink">{step.title}</span>
                        <span className="block text-xs leading-relaxed text-dim">{step.text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

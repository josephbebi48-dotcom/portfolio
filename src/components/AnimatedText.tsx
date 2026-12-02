import { motion, useReducedMotion } from 'motion/react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  play?: boolean;
}

/** Révélation caractère par caractère, accessible (aria-label conservé). */
export function AnimatedText({
  text,
  className,
  delay = 0,
  stagger = 0.035,
  play = true,
}: AnimatedTextProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className} aria-label={text}>
      {text.split('').map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          aria-hidden="true"
          className="inline-block will-change-transform"
          initial={{ opacity: 0, y: '0.55em', rotateX: -40 }}
          animate={
            play
              ? { opacity: 1, y: 0, rotateX: 0 }
              : { opacity: 0, y: '0.55em', rotateX: -40 }
          }
          transition={{
            duration: 0.7,
            delay: delay + index * stagger,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
}

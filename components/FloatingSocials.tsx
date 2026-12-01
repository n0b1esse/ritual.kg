'use client';
import { motion } from 'motion/react';
import { INSTAGRAM_URL, WHATSAPP_NUMBER } from '@/lib/contact';

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

function SocialButton({
  href,
  label,
  delay,
  children,
}: {
  href: string;
  label: string;
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className="block h-12 w-12 rounded-[13px] shadow-stonedark outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
      initial={{ opacity: 0, y: 16, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
      whileHover={{ scale: 1.08, y: -2 }}
      whileTap={{ scale: 0.96 }}
    >
      {children}
    </motion.a>
  );
}

export default function FloatingSocials() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {/* Значок Instagram — как фирменный favicon */}
      <SocialButton href={INSTAGRAM_URL} label="Мы в Instagram — @ritual.kgz" delay={1.2}>
        <svg viewBox="0 0 24 24" className="h-12 w-12" aria-hidden="true">
          <defs>
            <linearGradient id="ig-favicon" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FEDA75" />
              <stop offset="25%" stopColor="#FA7E1E" />
              <stop offset="50%" stopColor="#D62976" />
              <stop offset="75%" stopColor="#962FBF" />
              <stop offset="100%" stopColor="#4F5BD5" />
            </linearGradient>
          </defs>
          <rect width="24" height="24" rx="6.5" fill="url(#ig-favicon)" />
          <rect
            x="5.2"
            y="5.2"
            width="13.6"
            height="13.6"
            rx="4.2"
            fill="none"
            stroke="#fff"
            strokeWidth="1.7"
          />
          <circle cx="12" cy="12" r="3.5" fill="none" stroke="#fff" strokeWidth="1.7" />
          <circle cx="16.8" cy="7.2" r="0.95" fill="#fff" />
        </svg>
      </SocialButton>

      {/* Значок WhatsApp — в том же стиле */}
      <SocialButton href={WHATSAPP_URL} label="Написать нам в WhatsApp" delay={1.35}>
        <svg viewBox="0 0 24 24" className="h-12 w-12" aria-hidden="true">
          <defs>
            <linearGradient id="wa-favicon" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#128C7E" />
              <stop offset="100%" stopColor="#25D366" />
            </linearGradient>
          </defs>
          <rect width="24" height="24" rx="6.5" fill="url(#wa-favicon)" />
          <path
            d="M12 2.9a9.1 9.1 0 0 0-7.84 13.79L3 21l4.45-1.16A9.1 9.1 0 1 0 12 2.9Z"
            fill="#fff"
          />
          <path
            d="M9.28 14.24c-.16-.08-.94-.46-1.09-.52-.15-.06-.26-.08-.37.09-.11.16-.43.54-.53.65-.1.12-.2.13-.37.05-.17-.08-.72-.27-1.37-.84-.51-.45-.85-1.01-.95-1.18-.1-.17-.01-.26.07-.34.07-.07.16-.19.25-.29.08-.09.11-.16.17-.28.06-.11.03-.2-.01-.28-.05-.08-.39-.94-.53-1.28-.14-.33-.28-.28-.38-.29h-.32c-.11 0-.29.04-.45.21-.16.16-.59.57-.59 1.39 0 .82.61 1.61.7 1.73.08.11 1.5 2.29 3.63 3.2.51.22.9.35 1.21.45.5.16.96.13 1.32.08.4-.06 1.24-.51 1.42-1.01.17-.5.17-.92.12-1.01-.05-.08-.19-.13-.4-.23Z"
            fill="#128C7E"
          />
        </svg>
      </SocialButton>
    </div>
  );
}

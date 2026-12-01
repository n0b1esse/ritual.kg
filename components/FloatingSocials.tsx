'use client';
import { motion } from 'motion/react';
import { INSTAGRAM_URL, WHATSAPP_NUMBER } from '@/lib/contact';

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

function SocialButton({
  href,
  label,
  delay,
  className = '',
  children,
}: {
  href: string;
  label: string;
  delay: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className={`block h-12 w-12 overflow-hidden rounded-[13px] shadow-stonedark outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 ${className}`}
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

      {/* Официальный favicon WhatsApp (https://www.whatsapp.com) */}
      <SocialButton
        href={WHATSAPP_URL}
        label="Написать нам в WhatsApp"
        delay={1.35}
        className="bg-white"
      >
        <svg viewBox="0 0 720 720" className="h-12 w-12" aria-hidden="true">
          <path
            fill="#25d366"
            d="M360,0C161.18,0,0,161.18,0,360c0,65.41,17.45,126.75,47.94,179.61L0,720l187.02-44.21c51.34,28.18,110.28,44.21,172.98,44.21,198.82,0,360-161.18,360-360S558.82,0,360,0ZM360,655.52c-60.17,0-116.13-17.98-162.82-48.87l-110.49,28.14,30.99-105.61c-33.53-47.93-53.2-106.26-53.2-169.19,0-163.21,132.31-295.52,295.52-295.52s295.52,132.31,295.52,295.52-132.31,295.52-295.52,295.52Z"
          />
          <path
            fill="#25d366"
            d="M444.35,407.52l87.1,41.06c4,1.88,6.56,5.94,6.2,10.34-.94,11.46-5.54,34.43-26.13,55.02-58.12,58.12-162.49-7.64-166.74-10.18-25.67-13.79-50.06-32.24-73.19-55.36-23.12-23.12-41.58-47.52-55.37-73.19-2.55-4.24-68.31-108.61-10.18-166.74,20.59-20.59,43.56-25.19,55.02-26.13,4.41-.36,8.46,2.2,10.34,6.2l41.07,87.1c1.94,4.12,1.09,9.02-2.13,12.24l-30.61,30.61c-6.62,6.62-8.56,16.93-4,25.11,11.17,20.03,26.19,39.32,43.59,57.07,17.75,17.4,37.04,32.43,57.07,43.59,8.18,4.56,18.48,2.62,25.11-4l30.61-30.61c3.22-3.22,8.12-4.08,12.24-2.13Z"
          />
        </svg>
      </SocialButton>
    </div>
  );
}

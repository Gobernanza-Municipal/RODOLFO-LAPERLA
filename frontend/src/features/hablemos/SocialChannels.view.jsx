import React from 'react';
import { portalMeta } from '@rodolfo-laperla/shared';

const SOCIAL_CHANNELS = [
  {
    name: 'WhatsApp',
    bg: '#25D366',
    href: portalMeta.redesSociales.whatsapp,
    svg: (
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406.008.578.016.188.008.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.328-.313.5-.156.172-.328.391-.469.531-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.125.688-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
    )
  },
  {
    name: 'Facebook',
    bg: '#1877F2',
    href: portalMeta.redesSociales.facebook,
    svg: (
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    )
  },
  {
    name: 'Instagram',
    bgGradient: 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
    href: portalMeta.redesSociales.instagram,
    svg: (
      <>
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" />
        <path d="M12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a4 4 0 110-8 4 4 0 010 8z" />
        <circle cx="18.406" cy="5.594" r="1.44" />
      </>
    )
  },
  {
    name: 'TikTok',
    bg: '#010101',
    href: portalMeta.redesSociales.tiktok,
    svg: (
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.34 0 .67.06.98.17v-3.5a6.37 6.37 0 00-.98-.08A6.34 6.34 0 003 15.28 6.34 6.34 0 009.34 21.6 6.34 6.34 0 0015.68 15.3V8.76a8.28 8.28 0 004.91 1.6V6.9a4.86 4.86 0 01-1-.21z" />
    )
  },
  {
    name: 'YouTube',
    bg: '#FF0000',
    href: portalMeta.redesSociales.youtube,
    svg: (
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    )
  },
  {
    name: 'X',
    bg: '#0F1419',
    href: portalMeta.redesSociales.x,
    svg: (
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    )
  }
];

export function SocialChannelsBar() {
  return (
    <div className="rounded-3xl border border-[#04213C]/10 bg-white p-5 text-center shadow-lg">
      <div className="flex items-center justify-center gap-3">
        <span className="h-0.5 w-10 bg-[#F5B800]" aria-hidden="true" />
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#04213C]">Síguenos en redes sociales</p>
        <span className="h-0.5 w-10 bg-[#F5B800]" aria-hidden="true" />
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        {SOCIAL_CHANNELS.map((social) => (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Seguir en ${social.name}`}
            title={`${social.name} oficial — Municipalidad de La Perla`}
            style={social.bgGradient ? { background: social.bgGradient } : { backgroundColor: social.bg }}
            className="touch-target m-btn flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:scale-110"
          >
            <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              {social.svg}
            </svg>
          </a>
        ))}
      </div>
    </div>
  );
}

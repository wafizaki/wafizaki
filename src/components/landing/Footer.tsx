'use client';

import { Check, Copy, Mail } from 'lucide-react';
import React, { useState } from 'react';

const EMAIL = 'wafizakihanif@gmail.com';

const Footer = () => {
  const year = new Date().getFullYear();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer
      id='contact'
      className='border-t border-white/[0.06] bg-[#09090b] py-16'
    >
      <div className='layout'>
        <div className='bento-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6'>
          {/* Left: Sign-off */}
          <div className='space-y-2 max-w-md'>
            <span className='mono-label'>
              <span className='text-emerald-400'>04</span>
              <span>/</span>
              <span>Contact</span>
            </span>
            <h2
              className='text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50'
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              Let&apos;s build something reliable.
            </h2>
            <p className='text-sm text-zinc-400 leading-relaxed'>
              Software Engineer focused on full-stack web applications, Java
              (Spring Boot) &amp; Oracle backends, and React / Next.js systems.
            </p>
          </div>

          {/* Right: Actions + socials */}
          <div className='flex flex-col items-start md:items-end gap-4'>
            <div className='flex flex-wrap items-center gap-2.5'>
              <a
                href={`mailto:${EMAIL}`}
                className='inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-white transition-colors'
              >
                <Mail className='h-4 w-4' />
                <span>{EMAIL}</span>
              </a>
              <button
                type='button'
                onClick={handleCopy}
                className='inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm font-medium text-zinc-200 hover:border-white/25 hover:bg-white/[0.08] transition-all cursor-pointer'
              >
                {copied ? (
                  <>
                    <Check className='h-4 w-4 text-emerald-400' />
                    <span className='text-emerald-300'>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className='h-4 w-4 text-zinc-400' />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className='flex items-center gap-5 text-xs font-medium text-zinc-500'>
              <a
                href='https://github.com/wafizaki'
                target='_blank'
                rel='noopener noreferrer'
                className='hover:text-zinc-100 transition-colors'
              >
                GitHub
              </a>
              <a
                href='https://linkedin.com/in/wafizakih'
                target='_blank'
                rel='noopener noreferrer'
                className='hover:text-zinc-100 transition-colors'
              >
                LinkedIn
              </a>
              <span className='text-zinc-700'>·</span>
              <span className='text-zinc-500'>© {year} Wafi Zaki</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

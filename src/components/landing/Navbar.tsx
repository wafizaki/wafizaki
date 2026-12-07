'use client';

import { Check, Copy, Mail, Menu, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';

const EMAIL = 'wafizakihanif@gmail.com';

const navLinks = [
  { label: 'About', href: '#about', index: '01' },
  { label: 'Work', href: '#work', index: '02' },
  { label: 'Contact', href: '#contact', index: '03' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <header className='fixed top-0 left-0 right-0 z-50 px-4 pt-4 pointer-events-none'>
      <nav
        className={`mx-auto max-w-4xl pointer-events-auto flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 border ${
          scrolled
            ? 'bg-[#111114]/90 backdrop-blur-xl border-white/15 shadow-[0_12px_36px_rgba(0,0,0,0.55)]'
            : 'bg-[#111114]/70 backdrop-blur-md border-white/[0.08]'
        }`}
      >
        {/* Brand mark */}
        <a
          href='#'
          className='group flex items-center gap-2.5 text-zinc-100 font-semibold text-sm tracking-tight no-underline'
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          <span className='relative flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 border border-white/15 text-xs font-bold text-zinc-100 transition-colors group-hover:border-emerald-400/50'>
            W
            <span className='absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-[#111114]' />
          </span>
          <span>Wafi Zaki</span>
        </a>

        {/* Desktop links */}
        <div className='hidden md:flex items-center gap-6'>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className='group flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors'
            >
              <span className='font-mono-code text-[10px] text-zinc-600 group-hover:text-emerald-400 transition-colors'>
                {link.index}
              </span>
              <span>{link.label}</span>
            </a>
          ))}
        </div>

        {/* Desktop actions */}
        <div className='hidden md:flex items-center gap-2'>
          <button
            type='button'
            onClick={handleCopyEmail}
            className='inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-white/20 hover:bg-white/[0.06] hover:text-white transition-all cursor-pointer'
            title='Copy email address'
          >
            {copied ? (
              <>
                <Check className='h-3.5 w-3.5 text-emerald-400' />
                <span className='text-emerald-300'>Copied</span>
              </>
            ) : (
              <>
                <Copy className='h-3.5 w-3.5 text-zinc-400' />
                <span>Copy Email</span>
              </>
            )}
          </button>
          <a
            href={`mailto:${EMAIL}`}
            className='inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-white transition-colors'
          >
            <Mail className='h-3.5 w-3.5' />
            <span>Hire Me</span>
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type='button'
          onClick={() => setMenuOpen((prev) => !prev)}
          className='md:hidden inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 hover:text-white'
          aria-label='Toggle menu'
        >
          {menuOpen ? <X className='h-4 w-4' /> : <Menu className='h-4 w-4' />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className='md:hidden mx-auto mt-2 max-w-4xl pointer-events-auto rounded-2xl border border-white/10 bg-[#111114]/95 backdrop-blur-xl p-4 flex flex-col gap-3 shadow-2xl'>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className='flex items-center justify-between rounded-xl px-3 py-2 text-sm text-zinc-300 hover:bg-white/[0.04] hover:text-white transition-colors'
            >
              <span>{link.label}</span>
              <span className='font-mono-code text-xs text-zinc-500'>
                {link.index}
              </span>
            </a>
          ))}
          <div className='flex items-center gap-2 pt-2 border-t border-white/10'>
            <button
              type='button'
              onClick={handleCopyEmail}
              className='flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] py-2 text-xs font-medium text-zinc-200'
            >
              {copied ? (
                <>
                  <Check className='h-3.5 w-3.5 text-emerald-400' />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className='h-3.5 w-3.5' />
                  <span>Copy Email</span>
                </>
              )}
            </button>
            <a
              href={`mailto:${EMAIL}`}
              className='flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-zinc-100 py-2 text-xs font-semibold text-zinc-950'
            >
              <Mail className='h-3.5 w-3.5' />
              <span>Hire Me</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

'use client';

import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Database,
  Globe2,
  Layers,
  Terminal,
} from 'lucide-react';
import React from 'react';

const snapshotRows = [
  {
    icon: Layers,
    label: 'Frontend & UI',
    value: 'React · Next.js · TypeScript',
  },
  {
    icon: Database,
    label: 'Backend & Databases',
    value: 'Java · Spring Boot · Oracle',
  },
  {
    icon: Globe2,
    label: 'Spatial & 3D Web',
    value: 'Leaflet · React Three Fiber',
  },
  {
    icon: Cpu,
    label: 'Systems & R&D',
    value: 'ERP · SSO / RBAC · ML & Game Dev',
  },
];

const featuredQuickLinks = [
  { id: '01', name: 'Palm Count', tag: 'GIS + 3D', href: '#work' },
  { id: '02', name: 'ITS ERP', tag: 'Next.js · RBAC', href: '#work' },
  { id: '03', name: 'Portal SSO', tag: 'Auth Layer', href: '#work' },
];

const HeroSection = () => {
  return (
    <section className='relative overflow-hidden bg-[#09090b] pt-28 pb-20 md:pt-36 md:pb-28'>
      {/* Subtle radial-masked grid */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 bento-grid-bg [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_40%,transparent_100%)]'
      />

      <div className='layout relative z-10'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center'>
          {/* Left column: Identity & Primary CTAs */}
          <div className='lg:col-span-7 flex flex-col items-start gap-6'>
            {/* Availability status badge */}
            <div className='inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3 py-1 text-xs font-medium text-emerald-300'>
              <span className='relative flex h-2 w-2'>
                <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75' />
                <span className='relative inline-flex rounded-full h-2 w-2 bg-emerald-400' />
              </span>
              <span className='font-mono-code tracking-tight'>
                Software Engineer · Available for opportunities
              </span>
            </div>

            {/* Display title */}
            <div className='space-y-4'>
              <h1
                className='text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-50 leading-[1.08]'
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                Wafi Zaki.
                <span className='block text-zinc-400 font-medium mt-1'>
                  Engineering reliable full-stack systems.
                </span>
              </h1>
              <p className='text-base md:text-lg text-zinc-400 max-w-xl leading-relaxed'>
                I build{' '}
                <span className='text-zinc-100 font-medium'>
                  end-to-end web applications and enterprise backends
                </span>{' '}
                with React, Next.js, Java (Spring Boot), and Oracle / PostgreSQL
                — alongside 3D GIS dashboards, ERP/SSO systems, game dev, and
                machine learning.
              </p>
            </div>

            {/* CTAs */}
            <div className='flex flex-wrap items-center gap-3 pt-1'>
              <a
                href='#work'
                className='inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-white transition-all shadow-sm'
              >
                <span>View Selected Work</span>
                <ArrowRight className='h-4 w-4' />
              </a>
              <a
                href='#about'
                className='inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#111114] px-5 py-2.5 text-sm font-medium text-zinc-200 hover:border-white/20 hover:bg-[#18181c] transition-all'
              >
                <span>About &amp; Stack</span>
              </a>
            </div>

            {/* Social / direct links */}
            <div className='flex flex-wrap items-center gap-5 pt-2 text-xs font-medium text-zinc-500'>
              <a
                href='https://github.com/wafizaki'
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-1.5 hover:text-zinc-100 transition-colors'
              >
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='15'
                  height='15'
                  viewBox='0 0 24 24'
                  fill='currentColor'
                >
                  <path d='M12 0C5.37 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.6.113.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z' />
                </svg>
                <span>github.com/wafizaki</span>
              </a>
              <span className='h-3 w-px bg-white/10' />
              <a
                href='https://linkedin.com/in/wafizakih'
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-1.5 hover:text-zinc-100 transition-colors'
              >
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='14'
                  height='14'
                  viewBox='0 0 24 24'
                  fill='currentColor'
                >
                  <path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' />
                </svg>
                <span>linkedin.com/in/wafizakih</span>
              </a>
              <span className='h-3 w-px bg-white/10' />
              <a
                href='mailto:wafizakihanif@gmail.com'
                className='font-mono-code hover:text-emerald-300 transition-colors'
              >
                wafizakihanif@gmail.com
              </a>
            </div>
          </div>

          {/* Right column: Engineering Snapshot Bento Panel */}
          <div className='lg:col-span-5'>
            <div className='bento-card p-5 sm:p-6 flex flex-col gap-5'>
              {/* Terminal-style header bar */}
              <div className='flex items-center justify-between border-b border-white/[0.07] pb-3.5'>
                <div className='flex items-center gap-2'>
                  <Terminal className='h-4 w-4 text-zinc-400' />
                  <span className='font-mono-code text-xs text-zinc-300'>
                    system.overview
                  </span>
                </div>
                <span className='font-mono-code text-[11px] rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-emerald-300'>
                  6 SHIPPED
                </span>
              </div>

              {/* Capability breakdown */}
              <div className='space-y-3'>
                {snapshotRows.map((row) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={row.label}
                      className='flex items-center justify-between gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] px-3.5 py-2.5'
                    >
                      <div className='flex items-center gap-2.5 min-w-0'>
                        <Icon className='h-4 w-4 shrink-0 text-indigo-400' />
                        <span className='text-xs font-medium text-zinc-200 truncate'>
                          {row.label}
                        </span>
                      </div>
                      <span className='font-mono-code text-[11px] text-zinc-400 text-right shrink-0'>
                        {row.value}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Quick project jump list */}
              <div className='border-t border-white/[0.07] pt-4'>
                <span className='font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 block mb-2.5'>
                  Flagship Systems
                </span>
                <div className='grid grid-cols-3 gap-2'>
                  {featuredQuickLinks.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      className='group rounded-xl border border-white/[0.07] bg-white/[0.02] p-2.5 hover:border-white/20 hover:bg-white/[0.05] transition-all'
                    >
                      <div className='flex items-center justify-between text-[10px] font-mono-code text-zinc-500'>
                        <span>{item.id}</span>
                        <ArrowUpRight className='h-3 w-3 opacity-0 group-hover:opacity-100 text-zinc-200 transition-opacity' />
                      </div>
                      <div className='mt-1 text-xs font-semibold text-zinc-100 truncate'>
                        {item.name}
                      </div>
                      <div className='text-[10px] text-zinc-500 truncate'>
                        {item.tag}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

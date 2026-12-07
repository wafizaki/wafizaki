'use client';

import { Code2, Database, Layers3 } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

const stackGroups = [
  {
    icon: Code2,
    category: 'Frontend & UI',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    icon: Database,
    category: 'Backend & Databases',
    items: [
      'Java',
      'Spring Boot',
      'Spring',
      'Node.js',
      'Oracle',
      'PostgreSQL',
      'Python',
      'SSO / RBAC',
    ],
  },
  {
    icon: Layers3,
    category: '3D, GIS & R&D',
    items: ['Leaflet', 'React Three Fiber', 'GIS Mapping', 'Game Dev'],
  },
];

const proofMetrics = [
  {
    value: '7+',
    label: 'Systems Shipped',
    detail: 'Enterprise ticketing, GIS, ERP & SSO',
  },
  {
    value: '3+ yrs',
    label: 'Engineering Experience',
    detail: 'Full-stack web, APIs & databases',
  },
  {
    value: '5',
    label: 'Industry Domains',
    detail: 'Energy/LNG, GIS, ERP, IoT & Healthcare',
  },
];

const ProfileSection = () => {
  return (
    <section
      id='about'
      className='relative py-20 md:py-24 bg-[#09090b] border-t border-white/[0.06]'
    >
      <div className='layout'>
        {/* Section header */}
        <div className='flex flex-col gap-3 mb-10'>
          <span className='mono-label'>
            <span className='text-emerald-400'>01</span>
            <span>/</span>
            <span>About</span>
          </span>
          <h2
            className='text-3xl md:text-4xl font-bold tracking-tight text-zinc-50'
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            Building full-stack systems that scale cleanly.
          </h2>
        </div>

        {/* 12-col Bento Grid */}
        <div className='grid grid-cols-1 md:grid-cols-12 gap-4'>
          {/* Tile 1: Clean Portrait Frame */}
          <div className='md:col-span-4 bento-card overflow-hidden flex flex-col justify-between min-h-[340px]'>
            <div className='relative flex-1 min-h-[270px] bg-gradient-to-b from-zinc-900 to-[#0d0d10]'>
              <Image
                src='/images/wafi-nobg.png'
                alt='Wafi Zaki — Software Engineer'
                fill
                className='object-cover object-top'
                sizes='(max-width: 768px) 100vw, 380px'
              />
            </div>
            <div className='flex items-center justify-between border-t border-white/[0.07] bg-[#111114] px-4 py-3'>
              <div>
                <p className='text-sm font-semibold text-zinc-100'>Wafi Zaki</p>
                <p className='text-xs text-zinc-500'>Software Engineer</p>
              </div>
              <span className='font-mono-code text-[11px] rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-zinc-400'>
                ITS · ID
              </span>
            </div>
          </div>

          {/* Tile 2: Bio & Engineering Philosophy */}
          <div className='md:col-span-5 bento-card p-6 flex flex-col justify-between gap-6'>
            <div className='space-y-4'>
              <span className='font-mono-code text-[11px] uppercase tracking-wider text-zinc-500'>
                Engineering Profile
              </span>
              <p className='text-sm md:text-base text-zinc-300 leading-relaxed'>
                I&apos;m a{' '}
                <span className='text-zinc-50 font-medium'>
                  Software Engineer
                </span>{' '}
                working across the full stack — pairing responsive interfaces in{' '}
                <span className='text-indigo-300 font-medium'>React</span> and{' '}
                <span className='text-indigo-300 font-medium'>Next.js</span>{' '}
                with enterprise backends in{' '}
                <span className='text-emerald-300 font-medium'>
                  Java (Spring / Spring Boot)
                </span>
                , <span className='text-emerald-300 font-medium'>Oracle</span>,
                and{' '}
                <span className='text-emerald-300 font-medium'>PostgreSQL</span>
                .
              </p>
              <p className='text-sm md:text-base text-zinc-400 leading-relaxed'>
                From IT ticketing and project management backends at Badak LNG
                to interactive 3D plantation mapping, IoT dashboards, ERP
                modules, and SSO portals, I care about clean architecture,
                reliable data flows, and thoughtful UX — alongside exploring
                machine learning and game development.
              </p>
            </div>

            <div className='flex flex-wrap items-center gap-2 pt-4 border-t border-white/[0.07]'>
              <span className='font-mono-code text-[11px] text-zinc-500 mr-1'>
                Focus:
              </span>
              {[
                'Full-Stack Systems',
                'Backend & DBs',
                'UI Architecture',
                'Spatial Web',
              ].map((item) => (
                <span
                  key={item}
                  className='text-[11px] font-medium rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-zinc-300'
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Tile 3: Concrete Proof Metrics */}
          <div className='md:col-span-3 bento-card p-6 flex flex-col justify-between gap-4'>
            <span className='font-mono-code text-[11px] uppercase tracking-wider text-zinc-500'>
              Track Record
            </span>
            <div className='flex flex-col gap-4 my-auto'>
              {proofMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className='rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5'
                >
                  <div
                    className='text-2xl font-bold text-zinc-50'
                    style={{ fontFamily: 'var(--font-space-grotesk)' }}
                  >
                    {metric.value}
                  </div>
                  <div className='text-xs font-medium text-zinc-200 mt-0.5'>
                    {metric.label}
                  </div>
                  <div className='text-[11px] text-zinc-500 mt-0.5'>
                    {metric.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tile 4: Grouped Tech Stack Matrix */}
          <div className='md:col-span-12 bento-card p-6'>
            <div className='flex items-center justify-between mb-4'>
              <span className='font-mono-code text-[11px] uppercase tracking-wider text-zinc-500'>
                Technical Stack
              </span>
              <span className='font-mono-code text-[11px] text-zinc-600'>
                Production &amp; R&amp;D
              </span>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
              {stackGroups.map((group) => {
                const Icon = group.icon;
                return (
                  <div
                    key={group.category}
                    className='rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 flex flex-col gap-3'
                  >
                    <div className='flex items-center gap-2 text-xs font-semibold text-zinc-200'>
                      <Icon className='h-4 w-4 text-emerald-400' />
                      <span>{group.category}</span>
                    </div>
                    <div className='flex flex-wrap gap-1.5'>
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className='font-mono-code text-[11px] rounded-md border border-white/10 bg-[#09090b] px-2.5 py-1 text-zinc-300'
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;

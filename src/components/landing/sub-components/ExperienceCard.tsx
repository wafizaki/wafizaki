'use client';

import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

export type ProjectCategory = 'GIS & IoT' | 'Enterprise & Auth' | 'Events';

export type ExperienceCardProps = {
  index?: string;
  title: string;
  role?: string;
  category?: ProjectCategory;
  description: string;
  features: string[];
  contributions: string[];
  imageSrc: string;
  imageAlt: string;
  tags: string[];
  accentColor?: 'indigo' | 'teal' | 'violet' | 'emerald';
  variant?: 'featured' | 'compact';
  onInspect?: () => void;
  'data-aos'?: string;
  'data-aos-delay'?: string;
};

const accentDotMap = {
  indigo: 'bg-indigo-400',
  teal: 'bg-teal-400',
  violet: 'bg-violet-400',
  emerald: 'bg-emerald-400',
};

const ExperienceCard = ({
  index,
  title,
  role,
  category,
  description,
  features,
  contributions,
  imageSrc,
  imageAlt,
  tags,
  accentColor = 'emerald',
  variant = 'compact',
  onInspect,
}: ExperienceCardProps) => {
  const dotClass = accentDotMap[accentColor];

  if (variant === 'featured') {
    return (
      <article className='bento-card group overflow-hidden grid grid-cols-1 lg:grid-cols-12'>
        {/* Left: Showcase image */}
        <div className='lg:col-span-6 relative min-h-[240px] lg:min-h-[340px] bg-zinc-950 overflow-hidden border-b lg:border-b-0 lg:border-r border-white/[0.07]'>
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className='object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]'
            sizes='(max-width: 1024px) 100vw, 560px'
          />
          <div className='absolute inset-0 bg-gradient-to-t from-[#09090b]/80 via-transparent to-transparent' />
          <div className='absolute top-4 left-4 flex items-center gap-2'>
            {index && (
              <span className='font-mono-code text-[11px] rounded-md border border-white/15 bg-[#09090b]/80 backdrop-blur-md px-2 py-0.5 text-zinc-200'>
                {index}
              </span>
            )}
            {category && (
              <span className='font-mono-code text-[11px] rounded-md border border-white/15 bg-[#09090b]/80 backdrop-blur-md px-2.5 py-0.5 text-zinc-300'>
                {category}
              </span>
            )}
          </div>
        </div>

        {/* Right: Structured breakdown */}
        <div className='lg:col-span-6 p-6 sm:p-7 flex flex-col justify-between gap-5'>
          <div className='space-y-4'>
            <div className='flex items-start justify-between gap-4'>
              <div>
                <div className='flex items-center gap-2 mb-1.5'>
                  <span className={`h-2 w-2 rounded-full ${dotClass}`} />
                  <span className='font-mono-code text-[11px] uppercase tracking-wider text-zinc-400'>
                    {role ?? 'Featured Project'}
                  </span>
                </div>
                <h3
                  className='text-2xl font-bold tracking-tight text-zinc-50'
                  style={{ fontFamily: 'var(--font-space-grotesk)' }}
                >
                  {title}
                </h3>
              </div>

              {onInspect && (
                <button
                  type='button'
                  onClick={onInspect}
                  className='inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-white/25 hover:bg-white/[0.08] transition-all shrink-0 cursor-pointer'
                >
                  <span>Case Study</span>
                  <ArrowUpRight className='h-3.5 w-3.5' />
                </button>
              )}
            </div>

            <p className='text-sm text-zinc-400 leading-relaxed'>
              {description}
            </p>

            {/* Primary contributions preview */}
            <div className='space-y-2 pt-1'>
              <span className='font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 block'>
                Key Contributions
              </span>
              <ul className='space-y-1.5'>
                {contributions.slice(0, 2).map((item, idx) => (
                  <li
                    key={idx}
                    className='flex items-start gap-2 text-xs sm:text-sm text-zinc-300 leading-relaxed'
                  >
                    <span className='font-mono-code text-emerald-400 mt-0.5 shrink-0'>
                      ›
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tech stack tags */}
          <div className='flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.07]'>
            <div className='flex flex-wrap gap-1.5'>
              {tags.map((tag) => (
                <span
                  key={tag}
                  className='font-mono-code text-[11px] rounded-md border border-white/10 bg-[#09090b] px-2.5 py-0.5 text-zinc-300'
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className='font-mono-code text-[11px] text-zinc-500'>
              {features.length} features
            </span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className='bento-card group overflow-hidden flex flex-col justify-between h-full'>
      <div>
        {/* Image frame */}
        <div
          className='relative w-full bg-zinc-950 overflow-hidden border-b border-white/[0.07]'
          style={{ aspectRatio: '16/10' }}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className='object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]'
            sizes='(max-width: 768px) 100vw, 560px'
          />
          <div className='absolute inset-0 bg-gradient-to-t from-[#09090b]/75 via-transparent to-transparent' />
          <div className='absolute top-3.5 left-3.5 flex items-center gap-2'>
            {index && (
              <span className='font-mono-code text-[11px] rounded-md border border-white/15 bg-[#09090b]/80 backdrop-blur-md px-2 py-0.5 text-zinc-200'>
                {index}
              </span>
            )}
            {category && (
              <span className='font-mono-code text-[11px] rounded-md border border-white/15 bg-[#09090b]/80 backdrop-blur-md px-2 py-0.5 text-zinc-300'>
                {category}
              </span>
            )}
          </div>
        </div>

        {/* Body */}
        <div className='p-5 sm:p-6 space-y-3'>
          <div className='flex items-start justify-between gap-3'>
            <div>
              <div className='flex items-center gap-2 mb-1'>
                <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
                <span className='font-mono-code text-[11px] text-zinc-500'>
                  {role ?? 'Web System'}
                </span>
              </div>
              <h3
                className='text-xl font-bold tracking-tight text-zinc-50'
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                {title}
              </h3>
            </div>

            {onInspect && (
              <button
                type='button'
                onClick={onInspect}
                className='inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-white/25 hover:bg-white/[0.08] transition-all shrink-0 cursor-pointer'
              >
                <span>Details</span>
                <ArrowUpRight className='h-3.5 w-3.5' />
              </button>
            )}
          </div>

          <p className='text-sm text-zinc-400 leading-relaxed line-clamp-3'>
            {description}
          </p>

          {/* Top contribution */}
          {contributions[0] && (
            <p className='text-xs text-zinc-300 leading-relaxed border-l-2 border-white/15 pl-3'>
              {contributions[0]}
            </p>
          )}
        </div>
      </div>

      {/* Footer tags */}
      <div className='px-5 sm:px-6 pb-5 pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2'>
        <div className='flex flex-wrap gap-1.5'>
          {tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className='font-mono-code text-[11px] rounded-md border border-white/10 bg-[#09090b] px-2 py-0.5 text-zinc-300'
            >
              {tag}
            </span>
          ))}
        </div>
        <span className='font-mono-code text-[11px] text-zinc-500'>
          {features.length} features
        </span>
      </div>
    </article>
  );
};

export default ExperienceCard;

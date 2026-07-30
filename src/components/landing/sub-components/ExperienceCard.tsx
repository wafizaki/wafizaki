import Image from 'next/image';
import React from 'react';

export type ExperienceCardProps = {
  title: string;
  description: string;
  features: string[];
  contributions: string[];
  imageSrc: string;
  imageAlt: string;
  tags: string[];
  accentColor?: 'indigo' | 'teal' | 'violet' | 'emerald';
  'data-aos'?: string;
  'data-aos-delay'?: string;
};

const accentMap = {
  indigo: {
    border: 'border-t-[#6366f1]',
    glow: 'rgba(99, 102, 241, 0.15)',
    tagBg: 'rgba(99, 102, 241, 0.12)',
    tagBorder: 'rgba(99, 102, 241, 0.3)',
    tagColor: '#818cf8',
    bullet: 'text-[#6366f1]',
    featureLabel: 'text-[#6366f1]',
    labelTag: 'bg-[#6366f1]/15 border-[#6366f1]/30 text-[#818cf8]',
  },
  teal: {
    border: 'border-t-[#2dd4bf]',
    glow: 'rgba(45, 212, 191, 0.12)',
    tagBg: 'rgba(45, 212, 191, 0.1)',
    tagBorder: 'rgba(45, 212, 191, 0.3)',
    tagColor: '#5eead4',
    bullet: 'text-[#2dd4bf]',
    featureLabel: 'text-[#2dd4bf]',
    labelTag: 'bg-[#2dd4bf]/15 border-[#2dd4bf]/30 text-[#5eead4]',
  },
  violet: {
    border: 'border-t-[#a78bfa]',
    glow: 'rgba(167, 139, 250, 0.12)',
    tagBg: 'rgba(167, 139, 250, 0.1)',
    tagBorder: 'rgba(167, 139, 250, 0.3)',
    tagColor: '#c4b5fd',
    bullet: 'text-[#a78bfa]',
    featureLabel: 'text-[#a78bfa]',
    labelTag: 'bg-[#a78bfa]/15 border-[#a78bfa]/30 text-[#c4b5fd]',
  },
  emerald: {
    border: 'border-t-[#34d399]',
    glow: 'rgba(52, 211, 153, 0.12)',
    tagBg: 'rgba(52, 211, 153, 0.1)',
    tagBorder: 'rgba(52, 211, 153, 0.3)',
    tagColor: '#6ee7b7',
    bullet: 'text-[#34d399]',
    featureLabel: 'text-[#34d399]',
    labelTag: 'bg-[#34d399]/15 border-[#34d399]/30 text-[#6ee7b7]',
  },
};

const ExperienceCard = ({
  title,
  description,
  features,
  contributions,
  imageSrc,
  imageAlt,
  tags,
  accentColor = 'indigo',
  ...aosProps
}: ExperienceCardProps) => {
  const accent = accentMap[accentColor];

  return (
    <div
      className={`exp-card group w-full flex flex-col ${accent.border}`}
      {...(aosProps as Record<string, string>)}
    >
      {/* ── Full-width image showcase ── */}
      <div
        className='relative w-full overflow-hidden'
        style={{ aspectRatio: '16/9' }}
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className='object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]'
          sizes='(max-width: 768px) 100vw, 1152px'
        />
        {/* Bottom fade into card body */}
        <div className='absolute inset-0 bg-gradient-to-t from-[#0f1629] via-[#0f1629]/10 to-transparent' />

        {/* Floating tech tags on top of the image */}
        <div className='absolute bottom-4 left-4 flex flex-wrap gap-1.5'>
          {tags.map((tag) => (
            <span
              key={tag}
              className='text-[0.65rem] font-semibold tracking-wide px-2.5 py-0.5 rounded-full backdrop-blur-md border'
              style={{
                background: accent.tagBg,
                borderColor: accent.tagBorder,
                color: accent.tagColor,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* ── Content panel ── */}
      <div className='flex flex-col md:flex-row gap-6 p-6 md:p-8'>
        {/* Left: title + description */}
        <div className='flex-1 flex flex-col gap-3'>
          <h3 className='display-sm text-[#f0f4ff]'>{title}</h3>
          <p className='text-[#94a3b8] text-sm leading-relaxed'>
            {description}
          </p>

          {/* Features */}
          <div className='mt-2'>
            <span
              className='text-[0.65rem] font-bold uppercase tracking-widest block mb-2'
              style={{ color: accent.featureLabel }}
            >
              Key Features
            </span>
            <div className='flex flex-wrap gap-1.5'>
              {features.map((f) => (
                <span
                  key={f}
                  className='text-[0.65rem] font-medium px-2.5 py-0.5 rounded-full border'
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    borderColor: 'rgba(255,255,255,0.1)',
                    color: '#94a3b8',
                  }}
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className='hidden md:block w-px bg-white/5 self-stretch' />
        <div className='block md:hidden h-px bg-white/5' />

        {/* Right: contributions */}
        <div className='md:w-72 lg:w-80 shrink-0'>
          <span className='text-[0.65rem] font-bold uppercase tracking-widest block mb-3 text-[#475569]'>
            My Contribution
          </span>
          <ul className='space-y-2.5'>
            {contributions.map((c, i) => (
              <li key={i} className='flex gap-2.5 text-sm text-[#94a3b8]'>
                <span className={`font-bold mt-0.5 shrink-0 ${accent.bullet}`}>
                  ›
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;

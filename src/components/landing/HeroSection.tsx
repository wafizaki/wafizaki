'use client';
import React from 'react';

const HeroSection = () => {
  return (
    <section className='relative min-h-screen flex items-center justify-center overflow-hidden bg-[#090d1f] grid-bg'>
      {/* ---- Ambient orbs ---- */}
      <div
        aria-hidden='true'
        className='orb orb-indigo absolute top-[-10%] right-[-5%] w-[600px] h-[600px] opacity-50'
        style={{ animationDelay: '0s' }}
      />
      <div
        aria-hidden='true'
        className='orb orb-teal absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] opacity-40'
        style={{ animationDelay: '2s' }}
      />
      <div
        aria-hidden='true'
        className='orb orb-violet absolute top-[40%] left-[30%] w-[300px] h-[300px] opacity-30'
        style={{ animationDelay: '4s' }}
      />

      {/* ---- Spinning accent ring ---- */}
      <div
        aria-hidden='true'
        className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none'
        style={{
          border: '1px solid rgba(99,102,241,0.08)',
          animation: 'spin-slow 30s linear infinite',
        }}
      />
      <div
        aria-hidden='true'
        className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none'
        style={{
          border: '1px solid rgba(45,212,191,0.06)',
          animation: 'spin-slow 20s linear infinite reverse',
        }}
      />

      {/* ---- Main content ---- */}
      <div className='layout relative z-10 flex flex-col items-center text-center gap-8 py-32'>
        {/* Role badge */}
        <div
          data-aos='fade-down'
          data-aos-duration='600'
          className='section-label'
        >
          Frontend Software Engineer
        </div>

        {/* Name display */}
        <h1
          data-aos='fade-up'
          data-aos-duration='700'
          data-aos-delay='100'
          className='display-xl glow-text'
        >
          Wafi Zaki
        </h1>

        {/* Tagline */}
        <p
          data-aos='fade-up'
          data-aos-duration='700'
          data-aos-delay='200'
          className='text-[#94a3b8] text-lg md:text-xl max-w-2xl leading-relaxed'
        >
          I build{' '}
          <span className='text-[#818cf8] font-semibold'>clean, engaging</span>{' '}
          and{' '}
          <span className='text-[#2dd4bf] font-semibold'>
            responsive web apps
          </span>{' '}
          with React & Next.js — with a side of game dev and machine learning.
        </p>

        {/* CTA row */}
        <div
          data-aos='fade-up'
          data-aos-duration='700'
          data-aos-delay='300'
          className='flex flex-wrap items-center justify-center gap-4'
        >
          <a href='#work' className='btn-primary'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='16'
              height='16'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2.5'
              strokeLinecap='round'
              strokeLinejoin='round'
            >
              <path d='M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z' />
              <path d='M14 2v4a2 2 0 0 0 2 2h4' />
            </svg>
            View My Work
          </a>
          <a href='#about' className='btn-ghost'>
            About Me
          </a>
        </div>

        {/* Social row */}
        <div
          data-aos='fade-up'
          data-aos-duration='700'
          data-aos-delay='400'
          className='flex items-center gap-6'
        >
          <a
            href='https://github.com/wafizaki'
            target='_blank'
            rel='noopener noreferrer'
            aria-label='GitHub'
            className='text-[#475569] hover:text-[#818cf8] transition-colors duration-200'
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='22'
              height='22'
              viewBox='0 0 24 24'
              fill='currentColor'
            >
              <path d='M12 0C5.37 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.6.113.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z' />
            </svg>
          </a>
          <a
            href='https://linkedin.com/in/wafizakih'
            target='_blank'
            rel='noopener noreferrer'
            aria-label='LinkedIn'
            className='text-[#475569] hover:text-[#818cf8] transition-colors duration-200'
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='22'
              height='22'
              viewBox='0 0 24 24'
              fill='currentColor'
            >
              <path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' />
            </svg>
          </a>
          <div className='w-px h-4 bg-[#1e293b]' />
          <a
            href='mailto:wafizakihanif@gmail.com'
            className='text-[#475569] hover:text-[#2dd4bf] transition-colors duration-200 text-sm font-medium'
          >
            wafizakihanif@gmail.com
          </a>
        </div>
      </div>

      {/* ---- Scroll indicator ---- */}
      <div className='absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#334155]'>
        <span className='text-xs tracking-widest uppercase'>Scroll</span>
        <div className='w-px h-8 bg-gradient-to-b from-[#475569] to-transparent' />
      </div>
    </section>
  );
};

export default HeroSection;

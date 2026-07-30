'use client';
import Image from 'next/image';
import React from 'react';

const techStack = [
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'Node.js',
  'Python',
  'PostgreSQL',
];

const ProfileSection = () => {
  return (
    <section id='about' className='relative py-32 overflow-hidden bg-[#0f1629]'>
      {/* ---- Orbs ---- */}
      <div
        aria-hidden='true'
        className='orb orb-indigo absolute top-0 right-0 w-[400px] h-[400px] opacity-20'
      />
      <div
        aria-hidden='true'
        className='orb orb-teal absolute bottom-0 left-0 w-[350px] h-[350px] opacity-15'
      />

      {/* ---- Thin top line ---- */}
      <div className='absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#6366f1]/40 to-transparent' />

      <div className='layout relative z-10'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'>
          {/* ---- Left: Image ---- */}
          <div
            data-aos='fade-right'
            data-aos-duration='800'
            className='relative flex justify-center'
          >
            {/* Outer glow ring */}
            <div className='relative'>
              <div
                className='absolute inset-0 rounded-full blur-2xl opacity-40'
                style={{
                  background:
                    'radial-gradient(circle, rgba(99,102,241,0.6) 0%, rgba(45,212,191,0.3) 60%, transparent 80%)',
                }}
              />
              {/* Spinning border */}
              <div
                className='absolute -inset-2 rounded-full animate-spin-slow pointer-events-none'
                style={{
                  background:
                    'conic-gradient(from 0deg, #6366f1, #2dd4bf, transparent, #6366f1)',
                  padding: '1px',
                  borderRadius: '9999px',
                  opacity: 0.6,
                }}
              />
              {/* Photo container */}
              <div className='relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-white/10'>
                <Image
                  src='/images/wafi-nobg.png'
                  alt='Wafi Zaki — Frontend Engineer'
                  fill
                  className='object-cover object-top scale-110'
                  sizes='(max-width: 768px) 288px, 320px'
                />
              </div>
            </div>
          </div>

          {/* ---- Right: Bio ---- */}
          <div className='flex flex-col gap-6'>
            <div data-aos='fade-left' data-aos-duration='600'>
              <span className='section-label'>About Me</span>
            </div>

            <h2
              data-aos='fade-left'
              data-aos-duration='700'
              data-aos-delay='100'
              className='display-md text-[#f0f4ff]'
            >
              Building interfaces that{' '}
              <span className='glow-text'>feel alive</span>
            </h2>

            <div
              data-aos='fade-left'
              data-aos-duration='700'
              data-aos-delay='200'
              className='space-y-4 text-[#94a3b8] leading-relaxed'
            >
              <p>
                I&apos;m a software engineer with a deep love for the{' '}
                <span className='text-[#818cf8] font-semibold'>front-end</span>.
                I bring ideas to life by building clean, engaging, and
                responsive web applications with{' '}
                <span className='text-[#818cf8] font-semibold'>React</span> and{' '}
                <span className='text-[#818cf8] font-semibold'>Next.js</span>.
              </p>
              <p>
                While my core focus is creating exceptional user interfaces, my
                curiosity often leads me to explore the data-driven world of{' '}
                <span className='text-[#2dd4bf] font-semibold'>
                  machine learning
                </span>
                .
              </p>
            </div>

            {/* Tech stack */}
            <div
              data-aos='fade-left'
              data-aos-duration='700'
              data-aos-delay='300'
              className='flex flex-col gap-3'
            >
              <span className='text-xs font-semibold text-[#475569] uppercase tracking-widest'>
                Tech Stack
              </span>
              <div className='flex flex-wrap gap-2'>
                {techStack.map((tech) => (
                  <span key={tech} className='tag'>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats row */}
            <div
              data-aos='fade-left'
              data-aos-duration='700'
              data-aos-delay='400'
              className='grid grid-cols-3 gap-4 pt-4 border-t border-white/5'
            >
              {[
                { value: '5+', label: 'Projects Shipped' },
                { value: '3+', label: 'Years Coding' },
                { value: '∞', label: 'Curiosity' },
              ].map((stat) => (
                <div key={stat.label} className='flex flex-col gap-1'>
                  <span className='text-2xl font-bold glow-text'>
                    {stat.value}
                  </span>
                  <span className='text-xs text-[#475569]'>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;

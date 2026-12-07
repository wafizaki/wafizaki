'use client';

import { Building2, Calendar, MapPin, X } from 'lucide-react';
import Image from 'next/image';
import React, { useEffect, useMemo, useState } from 'react';

import { droneMeqProject } from './sub-components/DroneMEQPart';
import ExperienceCard, {
  ExperienceCardProps,
  ProjectCategory,
} from './sub-components/ExperienceCard';
import { itexProject } from './sub-components/ITEXPart';
import { itsErpProject } from './sub-components/ITSERPPart';
import { jbbiProject } from './sub-components/JBBIPart';
import { palmCountProject } from './sub-components/PalmCountPart';
import { portalProject } from './sub-components/PortalPart';

const workExperience = [
  {
    company: 'Badak LNG',
    location: 'Bontang, Indonesia',
    role: 'Software Engineer Intern',
    period: 'Oct 2026 – Nov 2026',
    highlights: [
      'Developed an enterprise IT Ticketing Management System to centralize, track, and streamline cross-departmental IT service requests using Java (Spring) and Oracle Database.',
      'Architected full-stack solutions by designing modern UI/UX components, building database stored procedures, and implementing web pages design.',
      'Built a comprehensive long-term Project Management backend module to monitor project lifecycles, sub-task allocations, progress metrics, and revision workflows.',
    ],
    tags: [
      'Java',
      'Spring',
      'Spring Boot',
      'Oracle Database',
      'Stored Procedures',
      'Full-Stack',
    ],
  },
];

type FilterOption = 'All' | ProjectCategory;

const allProjects: ExperienceCardProps[] = [
  palmCountProject,
  itsErpProject,
  portalProject,
  jbbiProject,
  droneMeqProject,
  itexProject,
];

const filterOptions: FilterOption[] = [
  'All',
  'GIS & IoT',
  'Enterprise & Auth',
  'Events',
];

const ExperienceSection = () => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedProject, setSelectedProject] =
    useState<ExperienceCardProps | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return allProjects;
    return allProjects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id='work'
      className='relative py-20 md:py-24 bg-[#09090b] border-t border-white/[0.06]'
    >
      <div className='layout flex flex-col gap-12'>
        {/* Work Experience block */}
        <div className='flex flex-col gap-6'>
          <div className='space-y-3 max-w-xl'>
            <span className='mono-label'>
              <span className='text-emerald-400'>02</span>
              <span>/</span>
              <span>Work Experience</span>
            </span>
            <h2
              className='text-3xl md:text-4xl font-bold tracking-tight text-zinc-50'
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              Experience &amp; Shipped Systems
            </h2>
          </div>

          <div className='grid grid-cols-1 gap-4'>
            {workExperience.map((exp) => (
              <article
                key={`${exp.company}-${exp.period}`}
                className='bento-card p-6 sm:p-7 flex flex-col gap-5'
              >
                <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.07] pb-4'>
                  <div className='space-y-1.5'>
                    <div className='flex flex-wrap items-center gap-2.5'>
                      <span className='h-2 w-2 rounded-full bg-emerald-400' />
                      <h3
                        className='text-xl sm:text-2xl font-bold tracking-tight text-zinc-50'
                        style={{ fontFamily: 'var(--font-space-grotesk)' }}
                      >
                        {exp.role}
                      </h3>
                    </div>
                    <div className='flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-zinc-300'>
                      <span className='inline-flex items-center gap-1.5 font-medium text-zinc-100'>
                        <Building2 className='h-3.5 w-3.5 text-emerald-400' />
                        {exp.company}
                      </span>
                      <span className='inline-flex items-center gap-1.5 text-zinc-400'>
                        <MapPin className='h-3.5 w-3.5 text-zinc-500' />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <span className='font-mono-code inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-300 shrink-0'>
                    <Calendar className='h-3.5 w-3.5' />
                    <span>{exp.period}</span>
                  </span>
                </div>

                <ul className='space-y-2.5'>
                  {exp.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className='flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed'
                    >
                      <span className='font-mono-code text-emerald-400 mt-0.5 shrink-0'>
                        ›
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className='flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.07]'>
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className='font-mono-code text-[11px] rounded-md border border-white/10 bg-[#09090b] px-2.5 py-0.5 text-zinc-300'
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Section header + domain filter tabs */}
        <div className='flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-4 border-t border-white/[0.06]'>
          <div className='space-y-3 max-w-xl'>
            <span className='mono-label'>
              <span className='text-emerald-400'>03</span>
              <span>/</span>
              <span>Selected Work</span>
            </span>
            <h3
              className='text-2xl md:text-3xl font-bold tracking-tight text-zinc-50'
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              Projects I&apos;ve shipped
            </h3>
            <p className='text-sm md:text-base text-zinc-400 leading-relaxed'>
              Real-world systems across geospatial 3D farming, ERP modules,
              centralized SSO portals, IoT monitoring, and high-traffic event
              platforms.
            </p>
          </div>

          {/* Filter pills */}
          <div className='flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#111114] p-1.5 w-fit'>
            {filterOptions.map((option) => {
              const count =
                option === 'All'
                  ? allProjects.length
                  : allProjects.filter((p) => p.category === option).length;
              const isActive = activeFilter === option;

              return (
                <button
                  key={option}
                  type='button'
                  onClick={() => setActiveFilter(option)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-zinc-100 text-zinc-950 shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04]'
                  }`}
                >
                  <span>{option}</span>
                  <span
                    className={`font-mono-code text-[10px] ${
                      isActive ? 'text-zinc-600' : 'text-zinc-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento project grid */}
        <div className='grid grid-cols-1 md:grid-cols-12 gap-4'>
          {filteredProjects.map((project, idx) => {
            const isFeatured =
              activeFilter === 'All'
                ? idx < 2
                : idx === 0 && filteredProjects.length > 2;

            return (
              <div
                key={project.title}
                className={isFeatured ? 'md:col-span-12' : 'md:col-span-6'}
              >
                <ExperienceCard
                  {...project}
                  variant={isFeatured ? 'featured' : 'compact'}
                  onInspect={() => setSelectedProject(project)}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4'
          onClick={() => setSelectedProject(null)}
          role='dialog'
          aria-modal='true'
          aria-label={`${selectedProject.title} Case Study`}
        >
          <div
            className='relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#111114] shadow-2xl'
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal top bar */}
            <div className='sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-[#111114]/95 backdrop-blur-md px-6 py-4'>
              <div className='flex items-center gap-2.5'>
                {selectedProject.index && (
                  <span className='font-mono-code text-xs text-emerald-400'>
                    {selectedProject.index}
                  </span>
                )}
                <h3
                  className='text-lg font-bold text-zinc-50'
                  style={{ fontFamily: 'var(--font-space-grotesk)' }}
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type='button'
                onClick={() => setSelectedProject(null)}
                className='inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-400 hover:text-white hover:border-white/25 transition-colors cursor-pointer'
                aria-label='Close case study'
              >
                <X className='h-4 w-4' />
              </button>
            </div>

            {/* Modal body */}
            <div className='p-6 space-y-6'>
              <div
                className='relative w-full overflow-hidden rounded-xl border border-white/[0.08] bg-zinc-950'
                style={{ aspectRatio: '16/9' }}
              >
                <Image
                  src={selectedProject.imageSrc}
                  alt={selectedProject.imageAlt}
                  fill
                  className='object-cover object-top'
                  sizes='(max-width: 768px) 100vw, 768px'
                />
              </div>

              <div className='space-y-2'>
                <div className='flex flex-wrap items-center gap-2 text-xs text-zinc-400 font-mono-code'>
                  <span>{selectedProject.role}</span>
                  <span>·</span>
                  <span>{selectedProject.category}</span>
                </div>
                <p className='text-sm md:text-base text-zinc-300 leading-relaxed'>
                  {selectedProject.description}
                </p>
              </div>

              <div className='grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-white/[0.08]'>
                <div>
                  <span className='font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 block mb-3'>
                    My Contributions
                  </span>
                  <ul className='space-y-2.5'>
                    {selectedProject.contributions.map((item, idx) => (
                      <li
                        key={idx}
                        className='flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed'
                      >
                        <span className='font-mono-code text-emerald-400 mt-0.5 shrink-0'>
                          ›
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className='space-y-5'>
                  <div>
                    <span className='font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 block mb-3'>
                      Key Features
                    </span>
                    <div className='flex flex-wrap gap-1.5'>
                      {selectedProject.features.map((feature) => (
                        <span
                          key={feature}
                          className='text-xs rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-zinc-300'
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className='font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 block mb-3'>
                      Technologies
                    </span>
                    <div className='flex flex-wrap gap-1.5'>
                      {selectedProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className='font-mono-code text-xs rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-emerald-300'
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ExperienceSection;

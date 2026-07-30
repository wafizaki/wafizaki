import React from 'react';

import DroneMEQPart from '@/components/landing/sub-components/DroneMEQPart';
import ITEXPart from '@/components/landing/sub-components/ITEXPart';
import ITSERPPart from '@/components/landing/sub-components/ITSERPPart';
import JBBIPart from '@/components/landing/sub-components/JBBIPart';
import PalmCountPart from '@/components/landing/sub-components/PalmCountPart';
import PortalPart from '@/components/landing/sub-components/PortalPart';

const ExperienceSection = () => {
  return (
    <section id='work' className='relative py-32 overflow-hidden bg-[#090d1f]'>
      {/* ---- Background ---- */}
      <div className='absolute inset-0 grid-bg opacity-50' aria-hidden='true' />
      <div
        aria-hidden='true'
        className='orb orb-violet absolute top-1/4 right-0 w-[400px] h-[400px] opacity-15'
      />
      <div
        aria-hidden='true'
        className='orb orb-teal absolute bottom-1/4 left-0 w-[300px] h-[300px] opacity-15'
      />

      {/* ---- Top border ---- */}
      <div className='absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#6366f1]/40 to-transparent' />

      <div className='layout relative z-10 flex flex-col gap-16'>
        {/* ---- Section heading ---- */}
        <div className='flex flex-col gap-4'>
          <div data-aos='fade-right' data-aos-duration='600'>
            <span className='section-label'>Selected Work</span>
          </div>
          <h2
            data-aos='fade-right'
            data-aos-duration='700'
            data-aos-delay='100'
            className='display-md text-[#f0f4ff]'
          >
            Projects I&apos;ve shipped
          </h2>
          <p
            data-aos='fade-right'
            data-aos-duration='700'
            data-aos-delay='200'
            className='text-[#94a3b8] max-w-xl leading-relaxed'
          >
            A selection of real-world projects — from ERP systems and SSO
            portals to geospatial farming tools, event platforms, and IoT
            dashboards.
          </p>
        </div>

        {/* ---- Cards ---- */}
        <div className='flex flex-col gap-8'>
          <PalmCountPart />
          <ITSERPPart />
          <JBBIPart />
          <PortalPart />
          <DroneMEQPart />
          <ITEXPart />
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;

import React from 'react';

import DroneMEQPart from '@/components/landing/sub-components/DroneMEQPart';
import ITEXPart from '@/components/landing/sub-components/ITEXPart';
import ITSERPPart from '@/components/landing/sub-components/ITSERPPart';
import JBBIPart from '@/components/landing/sub-components/JBBIPart';
import PortalPart from '@/components/landing/sub-components/PortalPart';

const ExperienceSection = () => {
  return (
    <div className='min-h-screen relative w-full p-8 flex flex-col items-center gap-16 bg-gradient-to-bl from-gray-50 via-blue-100 to-pink-100'>
      {/* BUBBLE */}
      <div className='h-[500px] w-2/3 rounded-full bg-gradient-to-r from-blue-200 via-pink-50 to-pink-100  absolute -left-24 -top-12 z-0 blur-xl'></div>
      <div className='h-[200px] w-2/3 rounded-full bg-gradient-to-l from-gray-50 via-pink-50 to-pink-100  absolute -right-24 -top-12 z-0 blur-xl'></div>
      <div
        data-aos='fade-left'
        className='h-64 w-64 bg-gradient-to-br from-gray-50 to-blue-300 rounded-full absolute right-0 top-0 z-0 '
      ></div>
      <div
        data-aos='fade-left'
        className='h-32 w-32 bg-gradient-to-br from-gray-50 to-pink-300 rounded-full absolute right-24 top-48 z-0 '
      ></div>
      <div
        data-aos='fade-right'
        className='h-48 w-48 bg-gradient-to-br from-gray-50 to-blue-300 rounded-full absolute left-0 top-96 z-0 '
      ></div>
      <div
        data-aos='fade-right'
        className='h-24 w-24 bg-gradient-to-br from-gray-50 to-pink-300 rounded-full absolute left-24 top-96 z-0 '
      ></div>
      <div
        data-aos='fade-right'
        className='h-48 w-48 bg-gradient-to-br from-gray-50 to-pink-300 rounded-full absolute left-12 top-[1000px] z-0 '
      ></div>
      <div
        data-aos='fade-right'
        className='h-24 w-24 bg-gradient-to-br from-gray-50 to-blue-300 rounded-full absolute left-48 top-[1200px] z-0 '
      ></div>
      <div
        data-aos='fade-left'
        className='h-24 w-24 bg-gradient-to-br from-gray-50 to-pink-300 rounded-full absolute right-12 top-[800px] z-0 '
      ></div>
      <div
        data-aos='fade-left'
        className='h-24 w-24 bg-gradient-to-br from-gray-50 to-blue-300 rounded-full absolute right-48 top-[600px] z-0 '
      ></div>
      <div
        data-aos='fade-down'
        className='h-24 w-24 bg-gradient-to-br from-gray-50 to-pink-300 rounded-full absolute right-1/2 top-[1400px] z-0 '
      ></div>
      <div
        data-aos='fade-down'
        className='h-24 w-24 bg-gradient-to-br from-gray-50 to-blue-300 rounded-full absolute right-1/3 top-[1600px] z-0 '
      ></div>
      <div
        data-aos='fade-down'
        className='h-24 w-24 bg-gradient-to-br from-gray-50 to-blue-300 rounded-full absolute right-80 bottom-96 z-0 '
      ></div>
      <div
        data-aos='fade-down'
        className='h-48 w-48 bg-gradient-to-br from-gray-50 to-pink-300 rounded-full absolute left-0 bottom-80 z-0 '
      ></div>
      <div
        data-aos='fade-down'
        className='h-80 w-80 bg-gradient-to-br from-gray-50 to-pink-300 rounded-full absolute right-24 bottom-24 z-0 '
      ></div>
      <div
        data-aos='fade-down'
        className='h-96 w-96 bg-gradient-to-br from-gray-50 to-blue-300 rounded-full absolute left-24 bottom-0 z-0 '
      ></div>
      {/* BUBBLE */}
      <h1 className='mb-4 z-10'>Experiences</h1>
      <ITSERPPart />
      <JBBIPart />
      <PortalPart />
      <DroneMEQPart />
      <ITEXPart />
    </div>
  );
};

export default ExperienceSection;

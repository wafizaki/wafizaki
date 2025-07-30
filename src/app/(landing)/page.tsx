import React from 'react';

import ExperienceSection from '@/components/landing/ExperienceSection';
import HeroSection from '@/components/landing/HeroSection';
import ProfileSection from '@/components/landing/ProfileSection';

const page = () => {
  return (
    <div className='overflow-x-hidden font-poppins'>
      <HeroSection />
      <ProfileSection />
      <ExperienceSection />
    </div>
  );
};

export default page;

import React from 'react';

import ExperienceSection from '@/components/landing/ExperienceSection';
import Footer from '@/components/landing/Footer';
import HeroSection from '@/components/landing/HeroSection';
import Navbar from '@/components/landing/Navbar';
import ProfileSection from '@/components/landing/ProfileSection';

const page = () => {
  return (
    <div className='overflow-x-hidden'>
      <Navbar />
      <main>
        <HeroSection />
        <ProfileSection />
        <ExperienceSection />
      </main>
      <Footer />
    </div>
  );
};

export default page;

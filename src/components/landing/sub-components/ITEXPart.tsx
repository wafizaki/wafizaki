import React from 'react';

import ExperienceCard from './ExperienceCard';

const ITEXPart = () => (
  <ExperienceCard
    data-aos='fade-up'
    data-aos-delay='0'
    title='ITS Expo 2024'
    description='The largest annual exhibition at ITS, designed to showcase student innovation to the wider community. Built to handle public registration, promotional content, and event information ahead of the main conference.'
    features={[
      'Full Authentication',
      'Participant Registration',
      'News & Updates',
    ]}
    contributions={[
      'Developed a responsive "coming soon" landing page to build hype and provide essential information before the main site launch.',
      'Built the complete participant registration page with a user-friendly multi-step form interface to handle all attendee sign-ups.',
    ]}
    imageSrc='/images/itex-regist.png'
    imageAlt='ITS Expo 2024 Registration Page'
    tags={['Next.js', 'React', 'Event Platform', 'Authentication']}
    accentColor='indigo'
  />
);

export default ITEXPart;

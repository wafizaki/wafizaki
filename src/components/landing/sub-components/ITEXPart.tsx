import React from 'react';

import ExperienceCard, { ExperienceCardProps } from './ExperienceCard';

export const itexProject: ExperienceCardProps = {
  index: '06',
  title: 'ITS Expo 2024',
  role: 'Frontend Developer',
  category: 'Events',
  description:
    'The largest annual exhibition at ITS, designed to showcase student innovation to the wider community. Built to handle public registration, promotional content, and event information ahead of the main conference.',
  features: [
    'Full Authentication',
    'Participant Registration',
    'News & Updates',
  ],
  contributions: [
    'Developed a responsive "coming soon" landing page to build hype and provide essential information before the main site launch.',
    'Built the complete participant registration page with a user-friendly multi-step form interface to handle all attendee sign-ups.',
  ],
  imageSrc: '/images/itex-regist.png',
  imageAlt: 'ITS Expo 2024 Registration Page',
  tags: ['Next.js', 'React', 'Event Platform', 'Authentication'],
  accentColor: 'indigo',
};

const ITEXPart = (
  props: Partial<Pick<ExperienceCardProps, 'variant' | 'onInspect'>>
) => <ExperienceCard {...itexProject} {...props} />;

export default ITEXPart;

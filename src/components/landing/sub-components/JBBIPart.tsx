import React from 'react';

import ExperienceCard, { ExperienceCardProps } from './ExperienceCard';

export const jbbiProject: ExperienceCardProps = {
  index: '04',
  title: 'JBBI EXPO 2025',
  role: 'Lead Front-End Developer',
  category: 'Events',
  description:
    "Official website for West Java's annual healthcare equipment seminar and exhibition event organized by Gakeslab Jawa Barat and SkyWork — serving admins, exhibitors, and participants.",
  features: [
    'Role Based Access',
    'Point Collection',
    'Exhibition Booth Management',
    'QR Scanner',
  ],
  contributions: [
    'Architected and built the entire user-facing application as the dedicated Front-End Developer on a three-person team.',
    'Developed distinct, role-based interfaces for Admins, Exhibitors, and Participants.',
    'Engineered the complete user authentication flow and the promotional landing page.',
  ],
  imageSrc: '/images/jbbi-hero.png',
  imageAlt: 'JBBI EXPO 2025 Website',
  tags: ['Next.js', 'React', 'QR Integration', 'Healthcare'],
  accentColor: 'teal',
};

const JBBIPart = (
  props: Partial<Pick<ExperienceCardProps, 'variant' | 'onInspect'>>
) => <ExperienceCard {...jbbiProject} {...props} />;

export default JBBIPart;

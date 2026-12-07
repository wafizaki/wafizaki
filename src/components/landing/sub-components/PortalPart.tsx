import React from 'react';

import ExperienceCard, { ExperienceCardProps } from './ExperienceCard';

export const portalProject: ExperienceCardProps = {
  index: '03',
  title: 'Portal Smart Indicator Economy',
  role: 'SSO & Auth Engineering · MCI Lab',
  category: 'Enterprise & Auth',
  description:
    'Developed by the MCI Laboratory, this serves as the foundational security and access layer for the entire Smart Indicator Economy ecosystem — engineering a centralized Single Sign-On (SSO) system for a seamless and secure single-login experience across multiple applications.',
  features: [
    'Role Based Access',
    'Role Management',
    'Access Management',
    'User Management',
    'Centralized SSO Control',
  ],
  contributions: [
    'Built the complete user authentication system from the ground up, including secure registration, login, password recovery, and session management.',
    'Designed and developed the core modules for user, role, and access management with granular admin permissions.',
    'Developed the API and logic enabling SSO — users access all connected apps after a single secure login.',
  ],
  imageSrc: '/images/portal-dashboard.png',
  imageAlt: 'Portal Smart Indicator Economy Dashboard',
  tags: ['Next.js', 'SSO', 'Authentication', 'Role Management'],
  accentColor: 'violet',
};

const PortalPart = (
  props: Partial<Pick<ExperienceCardProps, 'variant' | 'onInspect'>>
) => <ExperienceCard {...portalProject} {...props} />;

export default PortalPart;

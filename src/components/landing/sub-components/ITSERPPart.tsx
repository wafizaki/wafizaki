import React from 'react';

import ExperienceCard, { ExperienceCardProps } from './ExperienceCard';

export const itsErpProject: ExperienceCardProps = {
  index: '02',
  title: 'ITS ERP',
  role: 'Frontend Developer · MCI Lab',
  category: 'Enterprise & Auth',
  description:
    'Developed by the MCI Laboratory (Laboratorium Manajemen Cerdas dan Informasi), this is an Enterprise Resource Planning system built with Next.js to unify all business operations under one roof.',
  features: [
    'Role Based Access',
    'Asset Management',
    'Loan Management',
    'Inventory Management',
    'Purchasing Management',
    'Selling Management',
    'Manufacturing Management',
    'Tax Management',
  ],
  contributions: [
    'Integrated role-based access control across 4 core modules: Purchasing Management, Selling Management, Asset Management, and Inventory Management.',
  ],
  imageSrc: '/images/erp-dashboard.png',
  imageAlt: 'ITS ERP Dashboard',
  tags: ['Next.js', 'TypeScript', 'ERP', 'Role-Based Access'],
  accentColor: 'indigo',
};

const ITSERPPart = (
  props: Partial<Pick<ExperienceCardProps, 'variant' | 'onInspect'>>
) => <ExperienceCard {...itsErpProject} {...props} />;

export default ITSERPPart;

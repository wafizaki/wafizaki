import React from 'react';

import ExperienceCard from './ExperienceCard';

const ITSERPPart = () => (
  <ExperienceCard
    data-aos='fade-up'
    data-aos-delay='0'
    title='ITS ERP'
    description='Developed by the MCI Laboratory (Laboratorium Manajemen Cerdas dan Informasi), this is an Enterprise Resource Planning system built with Next.js to unify all business operations under one roof.'
    features={[
      'Role Based Access',
      'Asset Management',
      'Loan Management',
      'Inventory Management',
      'Purchasing Management',
      'Selling Management',
      'Manufacturing Management',
      'Tax Management',
    ]}
    contributions={[
      'Integrated role-based access control across 4 core modules: Purchasing Management, Selling Management, Asset Management, and Inventory Management.',
    ]}
    imageSrc='/images/erp-dashboard.png'
    imageAlt='ITS ERP Dashboard'
    tags={['Next.js', 'TypeScript', 'ERP', 'Role-Based Access']}
    accentColor='indigo'
  />
);

export default ITSERPPart;

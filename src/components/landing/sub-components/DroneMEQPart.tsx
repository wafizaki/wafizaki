import React from 'react';

import ExperienceCard, { ExperienceCardProps } from './ExperienceCard';

export const droneMeqProject: ExperienceCardProps = {
  index: '05',
  title: 'DroneMEQ',
  role: 'Frontend Developer',
  category: 'GIS & IoT',
  description:
    'A comprehensive system integrating drone, IoT, and cloud technology to empower researchers with efficient and accurate environmental quality data — from airborne sensors to actionable analytics dashboards.',
  features: [
    'Asset Management',
    'Violation Management',
    'Device Management',
    'Environmental Quality Monitoring',
    'Weather Analyzer',
  ],
  contributions: [
    'Developed the asset module from the ground up, implementing full CRUD functionality with a clean data table and form interface.',
    'Refactored the Violation Management page, significantly improving performance, code maintainability, and mobile responsiveness.',
    'Integrated the front-end with a central authentication system, implementing secure login, registration, and role-based access controls.',
  ],
  imageSrc: '/images/dronemeq-landing.png',
  imageAlt: 'DroneMEQ System Landing',
  tags: ['Next.js', 'IoT', 'Drone', 'Cloud', 'Data Visualization'],
  accentColor: 'teal',
};

const DroneMEQPart = (
  props: Partial<Pick<ExperienceCardProps, 'variant' | 'onInspect'>>
) => <ExperienceCard {...droneMeqProject} {...props} />;

export default DroneMEQPart;

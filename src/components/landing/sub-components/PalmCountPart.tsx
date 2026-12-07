import React from 'react';

import ExperienceCard, { ExperienceCardProps } from './ExperienceCard';

export const palmCountProject: ExperienceCardProps = {
  index: '01',
  title: 'Palm Count',
  role: 'GIS & 3D Frontend',
  category: 'GIS & IoT',
  description:
    'A precision farming management system for kelapa sawit (oil palm) plantations — combining Leaflet-powered interactive tree mapping with React Three Fiber 3D reconstruction to give farm managers a full spatial view of their estate from satellite imagery to immersive 3D models.',
  features: [
    'Interactive Leaflet Tree Mapping',
    '3D Reconstruction',
    'Palm Tree Count & Classification',
    'Nutrient Status Monitoring',
    'Yield & Planting Tracking',
    'Activity Management',
    'Geospatial Analytics',
  ],
  contributions: [
    'Built the Leaflet-based interactive map to visualize palm tree positions, count totals, and age classifications per plantation block.',
    'Integrated React Three Fiber to render 3D reconstructions of plantation blocks from satellite imagery for immersive spatial review.',
    'Developed the plantation management dashboard including nutrient status, area metrics, and per-block yield analytics.',
  ],
  imageSrc: '/images/palm-count.png',
  imageAlt: 'Palm Count — Kelapa Sawit Mapping & 3D Reconstruction',
  tags: ['React', 'Leaflet', 'React Three Fiber', 'GIS', 'Precision Farming'],
  accentColor: 'emerald',
};

const PalmCountPart = (
  props: Partial<Pick<ExperienceCardProps, 'variant' | 'onInspect'>>
) => <ExperienceCard {...palmCountProject} {...props} />;

export default PalmCountPart;

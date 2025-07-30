'use client';
import React from 'react';

import NextImage from '@/components/NextImage';

const ProfileSection = () => {
  return (
    <div className='min-h-screen font-poppins  grid px-12 bg-gradient-to-l from-gray-50 to-blue-50 grid-cols-3'>
      <div className='h-48 w-48 bg-blue-300 rounded-full absolute right-0 z-0 blur-lg'></div>
      <div className='col-span-2  relative flex flex-col gap-8'>
        <div className='h-64 w-64 bg-blue-200 rounded-full absolute left-12 bottom-18 z-0 blur-xl'></div>
        <div
          data-aos='fade-left'
          className='h-48 w-48 bg-gradient-to-br from-gray-50/30 to-blue-100 rounded-full absolute right-12 bottom-1/2 z-0'
        ></div>
        <div
          data-aos='fade-right'
          className='h-96 w-96 bg-gradient-to-br from-gray-50/30 to-blue-400/50 rounded-full absolute left-12 bottom-1/3 z-0'
        ></div>
        <div
          data-aos='fade-down'
          className='h-64 w-64 bg-gradient-to-br from-gray-50/30 to-pink-400/50 rounded-full absolute left-1/3 top-1/2 z-0'
        ></div>

        <h1 data-aos='fade-right' className='text-8xl z-10'>
          Hi, The Name's Wafi!
        </h1>
        <p data-aos='fade-right' className='text-2xl z-10'>
          As a software engineer with a love for the front-end, I bring ideas to
          life by building clean, engaging, and responsive web applications with
          React. While my core focus is creating exceptional user interfaces, my
          curiosity often leads me to explore the creative challenges of game
          development and the data-driven world of machine learning.
        </p>
      </div>
      <div className='relative justify-start col-span-1 z-10 '>
        <div className='h-64 w-64 bg-pink-300 rounded-full absolute right-12 bottom-18 z-0 blur-xl'></div>
        <div className='flex items-start justify-center '>
          <div className='panel absolute bottom-48  z-0 h-[600px] w-full'></div>
          <NextImage
            src='/images/wafi-nobg.png'
            alt='wafi'
            width={600}
            height={800}
            className='z-10 absolute bottom-48'
            data-aos='fade-left'
          />
        </div>
      </div>
    </div>
  );
};

export default ProfileSection;

import Image from 'next/image';
import React from 'react';

const ITEXPart = () => {
  return (
    <div
      className='w-[80%] grid grid-cols-2 panel p-0 rounded-lg overflow-clip'
      data-aos='fade-down'
    >
      <div className='relative'>
        <Image
          src='/images/itex-regist.png'
          alt='ITEX'
          objectFit='cover'
          fill
          className='relative'
        />
      </div>
      <div className='grid-rows-3 m-4 grid gap-4'>
        <div className='flex flex-col h-fit gap-4'>
          <h1>Project Overview</h1>
          <p>
            ITS Expo 2024 is the largest annual exhibition at ITS, designed to
            showcase student innovation to the wider community.
          </p>
        </div>
        <div className='flex flex-col gap-4'>
          <h1>Key Features</h1>
          <div>
            <ul>
              <li>Full Authentication</li>
              <li>Like some news page? just to showoff i guess</li>
            </ul>
          </div>
        </div>
        <div className='justify-end gap-4 flex flex-col'>
          <h1>My Contribution</h1>
          <ul className='list-disc list-inside'>
            <li>
              {' '}
              Developed a responsive 'coming soon' landing page to effectively
              build hype and provide essential information before the main site
              launch.
            </li>
            <li>
              {' '}
              Developed the complete participant registration page, creating a
              form with a user-friendly interface to handle all attendee
              sign-ups.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ITEXPart;

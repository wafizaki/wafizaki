import Image from 'next/image';
import React from 'react';

const DroneMEQPart = () => {
  return (
    <div
      className='w-[80%] grid grid-cols-2 panel p-0 rounded-lg overflow-clip'
      data-aos='fade-down'
    >
      <div className='grid-rows-3 m-4 grid gap-4'>
        <div className='flex flex-col h-fit gap-4'>
          <h1>Project Overview</h1>
          <p>
            DroneMEQ is a comprehensive system integrating drone, IoT, and cloud
            technology to empower researchers with efficient and accurate
            environmental data.
          </p>
        </div>
        <div className='flex flex-col gap-4'>
          <h1>Key Features</h1>
          <div>
            <ul>
              <li>Asset Management</li>
              <li>Violation Management</li>
              <li>Device Management</li>
              <li>Environmental Quality</li>
              <li>Weather Analyzer</li>
            </ul>
          </div>
        </div>
        <div className='justify-end gap-4 flex flex-col'>
          <h1>My Contribution</h1>
          <ul className='list-disc list-inside'>
            <li>
              Developed the asset module from the ground up, implementing full
              CRUD functionality.
            </li>
            <li>
              Refactored the Violation Management page, significantly improving
              its performance, code maintainability, and responsiveness for
              users.
            </li>
            <li>
              Integrated the front-end with a central authentication system,
              implementing secure login, registration, and role-based access
              controls.
            </li>
          </ul>
        </div>
      </div>
      <div className='relative'>
        <Image
          src='/images/dronemeq-landing.png'
          alt='dronemeq'
          objectFit='cover'
          fill
          className='relative'
        />
      </div>
    </div>
  );
};

export default DroneMEQPart;

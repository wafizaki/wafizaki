import Image from 'next/image';
import React from 'react';

const JBBIPart = () => {
  return (
    <div
      className='w-[80%] grid grid-cols-2 panel p-0 rounded-lg overflow-clip'
      data-aos='fade-down'
    >
      <div className='grid-rows-3 m-4 h-full grid gap-4'>
        <div className='flex flex-col h-full gap-4'>
          <h1>JBBI EXPO 2025</h1>
          <p>
            This project is an official website for West Java's annual
            healthcare equipment seminar and exhibition event (JBBI EXPO 2025)
            organized by Gakeslab Jawa Barat and SkyWork.
          </p>
        </div>
        <div className='flex flex-col gap-4'>
          <h1>Key Features</h1>
          <div>
            <ul>
              <li>Role Based Access</li>
              <li>Point Collection</li>
              <li>Exhibition Booth Management</li>
              <li>QR Scanner</li>
            </ul>
          </div>
        </div>
        <div className='justify-end gap-4 flex flex-col'>
          <h1>My Contribution</h1>
          <p>
            As the dedicated Front-End Developer on a three-person team, I was
            responsible for architecting and building the entire user-facing
            application. I developed distinct, role-based interfaces for Admins,
            Exhibitors, and Participants, and engineered the complete user
            authentication flow and the promotional landing page.
          </p>
        </div>
      </div>
      <div className='relative h-full'>
        <Image
          src='/images/jbbi-hero.png'
          alt='jbbi'
          objectFit='cover'
          fill
          className='relative'
        />
      </div>
    </div>
  );
};

export default JBBIPart;

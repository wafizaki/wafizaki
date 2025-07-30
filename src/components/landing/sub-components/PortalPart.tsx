import Image from 'next/image';
import React from 'react';

const PortalPart = () => {
  return (
    <div
      className='w-[80%] grid grid-cols-2 panel p-0 rounded-lg overflow-clip'
      data-aos='fade-down'
    >
      <div className='relative'>
        <Image
          src='/images/portal-dashboard.png'
          alt='portal'
          objectFit='cover'
          fill
          className='relative'
        />
      </div>
      <div className='grid-rows-3 m-4  grid gap-4'>
        <div className='flex flex-col h-fit gap-4'>
          <h1>Portal Smart Indicator Economy</h1>
          <p>
            This project, developed by the MCI Laboratory, serves as the
            foundational security and access layer for the entire Smart
            Indicator Economy ecosystem. The primary goal of this project is to
            engineer a centralized Single Sign-On (SSO) system that provides
            users with a seamless and secure single-login experience across
            multiple applications.
          </p>
        </div>
        <div className='flex flex-col gap-4'>
          <h1>Key Features</h1>
          <div>
            <ul>
              <li>Role Based Access</li>
              <li>Role Management</li>
              <li>Access Management</li>
              <li>User Management</li>
              <li>Centralized Control for the ecosystem app</li>
            </ul>
          </div>
        </div>
        <div className='justify-end gap-4 flex flex-col'>
          <h1>My Contribution</h1>
          <ul className='list-disc list-inside'>
            <li>
              {' '}
              Built the complete user authentication system from the ground up,
              including secure registration, login, password recovery, and
              session management.
            </li>
            <li>
              {' '}
              Designed and developed the core modules for user, role, and access
              management, allowing administrators to define granular permissions
              from a single dashboard.
            </li>
            <li>
              {' '}
              Developed the API and logic that allows users to access all
              connected applications after one secure login, creating a unified
              ecosystem experience.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PortalPart;

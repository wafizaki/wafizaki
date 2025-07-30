import Image from 'next/image';
import React from 'react';

const ITSERPPart = () => {
  return (
    <div
      className='w-[80%] grid grid-cols-2 panel p-0 rounded-lg overflow-clip'
      data-aos='fade-down'
    >
      <div className='relative h-full'>
        <Image
          src='/images/erp-dashboard.png'
          alt='erp'
          objectFit='cover'
          fill
          className='relative'
        />
      </div>
      <div className='grid-rows-3 m-4 grid gap-4'>
        <div className='flex flex-col h-full gap-4'>
          <h1>ITS ERP</h1>
          <p>
            This project, developed by the MCI Laboratory (Laboratorium
            Manajemen Cerdas dan Informasi), is an Enterprise Resource Planning
            (ERP) system built with Next.js to unify business operations.{' '}
          </p>
        </div>
        <div className='flex flex-col gap-4'>
          <h1>Key Features</h1>
          <div className='grid grid-cols-2 gap-4'>
            <div>
              <ul>
                <li>Role Based Access</li>
                <li>Asset Management</li>
                <li>Loan Management</li>
                <li>Inventory Management</li>
              </ul>
            </div>
            <div>
              <ul>
                <li>Purchasing Management</li>
                <li>Selling Management</li>
                <li>Manufacturing Management</li>
                <li>Tax Management</li>
              </ul>
            </div>
          </div>
        </div>
        <div className='justify-end flex flex-col gap-4'>
          <h1>My Contribution</h1>
          <p>
            From this project, I integrated role based access for 4 modules
            which are Purchasing Management, Seling Management, Asset Management
            and Inventory Management.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ITSERPPart;

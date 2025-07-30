'use client';
import React from 'react';

const HeroSection = () => {
  return (
    <div
      data-aos='fade-down'
      data-aos-duration='500'
      data-aos-delay='100'
      className='min-h-screen  bg-gradient-to-b  from-gray-50 to-blue-50 flex justify-center items-center'
    >
      {/* BUBBLE */}
      <div className='absolute rounded-full blur-2xl -left-24 -top-24 bg-gradient-to-br from-blue-200 via-blue-100 to-gray-50 h-[600px] w-[1000px] z-0'></div>
      <div className='absolute rounded-full blur-2xl -left-24 top-64 bg-gradient-to-b from-blue-100 to-blue-200 h-[600px] w-[400px] z-0'></div>
      <div className='absolute rounded-full blur-2xl right-0 bottom-0 bg-pink-200 h-[600px] w-[400px] z-0'></div>
      <div className='absolute rounded-full blur-2xl right-24 -bottom-64 bg-gradient-to-l from-pink-100 to-pink-200 h-[600px] w-[400px] z-0'></div>
      <div
        data-aos='fade-left'
        className='absolute rounded-full  right-0 top-0 bg-gradient-to-bl from-pink-300/80 to-pink-500 h-[600px] w-[600px] z-0'
      ></div>
      <div
        data-aos='fade-right'
        className='absolute rounded-full  left-0 bottom-0 bg-gradient-to-tr from-blue-300/80 to-blue-500 h-[300px] w-[300px] z-0'
      ></div>
      <div
        data-aos='fade-left'
        className='absolute rounded-full  right-1/4 bottom-1/3 bg-gradient-to-tr from-pink-200/80 to-pink-600 h-[300px] w-[300px] z-0'
      ></div>
      {/* BUBBLE */}
      <h1 className='z-10  panel backdrop-blur-md h1-poppins text-8xl text-gray-600 drop-shadow-2xl shadow-2xl w-[90%] min-h-screen my-24 flex items-center justify-center'>
        Welcome!
      </h1>
    </div>
  );
};

export default HeroSection;

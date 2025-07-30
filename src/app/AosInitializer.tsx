'use client';

import Aos from 'aos';
import { useEffect } from 'react';

const AosInitializer = () => {
  useEffect(() => {
    Aos.init({
      duration: 450,
      once: false,
      delay: 100,
    });
  }, []);
  return null;
};

export default AosInitializer;

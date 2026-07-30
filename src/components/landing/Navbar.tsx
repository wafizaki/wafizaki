'use client';
import React, { useEffect, useState } from 'react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[rgba(9,13,31,0.85)] backdrop-blur-lg border-b border-white/5 shadow-[0_4px_24px_rgba(0,0,0,0.4)]'
          : 'bg-transparent'
      }`}
    >
      <nav className='layout flex items-center justify-between py-4'>
        {/* Logo */}
        <a
          href='#'
          className='group flex items-center gap-2 text-[#f0f4ff] font-semibold text-lg no-underline'
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          <span className='w-8 h-8 rounded-lg bg-gradient-to-br from-[#6366f1] to-[#2dd4bf] flex items-center justify-center text-white text-sm font-bold transition-transform group-hover:scale-105'>
            W
          </span>
          <span>Wafi Zaki</span>
        </a>

        {/* Desktop nav links */}
        <div className='hidden md:flex items-center gap-8'>
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className='nav-link'>
              {link.label}
            </a>
          ))}
          <a
            href='mailto:wafizakihanif@gmail.com'
            className='btn-ghost text-sm py-2 px-4'
          >
            Hire Me
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className='md:hidden flex flex-col gap-1.5 p-2'
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label='Toggle menu'
        >
          <span
            className={`block w-5 h-0.5 bg-[#94a3b8] transition-all duration-300 ${
              menuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-[#94a3b8] transition-all duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-[#94a3b8] transition-all duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className='md:hidden bg-[rgba(9,13,31,0.95)] backdrop-blur-lg border-t border-white/5 px-6 py-4 flex flex-col gap-4'>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className='text-[#94a3b8] hover:text-[#f0f4ff] transition-colors py-2'
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href='mailto:wafizakihanif@gmail.com'
            className='btn-ghost text-sm py-2 px-4 w-fit'
          >
            Hire Me
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;

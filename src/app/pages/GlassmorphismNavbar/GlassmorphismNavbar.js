'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Features', href: '#features' },
  { label: 'Our Blog', href: 'https://blog.fleetbold.com/', external: true },
  { label: 'How it Works', href: '#how-it-works' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQs', href: '#faq-1' },
  { label: 'Pricing', href: '#pricing' },
];

const GlassmorphismNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    // Trigger entrance animation
    const timer = setTimeout(() => setIsVisible(true), 100);

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div 
      className={`fixed top-6 left-1/2 z-50 w-full max-w-6xl px-4 transition-all duration-1000 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-[150px]'
      }`}
      style={{ 
        transform: `translateX(-50%) ${isVisible ? 'translateY(0)' : 'translateY(-150px)'}`,
        transitionDelay: '1s'
      }}
    >
      <nav 
        className={`relative w-full transition-all duration-300 ease-in-out ${
          isScrolled ? 'bg-black/10' : 'bg-transparent'
        }`}
        style={{
          backdropFilter: 'none',
          backgroundColor: isScrolled ? 'rgba(0, 0, 0, 0.1)' : 'rgba(0, 0, 0, 0)',
          borderBottomWidth: '0px',
          borderColor: 'rgba(0, 0, 0, 0)',
          borderLeftWidth: '0px',
          borderRightWidth: '0px',
          borderStyle: 'solid',
          borderTopWidth: '0px',
          opacity: 1,
          willChange: 'auto'
        }}
      >
        {/* Main Navigation Container */}
        <div 
          className="relative rounded-lg border border-white/10"
          style={{
            backdropFilter: 'blur(10px)',
            backgroundColor: 'rgba(13, 13, 13, 0.5)',
            borderBottomWidth: '1px',
            borderColor: 'rgba(255, 255, 255, 0.1)',
            borderLeftWidth: '1px',
            borderRightWidth: '1px',
            borderStyle: 'solid',
            borderTopWidth: '1px',
            borderRadius: '8px',
            opacity: 1
          }}
        >
          <div className="flex items-center justify-center px-2 py-4">
            
            {/* Logo */}
            <div className="transform transition-transform duration-200 hover:scale-105 active:scale-95">
              <Link href="/#hero" className="flex-shrink-0">
                <div className="w-8 h-8 rounded overflow-hidden relative">
                  <div 
                    className="absolute inset-0"
                    style={{
                      position: 'absolute',
                      borderRadius: 'inherit',
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0
                    }}
                  >
                    <img
                      src="https://framerusercontent.com/images/7GJD6qhMhDrRI9KsaDE4fwrnFAs.png"
                      alt="Logo"
                      className="block w-full h-full object-cover"
                      style={{
                        display: 'block',
                        width: '100%',
                        height: '100%',
                        borderRadius: 'inherit',
                        objectPosition: 'center',
                        objectFit: 'cover'
                      }}
                    />
                  </div>
                </div>
              </Link>
            </div>

            {/* Separator */}
            <div 
              className="w-px h-4 rounded"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.25)',
                borderRadius: '4px',
                opacity: 1,
                willChange: 'transform'
              }}
            />

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-6 relative">
              {navItems.map((item, index) => (
                <div
                  key={item.label}
                  className="relative transform transition-all duration-200 hover:scale-102 active:scale-98"
                  onMouseEnter={() => setHoveredItem(index)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener"
                      className="relative block px-3 py-2 rounded transition-all duration-200"
                      style={{
                        outline: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-start',
                        flexShrink: 0,
                        transform: 'none',
                        opacity: 1
                      }}
                    >
                      <p 
                        className="transition-colors duration-200 cursor-pointer hover:text-white/80"
                        style={{
                          fontFamily: '"Outfit", "Outfit Placeholder", sans-serif',
                          fontSize: '14px',
                          color: 'rgb(255, 255, 255)'
                        }}
                      >
                        {item.label}
                      </p>
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="relative block px-3 py-2 rounded transition-all duration-200"
                      style={{
                        outline: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-start',
                        flexShrink: 0,
                        transform: 'none',
                        opacity: 1
                      }}
                    >
                      <p 
                        className="transition-colors duration-200 cursor-pointer hover:text-white/80"
                        style={{
                          fontFamily: '"Outfit", "Outfit Placeholder", sans-serif',
                          fontSize: '14px',
                          color: 'rgb(255, 255, 255)'
                        }}
                      >
                        {item.label}
                      </p>
                    </Link>
                  )}

                  {/* Hover effect */}
                  <div
                    className={`absolute inset-0 bg-white/10 rounded transition-opacity duration-200 ${
                      hoveredItem === index ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{ zIndex: -1 }}
                  />
                </div>
              ))}
            </div>

            {/* Hidden Link (from original HTML) */}
            <Link
              href="/#:uT1sjTB2Z"
              className="hidden"
              style={{
                backgroundColor: 'rgba(69, 205, 255, 0)',
                opacity: 1
              }}
            />

            {/* Contact Button */}
            <div className="hidden md:block transform transition-transform duration-200 hover:scale-102 active:scale-98">
              <Link
                href="/#contactlast"
                className="relative block px-4 py-2 rounded border transition-all duration-200 hover:shadow-lg"
                style={{
                  borderBottomWidth: '1px',
                  borderColor: 'rgba(255, 255, 255, 0.5)',
                  borderLeftWidth: '1px',
                  borderRightWidth: '1px',
                  borderStyle: 'solid',
                  borderTopWidth: '1px',
                  background: 'linear-gradient(259deg, rgb(36, 36, 36) 0%, rgb(16, 16, 16) 100%)',
                  borderRadius: '4px',
                  boxShadow: 'rgba(255, 255, 255, 0.2) 0px 0px 0px 0px',
                  opacity: 1,
                  willChange: 'auto'
                }}
              >
                <div 
                  style={{
                    outline: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                    flexShrink: 0,
                    transform: 'none',
                    opacity: 1
                  }}
                >
                  <p 
                    style={{
                      fontFamily: '"Outfit", "Outfit Placeholder", sans-serif',
                      fontSize: '14px',
                      color: 'rgb(255, 255, 255)'
                    }}
                  >
                    Contact Us
                  </p>
                </div>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95"
              aria-label="Toggle mobile menu"
            >
              <div className="relative w-5 h-5">
                <div
                  className={`absolute inset-0 transition-all duration-200 ${
                    isMobileMenuOpen ? 'opacity-0 rotate-90' : 'opacity-100 rotate-0'
                  }`}
                >
                  <Menu className="w-5 h-5" />
                </div>
                <div
                  className={`absolute inset-0 transition-all duration-200 ${
                    isMobileMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'
                  }`}
                >
                  <X className="w-5 h-5" />
                </div>
              </div>
            </button>
          </div>

          {/* Mobile Menu */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-white/10 bg-black/60 backdrop-blur-lg rounded-b-lg ${
              isMobileMenuOpen 
                ? 'max-h-96 opacity-100' 
                : 'max-h-0 opacity-0'
            }`}
          >
            <div className="px-6 py-4 space-y-4">
              {navItems.map((item, index) => (
                <div
                  key={item.label}
                  className={`transform transition-all duration-300 hover:translate-x-1 ${
                    isMobileMenuOpen 
                      ? 'translate-x-0 opacity-100' 
                      : '-translate-x-5 opacity-0'
                  }`}
                  style={{ transitionDelay: isMobileMenuOpen ? `${index * 100}ms` : '0ms' }}
                >
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-white text-sm font-normal hover:text-white/80 transition-colors duration-200 py-2"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="block text-white text-sm font-normal hover:text-white/80 transition-colors duration-200 py-2"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
              <div 
                className={`pt-4 border-t border-white/10 transform transition-all duration-300 ${
                  isMobileMenuOpen 
                    ? 'translate-y-0 opacity-100' 
                    : 'translate-y-5 opacity-0'
                }`}
                style={{ transitionDelay: isMobileMenuOpen ? `${navItems.length * 100}ms` : '0ms' }}
              >
                <Link
                  href="/#contactlast"
                  className="block w-full text-center px-4 py-2 bg-gradient-to-r from-gray-600 to-gray-800 text-white text-sm font-normal rounded border border-white/50 hover:from-gray-500 hover:to-gray-700 hover:border-white/70 transition-all duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default GlassmorphismNavbar;
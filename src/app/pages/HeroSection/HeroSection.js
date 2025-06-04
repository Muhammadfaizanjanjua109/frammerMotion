'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import GlassmorphismNavbar from '../GlassmorphismNavbar/GlassmorphismNavbar';

const StatusBadge = () => {
  return (
    <div className="inline-flex items-center gap-3 px-4 py-2 border border-white/20 rounded-full backdrop-blur-sm bg-white/5 mb-6">
      {/* Animated Status Indicator */}
      <div className="relative">
        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        <div className="absolute inset-0 w-2 h-2 bg-green-500 rounded-full animate-ping opacity-65"></div>
      </div>
      <p className="text-white/80 text-sm font-medium capitalize">
        We're almost full — secure your spot in the BETA now
      </p>
    </div>
  );
};

const DownloadButton = () => {
  return (
    <div className="inline-block" style={{ transform: 'perspective(1200px)' }}>
      <Link
        href="https://apps.apple.com/us/app/fleetbold/id6740506857"
        target="_blank"
        rel="noopener"
        className="relative inline-block rounded transition-all duration-300 hover:scale-105"
        style={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '4px'
        }}
      >
        {/* Stroke Layer */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(19.3032% 47.2711% at 65.2988% 81.6764%, rgb(255, 255, 255) 0%, rgba(255, 255, 255, 0) 100%)',
            borderRadius: '4px'
          }}
        />
        
        {/* Fill Layer */}
        <div 
          className="relative px-8 py-4"
          style={{
            background: 'linear-gradient(259deg, rgb(36, 36, 36) 0%, rgb(16, 16, 16) 100%)',
            borderRadius: '4px'
          }}
        >
          {/* Text */}
          <div className="flex flex-col justify-start">
            <p 
              className="font-medium"
              style={{
                fontFamily: '"Outfit", "Outfit Placeholder", sans-serif',
                fontSize: '15px',
                fontWeight: '500',
                letterSpacing: '-0.01em',
                color: 'rgba(255, 255, 255, 0.95408)'
              }}
            >
              DOWNLOAD
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
};

const AnimatedBackground = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 opacity-30">
                  

      <div className="w-full h-full overflow-hidden bg-black transform-gpu relative rounded-none">

        {/* Placeholder for animated background - you can replace this with your actual animation */}
        <div className="w-full h-full bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-green-900/20 animate-pulse" />
        
        {/* Floating particles effect */}

        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/20 rounded-full animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animations on mount
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
    
      <div className='mb-[10%]'>  <GlassmorphismNavbar  /></div>
      {/* Gradient Background Frame */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 via-black to-black" />
      
      {/* Animated Background Component */}
      <AnimatedBackground />
      
      {/* Main Content */}
      <div className="relative mt-[10%] z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Status Badge */}
        <div 
          className={`transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <StatusBadge />
        </div>

        {/* Main Content Container */}
        <div className="space-y-8">
          {/* Text Content */}
          <div className="space-y-6">
            {/* Main Heading */}
            <div 
              className={`transform transition-all duration-1000 delay-200 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
                Drive Your Car Rental Business Forward with{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  FleetBold
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <div 
              className={`transform transition-all duration-1000 delay-400 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Crafted by Active Turo Hosts, Incorporating Industry-Leading Features Demanded by Car Rental Professionals
              </p>
            </div>
          </div>

          {/* Download Button */}
          <div 
            className={`transform transition-all duration-1000 delay-600 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <DownloadButton />
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
};

export default HeroSection;
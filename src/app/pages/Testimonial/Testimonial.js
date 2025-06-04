'use client';

import React, { useEffect, useRef } from 'react';


const testimonials = [
  {
    id: 1,
    name: "Kevin Milian",
    company: "PalmDrive Rentals LLC",
    text: "FleetBold has been an absolute game-changer during the testing process. From the very beginning, the team has gone above and beyond to help me understand how to better manage my Turo business. The features are on another level—real time vehicle tracking, smart guest alerts, automated invoices, and the Tesla integrations are just insane.",
    avatar: "https://framerusercontent.com/images/QeZ4Vr50N9YUd3HLf0RhGeAgS1c.png?scale-down-to=512",
    rating: 5
  },
  {
    id: 2,
    name: "Allen Moran",
    company: "Turo Host",
    text: "My experience with FleetBold has been nothing but amazing and educational. Not only gives good advice but also shares there experience and knowledge to the rental side of things. FleetBold Rentals is someone all host should look up to and glad they are leading the way! I will be here to always support. Thank you again!",
    avatar: "https://framerusercontent.com/images/jIB3OPw47tVuLB7OixPevh6cM.jpg",
    rating: 5
  },
  {
    id: 3,
    name: "Juan Carlos H.",
    company: "Turo Host",
    text: "Honestly, FleetBold is on another level. It covers everything I've always wished existed as a Turo host all in one place. Super thankful I got to test it early.",
    avatar: "https://framerusercontent.com/images/n20CosQwcBP0AzZl5uaanysOMo.jpg",
    rating: 5
  },
  {
    id: 4,
    name: "Rainier Milian",
    company: "Owner of RR Autosales",
    text: "Now I can send all my business data to the bank with confidence, knowing everything is tracked and the Teslas are secured. No more worrying about the business falling apart. This changed the game for real.",
    avatar: "https://framerusercontent.com/images/UV4YalEE1q3dP8PqJVIC47IVGTg.png",
    rating: 5
  },
  {
    id: 5,
    name: "Jed Richgruber",
    company: "Turo Host",
    text: "Congratulations on your official app launch that's amazing news. I wish you and your team all the best moving forward and I'm sure it will be a great success!",
    avatar: "https://framerusercontent.com/images/irSDg18eYnoQKgZab92cInYpmU.jpg",
    rating: 5
  },
  {
    id: 6,
    name: "Zarah Okazaki",
    company: "Turo Host",
    text: "Well update thanks to FleetBold Rental Fleet Tracker and their suggestion on reviews. I made it back to green. Goal now is to maintain and keep getting better next goal is 90%. And to set them up for automatic messages",
    avatar: "https://framerusercontent.com/images/KOCAQHyHvx6r8n5ud6moqcY8HQ.jpg",
    rating: 5
  },
  {
    id: 7,
    name: "Alfred Fleth",
    company: "AZ Auto Rentals",
    text: "I don't usually write reviews, but FleetBold honestly deserves it. It makes running my Turo fleet way easier. Everything's in one place, the alerts actually help, and I don't have to keep checking a million apps anymore. It just works and that's rare.",
    avatar: "https://framerusercontent.com/images/I8MMWC4h9rXnrcJotk88GFlf2bM.jpg",
    rating: 5
  },
  {
    id: 8,
    name: "Carlos Ray",
    company: "Turo Host",
    text: "Fleetbold is very knowledgeable about the car rental industry. They provide pertinent information, real earning performances, true KPIs for your business, and overall help your business grow. They are not gatekeepers to wealth and love working with them!",
    avatar: "https://framerusercontent.com/images/G5g97UM3Ky1RpSz6mxa2BKntWks.jpg",
    rating: 5
  }
];

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="flex-shrink-0 w-80 h-72 bg-gray-900 rounded-lg p-6 mx-2 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="w-9 h-9 rounded-full object-cover"
          />
          <h3 className="text-white font-medium text-sm">{testimonial.name}</h3>
        </div>
        <div className="flex space-x-1">
          {[...Array(testimonial.rating)].map((_, i) => (
            <svg
              key={i}
              className="w-4 h-4 fill-yellow-400 text-yellow-400"
              viewBox="0 0 24 24"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          ))}
        </div>
      </div>

      {/* Testimonial Text */}
      <p className="text-gray-300 text-sm leading-relaxed flex-grow overflow-hidden">
        {testimonial.text}
      </p>

      {/* Company */}
      <p className="text-white text-xs mt-4">— {testimonial.company}</p>
    </div>
  );
};

const TestimonialsSection = () => {
  const scrollRef1 = useRef(null);
  const scrollRef2 = useRef(null);

  // Duplicate testimonials for seamless loop
  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials];

  useEffect(() => {
    const scroll1 = scrollRef1.current;
    const scroll2 = scrollRef2.current;

    if (!scroll1 || !scroll2) return;

    let animationId1;
    let animationId2;
    
    let position1 = 0;
    let position2 = 0;

    const animate = () => {
      // First row moves left
      position1 -= 0.5;
      if (position1 <= -1600) {
        position1 = 0;
      }
      scroll1.style.transform = `translateX(${position1}px)`;

      // Second row moves right
      position2 += 0.3;
      if (position2 >= 1600) {
        position2 = 0;
      }
      scroll2.style.transform = `translateX(${-1600 + position2}px)`;

      animationId1 = requestAnimationFrame(animate);
    };

    animationId1 = requestAnimationFrame(animate);

    return () => {
      if (animationId1) cancelAnimationFrame(animationId1);
      if (animationId2) cancelAnimationFrame(animationId2);
    };
  }, []);

  return (
    <section className="py-16 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-gray-800 mb-4">
            <div className="w-8 h-8 bg-gray-700 rounded mr-3 flex items-center justify-center">
              <span className="text-xs">📝</span>
            </div>
            <span className="text-gray-300 text-xs uppercase tracking-wider">Testimonials</span>
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">
            What Our Clients Are Saying
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Discover how our solutions have transformed businesses and brought visions to life through our clients' experiences.
          </p>
        </div>

        {/* Animated Testimonials */}
        <div className="relative">
          {/* Gradient masks for fade effect */}
          <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
          
          {/* First row - moving left */}
          <div 
            ref={scrollRef1}
            className="flex mb-4 will-change-transform"
          >
            {duplicatedTestimonials.map((testimonial, index) => (
              <TestimonialCard key={`row1-${testimonial.id}-${index}`} testimonial={testimonial} />
            ))}
          </div>

          {/* Second row - moving right */}
          <div 
            ref={scrollRef2}
            className="flex will-change-transform"
            style={{ transform: 'translateX(-1600px)' }}
          >
            {duplicatedTestimonials.map((testimonial, index) => (
              <TestimonialCard key={`row2-${testimonial.id}-${index}`} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
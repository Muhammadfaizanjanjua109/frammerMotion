'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const FeaturesBadge = () => {
  return (
    <div className="inline-flex items-center gap-3 px-4 py-2 border border-white/20 rounded-full backdrop-blur-sm bg-white/5 mb-6">
      <div className="w-8 h-8 bg-white/10 rounded overflow-hidden flex items-center justify-center">
        <img
          src="https://framerusercontent.com/images/uqHRXpBbMbVqshCwPJDnBImelpE.png"
          alt="Features"
          className="w-full h-full object-cover"
        />
      </div>
      <p className="text-white/80 text-sm font-medium uppercase">
        FEATURES
      </p>
    </div>
  );
};

const FeatureCard = ({ title, description, index, variant = "default" }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { 
    once: true, 
    amount: 0.1,
    margin: "50px"
  });

  // Different animation variants for different card types
  const getInitialAnimation = () => {
    switch (variant) {
      case "scale":
        return { opacity: 0, y: 50, scale: 0.5 };
      case "slide":
        return { opacity: 0, y: 0 };
      default:
        return { opacity: 0, y: 0 };
    }
  };

  const getAnimateState = () => {
    switch (variant) {
      case "scale":
        return { opacity: 1, y: 0, scale: 1 };
      case "slide":
        return { opacity: 1, y: 0 };
      default:
        return { opacity: 1, y: 0 };
    }
  };

  return (
    <motion.div
      ref={cardRef}
      initial={getInitialAnimation()}
      animate={isInView ? getAnimateState() : getInitialAnimation()}
      transition={{
        type: "spring",
        damping: 32,
        stiffness: 496,
        mass: 1,
        delay: 0.1 * index
      }}
      className="relative"
      style={{ willChange: 'transform' }}
    >
      {/* Main Card Container */}
      <div 
        className="w-full rounded-lg"
        style={{
          backgroundColor: 'var(--token-1487e9ff-e7f3-4e6b-8871-b47a173be7cd, rgb(12, 12, 15))',
          boxShadow: `
            rgba(0, 0, 0, 0.05) 0px 0.796192px 2.38858px -0.625px,
            rgba(0, 0, 0, 0.05) 0px 2.41451px 7.24352px -1.25px,
            rgba(0, 0, 0, 0.05) 0px 6.38265px 19.148px -1.875px,
            rgba(0, 0, 0, 0.05) 0px 20px 60px -2.5px
          `,
          opacity: 1
        }}
      >
        {/* Card Frame */}
        <div className="rounded-lg" style={{ borderRadius: '8px', opacity: 1 }}>
          <div style={{ opacity: 1 }}>
            {/* Inner Card */}
            <div 
              className="p-8 rounded-lg"
              style={{
                borderRadius: '8px',
                boxShadow: `
                  rgba(0, 0, 0, 0.05) 0px 0.796192px 2.38858px -0.625px,
                  rgba(0, 0, 0, 0.05) 0px 2.41451px 7.24352px -1.25px,
                  rgba(0, 0, 0, 0.05) 0px 6.38265px 19.148px -1.875px,
                  rgba(0, 0, 0, 0.05) 0px 20px 60px -2.5px
                `,
                opacity: 1
              }}
            >
              {/* Title */}
              <div 
                className="flex flex-col justify-start flex-shrink-0 mb-4"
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
                  className="text-center"
                  style={{
                    fontFamily: '"Outfit", "Outfit Placeholder", sans-serif',
                    fontSize: '25px',
                    fontWeight: '500',
                    textAlign: 'center',
                    color: 'rgb(255, 255, 255)'
                  }}
                >
                  {title}
                </p>
              </div>
              
              {/* Description */}
              <div 
                className="flex flex-col justify-start flex-shrink-0"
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
                  className="text-center"
                  style={{
                    fontFamily: '"Outfit", "Outfit Placeholder", sans-serif',
                    fontSize: '18px',
                    fontWeight: '300',
                    lineHeight: '1.4em',
                    textAlign: 'center',
                    color: 'rgba(255, 255, 255, 0.7)'
                  }}
                >
                  {description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const FeaturesSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { 
    once: true, 
    amount: 0.1,
    margin: "100px"
  });

  const features = [
    // Upper row - first 4 cards (some with scale animation)
    {
      title: "Tesla Trip Route History",
      description: "Track every trip your Tesla takes with detailed route history, timestamps, and live motion. Just like a GPS tracker only smarter and fully integrated in real time.",
      variant: "scale"
    },
    {
      title: "WhatsApp Guest Messaging",
      description: "Message your Turo guests instantly via WhatsApp—no need to save contacts. Follow up after the trip, request reviews, share your vehicles, and stay connected for—all just one click away.",
      variant: "slide"
    },
    {
      title: "Turo Checkout Assistant",
      description: "Automatically detect trip issues after each booking, late returns, excess miles, gas level mismatches, wrong drop-offs, towing charges, and cleaning violations are all flagged and compiled into a detailed post-trip invoice. Just take a screenshot and upload it to Turo.",
      variant: "slide"
    },
    {
      title: "Tesla Auto Kill Switch",
      description: "You set a custom speed limit, and if a guest exceeds it, we automatically activate Tesla's PIN to Drive with your chosen code. It's safe for the guest, but after the current trip ends, they won't be able to drive again until they enter the PIN. Once you've warned them or resolved the issue, you can lift the restriction and restore full access automatically.",
      variant: "slide"
    },
    // Second row
    {
      title: "Possible Commercial Use Alert",
      description: "FleetBold uses AI, behavioral analysis, and survey-backed studies to predict with up to 95% accuracy when a guest may be using your vehicle for commercial purposes—such as Uber, Lyft, Spark, DoorDash, Instacart, Amazon Flex, or similar services. This helps you stay informed and take action when your vehicle may be used beyond personal travel."
    },
    {
      title: "CRM Integration", 
      description: "If you use a rental platform other than Turo, you can request a custom integration to sync bookings and features just like you do with FleetBold. We support CRM systems commonly used in the private rental car business. To request an integration, email us at support@fleetbold.com with the name of the CRM you currently use. The setup process typically takes up to 30 days."
    },
    {
      title: "Vehicle Inactivity Alert",
      description: "FleetBold monitors your vehicles for unusual inactivity and alerts you when a car hasn't received bookings for a certain period. This helps you take action whether the vehicle is accidentally Snoozed, Unlisted, or blocked on your rental platform. In early tests with Turo hosts, this feature helped increase vehicle utilization by 4%, leading to higher profit potential."
    },
    {
      title: "Ineligible Invoice Alert",
      description: "Whenever your rental platform denies an invoice submission, FleetBold instantly notifies you so you can take immediate action. You'll have a full dashboard to track the status of every invoice see which ones are paid, pending, or denied and make sure nothing slips through the cracks."
    },
    // Third row
    {
      title: "IRS-Compliant Mileage Report",
      description: "At the end of the year, generate a precise mileage report for each vehicle in your fleet including total miles, booking related miles, and personal or off-booking usage. No more estimates. FleetBold gives you 99.99% accurate data, broken down trip by trip, so you're always audit-ready."
    },
    {
      title: "Tesla Guest Key Generator",
      description: "Forget about manually sharing or adjusting Tesla keys. FleetBold automatically sends and manages guest access based on each Turo trip—granting access when the booking starts and revoking it the moment it ends. If the guest extends or shortens the trip, access is updated in real time with no action needed from you."
    },
    {
      title: "AI Turo Booking Management",
      description: "FleetBold uses AI to track location, speed, and vehicle status—predicting trip conflicts before they happen. Get alerts for likely late returns or tight turnarounds, like when there's less than 3 hours between bookings. If a car is still out of state and can't make it back in time, you'll be notified early to arrange a vehicle swap and keep the next guest's experience smooth."
    },
    {
      title: "Possible Smoking Activity",
      description: "Using AI, behavioral patterns, and community data, FleetBold can predict with up to 85% accuracy when a guest may have smoked during a booking. This experimental feature helps you stay alert at checkout so you can act early—use odor-removal tools and prevent issues for your next guest. Currently available exclusively for Tesla vehicles."
    },
    // Fourth row
    {
      title: "Suspicious Activity Detected",
      description: "FleetBold's AI flags high-risk behavior based on advanced location and vehicle activity patterns. Get alerts if your Tesla is taken to a body shop, mechanic, or other locations linked to part swaps or unauthorized servicing. We can detect hood openings, possible tire replacements, and even read certain diagnostic codes tied to part removals. This feature is currently available exclusively for Tesla vehicles."
    },
    {
      title: "Risky Guest Alert",
      description: "FleetBold tracks guest behavior throughout the trip, monitoring things like speeding, rapid acceleration, and harsh braking. At the end of the booking, we generate a risk score based on how the car was driven—helping you decide whether to allow extensions, how to rate the guest, or whether to rent to them again."
    },
    {
      title: "Towed Vehicle Detection",
      description: "FleetBold instantly detects when a vehicle has been towed and alerts you in real time. This allows you to act quickly by informing the guest, initiating a vehicle swap, or recovering the car before storage fees escalate. By responding early, you reduce guest frustration, prevent early trip cancellations, and avoid losing revenue."
    }
  ];

  return (
    <section 
      id="features" 
      ref={sectionRef}
      className="py-20 bg-black overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          {/* Badge */}
          <motion.div
            initial={{ 
              opacity: 0, 
              y: 30,
              transformPerspective: 1200
            }}
            whileInView={{ 
              opacity: 1, 
              y: 0,
              transformPerspective: 1200
            }}
            viewport={{ 
              once: true, 
              amount: 0.1,
              margin: "100px"
            }}
            transition={{
              type: "spring",
              damping: 32,
              stiffness: 496,
              mass: 1,
              delay: 0.2
            }}
          >
            <FeaturesBadge />
          </motion.div>

          {/* Main heading */}
          <motion.div
            initial={{ 
              opacity: 0, 
              y: 30
            }}
            whileInView={{ 
              opacity: 1, 
              y: 0
            }}
            viewport={{ 
              once: true, 
              amount: 0.1,
              margin: "100px"
            }}
            transition={{
              type: "spring",
              damping: 65,
              stiffness: 320,
              mass: 1,
              delay: 0.3
            }}
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
              FEATURES HIGHLIGHT & HOW THEY HELP
            </h2>
          </motion.div>

          {/* Subtitle */}
          <motion.div
            initial={{ 
              opacity: 0, 
              y: 30
            }}
            whileInView={{ 
              opacity: 1, 
              y: 0
            }}
            viewport={{ 
              once: true, 
              amount: 0.1,
              margin: "100px"
            }}
            transition={{
              type: "spring",
              damping: 65,
              stiffness: 320,
              mass: 1,
              delay: 0.5
            }}
          >
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
              Our membership comes with the promise of endless creativity and dedicated support.
            </p>
          </motion.div>
        </div>

        {/* Feature Cards Grid */}
        <div className="space-y-8">
          {/* Upper row - 4 cards */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            style={{ willChange: 'transform', opacity: 1, transform: 'none' }}
          >
            {features.slice(0, 4).map((feature, index) => (
              <FeatureCard
                key={index}
                title={feature.title}
                description={feature.description}
                index={index}
                variant={feature.variant}
              />
            ))}
          </motion.div>

          {/* Second row - 4 cards */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            style={{ willChange: 'transform', opacity: 1, transform: 'none' }}
          >
            {features.slice(4, 8).map((feature, index) => (
              <FeatureCard
                key={index + 4}
                title={feature.title}
                description={feature.description}
                index={index}
              />
            ))}
          </motion.div>

          {/* Third row - 4 cards */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            style={{ willChange: 'transform', opacity: 1, transform: 'none' }}
          >
            {features.slice(8, 12).map((feature, index) => (
              <FeatureCard
                key={index + 8}
                title={feature.title}
                description={feature.description}
                index={index}
              />
            ))}
          </motion.div>

          {/* Fourth row - 3 cards */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
            style={{ willChange: 'transform', opacity: 1, transform: 'none' }}
          >
            {features.slice(12, 15).map((feature, index) => (
              <FeatureCard
                key={index + 12}
                title={feature.title}
                description={feature.description}
                index={index}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
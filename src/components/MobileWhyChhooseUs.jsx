'use client'

import React, { useState, useEffect, useRef } from "react";
import { motion, PanInfo } from "framer-motion";
import { FiClock, FiAward, FiCheckCircle, FiDollarSign } from "react-icons/fi";

const SparklesIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9.93 2.25 12 7.5l2.07-5.25a.5.5 0 0 1 .9 0L17.25 8.5l4.16.34a.5.5 0 0 1 .29.88l-3.2 3.1.95 4.5a.5.5 0 0 1-.73.53L12 14.5l-3.72 2.33a.5.5 0 0 1-.73-.53l.95-4.5-3.2-3.1a.5.5 0 0 1 .29-.88l4.16-.34Z" />
  </svg>
);

const ChevronLeftIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m15 18-6-6 6-6" />
  </svg>
);

const ChevronRightIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
);

const Badge = ({ children, className }) => (
  <div
    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium ${className}`}
  >
    {children}
  </div>
);

export default function MobileWhyChhooseUs() {
  const features = [
    {
      icon: <FiClock className="w-8 h-8" />,
      title: "24/7 Emergency Plumbing",
      description:
        "Round-the-clock service for urgent issues - we're there when you need us most, day or night.",
    },
    {
      icon: <FiAward className="w-8 h-8" />,
      title: "Licensed & Insured Professionals",
      description:
        "Our team consists of certified experts with proper credentials and full insurance coverage.",
    },
    {
      icon: <FiCheckCircle className="w-8 h-8" />,
      title: "100% Satisfaction Guaranteed",
      description:
        "We stand behind our work with an unconditional guarantee of your complete satisfaction.",
    },
    {
      icon: <FiDollarSign className="w-8 h-8" />,
      title: "Upfront Pricing – No Hidden Fees",
      description:
        "Transparent quotes before we start any work - no surprises, just honest service.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(Math.floor(features.length / 2));
  const [isPaused, setIsPaused] = useState(false);
  const autoplayIntervalRef = useRef(null);
  const autoplayDelay = 4000;

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % features.length);
  };

  useEffect(() => {
    if (!isPaused) {
      autoplayIntervalRef.current = setInterval(goToNext, autoplayDelay);
    }
    return () => {
      if (autoplayIntervalRef.current) {
        clearInterval(autoplayIntervalRef.current);
      }
    };
  }, [isPaused, activeIndex]);

  const changeSlide = (newIndex) => {
    const newSafeIndex = (newIndex + features.length) % features.length;
    setActiveIndex(newSafeIndex);
    if (autoplayIntervalRef.current) {
      clearInterval(autoplayIntervalRef.current);
    }
    if (!isPaused) {
      autoplayIntervalRef.current = setInterval(goToNext, autoplayDelay);
    }
  };

  const onDragEnd = (event, info) => {
    const dragThreshold = 75;
    const dragOffset = info.offset.x;
    if (dragOffset > dragThreshold) {
      changeSlide(activeIndex - 1);
    } else if (dragOffset < -dragThreshold) {
      changeSlide(activeIndex + 1);
    }
  };

  return (
    <section id="wcu" className="py-20 lg:hidden md:py-28 relative bg-gradient-to-b from-black via-gray-900 to-black text-white">
      <div className="absolute inset-0 bg-[url('/dark-texture.png')] opacity-10"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 text-sm font-semibold text-[#e60459] bg-[#e60459]/20 rounded-full mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Excellence in Every Service Call
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            We don&apos;t just meet expectations – we redefine what quality service means in the plumbing industry.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="w-full  mx-auto" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
          <div className="relative flex w-full flex-col rounded-3xl border border-white/10 bg-white/5 p-4 pt-6 md:p-6">
            {/* <Badge className="absolute left-4 top-6 rounded-xl border border-gray-300 text-base text-gray-300 bg-gray-100/10 backdrop-blur-sm md:left-6">
              <SparklesIcon className="fill-[#EEBDE0] stroke-1 text-neutral-800 h-5 w-5 mr-1" />
              Our Advantages
            </Badge> */}

            <div className="relative w-full h-[400px] flex items-center justify-center overflow-hidden pt-12">
              <motion.div
                className="w-full h-full flex items-center justify-center"
                drag="x"
                dragConstraints={{
                  left: 0,
                  right: 0,
                }}
                dragElastic={0.2}
                onDragEnd={onDragEnd}
              >
                {features.map((feature, index) => (
                  <Card
                    key={index}
                    feature={feature}
                    index={index}
                    activeIndex={activeIndex}
                    totalCards={features.length}
                  />
                ))}
              </motion.div>
            </div>

            <div className="flex items-center justify-center gap-6 mt-6">
              <button
                onClick={() => changeSlide(activeIndex - 1)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-pink-500"
              >
                <ChevronLeftIcon className="w-6 h-6" />
              </button>

              <div className="flex items-center justify-center gap-2">
                {features.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => changeSlide(index)}
                    className={`h-2 rounded-full transition-all duration-300 focus:outline-none ${
                      activeIndex === index
                        ? "w-6 bg-pink-400"
                        : "w-2 bg-gray-500 hover:bg-gray-400"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={() => changeSlide(activeIndex + 1)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-pink-500"
              >
                <ChevronRightIcon className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8 text-gray-200">
          <div className="flex items-center">
            <div className="text-3xl font-bold text-white mr-3">15+</div>
            <div>Years Experience</div>
          </div>
          <div className="hidden md:block w-px h-12 bg-gray-700"></div>
          <div className="flex items-center">
            <div className="text-3xl font-bold text-white mr-3">5,000+</div>
            <div>Happy Customers</div>
          </div>
          <div className="hidden md:block w-px h-12 bg-gray-700"></div>
          <div className="flex items-center">
            <div className="text-3xl font-bold text-white mr-3">24/7</div>
            <div>Availability</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Card({ feature, index, activeIndex, totalCards }) {
  let offset = index - activeIndex;
  if (offset > totalCards / 2) {
    offset -= totalCards;
  } else if (offset < -totalCards / 2) {
    offset += totalCards;
  }

  const isVisible = Math.abs(offset) <= 1;

  const animate = {
    x: `${offset * 50}%`,
    scale: offset === 0 ? 1 : 0.85,
    zIndex: totalCards - Math.abs(offset),
    opacity: isVisible ? 1 : 0,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 30,
    },
  };

  return (
    <motion.div
      className="absolute w-3/4 md:w-2/5 h-[85%]"
      style={{
        transformStyle: "preserve-3d",
      }}
      animate={animate}
      initial={false}
    >
      <div className="relative w-full h-full rounded-3xl shadow-2xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-md p-8 flex flex-col items-center text-center">
        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#e60459]/20 text-[#e60459] mb-6">
          {feature.icon}
        </div>
        <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
        <p className="text-gray-300">{feature.description}</p>
      </div>
    </motion.div>
  );
}
'use client'
import React, { useState, useEffect, useRef } from 'react';
import banner2 from '@/assets/banner2.jpg'
import banner3 from '@/assets/banner3.jpg'
import banner4 from '@/assets/banner4.jpg'

export default function Banner() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const bannerRef = useRef(null);

  const slides = [
    {
         title: "Is Your Home in a High Fire Danger Region?",
      description: "A simple, straightforward and relatively inexpensive way to shield you home from flying embers and spark filled winds.",
      image: banner2.src,
      buttonText: "Get Started",
      link:'#form'
    },
    {
      title: "Get More Plumbing Jobs",
      description: "We deliver ready-to-call leads directly to your business",
      image: banner3.src,
      buttonText: "Learn More",
      link:'/form'
    },
    {
      title: "Interested in becoming a FlameQuencher authorized provider?",
      description: "",
      image: banner4.src,
      buttonText: "Click Here",
      link:'https://lead-dashboard-opal.vercel.app/auth/sign-up'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides.length]);

  // Mouse move parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!bannerRef.current) return;
      
      const { left, top, width, height } = bannerRef.current.getBoundingClientRect();
      const x = ((e.clientX - left) / width - 0.5) * 20; // Adjust multiplier for intensity
      const y = ((e.clientY - top) / height - 0.5) * 20;
      
      setMousePosition({ x, y });
    };

    const bannerElement = bannerRef.current;
    if (bannerElement) {
      bannerElement.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (bannerElement) {
        bannerElement.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  return (
    <>
      <style jsx>{`
        @keyframes slow-zoom {
          0% { transform: scale(1) translate(0, 0); }
          100% { transform: scale(1.1) translate(0, 0); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 20s ease-in-out infinite alternate;
        }
        .parallax-layer {
          will-change: transform;
          transition: transform 0.1s ease-out;
        }
      `}</style>

      <section 
        ref={bannerRef}
        className="relative w-full min-h-screen h-[500px] md:h-[700px] overflow-hidden"
      >
        {/* Slides */}
        <div className="relative w-full h-full">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'}`}
            >
              {/* Background with parallax effect */}
              <div
                className="absolute inset-0 bg-cover bg-center parallax-layer animate-slow-zoom"
                style={{ 
                  backgroundImage: `url('${slide.image}')`,
                  transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px) scale(1.05)`
                }}
              ></div>

              {/* Overlay with subtle parallax */}
              <div 
                className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70 parallax-layer"
                style={{ 
                  transform: `translate(${mousePosition.x * 0.2}px, ${mousePosition.y * 0.2}px)`
                }}
              ></div>

              {/* Content with opposite parallax for depth */}
              <div className="absolute inset-0 flex items-center justify-center text-center px-6">
                <div 
                  className="max-w-3xl mx-auto text-white transform transition-all duration-700 parallax-layer"
                  style={{ 
                    transform: `translate(${mousePosition.x * -0.3}px, ${mousePosition.y * -0.3}px)`
                  }}
                >
                  <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight drop-shadow-lg">
                    {slide.title}
                  </h1>
                  <p className="mt-6 text-lg md:text-xl font-light opacity-90 max-w-2xl mx-auto">
                    {slide.description}
                  </p>

                  <div className="mt-10">
                    <p className="birthstone text-xl md:text-2xl italic mb-4">
                      Lead / Secure Payment System / No Hidden charge
                    </p>

                    <a
                      href={slide.link}
                      className="inline-block py-4 px-10 birthstone bg-[#e60459] hover:bg-[#ff3366] rounded-full text-lg md:text-xl font-semibold shadow-xl transition-all duration-300 hover:scale-110 transform"
                    >
                      {slide.buttonText}
                    </a>

                    <p className="mt-6 birthstone text-lg opacity-90">
                      For FREE Registration as a lead — open for everyone!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Dots */}
        <div 
          className="absolute bottom-8 left-0 right-0 flex justify-center space-x-3 z-20 parallax-layer"
          style={{ 
            transform: `translate(${mousePosition.x * 0.1}px, ${mousePosition.y * 0.1}px)`
          }}
        >
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-pink-500 w-6' : 'bg-white/60 hover:bg-white'}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>
    </>
  );
}
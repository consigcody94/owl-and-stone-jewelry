'use client';

import { useEffect, useRef } from 'react';

export default function VideoHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.6; // Slow down to 60% speed
    }
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover scale-110 blur-[2px]"
      >
        <source src="/videos/20251111_2310_01k9v40gk2fdeaza4x9bb21245.mp4" type="video/mp4" />
      </video>

      {/* Frosty Glass Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/50 backdrop-blur-[1px]" />

      {/* Additional Dark Overlay for Text Contrast */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-6 tracking-tight">
          OWL & STONE
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8 font-light tracking-wide">
          Wisdom in Every Stone
        </p>
        <a
          href="#featured"
          className="px-8 py-4 bg-accent-gold text-primary text-lg font-semibold rounded-md hover:bg-white transition-all duration-300 transform hover:scale-105"
        >
          Explore Collection
        </a>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}

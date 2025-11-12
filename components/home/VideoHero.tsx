'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function VideoHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Slow down to 40% speed
    video.playbackRate = 0.4;

    let startTime = 0;

    // Wait for video metadata to load to get duration
    const handleLoadedMetadata = () => {
      // Calculate start time (last 5 seconds)
      startTime = Math.max(0, video.duration - 5);
      video.currentTime = startTime;
    };

    // Loop only last 5 seconds
    const handleTimeUpdate = () => {
      if (video.currentTime >= video.duration - 0.1 || video.currentTime < startTime) {
        video.currentTime = startTime;
      }
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('timeupdate', handleTimeUpdate);

    // If metadata already loaded
    if (video.readyState >= 1) {
      handleLoadedMetadata();
    }

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('timeupdate', handleTimeUpdate);
    };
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
        <source src="/videos/owlandstone.mp4" type="video/mp4" />
      </video>

      {/* Frosty Glass Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/50 backdrop-blur-[1px]" />

      {/* Additional Dark Overlay for Text Contrast */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content with Animations */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4 sm:px-6">
        {/* Decorative Line Above */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "60px", opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="h-px bg-gradient-to-r from-transparent via-accent-gold to-transparent mb-6 sm:mb-8 sm:w-20"
        />

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-9xl font-display font-bold text-white mb-3 sm:mb-4 tracking-luxury drop-shadow-2xl"
        >
          OWL & STONE
        </motion.h1>

        {/* Decorative Line Below Title */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.9 }}
          className="h-px w-32 sm:w-40 md:w-48 bg-gradient-to-r from-transparent via-accent-platinum to-transparent mb-4 sm:mb-6"
        />

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 1.1 }}
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white/95 mb-8 sm:mb-10 font-serif font-light tracking-luxury italic px-4"
        >
          Wisdom in Every Stone
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 1.5 }}
          whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(201, 169, 97, 0.3)" }}
          whileTap={{ scale: 0.96 }}
          href="#featured"
          className="relative overflow-hidden group px-8 py-4 sm:px-10 sm:py-4 lg:px-12 lg:py-5 bg-accent-gold text-primary text-xs sm:text-sm font-sans font-semibold tracking-ultra-wide uppercase rounded-full shadow-luxury-lg hover:shadow-luxury-xl transition-all duration-500 active:scale-95"
        >
          <span className="relative z-10">Explore Collection</span>
          <div className="absolute inset-0 bg-gradient-to-r from-accent-gold-dark to-accent-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
        </motion.a>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center"
          >
            <span className="text-white/60 text-xs tracking-luxury uppercase mb-2 font-sans">Scroll</span>
            <svg className="w-5 h-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

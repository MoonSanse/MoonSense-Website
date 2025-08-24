import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { ChevronDown } from 'lucide-react';
const HeroSection = () => {
  const {
    toast
  } = useToast();
  const handleLaunchApp = () => {
    window.open('https://app.moonsense.net/login', '_blank');
  };
  const handleScrollDown = () => {
    document.getElementById('highlight')?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return <section className="relative h-screen flex items-center justify-center overflow-hidden text-center text-white">
      <div className="absolute inset-0 bg-[#0a0a12] z-0">
        <div className="absolute inset-0 opacity-50">
          <img className="w-full h-full object-cover" alt="A dark, starry cosmos background" src="https://images.unsplash.com/photo-1498116069452-debf99cb30f0" />
        </div>
      </div>

      <motion.div initial={{
      y: "100%"
    }} animate={{
      y: "45%"
    }} transition={{
      duration: 2,
      ease: [0.22, 1, 0.36, 1]
    }} className="absolute bottom-0 left-0 right-0 h-screen w-screen z-10">
        <div className="relative w-full h-full">
          <motion.img animate={{
          rotate: 360
        }} transition={{
          duration: 180,
          repeat: Infinity,
          ease: 'linear'
        }} className="w-full h-full object-contain opacity-70" alt="A full, detailed moon with a subtle glow" src="https://horizons-cdn.hostinger.com/a0d49fb3-d6c6-4cd3-9806-4ae5134b0c7f/98ba9e70ac37e1d71a98a5e7f80001f2.png" />
        </div>
      </motion.div>

      <motion.div initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} transition={{
      duration: 2,
      delay: 0.5
    }} className="absolute top-0 left-0 right-0 h-[60vh] bg-gradient-to-b from-purple-500/40 via-purple-500/10 to-transparent z-20 pointer-events-none"></motion.div>

      <div className="relative z-30 flex flex-col items-center justify-center h-full px-4 -mt-20">
        <motion.h1 initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 1,
        delay: 0.8,
        ease: 'easeOut'
      }} className="text-5xl sm:text-6xl md:text-8xl font-bold mb-4 text-shadow-lg font-orbitron">
          MoonSense
        </motion.h1>
        <motion.p initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 1,
        delay: 1,
        ease: 'easeOut'
      }} className="text-base sm:text-lg md:text-xl uppercase tracking-widest text-gray-300 mb-2 font-orbitron">
          Hunt the Next Moonshot with Precision
        </motion.p>
        <motion.p initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 1,
        delay: 1.2,
        ease: 'easeOut'
      }} className="text-sm sm:text-md md:text-lg text-gray-400 mb-10 max-w-xs sm:max-w-md md:max-w-full">MoonSense is your AI-powered crypto radar. Track real-time prices, discover new launches,
 and let our AI predict which coins will moon before they take off.</motion.p>
        <motion.div initial={{
        opacity: 0,
        scale: 0.8
      }} animate={{
        opacity: 1,
        scale: 1
      }} transition={{
        duration: 0.8,
        delay: 1.4,
        type: 'spring',
        stiffness: 150
      }}>
          <Button onClick={handleLaunchApp} className="px-8 sm:px-10 py-4 sm:py-6 text-base sm:text-lg font-semibold bg-[#3b82f6] hover:bg-[#60a5fa] text-white rounded-full glow-blue hover-glow transition-all duration-300">
            Launch App
          </Button>
        </motion.div>
      </div>

      <motion.div initial={{
      opacity: 0,
      y: -20
    }} animate={{
      opacity: 1,
      y: 0
    }} transition={{
      duration: 1,
      delay: 1.8,
      ease: 'easeOut'
    }} className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30">
        <button onClick={handleScrollDown} className="text-gray-400 hover:text-white transition-colors">
          <ChevronDown className="w-8 h-8 animate-bounce" />
        </button>
      </motion.div>
    </section>;
};
export default HeroSection;
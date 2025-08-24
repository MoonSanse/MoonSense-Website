import React from 'react';
import { motion } from 'framer-motion';

const CTASection = () => {
  return (
    <section id="cta" className="relative py-20 sm:py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a12] via-purple-900/60 to-[#0a0a12]"></div>
      
      <motion.div 
        className="absolute inset-x-0 bottom-0 h-[400px] opacity-50"
        style={{
          background: "radial-gradient(ellipse at bottom, #8b5cf630 0%, transparent 70%)"
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 gradient-text font-orbitron">
            Be Early. Be Precise. Be a Hunter.
          </h2>
          <p className="text-base sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Gain an unfair advantage in the fast-paced world of DeFi with MoonSense.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
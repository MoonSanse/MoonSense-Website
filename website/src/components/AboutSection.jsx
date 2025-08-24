import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Rocket, Sparkles } from 'lucide-react';

const AboutSection = () => {
  const features = [
    {
      icon: TrendingUp,
      title: "Live Crypto Prices",
      description: "Powered by CoinGecko."
    },
    {
      icon: Rocket,
      title: "New Launch Listings",
      description: "Straight from Dexscreener."
    },
    {
      icon: Sparkles,
      title: "AI Predictions",
      description: "Our MoonScore engine rates moon potential for Memecoins, Altcoins, and New Launches."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  };

  return (
    <section id="about" className="relative py-20 sm:py-28 px-4 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-orbitron gradient-text">
            What is MoonSense?
          </h2>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-3xl mx-auto mb-16">
            MoonSense is a next-gen crypto intelligence dashboard that helps you stay ahead of the market. By combining free APIs with AI-driven analysis, we give you real-time insights.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center text-center p-6 glass rounded-2xl hover-glow"
              variants={itemVariants}
            >
              <div className="flex-shrink-0 w-16 h-16 mb-5 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-full flex items-center justify-center glow-purple">
                <feature.icon className="w-8 h-8 text-cyan-300" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 font-orbitron">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
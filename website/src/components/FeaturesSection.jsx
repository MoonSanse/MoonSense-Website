import React from 'react';
import { motion } from 'framer-motion';
import { Radar, TrendingUp, Zap, Bell } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const FeaturesSection = () => {
  const { toast } = useToast();

  const features = [
    {
      icon: Radar,
      title: "MoonRadar",
      description: "Detect trending ERC20s before they explode with our advanced scanning technology.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: TrendingUp,
      title: "MoonScore",
      description: "AI-powered token scoring system to evaluate moonshot potential.",
      gradient: "from-cyan-500 to-blue-500"
    },
    {
      icon: Zap,
      title: "Sniper Tools",
      description: "Instant trading via Uniswap with lightning-fast execution and minimal slippage.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: Bell,
      title: "MoonAlerts",
      description: "Get notified before pumps with our AI-powered early warning system.",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  const handleFeatureClick = () => {
    toast({
      title: " This feature isn't implemented yet—but don't worry! You can request it in your next prompt! "
    });
  };

  return (
    <section id="features" className="relative py-20 px-4 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 gradient-text font-orbitron">
            A Hunter's Toolkit
          </h2>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto">
            Everything you need to dominate the DeFi space and catch the next moonshot before anyone else.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              onClick={handleFeatureClick}
              className="glass rounded-2xl p-6 cursor-pointer hover-glow group relative overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
              
              <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-purple-500/50 transition-colors duration-300"></div>
              
              <div className="relative z-10">
                <motion.div
                  className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mb-6 glow-purple`}
                  whileHover={{ rotate: 15 }}
                  transition={{ duration: 0.3 }}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors duration-300 font-orbitron">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
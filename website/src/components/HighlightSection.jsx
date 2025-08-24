import React from 'react';
import { motion } from 'framer-motion';
const HighlightSection = () => {
  return <section id="highlight" className="relative py-20 sm:py-24 px-4 overflow-hidden">
      {/* Background Elements - Eclipse/Arc */}
      <div className="absolute inset-x-0 top-0 h-[600px] -translate-y-1/2 overflow-hidden pointer-events-none">
        <div className="absolute left-1/2 -translate-x-1/2 w-[1200px] h-[1200px] rounded-full bg-radial-gradient from-purple-900/40 via-purple-900/10 to-transparent"></div>
        <div className="absolute left-1/2 -translate-x-1/2 w-[1150px] h-[1150px] border-t-2 border-purple-500/50 rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} whileInView={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 1
      }} viewport={{
        once: true,
        amount: 0.5
      }} className="mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 gradient-text font-orbitron">
            AI-Powered Token Radar
          </h2>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto">Scan in real time, powered by open-source APIs. Discover trends and opportunities before they happen.</p>
        </motion.div>

        <motion.div initial={{
        opacity: 0,
        scale: 0.9
      }} whileInView={{
        opacity: 1,
        scale: 1
      }} transition={{
        duration: 1,
        delay: 0.2
      }} viewport={{
        once: true,
        amount: 0.3
      }} className="relative max-w-4xl mx-auto">
          {/* Dashboard Mockup Container */}
          <div className="relative glass rounded-2xl p-2 sm:p-4 md:p-6 neon-border group">
            <div className="bg-black/40 rounded-xl p-4">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold font-orbitron">M</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white font-orbitron">Live Radar</h3>
                </div>
                <div className="flex space-x-1.5">
                  <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse"></div>
                  <div className="w-2.5 h-2.5 bg-yellow-400 rounded-full animate-pulse delay-100"></div>
                  <div className="w-2.5 h-2.5 bg-red-400 rounded-full animate-pulse delay-200"></div>
                </div>
              </div>

              {/* Simulated Content */}
              <div className="space-y-3">
                {[{
                name: "NEBULA",
                change: "+128%",
                color: "border-purple-500"
              }, {
                name: "PULSAR",
                change: "+97%",
                color: "border-blue-500"
              }, {
                name: "QUASAR",
                change: "+72%",
                color: "border-purple-500/50"
              }].map((token, index) => <div key={index} className={`flex items-center justify-between p-3 bg-black/30 rounded-lg border-l-4 ${token.color}`}>
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-gray-700 rounded-full"></div>
                      <span className="text-white font-medium text-sm">{token.name}</span>
                    </div>
                    <span className="text-green-400 text-sm font-semibold">{token.change}</span>
                  </div>)}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>;
};
export default HighlightSection;
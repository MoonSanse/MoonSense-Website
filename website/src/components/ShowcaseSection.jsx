import React from 'react';
import { motion } from 'framer-motion';

const ShowcaseSection = () => {
  return (
    <section className="relative py-20 px-4 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
            Dashboard Preview
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Get a glimpse of the powerful MoonSense dashboard where all the magic happens.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02, y: -10 }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Dashboard Mockup Container */}
          <div className="relative glass rounded-3xl p-8 hover-glow group overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Dashboard Content */}
            <div className="relative z-10">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">M</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">MoonSense Dashboard</h3>
                </div>
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse delay-100"></div>
                  <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse delay-200"></div>
                </div>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {[
                  { label: "Active Scans", value: "1,247", change: "+12%" },
                  { label: "Moonshots Found", value: "89", change: "+34%" },
                  { label: "Success Rate", value: "94.2%", change: "+2.1%" }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    className="bg-black/30 rounded-xl p-4 border border-purple-500/20"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
                    <p className="text-green-400 text-sm">{stat.change}</p>
                  </motion.div>
                ))}
              </div>

              {/* Chart Area */}
              <div className="bg-black/30 rounded-xl p-6 border border-cyan-500/20 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-semibold text-white">Token Performance</h4>
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                    <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                  </div>
                </div>
                
                {/* Simulated Chart */}
                <div className="h-32 flex items-end space-x-2">
                  {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="bg-gradient-to-t from-purple-500 to-cyan-500 rounded-t"
                      style={{
                        height: `${Math.random() * 80 + 20}%`,
                        width: '4%'
                      }}
                      animate={{
                        height: [`${Math.random() * 80 + 20}%`, `${Math.random() * 80 + 20}%`]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatType: "reverse",
                        delay: i * 0.1
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Token List */}
              <div className="bg-black/30 rounded-xl p-6 border border-pink-500/20">
                <h4 className="text-lg font-semibold text-white mb-4">Top Moonshot Candidates</h4>
                <div className="space-y-3">
                  {[
                    { name: "MOON", score: 98, change: "+245%" },
                    { name: "ROCKET", score: 94, change: "+189%" },
                    { name: "DEGEN", score: 91, change: "+156%" }
                  ].map((token, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-black/20 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-bold">{token.name[0]}</span>
                        </div>
                        <span className="text-white font-medium">{token.name}</span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-white font-semibold">Score: {token.score}</p>
                          <p className="text-green-400 text-sm">{token.change}</p>
                        </div>
                        <motion.div
                          className="w-2 h-2 bg-green-400 rounded-full"
                          animate={{ scale: [1, 1.5, 1] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Glow Effect */}
            <div className="absolute inset-0 rounded-3xl border border-purple-500/30 group-hover:border-purple-500/60 transition-colors duration-300"></div>
          </div>

          {/* Floating Elements */}
          <motion.div
            className="absolute -top-4 -right-4 w-8 h-8 bg-purple-500 rounded-full glow-purple"
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute -bottom-4 -left-4 w-6 h-6 bg-cyan-500 rounded-full glow-cyan"
            animate={{ rotate: -360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default ShowcaseSection;
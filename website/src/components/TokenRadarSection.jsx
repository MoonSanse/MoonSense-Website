import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const TokenRadarSection = () => {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchTokens();
  }, []);

  const fetchTokens = async () => {
    try {
      const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=8&page=1&sparkline=false');
      const data = await response.json();
      setTokens(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching tokens:', error);
      setTokens([
        { id: 'ethereum', name: 'Ethereum', image: '', current_price: 2500, price_change_percentage_24h: 5.2 },
        { id: 'bitcoin', name: 'Bitcoin', image: '', current_price: 45000, price_change_percentage_24h: -2.1 },
        { id: 'cardano', name: 'Cardano', image: '', current_price: 0.85, price_change_percentage_24h: 8.7 },
        { id: 'solana', name: 'Solana', image: '', current_price: 120, price_change_percentage_24h: 12.3 },
      ]);
      setLoading(false);
    }
  };

  const handleViewToken = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  return (
    <section className="relative py-20 px-4 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a12] via-[#1e1b4b]/50 to-[#0a0a12]"></div>
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-0.5 bg-white rounded-full twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 3 + 2}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 gradient-text font-orbitron">
            Live Data Feed
          </h2>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto">
            Hover over tokens for real-time data. Click to dive deeper.
          </p>
        </motion.div>

        <div className="relative grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {loading ? (
            [...Array(8)].map((_, i) => (
              <div key={i} className="glass rounded-xl p-4 animate-pulse">
                <div className="w-full h-28 bg-gray-700 rounded"></div>
              </div>
            ))
          ) : (
            tokens.map((token, index) => (
              <motion.div
                key={token.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg blur opacity-0 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative glass rounded-xl p-4 text-center cursor-pointer h-full flex flex-col justify-center items-center">
                  <motion.div whileHover={{ y: -5 }}>
                    <img src={token.image} alt={`${token.name} logo`} className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3" />
                    <h3 className="text-white font-bold text-sm sm:text-lg mb-1 truncate font-orbitron">{token.name}</h3>
                    <p className="text-base sm:text-xl font-semibold text-white mb-2">${token.current_price?.toLocaleString()}</p>
                    <p className={`font-semibold text-xs sm:text-sm ${token.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {token.price_change_percentage_24h?.toFixed(2)}% (24h)
                    </p>
                    <Button
                      onClick={handleViewToken}
                      variant="link"
                      className="text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity mt-2 text-xs sm:text-sm"
                    >
                      View Token
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default TokenRadarSection;
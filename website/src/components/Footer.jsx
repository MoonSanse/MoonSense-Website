import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const footerLinks = [
    { name: 'Docs', href: 'https://docs.moonsense.net/' },
    { name: 'X', href: 'https://x.com/MoonSense_Ofc' },
    { name: 'Announcements', href: 'https://t.me/Moonsense_Announcement' },
    { name: 'Telegram', href: 'https://t.me/Moonsense_portal' },
    { name: 'Discord', href: 'https://discord.gg/PEBKBawERq' },
    { name: 'GitHub', href: 'https://github.com/MoonSanse' },
    { name: 'Dune Analytics', href: 'https://dune.com/moonsense' }
  ];

  return (
    <footer className="relative py-12 px-4 border-t border-purple-500/10">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <div className="flex items-center justify-center md:justify-start space-x-3 mb-2">
              <span className="text-2xl font-bold gradient-text font-orbitron">MoonSense</span>
            </div>
            <p className="text-gray-400 text-sm">Hunt the Next Moonshot with Precision.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-x-6 gap-y-2"
          >
            {footerLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-purple-300 transition-colors duration-300 text-sm"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center text-gray-500 text-sm mt-10 pt-8 border-t border-purple-500/10"
        >
          <p>Copyright © 2025 MoonSense. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { siteConfig } from '@/lib/config';

const Navigation = () => {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 w-full z-50 glass"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="font-bold text-xl gradient-text hover:opacity-80 transition">
          Lakshmi M R
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex gap-8">
          {siteConfig.navigation.map((item, index) => (
            <motion.a
              key={item.href}
              href={item.href}
              className="text-text-secondary hover:text-accent-orange transition text-sm font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.label}
            </motion.a>
          ))}
        </div>

        {/* CTA Button */}
        <motion.a
          href="#contact"
          className="px-6 py-2 rounded-full bg-accent-orange text-background font-semibold text-sm hover:opacity-90 transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Contact
        </motion.a>
      </div>
    </motion.nav>
  );
};

export default Navigation;

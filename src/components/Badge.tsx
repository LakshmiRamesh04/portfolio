'use client';

import { motion } from 'framer-motion';

interface BadgeProps {
  label: string;
  variant?: 'default' | 'orange';
}

const Badge = ({ label, variant = 'default' }: BadgeProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className={`px-4 py-2 rounded-full text-sm font-medium backdrop-blur-md transition ${
        variant === 'orange'
          ? 'bg-accent-orange text-background'
          : 'glass text-text-secondary'
      }`}
    >
      {label}
    </motion.div>
  );
};

export default Badge;

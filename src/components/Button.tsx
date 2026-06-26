'use client';

import { motion } from 'framer-motion';

interface ButtonProps {
  label: string;
  href: string;
  variant?: 'primary' | 'secondary' | 'tertiary';
  onClick?: () => void;
}

const Button = ({ label, href, variant = 'primary', onClick }: ButtonProps) => {
  const baseClass = 'px-8 py-3 rounded-full font-semibold transition inline-block text-sm md:text-base';
  const variants = {
    primary: 'bg-accent-orange text-background hover:opacity-90',
    secondary: 'glass text-text-primary hover:bg-accent-orange hover:text-background',
    tertiary: 'text-accent-orange border border-accent-orange hover:bg-accent-orange hover:text-background',
  };

  return (
    <motion.a
      href={href}
      onClick={onClick}
      className={`${baseClass} ${variants[variant]}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {label}
    </motion.a>
  );
};

export default Button;

'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface HeadingProps {
  children: ReactNode;
  className?: string;
  size?: 'sm' | 'base' | 'lg' | 'xl';
}

const Heading = ({ children, className = '', size = 'lg' }: HeadingProps) => {
  const sizes = {
    sm: 'text-heading-sm',
    base: 'text-heading',
    lg: 'text-4xl md:text-5xl lg:text-6xl',
    xl: 'text-5xl md:text-6xl lg:text-display-xl',
  };

  return (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`font-bold leading-tight ${sizes[size]} ${className}`}
    >
      {children}
    </motion.h2>
  );
};

export default Heading;

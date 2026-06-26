'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Section from '@/components/Section';
import Badge from '@/components/Badge';
import Button from '@/components/Button';
import Heading from '@/components/Heading';
import { portfolioData } from '@/lib/config';

const Hero = () => {
  const { name, title, subtitle, badges, cta } = portfolioData.hero;

  return (
    <Section id="hero" className="min-h-screen flex items-center justify-center pt-20">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          {/* Name and Title */}
          <div className="space-y-4">
            <Heading size="xl" className="glow">
              {name}
            </Heading>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-3xl md:text-4xl font-semibold text-accent-orange"
            >
              {title}
            </motion.h3>
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-text-secondary text-lg leading-relaxed max-w-xl"
          >
            {subtitle}
          </motion.p>

          {/* Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-3"
          >
            {badges.map((badge, index) => (
              <motion.div
                key={badge}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.05 }}
              >
                <Badge label={badge} />
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <Button label={cta.primary.label} href={cta.primary.href} variant="primary" />
            <Button label={cta.secondary.label} href={cta.secondary.href} variant="secondary" />
            <Button label={cta.tertiary.label} href={cta.tertiary.href} variant="tertiary" />
          </motion.div>
        </motion.div>

        {/* Right Side - Avatar */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center items-center"
        >
          <div className="relative w-full max-w-md aspect-square">
            {/* Glow Background */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 bg-gradient-to-r from-accent-orange via-transparent to-accent-orange rounded-full blur-3xl opacity-20"
            />
            
            {/* Avatar Container */}
            <div className="relative z-10 w-full h-full rounded-full overflow-hidden glass border-2 border-accent-orange/30 flex items-center justify-center">
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="text-center"
              >
                <div className="text-6xl font-bold gradient-text mb-4">📊</div>
                <p className="text-text-secondary text-sm">Premium Data Analyst</p>
                <p className="text-accent-orange text-xs mt-2">AI Avatar Placeholder</p>
                <p className="text-text-secondary/60 text-xs mt-4 px-4">
                  Replace with your professional headshot
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

export default Hero;

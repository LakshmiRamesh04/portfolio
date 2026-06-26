'use client';

import Section from '@/components/Section';
import Heading from '@/components/Heading';
import { portfolioData } from '@/lib/config';
import { motion } from 'framer-motion';

const Achievements = () => {
  const { achievements } = portfolioData;

  return (
    <Section id="achievements" className="min-h-screen flex items-center py-20">
      <div className="max-w-6xl mx-auto w-full">
        <Heading className="mb-16 text-center">ACHIEVEMENTS & METRICS</Heading>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={`${achievement.metric}-${index}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-2xl text-center group hover:border-accent-orange/50 transition"
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ type: 'spring', delay: index * 0.1 + 0.2 }}
                className="text-5xl md:text-6xl font-bold gradient-text mb-4"
              >
                {achievement.metric}
              </motion.div>
              <p className="text-text-secondary text-lg">
                {achievement.label}
              </p>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
                className="h-1 bg-gradient-to-r from-accent-orange to-transparent rounded-full mt-4 mx-auto max-w-[50%]"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Achievements;

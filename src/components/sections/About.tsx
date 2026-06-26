'use client';

import Section from '@/components/Section';
import Heading from '@/components/Heading';
import { portfolioData } from '@/lib/config';
import { motion } from 'framer-motion';

const About = () => {
  const { heading, content } = portfolioData.about;

  return (
    <Section id="about" className="min-h-screen flex items-center">
      <div className="max-w-4xl mx-auto w-full">
        <Heading className="mb-8 text-center lg:text-left">{heading}</Heading>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass p-8 md:p-12 rounded-3xl space-y-6"
        >
          <p className="text-lg text-text-secondary leading-relaxed">
            {content}
          </p>
          
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '100%' }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="h-1 bg-gradient-to-r from-accent-orange to-transparent rounded-full"
          />

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
            {['SQL', 'Power BI', 'Excel', 'Python', 'Java', 'Analytics'].map((skill) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="px-4 py-2 rounded-lg bg-accent-orange/10 text-accent-orange text-center text-sm font-medium"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

export default About;

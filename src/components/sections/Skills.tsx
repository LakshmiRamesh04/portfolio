'use client';

import Section from '@/components/Section';
import Heading from '@/components/Heading';
import Card from '@/components/Card';
import { portfolioData } from '@/lib/config';
import { motion } from 'framer-motion';

const Skills = () => {
  const { categories } = portfolioData.skills;

  return (
    <Section id="skills" className="min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto w-full">
        <Heading className="mb-16 text-center">TECHNICAL EXPERTISE</Heading>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full">
                <h3 className="text-xl font-semibold text-accent-orange mb-4">
                  {category.name}
                </h3>
                <ul className="space-y-3">
                  {category.items.map((item, itemIndex) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: categoryIndex * 0.1 + itemIndex * 0.05 }}
                      className="flex items-center text-text-secondary"
                    >
                      <span className="w-2 h-2 rounded-full bg-accent-orange mr-3" />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Skills;

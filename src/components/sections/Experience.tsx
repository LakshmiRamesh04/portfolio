'use client';

import Section from '@/components/Section';
import Heading from '@/components/Heading';
import Card from '@/components/Card';
import { portfolioData } from '@/lib/config';
import { motion } from 'framer-motion';

const Experience = () => {
  const { experience, education } = portfolioData;

  return (
    <Section id="experience" className="min-h-screen flex items-center">
      <div className="max-w-5xl mx-auto w-full">
        <Heading className="mb-16 text-center">EXPERIENCE & EDUCATION</Heading>
        
        <div className="space-y-8">
          {/* Experience */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-2xl font-semibold text-accent-orange mb-6"
            >
              Professional Experience
            </motion.h3>
            
            <div className="space-y-4">
              {experience.map((job, index) => (
                <motion.div
                  key={`${job.company}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card>
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="text-lg font-semibold text-white">{job.role}</h4>
                        <p className="text-accent-orange text-sm">{job.company}</p>
                      </div>
                      <span className="text-text-secondary text-sm">{job.period}</span>
                    </div>
                    <ul className="space-y-2 mt-4">
                      {job.achievements.map((achievement, achIndex) => (
                        <li key={`${achievement}-${achIndex}`} className="text-text-secondary text-sm flex items-start">
                          <span className="text-accent-orange mr-3">→</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-2xl font-semibold text-accent-orange mb-6"
            >
              Education
            </motion.h3>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="text-lg font-semibold text-white">{education.degree}</h4>
                    <p className="text-accent-orange text-sm">{education.institution}</p>
                  </div>
                  <span className="text-text-secondary text-sm">{education.period}</span>
                </div>
                <div className="mt-4 flex items-center gap-4">
                  <div className="text-2xl font-bold text-accent-orange">{education.gpa}</div>
                  <p className="text-text-secondary">GPA</p>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Experience;

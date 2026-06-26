'use client';

import Section from '@/components/Section';
import Heading from '@/components/Heading';
import Card from '@/components/Card';
import { portfolioData } from '@/lib/config';
import { motion } from 'framer-motion';

const Projects = () => {
  const { projects } = portfolioData;

  return (
    <Section id="projects" className="min-h-screen flex items-center">
      <div className="max-w-5xl mx-auto w-full">
        <Heading className="mb-16 text-center">FEATURED PROJECTS</Heading>
        
        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={`${project.title}-${index}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card hover className="p-8 md:p-12">
                <div className="space-y-6">
                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl font-semibold text-white">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-text-secondary text-lg leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <div>
                    <h4 className="text-accent-orange font-semibold mb-3">Key Highlights:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.highlights.map((highlight) => (
                        <motion.div
                          key={highlight}
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          className="px-3 py-1 rounded-full text-sm bg-accent-orange/10 text-accent-orange"
                        >
                          {highlight}
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-accent-orange font-semibold mb-3">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <motion.div
                          key={tech}
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          className="px-3 py-1 rounded-full text-sm glass text-text-secondary"
                        >
                          {tech}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Projects;

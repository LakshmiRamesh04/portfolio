'use client';

import Section from '@/components/Section';
import Heading from '@/components/Heading';
import Button from '@/components/Button';
import { portfolioData } from '@/lib/config';
import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';

const Contact = () => {
  const { email, github, linkedin, message } = portfolioData.contact;

  return (
    <Section id="contact" className="min-h-screen flex items-center relative overflow-hidden py-20">
      {/* Animated background elements */}
      <motion.div
        animate={{ rotate: 360, scale: [1, 1.1, 1] }}
        transition={{ duration: 30, repeat: Infinity }}
        className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-radial from-accent-orange/5 to-transparent rounded-full blur-3xl"
      />

      <div className="max-w-4xl mx-auto w-full relative z-10">
        <Heading className="mb-8 text-center">LET'S CONNECT</Heading>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass p-8 md:p-16 rounded-3xl text-center space-y-8"
        >
          {/* Message */}
          <p className="text-xl text-text-secondary leading-relaxed max-w-2xl mx-auto">
            {message}
          </p>

          {/* Contact Info */}
          <div className="space-y-4">
            <motion.a
              href={`mailto:${email}`}
              whileHover={{ scale: 1.05 }}
              className="flex items-center justify-center gap-3 text-lg text-accent-orange hover:opacity-80 transition"
            >
              <FiMail size={24} />
              {email}
            </motion.a>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col md:flex-row gap-4 justify-center pt-6">
            <Button
              label="Send Email"
              href={`mailto:${email}`}
              variant="primary"
            />
            <Button
              label="View GitHub"
              href={github}
              variant="secondary"
            />
            <Button
              label="LinkedIn Profile"
              href={linkedin}
              variant="tertiary"
            />
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-8 pt-8 border-t border-text-secondary/20">
            <motion.a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
              className="text-text-secondary hover:text-accent-orange transition"
            >
              <FiGithub size={28} />
            </motion.a>
            <motion.a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
              className="text-text-secondary hover:text-accent-orange transition"
            >
              <FiLinkedin size={28} />
            </motion.a>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center text-text-secondary/60 text-sm mt-12"
        >
          © {new Date().getFullYear()} Lakshmi M R. Crafted with precision and passion. All rights reserved.
        </motion.p>
      </div>
    </Section>
  );
};

export default Contact;

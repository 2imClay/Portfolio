import React from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionTitle from '../ui/SectionTitle';
import skillsData from '../../data/skills.json';
import { motion } from 'framer-motion';

const Skills = () => {
  return (
    <AnimatedSection id="skills">
      <div className="container mx-auto px-4">
        <SectionTitle title="Kỹ Năng & Công Cụ" subtitle="Những công nghệ mình thường xuyên sử dụng để xây dựng sản phẩm." />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {skillsData.map((skillGroup, index) => (
            <motion.div 
              key={skillGroup.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-2xl"
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-2 h-8 bg-gradient-to-b from-primary to-secondary rounded-full block"></span>
                {skillGroup.category}
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map(skill => (
                  <span 
                    key={skill} 
                    className="px-4 py-2 bg-surface border border-white/10 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:border-primary/50 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Skills;

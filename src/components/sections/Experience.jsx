import React from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionTitle from '../ui/SectionTitle';
import experienceData from '../../data/experience.json';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  return (
    <AnimatedSection id="experience">
      <div className="container mx-auto px-4">
        <SectionTitle title="Kinh Nghiệm" subtitle="Hành trình làm việc và phát triển kỹ năng của mình." />

        <div className="relative max-w-6xl mx-auto mt-16">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-white/10 hidden md:block transform -translate-x-1/2"></div>

          <div className="space-y-12">
            {experienceData.map((exp, index) => (
              <div key={exp.id} className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} items-center group`}>

                {/* Timeline Dot */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-surface border-4 border-background items-center justify-center z-10 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Briefcase size={20} />
                </div>

                {/* Content */}
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pl-12 lg:pl-16' : 'md:pr-12 lg:pr-16'}`}>
                  <div className="glass-card p-6 md:p-8 rounded-2xl hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex flex-col mb-4">
                      <span className="text-primary text-sm font-semibold tracking-wider mb-2">{exp.period}</span>
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-1">{exp.position}</h3>
                      <h4 className="text-lg text-slate-400 font-medium flex items-center gap-2">
                        <Briefcase size={16} />
                        {exp.company}
                      </h4>
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Experience;

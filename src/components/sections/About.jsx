import React from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionTitle from '../ui/SectionTitle';
import profileData from '../../data/profile.json';
import { Code2, Target, Zap } from 'lucide-react';

const About = () => {
  return (
    <AnimatedSection id="about" className="bg-surface/30">
      <div className="container mx-auto px-4">
        <SectionTitle title="Về Bản Thân" subtitle="Một chút thông tin về mình và hành trình của mình." />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <div className="glass-card p-8 rounded-2xl">
              <p className="text-lg text-slate-300 leading-relaxed mb-6">
                {profileData.about}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
                <div className="bg-background/50 p-6 rounded-xl border border-white/5">
                  <div className="text-primary mb-3"><Code2 size={32} /></div>
                  <h3 className="text-3xl font-bold text-white mb-1">{profileData.stats.projects}+</h3>
                  <p className="text-slate-500 text-sm">Dự án hoàn thành</p>
                </div>
                <div className="bg-background/50 p-6 rounded-xl border border-white/5">
                  <div className="text-secondary mb-3"><Zap size={32} /></div>
                  <h3 className="text-3xl font-bold text-white mb-1">{profileData.stats.experience}</h3>
                  <p className="text-slate-500 text-sm">Kinh nghiệm lập trình</p>
                </div>
                <div className="bg-background/50 p-6 rounded-xl border border-white/5">
                  <div className="text-green-500 mb-3"><Target size={32} /></div>
                  <h3 className="text-3xl font-bold text-white mb-1">{profileData.stats.gpa}</h3>
                  <p className="text-slate-500 text-sm">GPA tích lũy</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                🎓
              </div>
              <div>
                <h4 className="text-white font-medium">Học Vấn</h4>
                <p className="text-slate-400 text-sm">Trường đại học Nông Lâm TP.HCM</p>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                📍
              </div>
              <div>
                <h4 className="text-white font-medium">Vị Trí</h4>
                <p className="text-slate-400 text-sm">Hồ Chí Minh, Việt Nam</p>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                🎯
              </div>
              <div>
                <h4 className="text-white font-medium">Mục Tiêu</h4>
                <p className="text-slate-400 text-sm">Mobile Developer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default About;

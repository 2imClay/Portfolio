import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import profileData from '../../data/profile.json';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const fullText = profileData.title;

  useEffect(() => {
    let i = 0;
    if (isTyping) {
      const typingInterval = setInterval(() => {
        if (i < fullText.length) {
          setDisplayText(fullText.slice(0, i + 1));
          i++;
        } else {
          clearInterval(typingInterval);
          setIsTyping(false);
        }
      }, 100);
      return () => clearInterval(typingInterval);
    }
  }, [fullText, isTyping]);

  return (
    <section className="min-h-[90vh] flex items-center pt-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -z-10 mix-blend-screen"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] -z-10 mix-blend-screen"></div>

      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="order-2 lg:order-1 text-center lg:text-left"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium mb-6">
            Xin chào, mình là
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            {profileData.name}
          </h1>
          <h2 className="text-2xl md:text-3xl text-slate-400 font-medium h-[40px] mb-6">
            {displayText}
            <span className="animate-pulse">|</span>
          </h2>
          <p className="text-lg text-slate-500 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            {profileData.tagline}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a href="#projects" className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-medium hover:shadow-lg hover:shadow-primary/25 transition-all flex items-center justify-center gap-2 group">
              Xem Dự Án
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href={profileData.cv} download className="px-8 py-3 bg-surface border border-white/10 text-white rounded-full font-medium hover:bg-white/5 transition-all flex items-center justify-center gap-2">
              <Download size={18} />
              Tải CV
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="order-1 lg:order-2 flex justify-center lg:justify-end"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-full animate-[spin_10s_linear_infinite] blur-md opacity-50"></div>
            <div className="absolute inset-1 bg-background rounded-full overflow-hidden border-4 border-surface shadow-2xl">
              {profileData.avatar ? (
                <img
                  src={profileData.avatar}
                  alt={profileData.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-4xl font-bold text-white/50">
                  {profileData.name.charAt(0)}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

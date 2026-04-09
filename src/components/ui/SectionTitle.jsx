import React from 'react';

const SectionTitle = ({ title, subtitle }) => {
  return (
    <div className="mb-12 text-center md:text-left">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
      <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-4 mx-auto md:mx-0"></div>
      {subtitle && <p className="text-slate-400 text-lg max-w-2xl">{subtitle}</p>}
    </div>
  );
};

export default SectionTitle;

import React from 'react';
import { Mail } from 'lucide-react';
import { FaGithub, FaFacebook, FaLinkedin } from 'react-icons/fa';
import profileData from '../../data/profile.json';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface/50 border-t border-white/5 py-8 mt-20">
      <div className="container mx-auto px-4 flex flex-col items-center">
        <div className="flex space-x-6 mb-6">
          <a href={profileData.contact.github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
            <FaGithub size={24} />
          </a>
          <a href={profileData.contact.linkedin} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-blue-500 transition-colors">
            <FaLinkedin size={24} />
          </a>
          <a href={profileData.contact.facebook} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-blue-600 transition-colors">
            <FaFacebook size={24} />
          </a>
          <a href={`mailto:${profileData.contact.email}`} className="text-slate-400 hover:text-red-500 transition-colors">
            <Mail size={24} />
          </a>
        </div>
        <p className="text-slate-500 text-sm">
          &copy; {currentYear} {profileData.name}. All rights reserved.
        </p>
        <p className="text-slate-600 text-xs mt-2">
          Built with React, Tailwind CSS & Vite.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

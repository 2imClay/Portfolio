import React from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionTitle from '../ui/SectionTitle';
import profileData from '../../data/profile.json';
import { Mail, MessageSquare, Send } from 'lucide-react';

const Contact = () => {
  return (
    <AnimatedSection id="contact" className="mb-20">
      <div className="container mx-auto px-4">
        <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-[80px]"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-secondary/20 rounded-full blur-[80px]"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Kết nối với mình</h2>
              <p className="text-slate-400 text-lg mb-8 max-w-md">
                Mình luôn sẵn sàng cho các cơ hội công việc mới, hợp tác dự án hoặc đơn giản là cùng nhau trao đổi về lập trình.
              </p>
              
              <div className="space-y-6">
                <a href={`mailto:${profileData.contact.email}`} className="flex items-center gap-4 group">
                  <div className="w-14 h-14 rounded-full bg-surface border border-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-slate-400 text-sm">Email</h4>
                    <p className="text-white font-medium text-lg">{profileData.contact.email}</p>
                  </div>
                </a>
                
                <a href={profileData.contact.facebook} target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                  <div className="w-14 h-14 rounded-full bg-surface border border-white/5 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <MessageSquare size={24} />
                  </div>
                  <div>
                    <h4 className="text-slate-400 text-sm">Facebook</h4>
                    <p className="text-white font-medium text-lg">Gửi tin nhắn</p>
                  </div>
                </a>
              </div>
            </div>
            
            <div className="bg-background/50 p-8 rounded-2xl border border-white/5 backdrop-blur-sm">
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-1">Tên của bạn</label>
                  <input type="text" id="name" className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Nguyễn Văn A" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-1">Email</label>
                  <input type="email" id="email" className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="email@example.com" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-1">Tin nhắn</label>
                  <textarea id="message" rows="4" className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Xin chào..."></textarea>
                </div>
                <button type="button" className="w-full py-3 px-6 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-medium hover:shadow-lg hover:shadow-primary/25 transition-all flex items-center justify-center gap-2">
                  <Send size={18} />
                  Gửi Tin Nhắn
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Contact;

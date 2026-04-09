import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import blogData from '../data/blog-meta.json';

const BlogList = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Blog" subtitle="Chia sẻ kiến thức, kinh nghiệm và những điều thú vị mình học được." />
        
        <div className="space-y-8 mt-12">
          {blogData.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 md:p-8 rounded-2xl group hover:border-primary/50 transition-colors"
            >
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map(tag => (
                  <span key={tag} className="text-xs font-medium px-2.5 py-1 rounded bg-primary/10 text-primary">
                    {tag}
                  </span>
                ))}
              </div>
              
              <Link to={`/blog/${post.slug}`}>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
              </Link>
              
              <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                <Calendar size={16} />
                <span>{post.date}</span>
              </div>
              
              <p className="text-slate-400 leading-relaxed mb-6">
                {post.excerpt}
              </p>
              
              <Link 
                to={`/blog/${post.slug}`}
                className="inline-flex items-center gap-2 text-primary font-medium hover:text-white transition-colors"
              >
                Đọc tiếp
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogList;

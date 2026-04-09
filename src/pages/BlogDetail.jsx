import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/atom-one-dark.css'; // import style for highlight.js
import { Calendar, ArrowLeft } from 'lucide-react';
import blogData from '../data/blog-meta.json';

const BlogDetail = () => {
  const { slug } = useParams();
  const [content, setContent] = useState('');
  const [postMeta, setPostMeta] = useState(null);
  
  useEffect(() => {
    // Find metadata
    const meta = blogData.find(p => p.slug === slug);
    setPostMeta(meta);
    
    // In Vite, we can fetch the local markdown file from public or import it
    // Mở rộng thêm: dùng fetch data nội bộ hoặc import markdown trực tiếp
    if (meta) {
      import(`../blog/${slug}.md?raw`)
        .then(res => setContent(res.default))
        .catch(err => setContent('# Lỗi tải bài viết hoặc bài viết không tồn tại.'));
    }
  }, [slug]);

  if (!postMeta) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold text-white mb-6">Bài viết không tồn tại</h2>
        <Link to="/blog" className="text-primary hover:underline flex items-center justify-center gap-2">
          <ArrowLeft size={16} /> Quay lại Blog
        </Link>
      </div>
    );
  }

  return (
    <article className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <Link to="/blog" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft size={16} /> Quay lại
        </Link>
        
        <header className="mb-10 text-center">
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {postMeta.tags.map(tag => (
              <span key={tag} className="text-xs font-medium px-2.5 py-1 rounded bg-primary/10 text-primary">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">{postMeta.title}</h1>
          <div className="flex items-center justify-center gap-2 text-slate-500 font-medium">
            <Calendar size={18} />
            <time>{postMeta.date}</time>
          </div>
        </header>
        
        {/* Markdown Content */}
        <div className="glass-card rounded-2xl p-6 md:p-10 prose prose-invert prose-lg max-w-none prose-a:text-primary hover:prose-a:text-secondary prose-img:rounded-xl">
          <ReactMarkdown 
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight]}
          >
            {content}
          </ReactMarkdown>
        </div>
      </div>
    </article>
  );
};

export default BlogDetail;

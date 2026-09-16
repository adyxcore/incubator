import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { blogPosts } from '../../data/seed';
import { 
  ArrowLeft, Clock, Share2, Twitter, Linkedin, Copy, 
  CheckCircle2, Flame, BookOpen 
} from 'lucide-react';
import Layout from '../../components/Layout';
import useStore from '../../store/useStore';

export default function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToast } = useStore();
  const [copied, setCopied] = useState(false);

  const post = blogPosts.find(p => p.slug === slug) || blogPosts[0];

  const handleShare = (network) => {
    if (network === 'copy') {
      navigator.clipboard?.writeText(window.location.href);
      setCopied(true);
      addToast('Link Copied!', 'Article URL copied to clipboard.', 'success');
      setTimeout(() => setCopied(false), 2000);
    } else {
      addToast('Shared', `Triggered ${network} share window.`, 'info');
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Back Link */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#14213D] transition"
        >
          <ArrowLeft size={14} />
          <span>Back to All Articles</span>
        </Link>

        {/* Article Header */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {post.tags.map((tag, idx) => (
              <span
                key={idx}
                className="font-bold text-[#B87515] bg-[#FEF6E9] border border-[#F8CCA4] px-2.5 py-0.5 rounded"
              >
                {tag}
              </span>
            ))}
            <span className="text-slate-400 font-medium flex items-center gap-1 ml-auto">
              <Clock size={12} /> {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#14213D] tracking-tight leading-[1.2]">
            {post.title}
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-y border-[#E5DED2]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#14213D] text-white font-bold flex items-center justify-center text-xs">
                CB
              </div>
              <div>
                <p className="text-xs font-bold text-[#14213D]">{post.author}</p>
                <p className="text-[11px] text-slate-500">{post.date} • JEMTEC Campus Dispatch</p>
              </div>
            </div>

            {/* Share Buttons */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-semibold mr-1">Share:</span>
              <button
                onClick={() => handleShare('Twitter')}
                className="p-2 rounded-lg bg-[#F7F3EB] border border-[#E5DED2] text-slate-600 hover:text-[#14213D] hover:bg-white transition"
                aria-label="Share on Twitter"
              >
                <Twitter size={14} />
              </button>
              <button
                onClick={() => handleShare('LinkedIn')}
                className="p-2 rounded-lg bg-[#F7F3EB] border border-[#E5DED2] text-slate-600 hover:text-[#14213D] hover:bg-white transition"
                aria-label="Share on LinkedIn"
              >
                <Linkedin size={14} />
              </button>
              <button
                onClick={() => handleShare('copy')}
                className="p-2 rounded-lg bg-[#F7F3EB] border border-[#E5DED2] text-slate-600 hover:text-[#14213D] hover:bg-white transition flex items-center gap-1 text-xs font-semibold"
                aria-label="Copy Link"
              >
                {copied ? <CheckCircle2 size={14} className="text-[#2F7D5C]" /> : <Copy size={14} />}
                <span>{copied ? 'Copied' : 'Link'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Article Body */}
        <article className="card-paper p-8 sm:p-12 shadow-paper space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
          <p className="text-lg text-slate-800 font-medium italic border-l-4 border-[#F2A93B] pl-4">
            "{post.excerpt}"
          </p>

          <div className="space-y-4 whitespace-pre-line">
            {post.content}
          </div>
        </article>

        {/* Footer Navigation */}
        <div className="card-warm p-6 rounded-2xl flex items-center justify-between border border-[#E5DED2]">
          <div>
            <h4 className="font-bold text-sm text-[#14213D]">Ready to incubate your campus startup?</h4>
            <p className="text-xs text-slate-600">Free validation, mentor matches, and milestone grants await.</p>
          </div>
          <Link to="/dashboard/student" className="btn-primary text-xs px-5 py-2.5 font-bold shrink-0">
            Launch Student Studio
          </Link>
        </div>
      </div>
    </Layout>
  );
}

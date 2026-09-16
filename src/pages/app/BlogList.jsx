import React from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../../data/seed';
import { BookOpen, Clock, ArrowRight, Flame } from 'lucide-react';
import Layout from '../../components/Layout';

export default function BlogList() {
  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="badge-marigold">
            <BookOpen size={14} /> Knowledge & Insights
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#14213D] tracking-tight">
            NexCampus Incubation Articles
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Practical startup guides, mentor spotlights, and micro-incubation frameworks for higher education campuses.
          </p>
        </div>

        {/* Blog Post Cards */}
        <div className="space-y-6">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="card-paper p-8 space-y-4 shadow-paper hover:border-[#F2A93B] transition"
            >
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

              <h2 className="text-2xl font-bold text-[#14213D] hover:text-[#B87515] transition">
                <Link to={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {post.excerpt}
              </p>

              <div className="pt-4 border-t border-[#E5DED2] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 font-semibold text-[#14213D]">
                  <span>{post.author}</span>
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-500 font-normal">{post.date}</span>
                </div>

                <Link
                  to={`/blog/${post.slug}`}
                  className="font-bold text-[#B87515] hover:underline flex items-center gap-1"
                >
                  <span>Read Article</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Layout>
  );
}

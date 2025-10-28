import React from 'react';
import { blogPosts } from '../data/mock';
import { Card } from './ui/card';
import { Button } from './ui/button';

const BlogSection = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-light tracking-wide mb-4">
            The Latest Posts
          </h2>
          <p className="text-xl text-gray-600">
            Resources to style, compose, light, and edit food photography like a pro.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {blogPosts.map((post) => (
            <Card 
              key={post.id}
              className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-3">{post.date}</p>
                <h3 className="text-xl font-medium leading-snug mb-4">
                  {post.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {post.excerpt}
                </p>
                <a
                  href={post.link}
                  className="text-[#f6ad55] hover:text-[#ed8936] font-medium transition-colors"
                >
                  Keep Reading
                </a>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button className="bg-[#4a5568] hover:bg-[#2d3748] text-white px-8 py-6 text-lg transition-all">
            View More Posts
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
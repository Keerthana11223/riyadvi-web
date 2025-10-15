
import React from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/mockData';
import SectionWrapper from '../components/common/SectionWrapper';

const BlogPage: React.FC = () => {
  return (
    <div>
      <div className="bg-gray-900 py-24 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">Our Insights</h1>
          <p className="mt-6 text-lg leading-8 text-gray-300 max-w-2xl mx-auto">Thoughts, tutorials, and deep dives into the world of technology, design, and business strategy from the Riyadvi team.</p>
        </div>
      </div>
      
      <SectionWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map(post => (
            <Link to={`/blog/${post.slug}`} key={post.slug} className="group flex flex-col bg-gray-900/50 rounded-lg overflow-hidden border border-gray-800 hover:border-yellow-400 transition-all duration-300 hover:-translate-y-1">
              <div className="aspect-video">
                <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover"/>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-sm font-semibold text-yellow-400">{post.category}</p>
                <h3 className="mt-2 text-xl font-bold text-white group-hover:text-yellow-400 transition-colors duration-200">{post.title}</h3>
                <p className="mt-3 text-gray-400 text-sm flex-grow">{post.excerpt}</p>
                <p className="mt-4 text-xs text-gray-500">{post.date}</p>
              </div>
            </Link>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
};

export default BlogPage;

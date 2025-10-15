
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { portfolio } from '../data/mockData';
import SectionWrapper from '../components/common/SectionWrapper';
import Button from '../components/common/Button';
import { ArrowLeftIcon } from '@heroicons/react/24/solid';

const PortfolioDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = portfolio.find(p => p.slug === slug);

  if (!project) {
    return (
      <SectionWrapper>
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white">Project Not Found</h1>
          <p className="text-gray-400 mt-4">The project you are looking for does not exist.</p>
          <Button to="/portfolio" variant="primary" className="mt-8">Back to Portfolio</Button>
        </div>
      </SectionWrapper>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <Link to="/portfolio" className="inline-flex items-center text-yellow-400 hover:underline mb-8">
            <ArrowLeftIcon className="h-5 w-5 mr-2" />
            Back to Portfolio
        </Link>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white">{project.title}</h1>
        <p className="mt-4 text-xl text-gray-400">Client: <span className="font-semibold text-gray-200">{project.client}</span></p>
      </div>

      {/* Image */}
      <div className="my-12">
          <img src={project.imageUrl.replace('/600/400', '/1200/600')} alt={project.title} className="w-full h-auto object-cover rounded-lg shadow-2xl" />
      </div>

      {/* Details Grid */}
      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">The Problem</h2>
              <p className="text-gray-300 leading-relaxed">{project.problem}</p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">The Solution</h2>
              <p className="text-gray-300 leading-relaxed">{project.solution}</p>
            </div>
             <div>
              <h2 className="text-3xl font-bold text-white mb-4">The Result</h2>
              <p className="text-gray-300 leading-relaxed">{project.result}</p>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-gray-900/50 p-8 rounded-lg border border-gray-800 sticky top-28">
              <h3 className="text-2xl font-bold text-white mb-6">Project Info</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-yellow-400 uppercase tracking-wider">Client</h4>
                  <p className="text-gray-200">{project.client}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-yellow-400 uppercase tracking-wider">Category</h4>
                  <p className="text-gray-200">{project.category}</p>
                </div>
                 <div>
                  <h4 className="text-sm font-semibold text-yellow-400 uppercase tracking-wider">Tools Used</h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.tools.map(tool => (
                      <span key={tool} className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-xs font-medium">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default PortfolioDetailPage;

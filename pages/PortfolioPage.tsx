
import React from 'react';
import { Link } from 'react-router-dom';
import { portfolio } from '../data/mockData';
import SectionWrapper from '../components/common/SectionWrapper';

const PortfolioPage: React.FC = () => {
  return (
    <div>
        <div className="bg-gray-900 py-24 sm:py-32">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">Our Portfolio</h1>
                <p className="mt-6 text-lg leading-8 text-gray-300 max-w-2xl mx-auto">A showcase of our passion for creating impactful digital solutions. Explore the problems we've solved and the results we've delivered.</p>
            </div>
        </div>

        <SectionWrapper>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {portfolio.map(project => (
                <Link to={`/portfolio/${project.slug}`} key={project.slug} className="group relative block bg-black rounded-lg overflow-hidden border border-gray-800 hover:border-yellow-400 transition-colors duration-300">
                    <div className="relative aspect-video">
                        <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="p-6">
                        <p className="text-yellow-400 text-sm font-semibold">{project.category}</p>
                        <h3 className="text-2xl font-bold text-white mt-1 group-hover:text-yellow-400 transition-colors duration-300">{project.title}</h3>
                    </div>
                </Link>
            ))}
            </div>
        </SectionWrapper>
    </div>
  );
};

export default PortfolioPage;

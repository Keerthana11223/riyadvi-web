
import React from 'react';
import SectionWrapper from '../components/common/SectionWrapper';
import { RocketLaunchIcon, EyeIcon, TrophyIcon } from '@heroicons/react/24/outline';

const AboutPage: React.FC = () => {
  const awards = [
    { name: 'Star of Excellence Award', year: 2021, issuer: 'Tech Innovators Forum' },
    { name: 'Best UI/UX Design', year: 2022, issuer: 'Digital Creative Awards' },
    { name: 'Top Software Partner', year: 2023, issuer: 'Enterprise Solutions Review' },
  ];

  return (
    <div>
      <div className="bg-gray-900 py-24 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">About Riyadvi</h1>
          <p className="mt-6 text-lg leading-8 text-gray-300 max-w-2xl mx-auto">Your dedicated partner in navigating the complexities of the digital world. We are innovators, creators, and strategists.</p>
        </div>
      </div>

      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-4">Our Story</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Founded in 2021, Riyadvi Software Technologies was born from a shared passion for leveraging technology to solve real-world business problems. We saw a gap between generic software vendors and the need for true technology partners who could provide tailored, strategic solutions.
            </p>
            <p className="text-gray-300 leading-relaxed">
              From our humble beginnings, we've grown into a dynamic team of experts dedicated to craftsmanship, innovation, and our clients' success. We believe in building long-term relationships and growing alongside the businesses we serve.
            </p>
          </div>
          <div>
            <img src="https://picsum.photos/seed/team/600/400" alt="Riyadvi Team" className="rounded-lg shadow-lg" />
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-gray-900/30">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <EyeIcon className="h-16 w-16 text-yellow-400 flex-shrink-0" />
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Our Vision</h3>
              <p className="text-gray-400">To be a leading global technology partner, empowering businesses to achieve their full potential through innovative and intelligent digital solutions.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-6">
            <RocketLaunchIcon className="h-16 w-16 text-yellow-400 flex-shrink-0" />
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Our Mission</h3>
              <p className="text-gray-400">To design, develop, and deliver high-quality, scalable, and user-centric software solutions that drive growth, efficiency, and competitive advantage for our clients.</p>
            </div>
          </div>
        </div>
      </SectionWrapper>
      
      <SectionWrapper>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Awards & Certifications</h2>
        <div className="max-w-3xl mx-auto">
          <ul className="space-y-4">
            {awards.map(award => (
              <li key={award.name} className="bg-gray-900/50 p-6 rounded-lg border border-gray-800 flex items-center gap-6">
                <TrophyIcon className="h-10 w-10 text-yellow-400 flex-shrink-0" />
                <div>
                  <p className="font-bold text-white text-lg">{award.name} - {award.year}</p>
                  <p className="text-gray-400 text-sm">{award.issuer}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default AboutPage;

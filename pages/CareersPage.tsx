
import React, { useState } from 'react';
import { jobListings } from '../data/mockData';
import type { JobListing } from '../types';
import SectionWrapper from '../components/common/SectionWrapper';
import Button from '../components/common/Button';

const CareersPage: React.FC = () => {
  const [filter, setFilter] = useState('All');
  
  const departments = ['All', ...Array.from(new Set(jobListings.map(j => j.department)))];

  const filteredJobs = filter === 'All' ? jobListings : jobListings.filter(job => job.department === filter);

  const handleApply = (title: string) => {
    alert(`Applying for ${title}... The application form would be here.`);
  };

  return (
    <div>
      <div className="bg-gray-900 py-24 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">Join Our Team</h1>
          <p className="mt-6 text-lg leading-8 text-gray-300 max-w-2xl mx-auto">We're looking for passionate, innovative, and driven individuals to help us build the future of digital solutions. Shape your career with us.</p>
        </div>
      </div>
      
      <SectionWrapper>
        <div className="mb-12">
          <div className="flex justify-center flex-wrap gap-2">
            {departments.map(dep => (
              <button
                key={dep}
                onClick={() => setFilter(dep)}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${filter === dep ? 'bg-yellow-400 text-black' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
              >
                {dep}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6 max-w-4xl mx-auto">
          {filteredJobs.map(job => (
            <div key={job.id} className="bg-gray-900/50 p-6 rounded-lg border border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <h3 className="text-xl font-bold text-white">{job.title}</h3>
                <div className="flex items-center gap-4 mt-1 text-sm text-gray-400">
                  <span>{job.department}</span>
                  <span className="text-gray-600">&bull;</span>
                  <span>{job.location}</span>
                  <span className="text-gray-600">&bull;</span>
                  <span>{job.type}</span>
                </div>
              </div>
              <Button onClick={() => handleApply(job.title)} variant="secondary" className="flex-shrink-0 w-full md:w-auto">Apply Now</Button>
            </div>
          ))}
          {filteredJobs.length === 0 && (
            <div className="text-center py-12">
                <h3 className="text-xl text-white">No openings in this department right now.</h3>
                <p className="text-gray-400 mt-2">Check back later or view all positions!</p>
            </div>
          )}
        </div>
      </SectionWrapper>
    </div>
  );
};

export default CareersPage;

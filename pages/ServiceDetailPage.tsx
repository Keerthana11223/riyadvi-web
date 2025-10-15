
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { services } from '../data/mockData';
import { ChevronRightIcon, CheckIcon } from '@heroicons/react/20/solid';
import SectionWrapper from '../components/common/SectionWrapper';
import Button from '../components/common/Button';

const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find(s => s.slug === slug);

  if (!service) {
    return (
      <SectionWrapper>
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white">Service Not Found</h1>
          <p className="text-gray-400 mt-4">The service you are looking for does not exist.</p>
          <Button to="/" variant="primary" className="mt-8">Back to Home</Button>
        </div>
      </SectionWrapper>
    );
  }

  const Icon = service.icon;

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gray-900 py-24 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Icon className="h-16 w-16 text-yellow-400 mx-auto mb-6" />
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">{service.title}</h1>
            <p className="mt-6 text-lg leading-8 text-gray-300 max-w-2xl mx-auto">{service.shortDescription}</p>
        </div>
      </div>
      
      <SectionWrapper>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                  <h2 className="text-base font-semibold leading-7 text-yellow-400">The Challenge</h2>
                  <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Problem</p>
                  <p className="mt-6 text-lg leading-8 text-gray-300">{service.problem}</p>
              </div>
              <div className="bg-gray-900/50 p-8 rounded-lg border border-gray-800">
                  <h2 className="text-base font-semibold leading-7 text-yellow-400">Our Approach</h2>
                  <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Solution</p>
                  <p className="mt-6 text-lg leading-8 text-gray-300">{service.solution}</p>
              </div>
          </div>
      </SectionWrapper>

      <SectionWrapper className="bg-gray-900/30">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
                <h3 className="text-2xl font-bold text-white mb-6">Key Features</h3>
                <ul className="space-y-4">
                    {service.keyFeatures.map((feature, index) => (
                        <li key={index} className="flex items-start">
                            <CheckIcon className="h-6 w-6 text-green-400 mr-3 mt-1 flex-shrink-0" />
                            <span className="text-gray-300">{feature}</span>
                        </li>
                    ))}
                </ul>
            </div>
             <div>
                <h3 className="text-2xl font-bold text-white mb-6">Industry Use Cases</h3>
                <ul className="space-y-4">
                    {service.useCases.map((useCase, index) => (
                        <li key={index} className="flex items-start">
                            <ChevronRightIcon className="h-6 w-6 text-yellow-400 mr-3 mt-1 flex-shrink-0" />
                            <span className="text-gray-300">{useCase}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
      </SectionWrapper>
      
      <SectionWrapper>
            <h3 className="text-2xl font-bold text-white text-center mb-8">Tools & Tech Stack</h3>
            <div className="flex flex-wrap justify-center gap-4">
                {service.techStack.map(tech => (
                    <span key={tech} className="bg-gray-800 text-gray-300 px-4 py-2 rounded-full text-sm font-medium">
                        {tech}
                    </span>
                ))}
            </div>
      </SectionWrapper>
      
      <SectionWrapper className="bg-gray-900/30 text-center">
          <h2 className="text-3xl font-bold text-white">Ready to build with us?</h2>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">Let's discuss how our {service.title} expertise can help you achieve your business goals.</p>
          <Button to="/contact" variant="primary" className="mt-8">Get a Quote</Button>
      </SectionWrapper>

    </div>
  );
};

export default ServiceDetailPage;

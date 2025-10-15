
import React from 'react';
import { Link } from 'react-router-dom';
import { services, portfolio, testimonials } from '../data/mockData';
import type { Service, PortfolioProject, Testimonial } from '../types';
import Button from '../components/common/Button';
import SectionWrapper from '../components/common/SectionWrapper';
import { ArrowRightIcon, CheckCircleIcon, DocumentArrowDownIcon } from '@heroicons/react/24/solid';

// Hero Section Component
const HeroSection: React.FC = () => (
  <div className="relative h-screen flex items-center justify-center text-center -mt-20">
    <div className="absolute inset-0 bg-black opacity-60"></div>
    <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{ backgroundImage: "url('https://picsum.photos/seed/techbg/1920/1080')" }}
    ></div>
    <div className="relative z-10 px-4">
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-4">
        Custom Software & Digital Solutions <br /> to <span className="text-yellow-400">Grow Your Business</span>
      </h1>
      <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
        Web & App Development, UI/UX Design, and Business Strategy – all tailored to your needs.
      </p>
      <Button to="/contact" variant="primary">Book a Free Consultation</Button>
    </div>
  </div>
);

// Service Card Component
const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
    const Icon = service.icon;
    return (
        <Link to={`/services/${service.slug}`} className="group block bg-gray-900/50 p-8 rounded-lg border border-gray-800 hover:border-yellow-400 hover:-translate-y-2 transition-all duration-300">
            <Icon className="h-10 w-10 text-yellow-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
            <p className="text-gray-400 mb-4">{service.shortDescription}</p>
            <span className="font-semibold text-yellow-400 flex items-center group-hover:underline">
                Learn More <ArrowRightIcon className="h-4 w-4 ml-2" />
            </span>
        </Link>
    );
};

// Testimonial Card Component
const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
    <div className="bg-gray-900/50 p-8 rounded-lg border border-gray-800 h-full flex flex-col">
        <p className="text-gray-300 italic flex-grow">"{testimonial.quote}"</p>
        <div className="flex items-center mt-6">
            <img src={testimonial.photoUrl} alt={testimonial.name} className="h-12 w-12 rounded-full object-cover" />
            <div className="ml-4">
                <p className="font-bold text-white">{testimonial.name}</p>
                <p className="text-yellow-400 text-sm">{testimonial.title}</p>
            </div>
        </div>
    </div>
);


const HomePage: React.FC = () => {
  const whyChooseUsItems = [
    { title: 'Since 2021', description: 'Proven track record of delivering excellence and innovation.' },
    { title: 'Business Health Checkup', description: 'We analyze your needs to provide strategic, impactful solutions.' },
    { title: 'End-to-End Solutions', description: 'From idea to launch and beyond, we are your dedicated partner.' },
  ];
  
  return (
    <div>
      <HeroSection />
      
      <SectionWrapper id="services">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Expertise</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
        </div>
      </SectionWrapper>

      <SectionWrapper id="why-choose-us" className="bg-gray-900/30">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Why Choose Riyadvi?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {whyChooseUsItems.map(item => (
                <div key={item.title}>
                    <CheckCircleIcon className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-gray-400">{item.description}</p>
                </div>
            ))}
        </div>
      </SectionWrapper>
      
      <SectionWrapper id="lead-magnet">
          <div className="bg-gray-900 rounded-lg p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                  <h2 className="text-3xl font-bold text-white mb-2">Ready to Start Your Project?</h2>
                  <p className="text-gray-300 max-w-xl">Download our free comprehensive guide to plan your next software project for success. Avoid common pitfalls and set a clear roadmap.</p>
              </div>
              <Button onClick={() => alert("Downloading guide...")} variant="secondary" className="flex-shrink-0">
                  <DocumentArrowDownIcon className="h-5 w-5 mr-2 inline" />
                  Download Planning Guide
              </Button>
          </div>
      </SectionWrapper>

       <SectionWrapper id="portfolio" className="bg-gray-900/30">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolio.slice(0, 4).map((project: PortfolioProject) => (
            <Link to={`/portfolio/${project.slug}`} key={project.slug} className="group relative overflow-hidden rounded-lg">
              <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6">
                <p className="text-yellow-400 text-sm font-semibold">{project.category}</p>
                <h3 className="text-2xl font-bold text-white mt-1">{project.title}</h3>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-12">
            <Button to="/portfolio" variant="secondary">View All Projects</Button>
        </div>
      </SectionWrapper>
      
      <SectionWrapper id="testimonials">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">What Our Partners Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => <TestimonialCard key={testimonial.name} testimonial={testimonial} />)}
        </div>
      </SectionWrapper>
    </div>
  );
};

export default HomePage;

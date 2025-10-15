
import React from 'react';
import SectionWrapper from '../components/common/SectionWrapper';
import Button from '../components/common/Button';
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from '@heroicons/react/24/outline';

const ContactPage: React.FC = () => {

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    alert("Thank you for your message! We will get back to you shortly.");
    event.currentTarget.reset();
  };

  return (
    <div>
      <div className="bg-gray-900 py-24 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">Get In Touch</h1>
          <p className="mt-6 text-lg leading-8 text-gray-300 max-w-2xl mx-auto">Have a project in mind or just want to say hello? We'd love to hear from you. Let's create something amazing together.</p>
        </div>
      </div>
      
      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <div className="bg-gray-900/50 p-8 rounded-lg border border-gray-800">
            <h2 className="text-2xl font-bold text-white mb-6">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300">Full Name</label>
                <input type="text" name="name" id="name" required className="mt-1 block w-full bg-gray-800 border-gray-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-yellow-400 focus:border-yellow-400 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email Address</label>
                <input type="email" name="email" id="email" required className="mt-1 block w-full bg-gray-800 border-gray-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-yellow-400 focus:border-yellow-400 sm:text-sm" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300">Message</label>
                <textarea name="message" id="message" rows={4} required className="mt-1 block w-full bg-gray-800 border-gray-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-yellow-400 focus:border-yellow-400 sm:text-sm"></textarea>
              </div>
              <div>
                <Button type="submit" variant="primary" className="w-full">Send Message</Button>
              </div>
            </form>
          </div>
          
          {/* Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Contact Information</h2>
              <p className="text-gray-400 mb-6">Feel free to reach out to us through any of the following channels.</p>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-center gap-4">
                  <EnvelopeIcon className="h-6 w-6 text-yellow-400" />
                  <a href="mailto:contact@riyadvi.com" className="hover:text-yellow-400">contact@riyadvi.com</a>
                </li>
                <li className="flex items-center gap-4">
                  <PhoneIcon className="h-6 w-6 text-yellow-400" />
                  <span>+1 (234) 567-890</span>
                </li>
                <li className="flex items-center gap-4">
                  <MapPinIcon className="h-6 w-6 text-yellow-400" />
                  <span>123 Innovation Drive, Tech City</span>
                </li>
              </ul>
            </div>
            
            <div className="border-t border-gray-800 pt-8">
              <h3 className="text-xl font-bold text-white mb-4">Book a Consultation</h3>
              <p className="text-gray-400 mb-4">Schedule a free 30-minute call with our experts to discuss your project. We'll provide a preliminary analysis and roadmap.</p>
              <p className="text-gray-400">Our Calendly will be embedded here for easy booking.</p>
              <div className="mt-4 h-32 bg-gray-800 rounded-lg flex items-center justify-center text-gray-500">
                [Calendly Embed Placeholder]
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default ContactPage;

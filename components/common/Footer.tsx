
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    const socialLinks = [
        { name: 'LinkedIn', url: '#' },
        { name: 'Twitter', url: '#' },
        { name: 'GitHub', url: '#' },
    ];
    
    const navLinks = [
        { name: 'About Us', path: '/about' },
        { name: 'Services', path: '/#services' },
        { name: 'Portfolio', path: '/portfolio' },
        { name: 'Blog', path: '/blog' },
        { name: 'Careers', path: '/careers' },
        { name: 'Contact', path: '/contact' },
    ];

  return (
    <footer className="bg-gray-900/50 border-t border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <h3 className="text-xl font-bold text-white">Riyadvi<span className="text-yellow-400">.</span></h3>
            <p className="mt-4 text-gray-400 text-sm">Custom Software & Digital Solutions to Grow Your Business. Your partner in innovation since 2021.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-gray-200 tracking-wider uppercase">Links</h4>
            <ul className="mt-4 space-y-2">
              {navLinks.map(link => (
                  <li key={link.name}>
                    {link.path.startsWith('/#') ? 
                      <a href={link.path.substring(1)} className="text-gray-400 hover:text-yellow-400 transition-colors duration-200 text-sm">{link.name}</a> :
                      <Link to={link.path} className="text-gray-400 hover:text-yellow-400 transition-colors duration-200 text-sm">{link.name}</Link>
                    }
                  </li>
              ))}
            </ul>
          </div>
          
          {/* Services */}
           <div>
            <h4 className="font-semibold text-gray-200 tracking-wider uppercase">Services</h4>
            <ul className="mt-4 space-y-2">
              <li><Link to="/services/web-development" className="text-gray-400 hover:text-yellow-400 transition-colors duration-200 text-sm">Web Development</Link></li>
              <li><Link to="/services/app-development" className="text-gray-400 hover:text-yellow-400 transition-colors duration-200 text-sm">App Development</Link></li>
              <li><Link to="/services/ui-ux-design" className="text-gray-400 hover:text-yellow-400 transition-colors duration-200 text-sm">UI/UX Design</Link></li>
              <li><Link to="/services/digital-marketing" className="text-gray-400 hover:text-yellow-400 transition-colors duration-200 text-sm">Digital Marketing</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-gray-200 tracking-wider uppercase">Contact</h4>
            <ul className="mt-4 space-y-2 text-sm text-gray-400">
                <li><a href="mailto:contact@riyadvi.com" className="hover:text-yellow-400">contact@riyadvi.com</a></li>
                <li><p>123 Innovation Drive, Tech City</p></li>
            </ul>
            <div className="flex mt-4 space-x-4">
               {/* Placeholder for social icons */}
               {socialLinks.map(link => (
                   <a key={link.name} href={link.url} className="text-gray-400 hover:text-yellow-400">
                     <span className="sr-only">{link.name}</span>
                     <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                       {/* Basic square as placeholder */}
                       <path d="M4 4h16v16H4z" />
                     </svg>
                   </a>
               ))}
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Riyadvi Software Technologies. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

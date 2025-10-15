
import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid';
import Button from './Button';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { name: 'Services', path: '/#services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact', path: '/contact' },
  ];
  
  // Hash link smooth scroll handler
  const handleHashLinkClick = (hash: string) => {
    setIsOpen(false);
    if (hash.startsWith('/#')) {
      const id = hash.replace('/#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-white">
              Riyadvi<span className="text-yellow-400">.</span>
            </Link>
          </div>
          <nav className="hidden md:flex md:items-center md:space-x-8">
            {navLinks.map((link) => (
                link.path.startsWith('/#') ?
                <a key={link.name} href={link.path.substring(1)} onClick={() => handleHashLinkClick(link.path)} className="text-gray-300 hover:text-yellow-400 transition-colors duration-200">{link.name}</a> :
                <NavLink key={link.name} to={link.path} className={({ isActive }) => `text-gray-300 hover:text-yellow-400 transition-colors duration-200 ${isActive ? 'text-yellow-400' : ''}`}>
                    {link.name}
                </NavLink>
            ))}
          </nav>
          <div className="hidden md:block">
            <Button to="/contact" variant="primary">Book a Consultation</Button>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div className={`md:hidden ${isOpen ? 'block' : 'hidden'} bg-black/90 backdrop-blur-lg`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
            {navLinks.map((link) => (
                 link.path.startsWith('/#') ?
                 <a key={link.name} href={link.path.substring(1)} onClick={() => handleHashLinkClick(link.path)} className="text-gray-300 hover:text-yellow-400 block px-3 py-2 rounded-md text-base font-medium">{link.name}</a> :
                 <NavLink key={link.name} to={link.path} onClick={() => setIsOpen(false)} className={({ isActive }) => `text-gray-300 hover:text-yellow-400 block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'text-yellow-400' : ''}`}>
                     {link.name}
                 </NavLink>
            ))}
          <div className="mt-4">
             <Button to="/contact" variant="primary" onClick={() => setIsOpen(false)}>Book a Consultation</Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Business', path: '/category/business' },
    { name: 'Technology', path: '/category/tech' },
    { name: 'Lifestyle', path: '/category/lifestyle' },
    { name: 'About', path: '/about' },
  ];

  React.useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);
  
  const today = new Date().toLocaleDateString('en-MY', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <>
      <header className="px-4 md:px-10 pt-8 pb-6 border-b border-gray-200 bg-bg">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-end">
          <div className="flex flex-col">
            <Link to="/" className="text-4xl md:text-5xl font-bold text-primary tracking-tighter font-serif">
              NEWSFLOW MY
            </Link>
            <p className="hidden md:block text-xs font-medium text-secondary mt-2 uppercase tracking-[0.2em]">
              Daily news. Straight to the point.
            </p>
          </div>
          <div className="hidden md:flex text-right flex-col items-end">
            <div className="flex items-center gap-2 text-sm font-bold text-primary">
              <span>KUALA LUMPUR</span>
              <span className="text-accent">31&deg;C</span>
            </div>
            <p className="text-[11px] uppercase text-secondary tracking-wider mt-1">{today}</p>
          </div>
          <div className="md:hidden flex items-center">
             <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-primary hover:text-accent p-2 focus:outline-none"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
             </button>
          </div>
        </div>
      </header>

      <div className="border-b border-gray-200 bg-bg sticky top-0 z-40">
        <nav className="hidden md:flex max-w-7xl mx-auto px-4 md:px-10 gap-8 py-3 text-[11px] font-bold uppercase tracking-widest text-primary">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`transition-colors py-1 ${
                location.pathname === link.path
                  ? 'text-accent border-b-2 border-accent'
                  : 'hover:text-accent border-b-2 border-transparent'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="ml-auto flex items-center cursor-pointer hover:text-accent transition-colors">
            <Search className="w-4 h-4 mr-1 ml-4" />
            <span>Search</span>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-gray-200 bg-white absolute w-full z-50 shadow-lg"
          >
            <div className="px-4 py-2 space-y-1">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`block px-3 py-3 text-[11px] font-bold uppercase tracking-widest ${
                    location.pathname === link.path
                      ? 'text-accent bg-gray-50'
                      : 'text-primary hover:bg-gray-50 hover:text-accent'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

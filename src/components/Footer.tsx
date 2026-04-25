import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="px-4 md:px-10 py-6 md:py-4 bg-white border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 mt-auto">
      <div className="text-[10px] text-secondary font-medium text-center md:text-left">
        &copy; {new Date().getFullYear()} NEWSFLOW MY. All rights reserved. 
        <span className="mx-2 hidden md:inline">&bull;</span> 
        <Link to="/about" className="hover:underline hover:text-primary transition-colors block md:inline mt-2 md:mt-0">About</Link> 
        <span className="mx-2 hidden md:inline">&bull;</span> 
        <Link to="/about" className="hover:underline hover:text-primary transition-colors block md:inline mt-2 md:mt-0">Contact</Link>
      </div>
      <div className="flex gap-6 text-[10px] font-bold uppercase tracking-widest text-primary">
        <a href="#" className="hover:text-accent transition-colors">Facebook</a>
        <a href="#" className="hover:text-accent transition-colors">Twitter</a>
        <a href="#" className="hover:text-accent transition-colors">Newsletter</a>
      </div>
    </footer>
  );
}

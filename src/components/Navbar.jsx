import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Collections', href: '#collections' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-luxury-cream/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0">
            <a href="#" className="flex items-center gap-3 font-serif text-2xl font-bold tracking-wider text-luxury-dark">
              <img src="/images/logo.png" alt="LuxeVera Logo" className="h-10 w-auto rounded-full mix-blend-multiply" />
              <span>LuxeVera<span className="text-luxury-gold">.</span></span>
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-sm font-medium text-luxury-dark hover:text-luxury-gold transition-colors uppercase tracking-wider">
                {link.name}
              </a>
            ))}
            <a href="#contact" className="px-6 py-2.5 bg-luxury-dark text-white text-sm tracking-wide hover:bg-luxury-gold transition-colors duration-300 uppercase">
              Book Consultation
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-luxury-dark hover:text-luxury-gold transition-colors">
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-luxury-cream shadow-xl py-6 px-6 flex flex-col space-y-6 border-t border-gray-100">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="block text-base font-medium text-luxury-dark hover:text-luxury-gold uppercase tracking-wider">
              {link.name}
            </a>
          ))}
          <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="inline-block w-full px-6 py-4 bg-luxury-dark text-white text-center text-sm tracking-wide hover:bg-luxury-gold transition-colors duration-300 mt-4 uppercase">
            Book Consultation
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

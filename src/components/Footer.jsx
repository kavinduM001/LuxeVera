import { Mail } from 'lucide-react';
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-luxury-dark text-luxury-cream py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-3xl font-bold tracking-wider mb-6">
              LuxeVera<span className="text-luxury-gold">.</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Designing fashion that defines your style. We create elegant, custom fashion designs and luxury outfits for confident individuals.
            </p>
            <div className="flex space-x-5">
              <a href="#" className="text-gray-400 hover:text-luxury-gold transition-colors"><FaInstagram size={22} /></a>
              <a href="#" className="text-gray-400 hover:text-luxury-gold transition-colors"><FaFacebook size={22} /></a>
              <a href="#" className="text-gray-400 hover:text-luxury-gold transition-colors"><FaTwitter size={22} /></a>
              <a href="#" className="text-gray-400 hover:text-luxury-gold transition-colors"><FaLinkedin size={22} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Studio', 'Collections', 'Gallery', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a href={`#${link.split(' ')[0].toLowerCase()}`} className="text-gray-400 hover:text-luxury-gold text-sm transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-xl font-semibold mb-6">Our Services</h4>
            <ul className="space-y-4">
              {['Custom Tailoring', 'Bridal Design', 'Fashion Styling', 'Pattern Making'].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-gray-400 hover:text-luxury-gold text-sm transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-xl font-semibold mb-6">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-6">
              Subscribe to get the latest updates on new collections and offers.
            </p>
            <form className="flex flex-col space-y-3">
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="w-full bg-white/5 border border-white/10 text-white px-4 py-3 text-sm focus:outline-none focus:border-luxury-gold focus:bg-white/10 transition-all rounded-sm"
                />
                <Mail className="absolute right-4 top-3.5 text-gray-400" size={18} />
              </div>
              <button 
                type="button"
                className="w-full bg-luxury-gold text-white px-4 py-3 text-sm font-medium hover:bg-white hover:text-luxury-dark transition-colors duration-300 rounded-sm uppercase tracking-wider"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 text-center flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} LuxeVera Studio. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0 text-sm text-gray-500">
            <a href="#" className="hover:text-luxury-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-luxury-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

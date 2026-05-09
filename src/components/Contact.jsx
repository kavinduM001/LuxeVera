import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-luxury-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="text-luxury-gold text-sm tracking-widest uppercase mb-3">Get In Touch</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury-dark mb-6">
              Let's Discuss Your <span className="italic font-normal">Vision</span>
            </h2>
            <p className="text-gray-600 mb-12 font-light leading-relaxed">
              We would love to hear from you. Whether you are looking for a custom outfit, a complete collection design, or a styling consultation, our team is ready to assist you.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-white flex items-center justify-center rounded-full text-luxury-gold shrink-0 mr-6 shadow-sm">
                  <MapPin size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-semibold text-luxury-dark mb-1">Studio Location</h4>
                  <p className="text-gray-600 font-light">125 Fashion Avenue, Suite 400<br/>New York, NY 10001</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-white flex items-center justify-center rounded-full text-luxury-gold shrink-0 mr-6 shadow-sm">
                  <Phone size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-semibold text-luxury-dark mb-1">Phone Number</h4>
                  <p className="text-gray-600 font-light">+1 (212) 555-7890</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-white flex items-center justify-center rounded-full text-luxury-gold shrink-0 mr-6 shadow-sm">
                  <Mail size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-semibold text-luxury-dark mb-1">Email Address</h4>
                  <p className="text-gray-600 font-light">hello@luxeverastudio.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white p-10 shadow-lg"
          >
            <h3 className="font-serif text-2xl font-semibold text-luxury-dark mb-8">Send Us a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full bg-gray-50 border border-gray-200 px-4 py-3 focus:outline-none focus:border-luxury-gold focus:bg-white transition-colors text-sm"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full bg-gray-50 border border-gray-200 px-4 py-3 focus:outline-none focus:border-luxury-gold focus:bg-white transition-colors text-sm"
                    placeholder="jane@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">Service Type</label>
                <select 
                  id="service" 
                  className="w-full bg-gray-50 border border-gray-200 px-4 py-3 focus:outline-none focus:border-luxury-gold focus:bg-white transition-colors text-sm"
                >
                  <option value="">Select a service...</option>
                  <option value="custom">Custom Outfit Design</option>
                  <option value="bridal">Bridal Dress Design</option>
                  <option value="styling">Styling Consultation</option>
                  <option value="brand">Clothing Brand Design</option>
                  <option value="other">Other Inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Your Message</label>
                <textarea 
                  id="message" 
                  rows="4" 
                  className="w-full bg-gray-50 border border-gray-200 px-4 py-3 focus:outline-none focus:border-luxury-gold focus:bg-white transition-colors resize-none text-sm"
                  placeholder="Tell us about your project or needs..."
                ></textarea>
              </div>

              <button 
                type="button" 
                className="w-full bg-luxury-dark text-white py-4 text-sm tracking-widest uppercase hover:bg-luxury-gold transition-colors duration-300"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

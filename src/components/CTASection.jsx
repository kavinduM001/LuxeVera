import { motion } from 'framer-motion';

const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-luxury-dark text-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop" 
          alt="Fashion Detail" 
          className="w-full h-full object-cover opacity-30 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-luxury-dark/70" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 leading-tight">
            Ready to Create Your <br/> <span className="italic font-normal text-luxury-gold">Signature Look?</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-300 mb-10 font-light max-w-2xl mx-auto">
            Book a private consultation with our head designer and take the first step towards a wardrobe that truly represents you.
          </p>
          <a href="#contact" className="inline-block px-10 py-4 bg-luxury-gold text-white text-sm tracking-widest uppercase hover:bg-white hover:text-luxury-dark transition-all duration-300">
            Start Your Fashion Project
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;

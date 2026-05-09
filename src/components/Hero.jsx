import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-luxury-cream overflow-hidden">
      {/* Background Image / Pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-cream via-luxury-cream/90 to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop" 
          alt="Fashion Model Background" 
          className="w-full h-full object-cover object-[70%_20%]"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-luxury-dark leading-tight mb-6">
              Designing Fashion <br/> That Defines <br/> <span className="text-luxury-gold italic font-normal">Your Style</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-700 mb-10 leading-relaxed max-w-xl font-light"
          >
            We create elegant, custom fashion designs, luxury outfits, and modern clothing collections for confident individuals and premium brands.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <a href="#collections" className="px-8 py-4 bg-luxury-dark text-white text-center text-sm tracking-widest hover:bg-luxury-gold transition-all duration-300 uppercase">
              Explore Collection
            </a>
            <a href="#contact" className="px-8 py-4 border border-luxury-dark text-luxury-dark text-center text-sm tracking-widest hover:bg-luxury-dark hover:text-white transition-all duration-300 uppercase bg-white/30 backdrop-blur-sm">
              Book a Designer
            </a>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-xs uppercase tracking-widest text-luxury-dark mb-2">Scroll</span>
        <div className="w-[1px] h-12 bg-luxury-dark/30 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-luxury-dark"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X } from 'lucide-react';

const Collections = () => {
  const [selectedCollection, setSelectedCollection] = useState(null);
  const collections = [
    {
      title: "Summer Collection",
      description: "Light, breezy, and effortlessly elegant pieces for the warm season.",
      image: "/images/summer.png"
    },
    {
      title: "Bridal Collection",
      description: "Stunning, unforgettable gowns for your most special day.",
      image: "/images/bridal.png"
    },
    {
      title: "Streetwear Collection",
      description: "Urban-inspired luxury wear for the modern city dweller.",
      image: "/images/streetwear.png"
    },
    {
      title: "Luxury Evening Wear",
      description: "Sophisticated and glamorous designs for exclusive events.",
      image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=2071&auto=format&fit=crop"
    }
  ];

  return (
    <section id="collections" className="py-24 bg-luxury-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-luxury-gold text-sm tracking-widest uppercase mb-3">Our Work</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury-dark">
              Featured <span className="italic font-normal">Collections</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden bg-white cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={collection.image} 
                  alt={collection.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-300" />
              
              <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="font-serif text-2xl font-semibold text-white mb-2">{collection.title}</h3>
                <p className="text-gray-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {collection.description}
                </p>
                <button 
                  onClick={() => setSelectedCollection(collection)}
                  className="inline-block text-white text-sm tracking-widest uppercase border-b border-luxury-gold pb-1 hover:text-luxury-gold transition-colors"
                >
                  View Collection
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCollection && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
            onClick={() => setSelectedCollection(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-luxury-gold transition-colors z-50"
              onClick={() => setSelectedCollection(null)}
            >
              <X size={32} />
            </button>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-luxury-cream max-w-4xl w-full flex flex-col md:flex-row overflow-hidden rounded-sm"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                <img 
                  src={selectedCollection.image} 
                  alt={selectedCollection.title} 
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-luxury-cream">
                <h4 className="text-luxury-gold text-sm tracking-widest uppercase mb-3">Collection Overview</h4>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-luxury-dark mb-6">
                  {selectedCollection.title}
                </h2>
                <p className="text-gray-700 leading-relaxed mb-8">
                  {selectedCollection.description} Discover the complete range of exclusive designs curated for those with a taste for unparalleled elegance. Each piece represents our commitment to exceptional craftsmanship.
                </p>
                <button className="self-start px-8 py-3 bg-luxury-dark text-white text-sm tracking-widest uppercase hover:bg-luxury-gold transition-colors" onClick={() => setSelectedCollection(null)}>
                  Close Details
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Collections;

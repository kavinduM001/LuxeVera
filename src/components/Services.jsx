import { motion } from 'framer-motion';
import { Scissors, Palette, UserCheck, Star, PenTool, Shirt } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Scissors size={28} strokeWidth={1.5} />,
      title: "Custom Outfit Design",
      description: "Tailor-made outfits perfectly designed to fit your body type and personal style preferences."
    },
    {
      icon: <PenTool size={28} strokeWidth={1.5} />,
      title: "Fashion Illustration",
      description: "Detailed professional fashion sketches and illustrations for collections or personal projects."
    },
    {
      icon: <Star size={28} strokeWidth={1.5} />,
      title: "Bridal Dress Design",
      description: "Exquisite, one-of-a-kind wedding dresses crafted to make your special day truly unforgettable."
    },
    {
      icon: <Shirt size={28} strokeWidth={1.5} />,
      title: "Clothing Brand Design",
      description: "Complete design solutions and collection development for emerging clothing brands."
    },
    {
      icon: <UserCheck size={28} strokeWidth={1.5} />,
      title: "Styling Consultation",
      description: "Expert advice on wardrobe selection, color palettes, and styling for any occasion."
    },
    {
      icon: <Palette size={28} strokeWidth={1.5} />,
      title: "Pattern Making",
      description: "Precise technical pattern drafting and grading services for flawless garment construction."
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-luxury-gold text-sm tracking-widest uppercase mb-3">What We Do</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury-dark">
              Our Premium <span className="italic font-normal">Services</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group p-8 border border-gray-100 hover:border-luxury-gold hover:shadow-xl transition-all duration-300 bg-white cursor-pointer"
            >
              <div className="w-14 h-14 bg-luxury-cream text-luxury-dark rounded-full flex items-center justify-center mb-6 group-hover:bg-luxury-gold group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="font-serif text-xl font-semibold text-luxury-dark mb-3">{service.title}</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

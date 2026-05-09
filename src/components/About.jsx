import { motion } from 'framer-motion';
import { Scissors, Sparkles, Diamond } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Sparkles size={32} strokeWidth={1.5} className="text-luxury-gold mb-4" />,
      title: "Luxury Designs",
      description: "Exclusive, trend-setting designs crafted to elevate your personal style with unmatched elegance."
    },
    {
      icon: <Scissors size={32} strokeWidth={1.5} className="text-luxury-gold mb-4" />,
      title: "Custom Tailoring",
      description: "Perfect fit guaranteed with our meticulous custom tailoring services tailored to your exact measurements."
    },
    {
      icon: <Diamond size={32} strokeWidth={1.5} className="text-luxury-gold mb-4" />,
      title: "Premium Fabrics",
      description: "We source only the finest, highest-quality materials from around the world for our creations."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1550639525-c97d455acf70?q=80&w=1926&auto=format&fit=crop" 
                alt="Studio Working" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-luxury-cream -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 border border-luxury-gold -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="text-luxury-gold text-sm tracking-widest uppercase mb-3">About Our Studio</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury-dark mb-6 leading-tight">
              Where Creativity Meets <span className="italic font-normal">Couture</span>
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed font-light">
              Founded on the principles of elegance and innovation, LuxeVera Studio has been at the forefront of modern fashion design. We believe that what you wear is a reflection of who you are, which is why we dedicate ourselves to creating pieces that are as unique and confident as our clients.
            </p>
            <p className="text-gray-600 mb-12 leading-relaxed font-light">
              From the initial sketch to the final stitch, our focus is on premium fabrics, custom tailoring, and trend-focused designs ensuring absolute client satisfaction.
            </p>

            <div className="grid sm:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index}>
                  {feature.icon}
                  <h3 className="font-serif text-lg font-semibold text-luxury-dark mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

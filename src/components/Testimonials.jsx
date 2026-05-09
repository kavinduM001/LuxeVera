import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Eleanor Vance",
      role: "Fashion Blogger",
      text: "LuxeVera Studio completely transformed my wardrobe. Their attention to detail and understanding of my personal style resulted in pieces that make me feel confident and beautiful every day.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop"
    },
    {
      name: "Victoria Sterling",
      role: "Bridal Client",
      text: "My wedding dress was a dream come true. The team at LuxeVera listened to my vision and created a masterpiece that was even more stunning than I could have imagined. Truly exceptional craftsmanship.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop"
    },
    {
      name: "Jameson Wright",
      role: "Boutique Owner",
      text: "Collaborating with LuxeVera for our exclusive collection was the best decision. Their trendy designs and premium fabrics elevated our brand, and our customers absolutely love the new line.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-luxury-gold text-sm tracking-widest uppercase mb-3">Testimonials</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury-dark">
              Client <span className="italic font-normal">Stories</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-luxury-cream p-10 relative mt-8 md:mt-0 shadow-sm hover:shadow-md transition-shadow"
            >
              <Quote size={40} className="text-luxury-gold/20 absolute top-6 right-6" />
              <div className="flex flex-col h-full justify-between">
                <p className="text-gray-600 font-light leading-relaxed mb-8 italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-white"
                  />
                  <div>
                    <h4 className="font-serif font-semibold text-luxury-dark">{testimonial.name}</h4>
                    <p className="text-xs text-luxury-gold uppercase tracking-wider">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

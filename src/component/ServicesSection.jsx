import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ServicesSection = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const services = [
    {
      title: "Landscaping",
      description: "Complete garden design & outdoor transformations",
      gradient: "from-green-500 to-emerald-600",
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Paving",
      description: "Expert driveway & patio installation",
      gradient: "from-amber-500 to-orange-600",
      image: "https://www.jrcpaving.com.au/wp-content/uploads/2019/07/patio-paving.jpg"
    },
    {
      title: "Retaining Walls",
      description: "Strong & stylish structural solutions",
      gradient: "from-stone-600 to-gray-700",
      image: "https://www.jrcpaving.com.au/wp-content/uploads/2019/07/limestone-retaining.jpg"
    },
    {
      title: "Decking",
      description: "Custom outdoor living spaces Installation",
      gradient: "from-amber-700 to-yellow-800",
      image: "https://deckingperth.com.au/wp-content/uploads/2021/12/Spotted-Gum-1.jpg"
    },
 
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="services" className="py-4 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl myfont md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-[#8cc63f]">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Professional outdoor solutions to transform your space
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden cursor-pointer"
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              whileHover={{ y: -8 }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                
              
              </div>

             
              <div className="p-6">
                <h3 className="text-xl myfont font-bold text-gray-900 mb-2 group-hover:text-[#8cc63f] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                
                <button className="w-full bg-gray-100 hover:bg-[#8cc63f] hover:text-white text-gray-700 py-3 rounded-lg font-semibold transition-all duration-300 transform group-hover:scale-105">
                  Learn More
                </button>
              </div>

              <div className={`absolute inset-0 rounded-2xl ring-2 ring-transparent group-hover:ring-[#8cc63f] transition-all duration-300 pointer-events-none`} />
            </motion.div>
          ))}
        </motion.div>

  
      </div>
    </section>
  );
};

export default ServicesSection;
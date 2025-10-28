import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const AboutUs = () => {
  const [activeTab, setActiveTab] = useState('mission');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const section = document.getElementById('about-us');
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  const stats = [
    { number: '10+', label: 'Years Experience'},
    { number: '500+', label: 'Projects Completed', },
    { number: '98%', label: 'Client Satisfaction',  },
    { number: '24/7', label: 'Customer Support', }
  ];


  const tabContent = {
    mission: {
      title: "Our Mission",
      content: "To transform ordinary outdoor spaces into extraordinary living environments through innovative design, quality craftsmanship, and sustainable practices that enhance both property value and quality of life.",
      features: ["Sustainable Materials", "Quality Craftsmanship", "Client-Centric Approach"]
    },
    vision: {
      title: "Our Vision",
      content: "To become Melbourne's most trusted outdoor construction partner, setting new standards in landscape design and home improvement while creating beautiful, functional spaces that stand the test of time.",
      features: ["Industry Leadership", "Innovation Excellence", "Community Impact"]
    },
    values: {
      title: "Our Values",
      content: "Integrity, quality, and customer satisfaction form the foundation of everything we do. We believe in transparent communication, attention to detail, and building lasting relationships with our clients.",
      features: ["Integrity First", "Quality Focus", "Customer Commitment"]
    }
  };

  return (
    <section id="about-us" className="py-10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}} 
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl myfont md:text-5xl font-bold text-gray-900 mb-4">
            Building Dreams, <span className="text-[#8cc63f]">Creating Legacies</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            For over a decade, Blackstone Build has been transforming outdoor spaces across Melbourne with unparalleled expertise and passion.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-3xl myfont font-bold text-gray-900 mb-6">
              Your Trusted Outdoor Construction Partners
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Blackstone Build and Home Improvement, we combine traditional craftsmanship with modern innovation to create outdoor spaces that inspire and endure. Our team of certified professionals brings decades of experience to every project.
            </p>
            
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex space-x-4 mb-6 border-b">
                {['mission', 'vision', 'values'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 px-4 myfont font-semibold transition-all duration-300 ${
                      activeTab === tab
                        ? 'text-[#8cc63f] border-b-2 border-[#8cc63f]'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
              
              <motion.div
                key={activeTab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <h4 className="text-xl myfont font-bold text-gray-900 mb-4">
                  {tabContent[activeTab].title}
                </h4>
                <p className="text-gray-600 mb-4">
                  {tabContent[activeTab].content}
                </p>
                <ul className="space-y-2">
                  {tabContent[activeTab].features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-700">
                      <span className="w-2 h-2 bg-[#8cc63f] rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="text-3xl font-bold text-[#8cc63f] mb-1">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1 }}
              className="mt-8 bg-gradient-to-r from-[#8cc63f] to-green-500 rounded-xl p-6 text-white text-center"
            >
              <h4 className="text-xl font-bold mb-2">Licensed & Insured</h4>
              <p className="opacity-90">Fully certified and committed to Australian construction standards</p>
            </motion.div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default AboutUs;
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import p1 from '../assets/p1.jpg'
import p2 from '../assets/p2.jpg'
import p3 from '../assets/p3.jpg'
import p4 from '../assets/p4.jpg'

import g1 from '../assets/g1.jpg'
import g2 from '../assets/g2.jpg'
import g3 from '../assets/g3.jpg'
import g4 from '../assets/g4.jpg'




const ProductsSection = () => {
  const [activeCategory, setActiveCategory] = useState('pavers');

  const productCategories = [
    { id: 'pavers', name: 'Premium Pavers', },
    { id: 'grass', name: 'Synthetic Grass',  }
  ];

  const pavers = [
    {
      id: 1,
      name: "Natural Stone Pavers",
      brand: "Midland Brick",
      description: "Elegant natural stone for timeless appeal",
      image:p1,
      features: ["Natural Texture", "Durable", "Various Colors"],
      applications: ["Driveways", "Patios", "Pathways"]
    },
    {
      id: 2,
      name: "Concrete Pavers",
      brand: "Midland Brick",
      description: "Modern concrete pavers with clean lines",
      image: p2,
      features: ["Uniform Size", "Easy Installation", "Low Maintenance"],
      applications: ["Pool Areas", "Commercial Spaces", "Walkways"]
    },
    {
      id: 3,
      name: "Terracotta Pavers",
      brand: "Midland Brick",
      description: "Warm terracotta tones for classic charm",
      image: p3,
      features: ["Traditional Look", "Weather Resistant", "Eco-Friendly"],
      applications: ["Garden Paths", "Courtyards", "Traditional Homes"]
    },
    {
      id: 4,
      name: "Large Format Pavers",
      brand: "Midland Brick",
      description: "Contemporary large-format design statements",
      image:p4,
      features: ["Modern Aesthetic", "Fewer Joints", "Sleek Appearance"],
      applications: ["Modern Homes", "Commercial", "Outdoor Entertainment"]
    }
  ];

  const syntheticGrass = [
    {
      id: 1,
      name: "Premium Lush",
      brand: "Jays Synthetic Grass",
      description: "Ultra-soft, realistic grass for family areas",
      image: g1,
      applications: ["Backyards", "Play Areas", "Residential Lawns"]
    },
    {
      id: 2,
      name: "Sports Pro",
      brand: "Jays Synthetic Grass",
      description: "Durable turf for high-traffic sports areas",
      image: g2,
      features: ["High Durability", "Excellent Drainage", "Shock Absorption"],
      applications: ["Sports Fields", "Gym Areas", "Commercial Use"]
    },
    {
      id: 3,
      name: "Landscape Elite",
      brand: "Jays Synthetic Grass",
      description: "Perfect balance of beauty and functionality",
      image: g3,
      applications: ["Landscaping", "Public Spaces", "Rooftop Gardens"]
    },
    {
      id: 4,
      name: "Budget Smart",
      brand: "Jays Synthetic Grass",
      description: "Quality synthetic grass at an affordable price",
      image:g4,
      features: ["Cost-Effective", "Easy Installation", "Good Drainage"],
      applications: ["Rental Properties", "Large Areas", "Temporary Solutions"]
    }
  ];

  const currentProducts = activeCategory === 'pavers' ? pavers : syntheticGrass;

  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl myfont md:text-5xl font-bold text-gray-900 mb-4">
            Premium <span className="text-[#8cc63f]">Products</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Quality materials from trusted suppliers for lasting results
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="bg-white rounded-2xl p-2 shadow-lg inline-flex">
            {productCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-[#8cc63f] text-white shadow-md'
                    : 'text-gray-600 hover:text-[#8cc63f]'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          key={activeCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-12"
        >
          {currentProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-[#8cc63f] text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {product.brand}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl myfont font-bold text-gray-900 mb-2 group-hover:text-[#8cc63f] transition-colors duration-300">
                  {product.name}
                </h3>
              

                <button className="w-full bg-gray-100 hover:bg-[#8cc63f] hover:text-white text-gray-700 py-2 rounded-lg font-semibold text-sm transition-all duration-300">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

     

      
      </div>
    </section>
  );
};

export default ProductsSection;
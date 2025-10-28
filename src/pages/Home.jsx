import React, { useState, useEffect } from 'react';
import HeroSection from '../component/Hero';
import AboutUs from '../component/AboutUs';
import ServicesSection from '../component/ServicesSection';
import ProductsSection from '../component/ProductSection';

const Home = () => {
 
  return (
     <>
    <HeroSection/>
    <AboutUs/>
    <ServicesSection/>
    <ProductsSection/>
   </>
  );
};

export default Home;

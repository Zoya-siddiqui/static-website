import React from 'react';
import heroVideo from '../assets/hero.mp4';

const HeroSection = () => {
  return (
    <section className="relative h-[50vh] md:h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src={heroVideo} type="video/mp4" />
       
        </video>
        
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      <div className="relative  z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <h1 className="text-3xl myfont  md:text-4xl lg:text-6xl  mb-6 tracking-tight">
          Blackstone Build and Home 
          <span className="block">Improvement Pvt Ltd</span>
        </h1>
        
        <p className="text-sm md:text-2xl myfont lg:text-3xl mb-8 font-light max-w-3xl mx-auto leading-relaxed">
          Transforming Outdoor Spaces with Precision & Style
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-2">
         <button class="group relative h-12 rounded-full border border-neutral-200 bg-transparent px-4 text-neutral-50"><span class="relative inline-flex overflow-hidden"><div class="translate-y-0 skew-y-0 transition duration-500 group-hover:-translate-y-[110%] group-hover:skew-y-12">Get A Free Quote</div><div class="absolute translate-y-[110%] skew-y-12 transition duration-500 group-hover:translate-y-0 group-hover:skew-y-0">Get A Free Quote</div></span></button>
        
        </div>
        
       
      </div>
    </section>
  );
};

export default HeroSection;
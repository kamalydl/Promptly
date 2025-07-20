// Hero.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';
import { motion } from 'framer-motion';
import Particles from 'react-tsparticles';
import { loadFull } from 'tsparticles';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center text-gray-800 px-6 sm:px-20 xl:px-32 overflow-hidden bg-gradient-to-br from-[#ffffff] via-[#f3f4f6] to-[#e0f2fe]">
      <Particles
        className="absolute inset-0 -z-10"
        options={{
          background: { color: { value: '#f9fafb' } },
          particles: {
            number: { value: 25 },
            size: { value: 2 },
            color: { value: '#cbd5e1' },
            move: { enable: true, speed: 0.6 },
            opacity: { value: 0.25 },
            links: {
              enable: true,
              color: '#94a3b8',
              distance: 100,
              opacity: 0.15,
              width: 1
            },
            shape: { type: 'circle' }
          },
          fullScreen: { enable: false },
        }}
        init={loadFull}
      />

      <motion.div 
        initial={{ opacity: 0, y: 50 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 1 }}
        className="text-center z-10"
      >
        <motion.h1 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-6xl font-bold leading-tight"
        >
          Create Stunning Content with <span className="text-cyan-600">AI Power</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mt-4 max-w-xl mx-auto text-gray-600"
        >
          Discover our AI tools to generate high-quality content, images, and ideas. Fuel your creativity like never before.
        </motion.p>
        <div className="mt-6 flex justify-center gap-4">
          <motion.button 
            whileHover={{ scale: 1.05 }} 
            whileTap={{ scale: 0.95 }} 
            onClick={() => navigate('/ai')} 
            className="bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-3 rounded-full shadow-md transition-transform"
          >
            Start Creating
          </motion.button>
          <motion.button 
  whileHover={{ scale: 1.05 }} 
  whileTap={{ scale: 0.95 }} 
  onClick={() => {
    const planSection = document.getElementById('plan');
    planSection?.scrollIntoView({ behavior: 'smooth' });
  }}
  className="bg-cyan-100 text-cyan-800 px-8 py-3 rounded-full shadow-md border border-cyan-200"
>
  See Pricing
</motion.button>

        </div>
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 0.5, duration: 1 }} 
          className="mt-10 flex items-center justify-center text-gray-600"
        >
          
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Hero;
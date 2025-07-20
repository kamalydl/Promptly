import React from 'react';
import { PricingTable } from '@clerk/clerk-react';
import { motion } from 'framer-motion';
import Particles from 'react-tsparticles';
import { loadFull } from 'tsparticles';

const Plan = () => {
  const particlesOptions = {
    background: { color: { value: '#f9fafb' } },
    particles: {
      number: { value: 20 },
      size: { value: 2 },
      color: { value: '#cbd5e1' },
      move: { enable: true, speed: 0.4 },
      opacity: { value: 0.2 },
      links: {
        enable: true,
        color: '#94a3b8',
        distance: 100,
        opacity: 0.12,
        width: 1
      },
      shape: { type: 'circle' }
    },
    fullScreen: { enable: false }
  };

  return (
    <div id="plan" className="relative px-4 sm:px-20 xl:px-32 py-24 bg-gradient-to-br from-[#ffffff] via-[#f3f4f6] to-[#e0f2fe] text-gray-800 overflow-hidden">
      <Particles className="absolute inset-0 -z-10" options={particlesOptions} init={loadFull} />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto z-10"
      >
        <div className="text-center">
          <h2 className="text-4xl font-bold">Choose Your Plan</h2>
          <p className="text-gray-600 max-w-lg mx-auto mt-2">
            Start for free and scale up as you grow. Find the perfect plan for your content creation needs.
          </p>
        </div>

        <div className="mt-14 max-sm:mx-8">
          <PricingTable />
        </div>
      </motion.div>
    </div>
  );
};

export default Plan;

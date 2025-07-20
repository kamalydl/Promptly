import React from 'react';
import { AiToolsData } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import { motion } from 'framer-motion';
import Particles from 'react-tsparticles';
import { loadFull } from 'tsparticles';

const AiTools = () => {
  const { user } = useUser();
  const navigate = useNavigate();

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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div id='ai-tools' className="relative px-4 sm:px-20 xl:px-32 py-24 bg-gradient-to-br from-[#ffffff] via-[#f3f4f6] to-[#e0f2fe] text-gray-800 overflow-hidden">
      <Particles className="absolute inset-0 -z-10" options={particlesOptions} init={loadFull} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center relative z-10"
      >
        <h2 className="text-4xl font-bold">AI Features Designed for Creators</h2>
        <p className="text-gray-600 max-w-xl mx-auto mt-3">
          Discover a powerful suite of AI tools tailored to streamline your creative workflow. From content generation to smart automation—explore what's possible.
        </p>
      </motion.div>

      <motion.div
        className="relative z-10 flex flex-wrap mt-16 justify-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {AiToolsData.map((tool, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            className="p-6 m-4 w-full max-w-xs rounded-xl bg-white/80 backdrop-blur-md shadow-xl border border-gray-200 cursor-pointer transition-all duration-300"
            onClick={() => user && navigate(tool.path)}
          >
            <tool.Icon
              className="w-12 h-12 p-3 text-white rounded-xl mb-4"
              style={{
                background: `linear-gradient(to bottom, ${tool.bg.from}, ${tool.bg.to})`
              }}
            />
            <h3 className="text-lg font-semibold mb-2">{tool.title}</h3>
            <p className="text-gray-600 text-sm">{tool.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default AiTools;

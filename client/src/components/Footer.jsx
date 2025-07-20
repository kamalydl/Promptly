import React from 'react';
import { assets } from '../assets/assets';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-tr from-[#f9fafb] to-[#e0f2fe] text-gray-700 mt-20 px-6 md:px-16 lg:px-24 xl:px-32 pt-12 w-full">
      <motion.div 
        initial={{ opacity: 0, y: 30 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.8 }} 
        className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-300 pb-10"
      >
        <div className="md:max-w-md">
          <img className="h-10" src={assets.logo_promptly} alt="PromptlyAI logo" />
          <p className="mt-6 text-sm">
            Experience the power of AI with <strong className="text-cyan-600">PromptlyAI</strong>. <br />
            Create articles, generate visuals, and streamline your content workflow like never before.
          </p>
        </div>

        <div className="flex-1 flex flex-col sm:flex-row md:justify-end gap-10">
          <div>
            <h2 className="font-semibold mb-4 text-gray-800">Company</h2>
            <ul className="text-sm space-y-2">
              <li><a href="#" className="hover:text-cyan-600 transition-colors">About</a></li>
              <li><a href="#" className="hover:text-cyan-600 transition-colors">AI Tools</a></li>
              <li><a href="#" className="hover:text-cyan-600 transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-cyan-600 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-gray-800 mb-4">Subscribe to our newsletter</h2>
            <p className="text-sm mb-4">Get the latest updates and tips, delivered to your inbox weekly.</p>
            <div className="flex items-center gap-2">
              <input
                className="border border-gray-300 placeholder-gray-500 focus:ring-2 ring-cyan-500 outline-none w-full max-w-xs h-9 rounded px-3"
                type="email"
                placeholder="Enter your email"
              />
              <button className="bg-cyan-600 hover:bg-cyan-500 text-white text-sm px-4 h-9 rounded transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <p className="pt-6 pb-4 text-center text-xs md:text-sm text-gray-500">
        © 2025 PromptlyAI. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
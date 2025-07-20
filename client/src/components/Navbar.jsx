import React from 'react';
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useClerk, UserButton, useUser } from '@clerk/clerk-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const navigate = useNavigate();
  const { user } = useUser();
  const { openSignIn } = useClerk();

  const handleScrollTo = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 z-50 w-full bg-white/70 backdrop-blur-md shadow-md flex justify-between items-center py-3 px-4 sm:px-20 xl:px-32"
    >
      <div className="flex items-center gap-12">
        <img
          src={assets.logo_promptly}
          alt="logo"
          className="w-32 sm:w-44 cursor-pointer hover:scale-105 transition-transform duration-300"
          onClick={() => navigate('/')}
        />
      </div>

      {/* Auth Button */}
      <div className="flex items-center gap-6">
        <button
          onClick={() => handleScrollTo('ai-tools')}
          className="hidden md:inline text-gray-700 text-sm font-medium hover:text-cyan-600 transition-colors"
        >
          AI Tools
        </button>
        <button
          onClick={() => handleScrollTo('plan')}
          className="hidden md:inline text-gray-700 text-sm font-medium hover:text-cyan-600 transition-colors"
        >
          Pricing
        </button>
        <button
          onClick={() => navigate('/about')}
          className="hidden md:inline text-gray-700 text-sm font-medium hover:text-cyan-600 transition-colors"
        >
          About
        </button>

        {user ? (
          <UserButton afterSignOutUrl="/" />
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={openSignIn}
            className="flex items-center gap-2 rounded-full text-sm font-medium bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2.5 transition-all duration-300 shadow-sm"
          >
            Get started <ArrowRight className="w-4 h-4" />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

export default Navbar;
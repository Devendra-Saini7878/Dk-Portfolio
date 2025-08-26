import React from 'react';
import { motion } from 'framer-motion';
import LetsTalk from '../other/LetsTalk'; // Ensure the path '../other/LetsTalk' is correct and the LetsTalk component exists.

const Home = () => {
  const headingVariants = {
    hidden: { x: '-100vw', opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 70, damping: 15 } },
  };

  return (
    <div className='text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-bold flex text-[#fff] mb-8 sm:mb-10 md:mb-16 lg:mb-20 flex-col gap-3 w-full items-center md:items-start overflow-x-hidden justify-center px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pt-16 sm:pt-20 md:pt-24 lg:pt-28 pb-24 sm:pb-28 md:pb-32 lg:pb-36'>
      <motion.h1
        key="heading1"
        className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-Fira'
        variants={headingVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0 }}
      >
        Namaste(), I'm
      </motion.h1>
      <motion.h2
        key="heading2"
        className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-transparent bg-gradient-to-r from-purple-300 to-purple-800 bg-clip-text font-Roboto'
        variants={headingVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.2 }}
      >
        Devendra Saini
      </motion.h2>
      <motion.h3
        key="heading3"
        className='text-xl sm:text-3xl md:text-4xl lg:text-5xl font-Fira'
        variants={headingVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.4 }}
      >
        A Full-stack Developer
      </motion.h3>
      <motion.p
        key="paragraph1"
        className='text-sm sm:text-base md:text-lg lg:text-xl font-Fira text-center md:text-left'
        variants={headingVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.6 }}
      >
        and passionate about web development, coding, innovation, and continuous learning
      </motion.p>
      <motion.p
        key="paragraph2"
        className='text-sm sm:text-base md:text-lg lg:text-xl font-Fira text-center md:text-left'
        variants={headingVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.8 }}
      >
        I love to create and develop new things.
      </motion.p>
      <LetsTalk />
    </div>
  );
};

export default Home;

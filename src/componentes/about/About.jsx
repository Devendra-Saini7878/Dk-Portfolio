import React from 'react';
import Resume from "../other/Resume";
import { motion } from "framer-motion";

const About = () => {
    return (
        <>
            <div className="min-h-screen md:mt-30">
                <div id='about' className='flex flex-col md:flex-row items-center gap-4 px-4 pb-20 md:px-10 lg:px-15 mb-12'>
                    <motion.h1
                        className="text-3xl sm:text-4xl md:text-5xl text-[#fff] font-bold text-center md:text-left"
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        &lt;About Me/&gt;
                    </motion.h1>
                    <motion.p
                        className='w-full md:w-sm border-2 border-white hidden md:block'
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    ></motion.p>
                </div>
                <div className="flex flex-col-reverse md:flex-row px-4 md:px-10 lg:px-15 items-center text-[#fff] justify-between bg-transparent rounded-lg shadow-lg">
                    <motion.div
                        className="about-text text-center md:text-left w-full md:w-[600px]"
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <p className='text-lg sm:text-xl md:text-2xl mb-5 font-Roboto'>
                            I am Devendra Saini, a passionate full-stack developer based in Jaipur, currently pursuing a Bachelor of Computer Applications (BCA).
                        </p>
                        <p className='text-lg sm:text-xl md:text-2xl mb-5 font-Roboto'>
                            With expertise in front-end and back-end technologies, I specialize in building responsive web applications and dynamic user interfaces. My skill
                            set includes HTML, CSS, JavaScript, React, Node.js, and database management. I am eager
                            to apply my knowledge to real-world projects and continuously enhance my development skills.
                        </p>
                        <div className='text-lg sm:text-xl md:text-2xl mb-5 font-Roboto flex justify-center md:justify-start'>
                        <Resume />
                        </div>
                    </motion.div>
                    <motion.div
                        className="w-[200px] sm:w-[250px] md:w-[300px] h-[200px] sm:h-[250px] md:h-[300px] border-2 rounded-full overflow-hidden flex justify-center items-center mb-8 md:mb-0"
                        initial={{ x: 100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <img src="./images/dk.jpg" alt="About Me" className="object-cover w-full h-full" />
                    </motion.div>
                </div>
            </div>
        </>
    );
};

export default About;
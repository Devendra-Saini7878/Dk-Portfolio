import React from 'react';
import { motion } from 'framer-motion';
import { FiX, FiMenu } from 'react-icons/fi'; // Import icons
import Button from '../other/Button';

const Header = () => {
    const Links = [
        { name: '<About />', link: '#about' },
        { name: '<Skills />', link: '#skills' },
        { name: '<Project />', link: '#project' },
        { name: '<Contact />', link: '#contact' },
    ];

    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    const linkVariants = {
        hidden: { opacity: 0, y: -20 },
        visible: (index) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: index * 0.2,
                duration: 0.5,
            },
        }),
    };

    const menuVariants = {
        hidden: { x: '100%' },
        visible: {
            x: 0,
            transition: {
                type: 'spring',
                stiffness: 50,
                damping: 20,
            },
        },
    };

    return (
        <nav className="navbar backdrop-blur-2xl text-white px-8 bg-gray-500 flex justify-between items-center rounded-full">
            <span className="flex justify-start overflow-hidden h-20 w-17">
                <img src="/images/HHHH.png" alt="Logo" className="h-30" />
            </span>

            <div className="navbar-links hidden md:flex lg:gap-3 space-x-15">
                {Links.map((link, index) => (
                    <motion.a
                        key={index}
                        href={link.link}
                        className="text-white hover:text-blue-500 transition duration-300"
                        custom={index}
                        initial="hidden"
                        animate="visible"
                        variants={linkVariants}
                    >
                        <Button name={link.name} />
                    </motion.a>
                ))}
            </div>

            <div className="md:hidden">
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="text-white focus:outline-none"
                >
                    {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                </button>
            </div>

            <motion.div
                className=" z-10 top-0 w-1/2 right-0 h-full fixed bg-purple-900 rounded-lg p-8 md:hidden"
                initial="hidden"
                animate={isMenuOpen ? 'visible' : 'hidden'}
                variants={menuVariants}
            >
                <button
                    onClick={() => setIsMenuOpen(false)}
                    className="absolute top-2 right-2 text-white text-xl focus:outline-none"
                >
                    <FiX size={24} />
                </button>
                {Links.map((link, index) => (
                    <motion.a
                        key={index}
                        href={link.link}
                        className="block text-white hover:text-blue-500 transition duration-300 mb-2"
                        custom={index}
                        initial="hidden"
                        animate="visible"
                        variants={linkVariants}
                    >
                        <Button name={link.name} />
                    </motion.a>
                ))}
            </motion.div>
        </nav>
    );
};

export default Header;

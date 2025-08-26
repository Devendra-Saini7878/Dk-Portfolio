import React, { useEffect } from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs } from "react-icons/fa";
import { SiExpress, SiMongodb, SiTailwindcss, SiGreensock, SiBootstrap, SiMysql, SiGit } from "react-icons/si";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Skill = () => {
    const skills = [
        { name: "HTML", logo: <FaHtml5 className="w-16 h-16 mb-2 text-orange-500" /> },
        { name: "CSS", logo: <FaCss3Alt className="w-16 h-16 mb-2 text-blue-500" /> },
        { name: "JavaScript", logo: <FaJs className="w-16 h-16 mb-2 text-yellow-500" /> },
        { name: "React", logo: <FaReact className="w-16 h-16 mb-2 text-blue-400" /> },
        { name: "Node.js", logo: <FaNodeJs className="w-16 h-16 mb-2 text-green-500" /> },
        { name: "Express.js", logo: <SiExpress className="w-16 h-16 mb-2 text-gray-500" /> },
        { name: "MongoDB", logo: <SiMongodb className="w-16 h-16 mb-2 text-green-600" /> },
        { name: "MySQL", logo: <SiMysql className="w-16 h-16 mb-2 text-green-600" /> },
        { name: "Tailwind-CSS", logo: <SiTailwindcss className="w-16 h-16 mb-2 text-blue-300" /> },
        { name: "Bootstrap", logo: <SiBootstrap className="w-16 h-16 mb-2 text-indigo-800" /> },
        { name: "GSAP", logo: <SiGreensock className="w-16 h-16 mb-2 text-green-800" /> },
        { name: "Git", logo: <SiGit className="w-16 h-16 mb-2 text-red-400" /> },
    ];

    const controls = useAnimation();

    
    const [ref, inView] = useInView({
        triggerOnce: false,
        threshold: 0.1,
    });

    useEffect(() => {
        if (inView) {
            controls.start("visible");
        } else {
            controls.start("hidden");
        }
    }, [controls, inView]);

    const skillVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.1,
                duration: 0.5,
            },
        }),
    };

    return (
        <div id="skills" className="min-h-screen flex flex-col w-full justify-center bg-transparent px-4 pb-24 sm:mt-80 md:mt-30 lg:mt-40">
            <div className="flex flex-col items-center gap-4 mb-12 md:flex-row md:items-center">
                <h1 className="text-3xl text-[#fff] font-bold">&lt;My Skills/&gt;</h1>
                <p className="w-16 border-2 border-white md:w-sm"></p>
            </div>
            <div
                ref={ref}
                className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 justify-items-center"
            >
                {skills.map((skill, index) => (
                    <motion.div
                        key={index}
                        className="p-2 bg-white shadow-md w-[100px] h-[100px] sm:w-[125px] sm:h-[125px] md:w-[140px] md:h-[140px] rounded-3xl cursor-pointer flex flex-col items-center"
                        custom={index}
                        initial="hidden"
                        animate={controls}
                        variants={skillVariants}
                    >
                        {skill.logo}
                        <p className="text-center text-xs sm:text-sm md:text-base font-medium text-gray-800 group-hover:text-white">
                            {skill.name}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Skill;

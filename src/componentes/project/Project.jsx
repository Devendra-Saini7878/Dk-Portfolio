import Atropos from "atropos/react";
import Live from "../other/Live";
import GithubLink from "../other/GithubLink";
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

export default function App() {
  const projects = [
    {
      id: 1,
      name: "Ecommerce",
      image: "./images/ecommers.jpg",
      link: "https://ecommmers-project-dev78.netlify.app/",
      github: "https://github.com/Devendra-Saini7878/ecommerce",
    },
    {
      id: 2,
      name: "Employee Management System",
      image: "./images/employeeManagement.jpg",
      link: "https://jolly-khapse-37a6c2.netlify.app/",
      github: "https://github.com/Devendra-Saini7878/employee_management-",
    },
    {
      id: 3,
      name: "Youtube Client Manage",
      image: "./images/youtube_client_manage.jpg",
      link: "https://client-managment-rust.vercel.app/client",
      github: "https://github.com/Devendra-Saini7878/Client_Managment",
    },
    {
      id: 4,
      name: "Student Grade System",
      image: "./images/studentGrade.jpg",
      link: "https://stately-sorbet-216523.netlify.app/",
      github: "https://github.com/Devendra-Saini7878/student_grade_system",
    },
  ];

  const animationVariants = {
    hiddenLeft: { opacity: 0, x: -100 },
    hiddenRight: { opacity: 0, x: 100 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <>
      {/* Main container */}
      <div id="project" className="flex flex-col sm:flex-row items-center col-span-1 sm:col-span-2 gap-4 mb-12 ">
        <h1 className="text-3xl sm:text-4xl text-[#fff] font-bold">
          &lt;My Project/&gt;
        </h1>
        <p className="w-full sm:w-sm border-2 border-white"></p>
      </div>
      {/* Atropos components */}
      <div className="flex flex-wrap justify-evenly gap-4 min-h-screen h-auto w-full mx-auto mb-19 p-4 rounded-lg shadow-lg">
        {projects.map((project, index) => {
          const controls = useAnimation();
          const [ref, inView] = useInView({
            threshold: 0.2,
          });

          useEffect(() => {
            if (inView) {
              controls.start("visible");
            } else {
              controls.start(index % 2 === 0 ? "hiddenLeft" : "hiddenRight");
            }
          }, [controls, inView, index]);

          return (
            <motion.div
              key={project.id}
              ref={ref}
              initial={index % 2 === 0 ? "hiddenLeft" : "hiddenRight"}
              animate={controls}
              transition={{ duration: 0.8 }}
              variants={animationVariants}
            >
              <Atropos
                className="my-atropos w-full sm:w-[450px] h-[250px] bg-transparent text-black flex justify-center items-center"
              >
                <div className="flex flex-col h-full justify-between">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="rounded-t-lg object-cover shadow-lg h-3/4"
                  />
                  <div className="flex items-center h-1/4 justify-between bg-[#242343] p-4">
                    <h2 className="text-xl text-[#fff] font-semibold text-center">
                      {project.name}
                    </h2>
                    <div className="flex items-center">
                      <GithubLink link={project.github} />
                      <Live link={project.link} />
                    </div>
                  </div>
                </div>
              </Atropos>
            </motion.div>
          );
        })}
      </div>
    </>
  );
}

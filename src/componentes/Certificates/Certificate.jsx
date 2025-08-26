// import { useScroll, useTransform, motion } from "framer-motion";
// import { useEffect, useRef, useState } from "react";

// const CertificateTimeline = () => {
//   const containerRef = useRef(null);
//   const timelineRef = useRef(null);
//   const [timelineHeight, setTimelineHeight] = useState(0);

//   useEffect(() => {
//     if (timelineRef.current) {
//       const rect = timelineRef.current.getBoundingClientRect();
//       setTimelineHeight(rect.height);
//     }
//   }, []);

//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start 10%", "end 50%"],
//   });

//   const lineHeight = useTransform(scrollYProgress, [0, 1], [0, timelineHeight]);
//   const lineOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

//   const certificates = [
//     {
//       title: "Web Page Designing & Development Program",
//       description:
//         "Completed HTML, CSS, and JavaScript with hands-on projects including responsive websites.",
//       date: "July 2023",
//       image: "/certificate_image/Besil.jpg",
//     },
//     {
//       title: "Node.js & MongoDB: Developing Back-end Database Applications",
//       description:
//         "Gained hands-on experience with backend technologies including Node.js, Express, and MongoDB to build and manage server-side applications.",
//       date: "January 2025",
//       image: "/certificate_image/Backend.jpg",
//     },
//     {
//       title: "Salesforce Developer",
//       description:
//         "Learned to build and customize applications on the Salesforce platform using Apex, Visualforce, and Salesforce automation tools.",
//       date: "March 2025",
//       image: "/certificate_image/Salesforce_Developer.jpg",
//     },
//   ];

//   // Calculate the full document height for the scroll progress line
//   // (Removed duplicate scrollYProgress, lineHeight, and lineOpacity declarations)

//   return (
//     <div
//       className="w-full bg-transparent dark:bg-neutral-950 font-sans px-4 md:px-10"
//       ref={containerRef}
//     >
//       <div className="max-w-7xl flex flex-col items-start mx-auto py-20">
//         <div className="flex items-center justify-center gap-2 mb-6">
//           <h1 className="text-5xl text-white font-bold">
//             &lt;Certificate/&gt;
//           </h1>
//           <p className="w-sm border-2 border-white"></p>
//         </div>
//         <p className="text-white flex dark:text-neutral-300 max-w-xl mx-auto text-center">
//           Here’s a timeline of certifications I’ve completed throughout my journey.
//         </p>
//       </div>

//       <div ref={timelineRef} className="relative bg-amber-400 max-w-7xl mx-auto pb-20">
//         {certificates.map((cert, idx) => (
//           <div
//             key={idx}
//             className="flex flex-col md:flex-row gap-10 pt-12 md:pt-32 relative"
//           >
//             {/* Timeline Dot and Title */}
//             <div className="sticky top-36 z-10 bg-red-300 flex items-start md:items-center min-w-[120px] md:min-w-[250px]">
//               <div className="flex items-center w-[500px] gap-4">
//                 <div className="h-10 w-10 rounded-full bg-white dark:bg-black border border-neutral-300 dark:border-neutral-700 flex items-center justify-center">
//                   <div className="h-3 w-3 rounded-full bg-purple-500" />
//                 </div>
//                 <h3 className="hidden md:block text-white text-xl font-bold dark:text-neutral-300">
//                   {cert.title}
//                 </h3>
//               </div>
//             </div>  

//             {/* Certificate Content */}
//             <div className="w-full bg-amber-950  border-l-2 pl-6 dark:border-neutral-700 border-neutral-200">
//               <h3 className="md:hidden text-2xl text-white mb-2 font-semibold dark:text-neutral-300">
//                 {cert.title}
//               </h3>
//               <img
//                 src={cert.image}
//                 alt={cert.title}
//                 className="w-[200px] max-w-md h-auto object-cover rounded-md mb-4 border"
//               />
//               <p className="text-white dark:text-neutral-400 text-justify">
//                 {cert.description}
//               </p>
//               <p className="text-sm mt-2 text-white dark:text-neutral-500">
//                 Date: {cert.date}
//               </p>
//             </div>
//           </div>
//         ))}

//         {/* Vertical Scroll Progress Line */}
//         <div
//           style={{
//             height: timelineHeight + "px",
//             left: "34px", // Adjust horizontal position to align with dots
//             top: "0",
//             width: "4px", // Make the line a bit thicker
//             zIndex: 0,
//           }}
//           className="absolute bg-gradient-to-b from-transparent via-neutral-300 dark:via-neutral-700 to-transparent"
//         >
//           <motion.div
//             style={{
//               height: lineHeight,
//               opacity: lineOpacity,
//               width: "100%",
//               borderRadius: "2px",
//               background: "linear-gradient(to bottom, #a21caf, #2563eb)", // purple to blue
//             }}
//             className="absolute top-0"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CertificateTimeline;

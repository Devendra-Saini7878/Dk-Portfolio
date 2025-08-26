import React from "react"
import { motion, useScroll } from "framer-motion"

export default function TopScroll() {
    const { scrollYProgress } = useScroll()

    return (
        <>
            <motion.div 
            className="z-10 h-[5px]"
                id="scroll-indicator"
                style={{
                    scaleX: scrollYProgress,
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 5,
                    originX: 0,
                    backgroundColor: "#B621D7",
                }}
            />
           
        </> 
    )
}


"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion"; 
import { useRef, useState, useEffect } from 'react';

import useDocumentVisibility from "@/hooks/useDocumentVisibility";

import HeroSection from "@/components/HeroSection";
import DetailsSection from "@/components/DetailsSection";
import RSVPSection from "@/components/RSVPSection";

export default function Home() {
    const scrollRef = useRef(null);
    const isVisible = useDocumentVisibility(); 
    const [animateSway, setAnimateSway] = useState(false);
    
    useEffect(() => {
        setAnimateSway(isVisible);
    }, [isVisible]);
    
    const { scrollYProgress } = useScroll({
        target: scrollRef,
        offset: ["start start", "end end"],
    });

    const treeTransform = useTransform(
        scrollYProgress, 
        [0, 0.66, 1], 
        [0, 0, -300]
    );
    const houseTransform = useTransform(
        scrollYProgress,
        [0.66, 1],
        [400, 0]
    );

    const swayAnimation = {
        x: [0,5,-5,5,0],
        rotate: [0,1,-1,1,0],
    };

    const swayTransition ={
        duration:5,
        repeat:Infinity,
        repeatType:'mirror',
        ease: 'easeInOut',
    };

    return (
        <div ref={scrollRef} className="relative h-[300vh] bg-[#f0efe9]">
            <div className="sticky top-0 h-screen overflow-hidden">
                <motion.div
                style={{ y: treeTransform }}
                animate={animateSway ? swayAnimation : false}
                transition={swayTransition}
                className="absolute top-[1%] left-[-10%]"
                >
                    <Image src="/Vector_20180807_009tl.png" alt="Top Left Tree" width={400} height={600} />
                </motion.div>
                <motion.div
                style={{ y:treeTransform}}
                animate={animateSway ? swayAnimation : false}
                transition={{ ...swayTransition, delay: 0.5 }}
                className="absolute top-[45%] left-[-12%]"
                >
                    <Image src="/Vector_20180807_009bl.png" alt="Bottom Left Tree" width={400} height={600} />
                </motion.div>
                <motion.div
                style={{ y:treeTransform}}
                animate={animateSway ? swayAnimation : false}
                transition={{ ...swayTransition, delay: 0.5 }}
                className="absolute top-[95%] left-[-12%]"
                >
                    <Image src="/Vector_20180807_009tr.png" alt="Bottom Left Tree" width={400} height={600} />
                </motion.div>
                <motion.div
                style={{ y: treeTransform }}
                animate={animateSway ? swayAnimation : false}
                transition={{ ...swayTransition, delay: 0.2 }}
                className="absolute top-[1%] right-[-10%]"
                >
                    <Image src="/Vector_20180807_009tr.png" alt="Top Right Tree" width={400} height={600} />
                </motion.div>
                <motion.div
                style={{ y: treeTransform }}
                animate={animateSway ? swayAnimation : false}
                transition={{ ...swayTransition, delay: 0.7 }}
                className="absolute top-[45%] right-[-12%]"
                >
                    <Image src="/Vector_20180807_009br.png" alt="Bottom Right Tree" width={400} height={600} />
                </motion.div>
                <motion.div
                style={{ y: treeTransform }}
                animate={animateSway ? swayAnimation : false}
                transition={{ ...swayTransition, delay: 0.7 }}
                className="absolute top-[95%] right-[-12%]"
                >
                    <Image src="/Vector_20180807_009bl.png" alt="Bottom Right Tree" width={400} height={600} />
                </motion.div>
        
                <motion.div style={{ y: houseTransform }} className="absolute bottom-[-35vh] w-full text-center">
                    <div className="relative inline-block w-[80vw] h-[60vh]">
                        <Image src="/vecteezy_rumah-joglo-aka-indonesian-traditional-house_16518044.png" alt="Joglo House" fill className="object-contain" />
                    </div>
                </motion.div>
            </div>
            <div className="absolute top-0 left-0 w-full z-10">
                <HeroSection />
                <DetailsSection />
                <RSVPSection />
            </div>
        </div>
    );
}
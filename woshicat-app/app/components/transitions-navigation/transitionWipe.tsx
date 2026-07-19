'use client';
import { useEffect, useState } from "react";
import { motion, useIsPresent } from "framer-motion";
import Loader from "./LoadingScreen";
import { usePathname } from "next/navigation";

export default function TransitionSlide() {
    const isPresent = useIsPresent();
    const pathname = usePathname();
    const [forceHide, setForceHide] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setForceHide(true), 700); // slightly longer than the 0.5s transition
        return () => clearTimeout(timer);
    }, [pathname]);
    
    return (
        <>
        <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: forceHide ? 0 : 0, transition: { duration: 0.5, ease: "circOut" } }}
            exit={{ opacity: 0, transition: { duration: 0.5, ease: "circIn" } }}
            style={{ opacity: forceHide ? 0 : undefined, originX: isPresent ? 0 : 1 }}
            className="privacy-screen w-screen h-screen flex justify-center items-center pointer-events-none ..."
            key={pathname}
        >
            <Loader />
        </motion.div>
        </>
    )
}
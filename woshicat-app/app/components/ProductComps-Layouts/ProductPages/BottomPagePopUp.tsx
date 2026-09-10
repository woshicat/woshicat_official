'use client';

import React, { useState, useEffect } from "react";
import { useCart } from "../../cart/cartContext";

interface Popup {
    children?: React.ReactNode
}

const BottomPagePopUp: React.FC<Popup> = ({ children }) => {
    const [scrollPos, setScrollPos] = useState<number>(0);
    const [isVisible, setIsVisible] = useState<boolean>(false);
    const { cartOpen } = useCart();
    
    const HandleScroll = () => {
        
        const height = 
            document.documentElement.scrollHeight - 
            document.documentElement.clientHeight;
        const windowScroll = document.documentElement.scrollTop;
        const scrolled = (windowScroll / height) * 100;
        
        if ((scrolled >= 10 && scrolled <= 70) && !cartOpen) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        };

        setScrollPos(scrolled);
      }
    
    useEffect(() => {
        window.addEventListener("scroll", HandleScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", HandleScroll);
        };
    }, [scrollPos]);

    return (
        <>
        <div className={`max-lg:hidden m-2 sticky bottom-5 w-full flex justify-center lg:justify-start items-center  transition-all duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <section className={`bg-stone-300/70 backdrop-blur-md z-2000 w-full lg:w-1/2 flex justify-center items-center rounded-[12px] h-fit`}>
                {children}
            </section>
        </div>
        </>
    )

}

export default BottomPagePopUp;
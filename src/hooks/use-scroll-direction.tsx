"use client";

import { useState, useEffect } from "react";

export function useScrollDirection() {
  const [scrollDirection, setScrollDirection] = useState<"up" | "down">("up");
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < 10) {
        // Se estiver no topo da página, sempre mostra o header
        setScrollDirection("up");
      } else if (currentScrollY > lastScrollY) {
        // Scrollando para baixo
        setScrollDirection("down");
      } else if (currentScrollY < lastScrollY) {
        // Scrollando para cima
        setScrollDirection("up");
      }

      setLastScrollY(currentScrollY);
    };

    // Throttle para melhor performance
    let ticking = false;
    const throttledHandleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", throttledHandleScroll);
    
    return () => {
      window.removeEventListener("scroll", throttledHandleScroll);
    };
  }, [lastScrollY]);

  return scrollDirection;
}

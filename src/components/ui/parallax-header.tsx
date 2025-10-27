'use client';

import  { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';

export function ParallaxHeader() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const triggerElement = parallaxRef.current?.querySelector('[data-parallax-layers]');

    if (triggerElement) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start: "0% 0%",
          end: "100% 0%",
          scrub: 0
        }
      });

      const layers = [
        { layer: "1", yPercent: 70 },
        { layer: "2", yPercent: 55 },
        { layer: "3", yPercent: 40 },
        { layer: "4", yPercent: 10 }
      ];

      layers.forEach((layerObj, idx) => {
        tl.to(
          triggerElement.querySelectorAll(`[data-parallax-layer="${layerObj.layer}"]`),
          {
            yPercent: layerObj.yPercent,
            ease: "none"
          },
          idx === 0 ? undefined : "<"
        );
      });
    }

    const lenis = new Lenis();
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
      if (triggerElement) {
  gsap.killTweensOf(triggerElement);}
      
      lenis.destroy();
    };
  }, []);

  return (
    <div className="parallax-header relative w-full" ref={parallaxRef}>
      <section className="relative w-full h-screen overflow-hidden">
        <div className="relative w-full h-full">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black z-10"></div>
          <div data-parallax-layers className="relative w-full h-full">
            <img 
              src="https://i.ibb.co/KJX7pyJ/Gemini-Generated-Image-pdqitpdqitpdqitp.png" 
              loading="eager" 
              data-parallax-layer="1" 
              alt="" 
              className="absolute inset-0 w-full h-full object-cover" 
            />
            <img 
              src="https://cdn.prod.website-files.com/671752cd4027f01b1b8f1c7f/6717795b4d5ac529e7d3a562_osmo-parallax-layer-2.webp" 
              loading="eager" 
              data-parallax-layer="2" 
              alt="" 
              className="absolute inset-0 w-full h-full object-cover" 
            />
            <div data-parallax-layer="3" className="absolute inset-0 flex items-center justify-center z-20">
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white text-center tracking-tighter">
                When Precision Meets Poetry in Every Wall
              </h1>
            </div>
            <img 
              src="https://cdn.prod.website-files.com/671752cd4027f01b1b8f1c7f/6717795bb5aceca85011ad83_osmo-parallax-layer-1.webp" 
              loading="eager" 
              data-parallax-layer="4" 
              alt="" 
              className="absolute inset-0 w-full h-full object-cover" 
            />
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-20"></div>
        </div>
      </section>
    </div>
  );
}
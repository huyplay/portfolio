import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { brandtracker } from "../assets";
import { styles } from "../styles";
import { profile } from "../constants";
import { ComputersCanvas } from "./canvas";
import CanvasErrorBoundary from "./CanvasErrorBoundary";

const Hero = ({ canRender3D = false }) => {
  const shouldReduceMotion = useReducedMotion();
  const [canvasFailed, setCanvasFailed] = useState(false);
  const show3D = canRender3D && !canvasFailed;

  const staticFallback = (
    <div className={`w-full max-w-3xl mx-auto ${styles.paddingX}`}>
      <a
        href='#brandtracker'
        className='block rounded-2xl bg-tertiary border border-white/20 p-3 shadow-card hover:border-[#915EFF] transition-colors'
      >
        <img
          src={brandtracker}
          alt=''
          className='w-full max-h-[320px] aspect-video object-contain rounded-xl bg-white'
        />
        <span className='block px-2 pt-3 pb-1 text-sm font-semibold'>
          Explore BrandTracker <span aria-hidden='true'>↓</span>
        </span>
      </a>
    </div>
  );

  return (
    <section
      aria-labelledby='portfolio-title'
      className='relative w-full min-h-screen mx-auto flex flex-col justify-between gap-6 pt-[96px] sm:pt-[112px] pb-8 sm:pb-10'
    >
      <div
        className={`w-full max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5 z-10`}
      >
        <div
          className='flex flex-col justify-center items-center mt-3 sm:mt-5 shrink-0'
          aria-hidden='true'
        >
          <div className='w-5 h-5 rounded-full bg-[#915EFF]' />
          <div className='w-1 sm:h-56 h-36 violet-gradient' />
        </div>

        <div className='min-w-0 flex-1'>
          <h1
            id='portfolio-title'
            className={`${styles.heroHeadText} text-white`}
          >
            Hi, I&apos;m{" "}
            <span className='text-[#915EFF]'>{profile.shortName}</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2 text-white-100 max-w-3xl`}>
            I build full-stack applications, AWS infrastructure, and AI systems.
          </p>

          <p className='mt-3 text-secondary text-[14px] sm:text-[15px] leading-[24px]'>
            {profile.education} · Expected graduation {profile.graduationYear}
          </p>

          <div className='mt-5 flex flex-wrap items-center gap-3'>
            <a
              href='#projects'
              className='inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#915EFF] hover:bg-[#7d49f2] text-white text-[15px] font-semibold shadow-lg shadow-[#915EFF]/25 transition-colors'
            >
              View projects <span aria-hidden='true'>↓</span>
            </a>
            <a
              href='#contact'
              className='inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-tertiary/90 border border-white/20 hover:border-[#915EFF] text-white-100 hover:text-white text-[15px] font-medium transition-colors'
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>

      <div className='relative w-full flex-1 flex items-center justify-center'>
        {show3D ? (
          <div className='w-full h-[240px] xs:h-[290px] sm:h-[340px] lg:h-[390px] xl:h-[430px]'>
            <CanvasErrorBoundary fallback={staticFallback}>
              <ComputersCanvas onContextLost={() => setCanvasFailed(true)} />
            </CanvasErrorBoundary>
          </div>
        ) : (
          staticFallback
        )}
      </div>

      <div className='w-full flex justify-center items-center z-10'>
        <a
          href='#projects'
          aria-label='Scroll to selected projects'
          className='rounded-3xl p-1 inline-flex'
        >
          <div className='w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2'>
            <motion.div
              animate={shouldReduceMotion ? { y: 0 } : { y: [0, 24, 0] }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 1.5,
                      repeat: Infinity,
                      repeatType: "loop",
                    }
              }
              className='w-3 h-3 rounded-full bg-secondary mb-1'
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;

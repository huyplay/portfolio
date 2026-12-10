import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import battleImage from "../assets/kora-war-battle.jpg";
import { styles } from "../styles";
import { profile } from "../constants";
import { koraWar } from "../constants/games";
import { ComputersCanvas } from "./canvas";
import CanvasErrorBoundary from "./CanvasErrorBoundary";

const Hero = ({ canRender3D = false }) => {
  const shouldReduceMotion = useReducedMotion();
  const [canvasFailed, setCanvasFailed] = useState(false);
  const show3D = canRender3D && !canvasFailed;

  const staticFallback = (
    <div className={`w-full max-w-7xl mx-auto ${styles.paddingX}`}>
      <div className='max-w-4xl mx-auto green-pink-gradient p-[1px] rounded-[20px] shadow-card'>
        <figure className='bg-tertiary rounded-[20px] overflow-hidden'>
          <div className='px-5 py-3 bg-black-100/90 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-[13px]'>
            <span className='inline-flex items-center gap-2.5 text-white font-semibold'>
              <span
                className='w-2.5 h-2.5 rounded-full bg-[#915EFF] shrink-0'
                aria-hidden='true'
              />
              Kora War
            </span>
            <span className='text-secondary'>3D Mobile · PvP 1v1</span>
          </div>

          <a
            href='#gameplay'
            aria-label='Đến video gameplay Kora War'
            className='group relative block overflow-hidden'
          >
            <img
              src={battleImage}
              alt='Chiến trường Kora War với ba làn, hiệu ứng phép và các thẻ bài'
              width='960'
              height='540'
              className='w-full aspect-video object-cover block'
            />
            <span
              aria-hidden='true'
              className='absolute inset-0 bg-primary/25 group-hover:bg-primary/10 transition-colors flex items-center justify-center'
            >
              <span className='w-14 h-14 rounded-full bg-primary/85 border border-white/30 group-hover:bg-[#915EFF] group-hover:border-[#915EFF] text-white flex items-center justify-center pl-1 text-[18px] shadow-lg transition-colors'>
                ▶
              </span>
            </span>
          </a>

          <figcaption className='px-5 py-3 bg-black-100/90 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[13px] text-secondary'>
            <span>Chiến trường 3 làn · Mô phỏng tất định 20 Hz</span>
            <span className='text-[#915EFF] font-semibold'>
              Xem video gameplay ↓
            </span>
          </figcaption>
        </figure>
      </div>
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
            Chào, mình là{" "}
            <span className='text-[#915EFF]'>{profile.shortName}</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2 text-white-100 max-w-3xl`}>
            Mình phát triển <span className='text-white font-semibold'>Kora War</span>,
            game thẻ bài chiến thuật 3D cho mobile.
          </p>

          <p className='mt-3 text-secondary text-[14px] sm:text-[15px] leading-[24px]'>
            {profile.education} · Tốt nghiệp dự kiến {profile.graduationYear}
          </p>

          <div className='mt-5 flex flex-wrap items-center gap-3'>
            <a
              href='#kora-war'
              className='inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#915EFF] hover:bg-[#7d49f2] text-white text-[15px] font-semibold shadow-lg shadow-[#915EFF]/25 transition-colors'
            >
              Khám phá Kora War <span aria-hidden='true'>↓</span>
            </a>
            <a
              href='#gameplay'
              className='inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-tertiary/90 border border-white/20 hover:border-[#915EFF] text-white-100 hover:text-white text-[15px] font-medium transition-colors'
            >
              Xem gameplay <span aria-hidden='true'>▶</span>
            </a>
            <a
              href={koraWar.repository}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-black-100/80 border border-white/20 hover:border-[#915EFF] text-secondary hover:text-white text-[15px] font-medium transition-colors'
            >
              Mã nguồn <span aria-hidden='true'>↗</span>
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
          href='#kora-war'
          aria-label='Cuộn xuống dự án Kora War'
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

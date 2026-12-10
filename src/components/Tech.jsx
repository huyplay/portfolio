import React from "react";
import { motion } from "framer-motion";

import { BallCanvas } from "./canvas";
import CanvasErrorBoundary from "./CanvasErrorBoundary";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { styles } from "../styles";
import { textVariant } from "../utils/motion";

const Tech = ({ canRender3D }) => {
  return (
    <>
      <motion.div variants={textVariant()} className='mb-12 text-center'>
        <p className={styles.sectionSubText}>Tools &amp; Languages</p>
        <h2 className={styles.sectionHeadText}>Tech Stack.</h2>
      </motion.div>

      <div className='flex flex-row flex-wrap justify-center gap-10'>
        {technologies.map((technology) => {
          const staticMedallion = (
            <div className='w-20 h-20 rounded-full bg-tertiary border border-white/10 shadow-card flex items-center justify-center'>
              <img
                src={technology.icon}
                alt=''
                className='w-12 h-12 object-contain'
                loading='lazy'
              />
            </div>
          );

          return (
            <div
              className='w-28 flex flex-col items-center'
              key={technology.name}
            >
              <div className='w-28 h-28 grid place-items-center'>
                {canRender3D ? (
                  <CanvasErrorBoundary fallback={staticMedallion}>
                    <BallCanvas icon={technology.icon} />
                  </CanvasErrorBoundary>
                ) : (
                  staticMedallion
                )}
              </div>
              <p className='text-secondary text-[13px] font-medium text-center mt-1'>
                {technology.name}
              </p>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "tech");

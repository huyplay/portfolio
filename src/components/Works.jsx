import React from "react";
import Tilt from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  imageClass,
  source_code_link,
}) => {
  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.35, 0.75)}
      className='w-full flex'
    >
      <Tilt
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className='bg-tertiary p-5 rounded-2xl w-full flex flex-col justify-between'
      >
        <div>
          <div className='relative w-full h-[250px] rounded-2xl overflow-hidden'>
            <img
              src={image}
              alt={`${name} preview`}
              className={`w-full h-full rounded-2xl ${imageClass || "object-cover"}`}
            />

            <div className='absolute inset-0 flex justify-end m-3 card-img_hover'>
              <a
                href={source_code_link}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={`View ${name} on GitHub`}
                className='black-gradient w-11 h-11 rounded-full flex justify-center items-center cursor-pointer shadow-md'
              >
                <img
                  src={github}
                  alt='source code'
                  className='w-1/2 h-1/2 object-contain'
                />
              </a>
            </div>
          </div>

          <div className='mt-5'>
            <h3 className='text-white font-bold text-[24px]'>{name}</h3>
            <p className='mt-2 text-secondary text-[14px] leading-[22px]'>
              {description}
            </p>
          </div>
        </div>

        <div className='mt-4 flex flex-wrap gap-2'>
          {tags.map((tag) => (
            <p
              key={`${name}-${tag.name}`}
              className={`text-[14px] ${tag.color}`}
            >
              #{tag.name}
            </p>
          ))}
        </div>
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>My work</p>
        <h2 className={styles.sectionHeadText}>Projects.</h2>
      </motion.div>

      <div className='w-full flex'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >
          Following projects showcase my skills and hands-on experience across AWS
          Cloud architecture, CI/CD automation, AI/RAG systems, and full-stack web
          engineering. Each project reflects my ability to lead teams, solve
          real-world problems, and operate systems reliably in production.
        </motion.p>
      </div>

      <div className='mt-20 grid grid-cols-1 md:grid-cols-2 gap-8'>
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "projects");

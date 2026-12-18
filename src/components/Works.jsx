import React from "react";
import Tilt from "react-tilt";
import { motion, useReducedMotion } from "framer-motion";

import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { featuredProjects, projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({
  id,
  index,
  name,
  role,
  description,
  highlights,
  tags,
  image,
  imageClass,
  source_code_link,
  featured = false,
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      id={id}
      aria-labelledby={`${id}-title`}
      variants={fadeIn("up", "spring", index * 0.15, 0.75)}
      className='w-full flex'
    >
      <Tilt
        options={{
          max: reduceMotion ? 0 : 8,
          scale: 1,
          speed: 450,
        }}
        className={`bg-tertiary p-5 rounded-2xl w-full flex flex-col justify-between ${featured ? "border border-[#915EFF]/40 shadow-card" : ""}`}
      >
        <div>
          <div className={`relative w-full rounded-xl overflow-hidden ${featured ? "aspect-video" : "h-44"}`}>
            <img
              src={image}
              alt={`${name} preview`}
              loading='lazy'
              className={`w-full h-full ${imageClass || "object-cover"}`}
            />

            <div className='absolute right-3 top-3'>
              <a
                href={source_code_link}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={`View ${name} on GitHub`}
                className='black-gradient w-11 h-11 rounded-full flex justify-center items-center cursor-pointer shadow-md'
              >
                <img
                  src={github}
                  alt=''
                  className='w-1/2 h-1/2 object-contain'
                />
              </a>
            </div>
          </div>

          <div className='mt-5'>
            <h3 id={`${id}-title`} className='text-white font-bold text-[24px]'>{name}</h3>
            {role && (
              <p className='mt-1 text-[#c0a5ff] text-sm font-medium'>{role}</p>
            )}
            <p className='mt-2 text-secondary text-[14px] leading-[22px]'>
              {description}
            </p>
            {highlights && (
              <ul className='mt-4 pl-4 list-disc space-y-2 text-secondary text-[14px] leading-[22px] marker:text-[#915EFF]'>
                {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            )}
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
    </motion.article>
  );
};

const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <h2 className={styles.sectionHeadText}>Featured projects.</h2>
      </motion.div>

      <div className='mt-8 grid grid-cols-1 md:grid-cols-2 gap-8'>
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.id} index={index} featured {...project} />
        ))}
      </div>

      <div className='mt-14'>
        <h2 className='text-white font-bold text-[24px]'>Other projects</h2>
        <div className='mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          {projects.map((project, index) => (
            <ProjectCard key={project.id} index={index} {...project} />
          ))}
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Works, "projects");

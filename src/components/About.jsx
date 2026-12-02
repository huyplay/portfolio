import React from "react";
import Tilt from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services, profile } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const ServiceCard = ({ index, title, icon }) => (
  <Tilt className='xs:w-[250px] w-full'>
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'
    >
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className='bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'
      >
        <img
          src={icon}
          alt={title}
          className='w-16 h-16 object-contain'
        />

        <h3 className='text-white text-[20px] font-bold text-center'>
          {title}
        </h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'
      >
        I&apos;m <span className='text-white font-semibold'>{profile.name}</span>, a
        third-year Software Engineering student at FPT University (GPA: 3.3/4) based
        in {profile.location}. I have hands-on experience in AI and full-stack
        development using Python, Java Spring Boot, C#, PHP, React, and PostgreSQL,
        alongside OCR &amp; image/PDF document processing, RAG architectures,
        embeddings, semantic search, and LLM APIs. I also lead empirical software
        engineering research evaluating LLM-based vs search-based Java unit test
        generation (GPT-4o-mini vs EvoSuite). Passionate about applying AI to
        real-world problems, building impactful software, and listening to audiobooks
        while keeping up with new technology.
      </motion.p>

      <div className='mt-20 flex flex-wrap justify-center xl:justify-start gap-10'>
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");

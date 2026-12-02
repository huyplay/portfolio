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
        in {profile.location} and an AWS Intern leading cloud-native projects. I have
        hands-on experience across AWS Cloud (ECS Fargate, CloudFormation,
        CloudFront, WAF, RDS, S3, EFS, Bedrock), CI/CD pipelines (GitHub Actions
        OIDC, Docker, ECR), and full-stack development using Python, Java Spring
        Boot, C# / .NET 10, PHP, React, TypeScript, and PostgreSQL—alongside OCR,
        RAG/LLM systems, and empirical software engineering research.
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

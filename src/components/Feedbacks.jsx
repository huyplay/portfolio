import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { credentials } from "../constants";

const CredentialCard = ({
  index,
  year,
  title,
  issuer,
  category,
  description,
  link,
  linkLabel,
}) => (
  <motion.div
    variants={fadeIn("", "spring", index * 0.35, 0.75)}
    className='bg-black-200 p-8 rounded-3xl xs:w-[320px] w-full flex flex-col justify-between border border-white/5'
  >
    <div>
      <div className='flex items-center justify-between gap-2'>
        <span className='text-[13px] font-bold px-3 py-1 rounded-full bg-tertiary text-[#915EFF]'>
          {year}
        </span>
        <span className='text-[12px] uppercase tracking-wider text-secondary text-right'>
          {category}
        </span>
      </div>

      <h3 className='mt-5 text-white font-bold text-[19px] leading-[27px]'>
        {title}
      </h3>
      <p className='mt-3 text-secondary text-[14px] leading-[22px]'>
        {description}
      </p>
    </div>

    <div className='mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3'>
      <p className='text-white font-medium text-[14px] leading-[20px]'>
        <span className='blue-text-gradient'>@</span> {issuer}
      </p>
      {link && (
        <a
          href={link}
          target='_blank'
          rel='noopener noreferrer'
          className='shrink-0 text-[12px] font-semibold px-3 py-2 rounded-lg bg-tertiary text-[#915EFF] hover:text-white transition-colors'
        >
          {linkLabel || "View"} &rarr;
        </a>
      )}
    </div>
  </motion.div>
);

const Feedbacks = () => {
  return (
    <div className='mt-12 bg-black-100 rounded-[20px]'>
      <div
        className={`bg-tertiary rounded-2xl ${styles.padding} min-h-[280px]`}
      >
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>
            Research, Credentials &amp; Activities
          </p>
          <h2 className={styles.sectionHeadText}>
            Research &amp; Certifications.
          </h2>
        </motion.div>
      </div>
      <div
        className={`-mt-20 pb-14 ${styles.paddingX} flex flex-wrap justify-center gap-7`}
      >
        {credentials.map((item, index) => (
          <CredentialCard
            key={`${item.year}-${item.title}`}
            index={index}
            {...item}
          />
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Feedbacks, "certifications");

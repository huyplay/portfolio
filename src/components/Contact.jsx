import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { profile } from "../constants";
import { EarthCanvas } from "./canvas";
import CanvasErrorBoundary from "./CanvasErrorBoundary";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const Contact = ({ canRender3D }) => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatusMessage(null);

    const serviceId = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      const subject = encodeURIComponent(
        `Portfolio Inquiry from ${form.name || "Visitor"}`
      );
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatusMessage({
        type: "info",
        text: `Opening your email client to send directly to ${profile.email}.`,
      });
      return;
    }

    setLoading(true);

    emailjs
      .send(
        serviceId,
        templateId,
        {
          from_name: form.name,
          to_name: profile.name,
          from_email: form.email,
          to_email: profile.email,
          message: form.message,
        },
        publicKey
      )
      .then(
        () => {
          setLoading(false);
          setStatusMessage({
            type: "success",
            text: "Thank you. I will get back to you as soon as possible.",
          });

          setForm({
            name: "",
            email: "",
            message: "",
          });
        },
        (error) => {
          setLoading(false);
          console.error(error);
          setStatusMessage({
            type: "error",
            text: `Could not send automatically. Please email me at ${profile.email}.`,
          });
        }
      );
  };

  return (
    <div
      className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden`}
    >
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className='flex-[0.75] bg-black-100 p-8 rounded-2xl'
      >
        <p className={styles.sectionSubText}>Kết nối</p>
        <h2 className={styles.sectionHeadText}>Liên hệ.</h2>

        <div className='mt-6 grid sm:grid-cols-2 gap-3 text-[14px] bg-tertiary/60 p-4 rounded-xl border border-white/10'>
          <a
            href={`mailto:${profile.email}`}
            className='text-white-100 hover:text-[#915EFF] transition-colors truncate'
          >
            <span className='text-secondary block text-[12px]'>Email</span>
            {profile.email}
          </a>
          <a
            href={profile.phoneHref}
            className='text-white-100 hover:text-[#915EFF] transition-colors'
          >
            <span className='text-secondary block text-[12px]'>Phone</span>
            {profile.phone}
          </a>
          <a
            href={profile.github}
            target='_blank'
            rel='noopener noreferrer'
            className='text-white-100 hover:text-[#915EFF] transition-colors truncate'
          >
            <span className='text-secondary block text-[12px]'>GitHub</span>
            {profile.githubLabel}
          </a>
          <a
            href={profile.linkedin}
            target='_blank'
            rel='noopener noreferrer'
            className='text-white-100 hover:text-[#915EFF] transition-colors truncate'
          >
            <span className='text-secondary block text-[12px]'>LinkedIn</span>
            {profile.linkedinLabel}
          </a>
          <div className='sm:col-span-2 text-white-100'>
            <span className='text-secondary block text-[12px]'>Location</span>
            {profile.location}
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          autoComplete='off'
          className='mt-8 flex flex-col gap-6'
        >
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-3'>Your Name</span>
            <input
              type='text'
              name='name'
              required
              autoComplete='name'
              value={form.name}
              onChange={handleChange}
              placeholder="What's your name?"
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF] border-none font-medium'
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-3'>Your Email</span>
            <input
              type='email'
              name='email'
              required
              autoComplete='email'
              value={form.email}
              onChange={handleChange}
              placeholder="What's your email address?"
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF] border-none font-medium'
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-3'>Your Message</span>
            <textarea
              rows={6}
              name='message'
              required
              value={form.message}
              onChange={handleChange}
              placeholder='What would you like to discuss?'
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF] border-none font-medium'
            />
          </label>

          {statusMessage && (
            <p
              className={`text-[14px] ${
                statusMessage.type === "error"
                  ? "text-red-400"
                  : statusMessage.type === "success"
                  ? "text-emerald-400"
                  : "text-secondary"
              }`}
            >
              {statusMessage.text}
            </p>
          )}

          <button
            type='submit'
            disabled={loading}
            className='bg-tertiary py-3 px-8 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF] w-fit text-white font-bold shadow-md shadow-primary enabled:hover:bg-[#915EFF] transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
      </motion.div>

      {canRender3D && (
        <motion.div
          variants={slideIn("right", "tween", 0.2, 1)}
          className='xl:flex-1 xl:h-auto md:h-[550px] h-[350px]'
        >
          <CanvasErrorBoundary fallback={null}>
            <EarthCanvas />
          </CanvasErrorBoundary>
        </motion.div>
      )}
    </div>
  );
};

export default SectionWrapper(Contact, "contact");

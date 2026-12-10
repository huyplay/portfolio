import React, { useEffect, useRef, useState } from "react";

import { styles } from "../styles";
import { navLinks, profile } from "../constants";
import { logo, menu, close } from "../assets";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleButton = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!toggle) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setToggle(false);
        toggleButton.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggle]);

  return (
    <header
      className={`${
        styles.paddingX
      } w-full flex items-center py-5 fixed top-0 z-20 transition-colors duration-200 ${
        scrolled || toggle
          ? "bg-primary/95 backdrop-blur-md shadow-lg shadow-black/25"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label='Điều hướng chính'
        className='w-full flex justify-between items-center max-w-7xl mx-auto gap-4'
      >
        <a
          href='#top'
          className='flex items-center gap-2.5 shrink-0'
          onClick={() => {
            setActive("");
            setToggle(false);
          }}
        >
          <img
            src={logo}
            alt='Logo Trương Đan Huy'
            className='w-9 h-9 object-contain shrink-0'
          />
          <span className='text-white text-[18px] font-bold cursor-pointer flex items-center whitespace-nowrap'>
            {profile.name}
            <span className='xl:inline hidden text-secondary font-medium'>
              &nbsp;| {profile.role}
            </span>
          </span>
        </a>

        <ul className='list-none hidden md:flex flex-row items-center md:gap-7 lg:gap-10'>
          {navLinks.map((nav) => (
            <li key={nav.id}>
              <a
                href={`#${nav.id}`}
                onClick={() => setActive(nav.title)}
                className={`${
                  active === nav.title ? "text-white" : "text-secondary"
                } hover:text-white text-[16px] lg:text-[18px] font-medium whitespace-nowrap transition-colors py-1`}
              >
                {nav.title}
              </a>
            </li>
          ))}
        </ul>

        <div className='md:hidden flex flex-1 justify-end items-center'>
          <button
            ref={toggleButton}
            type='button'
            aria-label={toggle ? "Đóng menu" : "Mở menu"}
            aria-expanded={toggle}
            aria-controls='mobile-nav-menu'
            onClick={() => setToggle((prev) => !prev)}
            className='w-11 h-11 flex items-center justify-center rounded-lg cursor-pointer hover:bg-tertiary/70 transition-colors'
          >
            <img
              src={toggle ? close : menu}
              alt=''
              className='w-[26px] h-[26px] object-contain'
            />
          </button>

          <div
            id='mobile-nav-menu'
            className={`${
              !toggle ? "hidden" : "flex"
            } p-6 black-gradient border border-white/10 shadow-card absolute top-20 right-4 min-w-[200px] z-30 rounded-xl`}
          >
            <ul className='list-none flex justify-end items-stretch flex-1 flex-col gap-2'>
              {navLinks.map((nav) => (
                <li key={nav.id}>
                  <a
                    href={`#${nav.id}`}
                    onClick={() => {
                      setToggle(false);
                      setActive(nav.title);
                    }}
                    className={`block py-2 font-medium text-[16px] transition-colors ${
                      active === nav.title
                        ? "text-white"
                        : "text-secondary hover:text-white"
                    }`}
                  >
                    {nav.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

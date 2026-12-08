import { useGSAP } from "@gsap/react";
import React from "react";
import { ScrollTrigger } from "gsap/all";
import gsap from "gsap";
import { motion } from "framer-motion";
gsap.registerPlugin(ScrollTrigger);

const AboutMe = () => {
  useGSAP(() => {
    gsap.to("#scroll-ball-about", {
      y: -150,
      x: -30,
    });

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#scroll-ball-about",
        start: "-500% 60%",
        end: "top 10%",
        scrub: 3,
        // markers: true,
      },
    });

    timeline.to("#scroll-ball-about", {
      x: 200,
      rotate: 360,
      borderRadius: "100%",
      ease: "power1.inOut",
      duration: 6,
    });
    timeline.to("#scroll-ball-about", {
      y: 200,
      rotate: 360,
      borderRadius: "100%",
      ease: "bounce.out",
      duration: 6,
    });
    timeline.to("#scroll-box-about", {
      overflow: "hidden",
    });
    timeline.to("#scroll-ball-about", {
      scale: 250,
      duration: 6,
    });
    timeline.to("#show-about", {
      display: "flex",
      duration: 1,
    });
    timeline.from(
      "#scroll-content-about h1, #scroll-content-about p, #scroll-content-about div",
      {
        y: -100,
        opacity: 0,
        duration: 1,
        delay: 0.5,
        stagger: 0.3,
        ease: "power2.out",
      }
    );
  }, []);

  return (
    <section className=" min-h-screen flex justify-center items-center md:pt-22 md:pb-4">
      <div
        id="scroll-box-about"
        className=" relative w-[90%] min-h-[85vh] md:min-h-[75vh] rounded-3xl bg-[#1A1A1A] flex"
      >
        <div id="scroll-ball-about" className=" absolute top-0 left-0 w-5 h-5 bg-[#FF7F50] "></div>
        <div
          id="show-about"
          className="relative z-10 hidden w-full justify-center items-center md:py-5 xl:py-8 py-4"
        >
          <div className=" md:flex hidden">
            <div id="scroll-content-about" className="mx-10 max-w-6xl">
              <div className=" flex gap-2">
                <h1 className=" text-white md:text-5xl xl:text-6xl font-bold">About</h1>
                <h1 className=" text-[#ff4400] md:text-5xl xl:text-6xl font-bold">Me</h1>
              </div>
              <p className=" text-white md:text-lg xl:text-2xl text-sm font-semibold mt-3 xl:mt-5">
                Hi! I'm Naveen VJ, an EEE student who builds software. I work on
                full-stack and AI-powered projects with React, Node.js, Python
                and FastAPI, and I like shipping things people actually use.
              </p>
              <motion.div
                whileHover={{ scale: 1.01, transition: { duration: 0.1 } }}
                className=" mt-4 xl:mt-5 border-2 p-3 border-[#ff4400] cursor-pointer shadow-xl shadow-[#ff4400] bg-orange-300 rounded-xl"
              >
                <h4 className=" text-[#ff4400] md:text-2xl xl:text-4xl font-bold">
                  My Journey
                </h4>
                <p className=" text-white md:text-base xl:text-xl text-sm font-semibold mt-3 xl:mt-5">
                  I started with a CGPA calculator for my classmates and kept
                  building: an NPM component library, an AI PDF Q&amp;A app, the
                  official AIC-PECF website, the Pondy Food World store and the
                  Poles game app.
                </p>
              </motion.div>
              <div className=" grid md:grid-cols-2 gap-5 mt-4 xl:mt-5">
                <motion.div
                  whileHover={{ scale: 1.01, transition: { duration: 0.1 } }}
                  className=" border-2 p-3 border-[#ff4400] cursor-pointer  shadow-xl shadow-[#ff4400] bg-orange-300 rounded-xl"
                >
                  <h4 className=" text-[#ff4400] md:text-2xl xl:text-4xl font-bold">
                    Education
                  </h4>
                  <p className=" text-white font-semibold text-sm xl:text-base mt-3 xl:mt-5">
                    B.Tech in Electrical and Electronics Engineering with a CSE
                    Minor at Puducherry Technological University (2022 - 2026),
                    CGPA 9.01. Alongside my degree, I learned C, C++, Python,
                    JavaScript and React by building real projects.
                  </p>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.01, transition: { duration: 0.1 } }}
                  className=" border-2 p-3 border-[#ff4400] cursor-pointer shadow-xl shadow-[#ff4400] bg-orange-300 rounded-xl"
                >
                  <h4 className=" text-[#ff4400] md:text-2xl xl:text-4xl font-bold">
                    Experience
                  </h4>
                  <ul className=" text-white font-semibold text-sm xl:text-base mt-3 xl:mt-5 list-disc list-inside flex flex-col gap-1 xl:gap-2">
                    <li>
                      <span className=" text-[#ff4400]">ATAL Website Development, aicpecf.org</span>{" "}
                      (Feb 2025 - Jun 2025): led the team building a full-stack
                      MERN web app with Express APIs, Redux, MongoDB, and
                      role-based login.
                    </li>
                    <li>
                      <span className=" text-[#ff4400]">Web Development Intern, ExamPad</span>{" "}
                      (Mar 2025 - Jul 2025): built front-end features with
                      React, Material UI, Redux and Axios in a cross-functional
                      team.
                    </li>
                  </ul>
                </motion.div>
              </div>
            </div>
          </div>

          <div className=" flex md:hidden h-full">
            <div id="scroll-content-about" className="mx-2 w-[85vw] min-h-[85vh] flex flex-col justify-evenly">
              <div className=" flex gap-2 text-3xl mx-2">
                <h1 className=" text-white md:text-6xl font-bold">About</h1>
                <h1 className=" text-[#ff4400] md:text-6xl font-bold">Me</h1>
              </div>
              <p className=" text-white text-sm font-semibold mt-2 mx-2">
                Hi! I'm Naveen VJ, an EEE student who builds software. I work on
                full-stack and AI-powered projects with React, Node.js, Python
                and FastAPI, and I like shipping things people actually use.
              </p>
              <div className="mt-2 border-2 p-3 border-[#ff4400] cursor-pointer shadow-xl shadow-[#ff4400] bg-orange-300 rounded-xl">
                <h2 className=" text-xl font-bold text-[#ff4400]">
                  My Journey
                </h2>
                <p className=" text-sm font-semibold text-white mt-2">
                  I started with a CGPA calculator for my classmates and kept
                  building: an NPM component library, an AI PDF Q&amp;A app, the
                  official AIC-PECF website, the Pondy Food World store and the
                  Poles game app.
                </p>
              </div>
              <div className=" grid gap-2 mt-2 text-white grid-cols-2 ">
                <div className="border-2 p-3 border-[#ff4400] cursor-pointer shadow-xl shadow-[#ff4400] bg-orange-300 rounded-xl">
                  <h2 className=" text-xl font-bold text-[#ff4400]">Education</h2>
                  <ul className=" list-disc list-inside text-sm">
                    <li>B.Tech EEE + CSE Minor, PTU (2022 - 2026).</li>
                    <li>CGPA 9.01.</li>
                    <li>C, C++, Python, JavaScript, React.</li>
                  </ul>
                </div>
                <div className="border-2 p-3 border-[#ff4400] cursor-pointer shadow-xl shadow-[#ff4400] bg-orange-300 rounded-xl">
                  <h2 className=" text-xl font-bold text-[#ff4400]">Experience</h2>
                  <ul className=" list-disc list-inside text-sm">
                    <li>Team lead, ATAL website, aicpecf.org (Feb - Jun 2025).</li>
                    <li>Web Dev Intern, ExamPad (Mar - Jul 2025).</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;

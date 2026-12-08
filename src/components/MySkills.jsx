import { useGSAP } from "@gsap/react";
import React from "react";
import { ScrollTrigger } from "gsap/all";
import gsap from "gsap";
import { motion } from "framer-motion";
import {
  programmingLanguages,
  development,
  toolsAndPlatforms,
} from "../assets/Skills/skillsData";
import Tilt from "react-parallax-tilt";
gsap.registerPlugin(ScrollTrigger);

const MySkills = () => {
  useGSAP(() => {
    gsap.to("#scroll-ball-skills", {
      y: -150,
      x: 80,
      opacity: 0,
    });
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#scroll-skills",
        start: "-200px 60%",
        end: "top 10%",
        scrub: 2,
        //markers: true,
      },
    });

    timeline.to("#scroll-ball-skills", {
      y: 100,
      opacity: 1,
      rotate: 360,
      borderRadius: "10%",
      duration: 1,
      ease: "bounce.out",
    });
    timeline.to("#scroll-ball-skills", {
      x: "90vw",
      opacity: 1,
      rotate: 360,
      borderRadius: "100%",
      ease: "power1.inOut",
      duration: 4,
    });
    timeline.from("#NySkills-head", {
      y: 620,
      opacity: 0,
      ease: "power1.inOut",
    });
    timeline.from(".skill-container", {
      y: -100,
      opacity: 0,
      delay: 0.5,
      stagger: {
        amount: 0.3,
        from: "start",
      },
      ease: "power2.out",
    });

    timeline.to("#scroll-ball-skills", {
      y: "90vh",
      backgroundColor: "#1A1A1A",
      borderWidth: 2,
      duration: 1,
      borderColor: "#FF7F50",
    });

    timeline.from("#skills-overview", {
      y: -100,
      opacity: 0,
      ease: "power1.inOut",
    });
  });
  return (
    <section id="scroll-skills" className=" min-h-screen flex justify-center text-white md:pt-24 md:pb-8">
      <div
        id="scroll-ball-skills"
        className=" absolute w-5 h-5 rounded-full  bg-[#FF7F50]"
      ></div>
      <div className=" flex flex-col not-md:mt-3 justify-evenly gap-8 mx-10 w-full max-w-7xl">
        <div
          id="NySkills-head"
          className=" flex text-4xl xl:text-5xl gap-2 font-bold"
        >
          <h2>My </h2>
          <h2 className=" text-[#FF7F50]">Skills</h2>
        </div>

        <div
          id="scroll-display-skills"
          className="grid md:grid-cols-3 gap-5 not-md:mt-5"
        >
          <SkillsDisplay
            name={"Programming Languages"}
            data={programmingLanguages}
          />
          <SkillsDisplay name={"Development"} data={development} />
          <SkillsDisplay
            name={"Tools And Platforms"}
            data={toolsAndPlatforms}
          />
        </div>

        <div
          id="skills-overview"
          className=" text-center md:mx-[20%] not-md:my-5 grid grid-rows-1 gap-5"
        >
          <h2 className=" text-2xl xl:text-3xl font-bold">Skills Overview</h2>
          <p className=" text-gray-300 text-justify font-semibold">
            I work across the full stack: React, Tailwind and Redux on the
            front end; Node.js, Express and FastAPI on the back end; and
            MongoDB and MySQL for data. I also build Android apps with React
            Native (Expo), and I'm comfortable with C, C++, Python, DSA and OOP.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MySkills;

const SkillsDisplay = ({ data, name }) => {
  return (
    <Tilt>
      <div className="skill-container flex flex-col gap-5 border-4 p-5 rounded-2xl bg-[#1A1A1A] shadow-md shadow-[#FF7F50] border-[#FF7F50]">
        <div className=" xl:text-3xl text-2xl font-bold text-center">{name}</div>
        <div className=" md:grid md:grid-cols-2 md:grid-rows-4 flex flex-wrap justify-evenly gap-4">
          {data.map((item, index) => (
            <div
              className="  bg-white flex justify-center rounded-xl md:gap-3 hover:scale-110 transition-all hover:shadow-lg hover:shadow-[#FF7F50] items-center p-2 not-md:py-2 not-md:px-3 "
              key={index}
            >
              <img src={item.img} className=" md:w-8 w-4" alt={item.name} />
              <div className=" text-black font-bold not-md:text-sm">{item.name}</div>
            </div>
          ))}
        </div>
      </div>
    </Tilt>
  );
};

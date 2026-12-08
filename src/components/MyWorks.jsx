import { useGSAP } from "@gsap/react";
import React, { useState, useEffect } from "react";
import { ScrollTrigger } from "gsap/all";
import gsap from "gsap";
import { motion } from "framer-motion";
import { projectsData } from "../assets/MyProject/data";
gsap.registerPlugin(ScrollTrigger);

const MyWorks = () => {
  useGSAP(() => {
    gsap.to("#scroll-ball-MyWorks", {
      opacity: 0,
      y: "-60vh",
      x: "40vw",
    });
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#scroll-MyWorks",
        start: "top 60%",
        end: "top 10%",
        toggleActions: "restart none none none",
        // markers: true,
      },
    });

    timeline.to("#scroll-ball-MyWorks", {
      delay: 0.5,
      opacity: 1,
      duration: 0.5,
      y: "-30vh",
    });

    timeline.to("#scroll-ball-MyWorks", {
      delay: 0.1,
      backgroundColor: "#FF7F50",
      duration: 1,
      x: "-45vw",
    });

    timeline.to("#scroll-ball-MyWorks", {
      delay: 0.1,
      backgroundColor: "#FF7F50",
      duration: 2,
      zIndex: 0,
      opacity: 0.5,
      scale: 10,
    });
  });

  return (
    <section id="scroll-MyWorks" className=" h-screen bg-[#1A1A1A] md:pt-24 md:pb-6">
      <div className=" flex flex-col items-center justify-center h-full">
        <div
          id="scroll-ball-MyWorks"
          className="absolute w-5 h-5 rounded-full border-2 border-[#FF7F50]"
        ></div>
        <div className="z-10 flex flex-col justify-evenly md:justify-start md:gap-6 h-full mx-10 w-[calc(100%-5rem)] max-w-7xl">
          <div className=" flex gap-2">
            <h1 className=" text-white text-5xl xl:text-6xl font-bold">My</h1>
            <h1 className=" text-[#FF7F50] text-5xl xl:text-6xl font-bold">Works</h1>
          </div>
          <div className=" p-2 border-2 border-[#FF7F50] rounded-3xl md:flex-1 md:min-h-0">
            <div
              id="MyWorksDisplay"
              className=" flex flex-col  overflow-y-scroll h-[70vh] md:h-full"
            >
              {projectsData.map((project, index) => {
                return (
                  <MyWorksDisplay
                    title={project.title}
                    description={project.description}
                    image={project.image}
                    techStack={project.techStack}
                    link={project.link || null}
                    github={project.github || null}
                    phone={project.phone || false}
                    date={project.date}
                    role={project.role}
                    key={index}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MyWorks;

const MyWorksDisplay = ({
  title,
  description,
  image,
  techStack,
  link,
  github,
  phone,
  date,
  role,
  key,
}) => {
  const [cursorText, setCursorText] = useState(""); // Text inside the cursor
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false); // Track hover state

  useEffect(() => {
    // Update cursor position when the mouse moves
    const moveCursor = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <div key={key} className="grid md:grid-cols-2 md:gap-10 gap-5 md:m-10 mx-2 my-5">
      {isHovering && (
        <motion.div
          className="fixed w-20 z-40 h-20 flex text-center items-center p-5 justify-center bg-[#FF7F50] text-white text-sm font-bold rounded-full pointer-events-none"
          style={{
            top: cursorPosition.y - 40, // Adjust position to center cursor
            left: cursorPosition.x - 40,
            scale: 0,
          }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          {cursorText}
        </motion.div>
      )}

      <div className=" ">
        <motion.div
          onMouseEnter={() => {
            setCursorText(link ? "Project Is Live" : "Not Live");
            setIsHovering(true);
          }}
          style={{ cursor: "none" }}
          onMouseLeave={() => setIsHovering(false)}
          onClick={() => {
            if (link) {
              window.open(link);
            }
          }}
          className=" md:w-full md:h-72 xl:h-96 h-52 relative justify-center flex bg-[#FF7F50] overflow-hidden rounded-3xl"
        >
          <img
            className={`   rounded-2xl  border-2 border-[white] -rotate-[5deg] ${phone ? " " : "absolute right-0 bottom-[10%] scale-110"}`}
            src={image}
            alt="Image will be Here "
          />
        </motion.div>
      </div>
      <div className=" flex flex-col justify-evenly">
        <div>
          <h3 className=" text-2xl xl:text-3xl text-[#FF7F50] font-bold">{title}</h3>
          <p className=" text-gray-400 text-sm font-semibold mt-1">
            {[role, date].filter(Boolean).join(" · ")}
          </p>
        </div>
        <p className=" text-white xl:text-lg">{description}</p>
        <div className=" md:flex md:flex-wrap gap-2 not-md:mt-2">
          {techStack.map((item, index) => {
            return (
              <div
                className=" text-white text-center bg-[#373737] border px-3 py-1 cursor-pointer rounded-3xl"
                key={index}
              >
                {item}
              </div>
            );
          })}
        </div>
        <div className=" flex gap-4 not-md:mt-4">
          <button
            style={{ cursor: link ? "pointer" : "default" }}
            onClick={() => {
              if (link) {
                window.open(link);
              }
            }}
            className=" bg-[#FF7F50] rounded-2xl text-white font-bold px-4 py-2"
          >
            {link ? "Live Project" : "Not Live"}
          </button>
          {github && (
            <button
              onClick={() => {
                if (github !== "private") {
                  window.open(github);
                }
              }}
              style={{ cursor: github === "private" ? "not-allowed" : "pointer", opacity: github === "private" ? 0.6 : 1 }}
              className={` border-2 border-[#FF7F50] text-[#FF7F50] rounded-2xl font-bold px-4 py-2 ${github !== "private" ? "hover:bg-[#FF7F50] hover:text-white transition-colors" : ""}`}
            >
              {github === "private" ? "Private" : "GitHub"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

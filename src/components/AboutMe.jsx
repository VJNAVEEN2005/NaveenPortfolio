import React from "react";
import { motion } from "framer-motion";
import { SectionTitle, Tape, torn, reveal } from "./ui/Sketch";

const experience = [
  {
    date: "Feb 2025 - Jun 2025",
    title: "ATAL Website Development",
    place: "aicpecf.org",
    link: "https://www.aicpecf.org/",
    text: "Led the team building a full-stack MERN web app: Express APIs, a React + Tailwind front end with Redux, MongoDB, and role-based login. Also handled debugging, deployment and performance tuning.",
  },
  {
    date: "Mar 2025 - Jul 2025",
    title: "Web Development Intern",
    place: "ExamPad",
    text: "Built front-end features with React, Material UI, Redux and Axios in a cross-functional team, and took part in code reviews and planning.",
  },
];

const AboutMe = () => {
  return (
    <section className="relative z-10 py-20 md:pt-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div {...reveal} className="bg-sage px-6 py-14 md:px-14 md:py-16" style={{ clipPath: torn(7) }}>
          <SectionTitle note="a little about me">About me</SectionTitle>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink md:text-xl">
            Hi! I'm Naveen VJ, an EEE student who builds software. I work on full-stack and AI-powered
            projects with React, Node.js, Python and FastAPI, and I like shipping things people actually use.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <motion.div {...reveal} className="relative -rotate-[0.6deg] bg-blush p-6 shadow-sm">
              <Tape className="-top-3 left-6 rotate-2" />
              <h3 className="font-hand text-3xl font-bold text-terra">my journey</h3>
              <p className="mt-2 leading-relaxed text-ink">
                I started with a CGPA calculator for my classmates and kept building: an NPM component
                library, an AI PDF Q&amp;A app, the official AIC-PECF website, the Pondy Food World store
                and the Poles game app.
              </p>
            </motion.div>
            <motion.div {...reveal} className="rotate-[0.5deg] border-2 border-dashed border-terra/40 bg-card p-6">
              <h3 className="font-hand text-3xl font-bold text-terra">education</h3>
              <p className="mt-2 font-semibold text-ink">B.Tech EEE, CSE Minor</p>
              <p className="text-ink-soft">Puducherry Technological University · 2022 - 2026</p>
              <p className="mt-2 font-hand text-2xl text-ocean">cgpa 9.01</p>
            </motion.div>
          </div>

          <motion.div {...reveal} className="mt-6 bg-card p-6 shadow-sm md:p-8">
            <h3 className="font-hand text-3xl font-bold text-terra">experience</h3>
            <ol className="ml-2 mt-4 flex flex-col gap-8 border-l-2 border-dashed border-ink/25">
              {experience.map((item) => (
                <li key={item.title} className="relative pl-6">
                  <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full border-2 border-terra bg-card" />
                  <p className="font-hand text-xl text-ocean">{item.date}</p>
                  <p className="text-lg font-bold text-ink">
                    {item.title}
                    <span className="font-medium text-ink-soft">
                      {" · "}
                      {item.link ? (
                        <a href={item.link} target="_blank" rel="noreferrer" className="underline decoration-terra/40 underline-offset-4 hover:text-terra">
                          {item.place}
                        </a>
                      ) : (
                        item.place
                      )}
                    </span>
                  </p>
                  <p className="mt-1 max-w-3xl leading-relaxed text-ink-soft">{item.text}</p>
                </li>
              ))}
            </ol>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutMe;

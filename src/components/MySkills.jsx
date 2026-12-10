import React from "react";
import { motion } from "framer-motion";
import { programmingLanguages, development, toolsAndPlatforms } from "../assets/Skills/skillsData";
import { SectionTitle, Tape, reveal } from "./ui/Sketch";

const groups = [
  { name: "languages", data: programmingLanguages, tilt: "-rotate-[0.8deg]" },
  { name: "development", data: development, tilt: "rotate-[0.5deg]" },
  { name: "tools & platforms", data: toolsAndPlatforms, tilt: "-rotate-[0.3deg]" },
];

const MySkills = () => {
  return (
    <section className="relative z-10 py-20 md:pt-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle note="tools i reach for">My skills</SectionTitle>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {groups.map((group) => (
            <motion.div
              {...reveal}
              key={group.name}
              className={`relative border border-ink/15 bg-card p-6 pt-8 shadow-[3px_4px_0_rgba(42,39,35,0.07)] ${group.tilt}`}
            >
              <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-1" />
              <h3 className="font-hand text-3xl font-bold text-ink">{group.name}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.data.map((item) => (
                  <li
                    key={item.name}
                    className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-3 py-1.5 text-sm font-medium text-ink"
                  >
                    <img src={item.img} alt={item.name} className="h-5 w-5 object-contain" />
                    {item.name}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          {...reveal}
          className="ruled relative mx-auto mt-14 max-w-3xl bg-card px-8 pb-8 pt-8 shadow-[0_10px_26px_rgba(42,39,35,0.10)]"
        >
          <h3 className="font-hand text-3xl font-bold leading-8 text-terra">skills overview</h3>
          <p className="font-hand text-[1.45rem] leading-8 text-ink">
            I work across the full stack: React, Tailwind and Redux on the front end; Node.js, Express
            and FastAPI on the back end; and MongoDB and MySQL for data. I also build Android apps with
            React Native (Expo), and I'm comfortable with C, C++, Python, DSA and OOP.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default MySkills;

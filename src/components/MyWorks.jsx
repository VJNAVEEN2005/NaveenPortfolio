import React from "react";
import { motion } from "framer-motion";
import { projectsData } from "../assets/MyProject/data";
import { SectionTitle, Tape, reveal } from "./ui/Sketch";

const featured = projectsData.slice(0, 4);
const archive = projectsData.slice(4);

const ProjectLinks = ({ link, github }) => (
  <div className="mt-4 flex flex-wrap gap-5 text-sm font-semibold">
    {link ? (
      <a href={link} target="_blank" rel="noreferrer" className="text-ink underline decoration-terra decoration-2 underline-offset-4 hover:text-terra">
        Live project ↗
      </a>
    ) : (
      <span className="text-ink-soft">Not live</span>
    )}
    {github === "private" && <span className="text-ink-soft">Code is private</span>}
    {github && github !== "private" && (
      <a href={github} target="_blank" rel="noreferrer" className="text-ink underline decoration-ocean decoration-2 underline-offset-4 hover:text-ocean">
        GitHub ↗
      </a>
    )}
  </div>
);

const ProjectCard = ({ project, index, compact }) => (
  <motion.article {...reveal} className="group">
    <div
      className={`relative bg-white p-3 shadow-[0_10px_28px_rgba(42,39,35,0.12)] transition-transform duration-300 group-hover:rotate-0 ${
        index % 2 ? "rotate-[1deg]" : "-rotate-[1deg]"
      }`}
    >
      <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-2" />
      <div className={`overflow-hidden bg-paper-2 ${compact ? "aspect-[16/10]" : "aspect-[16/9]"}`}>
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className={`h-full w-full ${project.phone ? "object-contain" : "object-cover object-top"}`}
        />
      </div>
    </div>
    <div className="mt-6">
      <p className="font-hand text-xl text-ocean">{[project.role, project.date].filter(Boolean).join(" · ")}</p>
      <h3 className={`font-extrabold tracking-tight text-ink ${compact ? "text-xl" : "text-2xl"}`}>{project.title}</h3>
      <p className={`mt-2 leading-relaxed text-ink-soft ${compact ? "text-sm" : ""}`}>{project.description}</p>
      <p className="mt-3 text-sm font-medium text-terra">{project.techStack.join(" · ")}</p>
      <ProjectLinks link={project.link} github={project.github} />
    </div>
  </motion.article>
);

const MyWorks = () => {
  return (
    <section className="relative z-10 py-20 md:pt-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle note="things i've built">My works</SectionTitle>

        <div className="mt-14 grid gap-x-12 gap-y-16 md:grid-cols-2">
          {featured.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <h3 className="mt-24 font-hand text-4xl font-bold text-ink">more from the archive</h3>
        <div className="mt-10 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {archive.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i + 1} compact />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MyWorks;

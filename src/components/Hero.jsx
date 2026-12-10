import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Github, Linkedin, Youtube, Instagram } from "lucide-react";
import { profile } from "../assets/AboutMe/data";
import { NaveenResume } from "../assets/Resume/data";
import { Arrow, Spark, Squiggle, Tape } from "./ui/Sketch";

const socialMedia = [
  { title: "GitHub", link: "https://github.com/VJNAVEEN2005", Icon: Github },
  { title: "LinkedIn", link: "https://www.linkedin.com/in/naveen-vj-49742a263/", Icon: Linkedin },
  { title: "YouTube", link: "https://www.youtube.com/@vjntech2005", Icon: Youtube },
  { title: "Instagram", link: "https://www.instagram.com/vj_naveen_05/", Icon: Instagram },
];

const Hero = () => {
  return (
    <section className="relative z-10 flex min-h-screen items-center pb-16 pt-28">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 md:grid-cols-[1.25fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="font-hand text-3xl text-terra">hello, i'm</p>
          <h1 className="text-5xl font-extrabold tracking-tight text-ink md:text-6xl lg:text-7xl">Naveen VJ</h1>
          <Squiggle className="mt-2 h-4 w-60 text-terra md:w-80" />

          <h2 className="mt-6 text-lg font-semibold text-ink md:text-xl">
            Full Stack Developer &amp; UI/UX Enthusiast
          </h2>
          <p className="mt-3 max-w-xl leading-relaxed text-ink-soft">
            Crafting beautiful web experiences with modern technologies. Passionate about creating
            intuitive and performant applications that solve real-world problems.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/works"
              className="rounded-full bg-ink px-6 py-3 font-semibold text-paper transition hover:bg-terra"
            >
              See my work →
            </Link>
            <Link
              to="/contact"
              className="rounded-full border-2 border-ink px-6 py-[10px] font-semibold text-ink transition hover:bg-ink hover:text-paper"
            >
              Contact me
            </Link>
            <a
              href={NaveenResume}
              download="Naveen_VJ_Resume.pdf"
              className="font-hand text-2xl text-ocean underline decoration-ocean/40 underline-offset-4 hover:decoration-ocean"
            >
              download cv ↓
            </a>
          </div>

          <div className="mt-8 flex gap-4">
            {socialMedia.map(({ title, link, Icon }) => (
              <a
                key={title}
                href={link}
                target="_blank"
                rel="noreferrer"
                aria-label={title}
                className="rounded-full border border-ink/15 p-2.5 text-ink-soft transition hover:border-terra hover:text-terra"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-64 md:w-80"
          initial={{ opacity: 0, rotate: 6, y: 20 }}
          animate={{ opacity: 1, rotate: 2.5, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="relative bg-white p-3 pb-14 shadow-[0_14px_34px_rgba(42,39,35,0.14)]">
            <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-3" />
            <img src={profile} alt="Naveen VJ" className="aspect-square w-full bg-blush object-cover" />
            <p className="absolute bottom-3 left-0 right-0 text-center font-hand text-2xl text-ink">
              that's me <Spark className="inline h-4 w-4 text-terra" />
            </p>
          </div>
          <div className="absolute -left-48 top-10 hidden -rotate-6 lg:block">
            <p className="w-40 font-hand text-2xl leading-6 text-ocean">building with react, node &amp; ai</p>
            <Arrow className="ml-16 mt-1 h-10 w-24 text-ocean" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

import React from "react";

const socialLinks = [
  { title: "GitHub", link: "https://github.com/VJNAVEEN2005" },
  { title: "LinkedIn", link: "https://www.linkedin.com/in/naveen-vj-49742a263/" },
  { title: "YouTube", link: "https://www.youtube.com/@vjntech2005" },
  { title: "Instagram", link: "https://www.instagram.com/vj_naveen_05/" },
];

const lastUpdated = new Date(__BUILD_DATE__).toLocaleDateString("en-IN", {
  month: "short",
  year: "numeric",
});

const Footer = () => {
  return (
    <footer className="relative z-10 border-t border-ink/10 bg-paper/90">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-ink-soft md:flex-row">
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="font-hand text-xl font-bold text-ink">
            naveen<span className="text-terra">vj</span>
          </span>
          {" · "}Last updated {lastUpdated}
        </p>
        <div className="flex gap-5">
          {socialLinks.map((item) => (
            <a
              key={item.title}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-terra"
            >
              {item.title}
            </a>
          ))}
        </div>
        <a href="mailto:vjnaveen2005@gmail.com" className="transition-colors hover:text-terra">
          vjnaveen2005@gmail.com
        </a>
      </div>
    </footer>
  );
};

export default Footer;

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
    <footer className="border-t border-[#242932] bg-[#1A1A1A] text-gray-400 px-10 py-6 flex md:flex-row flex-col gap-4 justify-between items-center text-sm">
      <p>
        © {new Date().getFullYear()}{" "}
        <span className="text-white font-semibold">Naveen</span>
        <span className="text-[#FF7F50] font-semibold"> VJ</span>
        {" · "}Last updated {lastUpdated}
      </p>
      <div className="flex gap-5">
        {socialLinks.map((item) => (
          <a
            key={item.title}
            href={item.link}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#FF7F50] transition-colors"
          >
            {item.title}
          </a>
        ))}
      </div>
      <a
        href="mailto:vjnaveen2005@gmail.com"
        className="hover:text-[#FF7F50] transition-colors"
      >
        vjnaveen2005@gmail.com
      </a>
    </footer>
  );
};

export default Footer;

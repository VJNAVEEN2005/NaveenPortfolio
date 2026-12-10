import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Spark, Squiggle } from "./ui/Sketch";

const links = [
  { name: "home", url: "/" },
  { name: "about", url: "/about" },
  { name: "skills", url: "/skills" },
  { name: "works", url: "/works" },
  { name: "contact", url: "/contact" },
  { name: "resume", url: "/resume" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/85 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-1 font-hand text-3xl font-bold text-ink">
          naveen<span className="text-terra">vj</span>
          <Spark className="h-4 w-4 text-terra" />
        </Link>

        <nav className="hidden gap-8 text-[15px] font-medium md:flex">
          {links.map((item) => (
            <NavLink
              key={item.url}
              to={item.url}
              end
              className={({ isActive }) =>
                `relative py-1 transition-colors ${isActive ? "text-ink" : "text-ink-soft hover:text-ink"}`
              }
            >
              {({ isActive }) => (
                <>
                  {item.name}
                  {isActive && <Squiggle className="absolute -bottom-1.5 left-0 h-2 w-full text-terra" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          className="text-ink md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-ink/10 bg-paper px-6 py-4 md:hidden">
          {links.map((item) => (
            <NavLink
              key={item.url}
              to={item.url}
              end
              className={({ isActive }) =>
                `py-2 font-hand text-2xl ${isActive ? "text-terra" : "text-ink"}`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;

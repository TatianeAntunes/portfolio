import { useEffect, useState } from "react";
import { profile } from "../data/portfolio";
import { icons } from "./icons";

const navItems = [
  { label: "Sobre Mim", href: "#about" },
  { label: "Serviços", href: "#services" },
  { label: "Projetos", href: "#projects" },
  { label: "Qualificações", href: "#qualifications" },
  { label: "Curiosidades", href: "#curiosities" },
  { label: "Contato", href: "#contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#about");
  const { Menu, X } = icons;

  useEffect(() => {
    const onScroll = () => {
      const sections = navItems.map((item) => document.querySelector(item.href)).filter(Boolean);
      let current: Element | undefined;

      for (const section of sections) {
        if (section!.getBoundingClientRect().top <= 120) current = section!;
      }

      if (current?.id) setActive(`#${current.id}`);
    };

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 z-50 w-full animate-slide-down border-b border-pink-dark bg-dark-header/90 backdrop-blur-md">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => goTo("#about")}
            className="animate-fade-in-left bg-gradient-to-r from-first-color to-second-color bg-clip-text text-2xl font-bold text-transparent"
          >
            {profile.name}
          </button>

          <ul className="hidden space-x-8 md:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <button
                  onClick={() => goTo(item.href)}
                  className={`transition-colors duration-300 hover:text-first-color ${
                    active === item.href ? "text-first-color" : "text-white"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <button className="p-2 text-white md:hidden" onClick={() => setOpen((value) => !value)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {open && (
          <div className="mt-4 border-t border-pink-dark pt-4 md:hidden">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => goTo(item.href)}
                className="block w-full py-3 text-left text-gray-300 transition-colors hover:text-first-color"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}

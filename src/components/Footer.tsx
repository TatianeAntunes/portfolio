import { profile } from "../data/portfolio";
import { icons } from "./icons";
import type { ReactNode } from "react";

export function Footer() {
  const { Github, Heart, Instagram, Linkedin } = icons;

  return (
    <footer className="border-t border-pink-dark bg-dark-header py-12">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-first-color to-second-color bg-clip-text text-2xl font-bold text-transparent">
              {profile.name}
            </div>
            <p className="text-sm leading-relaxed text-gray-300">
              {profile.role} apaixonada por criar experiências digitais incríveis e funcionais. Sempre em busca de novos
              desafios e aprendizados.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-white">Links Rápidos</h3>
            <nav className="flex flex-col space-y-2">
              <a className="text-sm text-gray-300 transition-colors hover:text-first-color" href="#about">
                Sobre Mim
              </a>
              <a className="text-sm text-gray-300 transition-colors hover:text-first-color" href="#services">
                Serviços
              </a>
              <a className="text-sm text-gray-300 transition-colors hover:text-first-color" href="#projects">
                Projetos
              </a>
              <a className="text-sm text-gray-300 transition-colors hover:text-first-color" href="#contact">
                Contato
              </a>
            </nav>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-white">Conecte-se Comigo</h3>
            <div className="flex gap-3">
              <FooterSocial href={profile.github} label="GitHub">
                <Github size={20} />
              </FooterSocial>
              <FooterSocial href={profile.linkedin} label="LinkedIn">
                <Linkedin size={20} />
              </FooterSocial>
              <FooterSocial href={profile.instagram} label="Instagram">
                <Instagram size={20} />
              </FooterSocial>
            </div>
            <p className="text-sm text-gray-300">{profile.email}</p>
          </div>
        </div>

        <div className="my-8 border-t border-pink-dark" />

        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-gray-400">© 2026 {profile.name}. Todos os direitos reservados.</p>
          <div className="flex items-center gap-1 text-sm text-gray-400">
            <span>Feito com</span>
            <Heart className="text-first-color" size={16} />
            <span>e muito chá e café</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterSocial({
  children,
  href,
  label,
}: {
  children: ReactNode;
  href: string;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="rounded-lg border border-pink-dark bg-dark-body p-2 transition-all duration-300 hover:border-first-color hover:text-first-color"
    >
      {children}
    </a>
  );
}

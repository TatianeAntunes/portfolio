import { profile } from "../data/portfolio";
import { icons } from "./icons";
import { useState } from "react";
import type { FormEvent, ReactNode } from "react";

export function ContactSection() {
  const { Github, Instagram, Linkedin, Mail, MapPin } = icons;

  return (
    <section id="contact" className="px-4 py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            Entre em <span className="text-first-color">Contato</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-300">
            Precisa de um site novo, de uma loja virtual ou de automatizar processos do dia a dia? Me conta os
            detalhes e vamos ver juntos como tirar isso do papel.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">Vamos trabalhar juntos!</h3>
            <p className="leading-relaxed text-gray-300">
              Seja qual for o projeto, gosto de entender bem o problema antes de sair codando — isso evita retrabalho
              e garante que a solução realmente resolve o que você precisa. Se preferir, me chama direto pelos
              contatos abaixo.
            </p>

            <div className="space-y-4">
              <ContactCard icon={<Mail size={24} />} title="Email">
                <a href={`mailto:${profile.email}`} className="hover:text-first-color">
                  {profile.email}
                </a>
              </ContactCard>
              <ContactCard icon={<MapPin size={24} />} title="Localização">
                {profile.location}
              </ContactCard>
            </div>

            <div>
              <h4 className="mb-4 font-semibold text-white">Me siga nas redes sociais:</h4>
              <div className="flex gap-4">
                <SocialLink href={profile.github} label="GitHub">
                  <Github size={24} />
                </SocialLink>
                <SocialLink href={profile.linkedin} label="LinkedIn">
                  <Linkedin size={24} />
                </SocialLink>
                <SocialLink href={profile.instagram} label="Instagram">
                  <Instagram size={24} />
                </SocialLink>
              </div>
            </div>
          </div>

          <div className="self-start rounded-2xl border border-pink-dark bg-gradient-to-br from-dark-header to-dark-body p-8">
            <h3 className="mb-4 text-2xl font-bold text-white">Pronta para o próximo desafio!</h3>
            <p className="mb-8 leading-relaxed text-gray-300">
              Me conta os detalhes do seu projeto no formulário abaixo e retorno o quanto antes.
            </p>
            <WhatsappForm />
            <a
              href="#projects"
              className="mt-4 inline-block text-sm text-gray-300 transition-colors hover:text-first-color"
            >
              Ou veja meus projetos primeiro →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  children,
  icon,
  title,
}: {
  children: ReactNode;
  icon: ReactNode;
  title: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-pink-dark bg-dark-header p-4 transition-all duration-300 hover:border-first-color">
      <div className="text-first-color">{icon}</div>
      <div>
        <h4 className="font-semibold text-white">{title}</h4>
        <p className="text-gray-300">{children}</p>
      </div>
    </div>
  );
}

function WhatsappForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const text = `Olá, Tatiane! Meu nome é ${name}.\n\n${message}`;
    const url = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="contact-name" className="mb-1 block text-sm font-semibold text-white">
          Nome
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Seu nome"
          className="w-full rounded-lg border border-pink-dark bg-dark-body px-4 py-3 text-white placeholder:text-gray-500 focus:border-first-color focus:outline-none"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1 block text-sm font-semibold text-white">
          Detalhes do projeto
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Me conta um pouco sobre o que você precisa"
          className="w-full resize-none rounded-lg border border-pink-dark bg-dark-body px-4 py-3 text-white placeholder:text-gray-500 focus:border-first-color focus:outline-none"
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-full bg-gradient-to-r from-first-color to-color-pink px-8 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-first-color/30"
      >
        Enviar no WhatsApp
      </button>
    </form>
  );
}

function SocialLink({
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
      className="rounded-xl border border-pink-dark bg-dark-header p-3 text-gray-300 transition-all duration-300 hover:border-first-color hover:text-first-color"
    >
      {children}
    </a>
  );
}

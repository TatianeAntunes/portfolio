import Glide from "@glidejs/glide";
import { useEffect, useRef } from "react";
import { projects } from "../data/portfolio";
import { icons } from "./icons";

export function ProjectsSection() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { ExternalLink, FileText, Github } = icons;

  useEffect(() => {
    if (!rootRef.current) return;
    const glide = new Glide(rootRef.current, {
      type: "carousel",
      startAt: 0,
      perView: 1,
      autoplay: 4000,
      gap: 20,
      hoverpause: true,
      animationDuration: 700,
    });

    glide.mount();
    return () => glide.destroy();
  }, []);

  return (
    <section id="projects" className="px-4 py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            Meus <span className="text-first-color">Projetos</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-300">
            Alguns dos projetos que desenvolvi, mostrando minhas habilidades e criatividade
          </p>
        </div>

        <div ref={rootRef} className="glide relative">
          <div className="glide__track" data-glide-el="track">
            <ul className="glide__slides">
              {projects.map((project) => (
                <li key={project.title} className="glide__slide">
                  <article className="grid items-center gap-8 lg:grid-cols-2">
                    <div className="order-2 lg:order-1">
                      <div className="group relative overflow-hidden rounded-xl">
                        <div className="aspect-video overflow-hidden rounded-xl bg-black">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                          />
                        </div>
                        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-dark-body/80 to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <div className="flex gap-4">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-full bg-dark-header p-3 text-white transition-colors hover:text-first-color"
                                aria-label={`Abrir ${project.title}`}
                              >
                                <ExternalLink size={20} />
                              </a>
                            )}
                            {project.articleUrl && (
                              <a
                                href={project.articleUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-full bg-dark-header p-3 text-white transition-colors hover:text-first-color"
                                aria-label={`Ver matéria sobre ${project.title}`}
                              >
                                <FileText size={20} />
                              </a>
                            )}
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-full bg-dark-header p-3 text-white transition-colors hover:text-first-color"
                                aria-label={`Abrir código de ${project.title}`}
                              >
                                <Github size={20} />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="order-1 space-y-6 lg:order-2">
                      <div>
                        <span className="text-sm font-semibold uppercase tracking-wide text-first-color">
                          {project.category}
                        </span>
                        <h3 className="mb-4 mt-2 text-3xl font-bold">{project.title}</h3>
                        <p className="text-lg leading-relaxed text-gray-300">{project.description}</p>
                      </div>

                      <div>
                        <h4 className="mb-3 font-semibold text-white">Tecnologias utilizadas:</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((technology) => (
                            <span
                              key={technology}
                              className="rounded-full border border-pink-dark bg-dark-header px-3 py-1 text-sm text-gray-300"
                            >
                              {technology}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4 pt-4">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full bg-gradient-to-r from-first-color to-color-pink px-6 py-3 font-semibold text-white transition-all hover:scale-105 hover:shadow-lg hover:shadow-first-color/30"
                          >
                            Ver Projeto
                          </a>
                        )}
                        {project.articleUrl && (
                          <a
                            href={project.articleUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-pink-dark px-6 py-3 font-semibold text-gray-300 transition-colors hover:border-first-color hover:text-first-color"
                          >
                            Ver Matéria
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full bg-gradient-to-r from-first-color to-color-pink px-6 py-3 font-semibold text-white transition-all hover:scale-105 hover:shadow-lg hover:shadow-first-color/30"
                          >
                            Código
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>

          <div className="glide__bullets mt-8 flex justify-center gap-3" data-glide-el="controls[nav]">
            {projects.map((project, index) => (
              <button
                key={project.title}
                className="glide__bullet h-3 w-3 rounded-full bg-gray-600 transition-all duration-300 hover:bg-first-color"
                data-glide-dir={`=${index}`}
                aria-label={`Ir para projeto ${project.title}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { services } from "../data/portfolio";
import { icons } from "./icons";

const iconMap = {
  code: icons.Code,
  globe: icons.Globe,
  paintbrush: icons.Paintbrush,
};

export function ServicesSection() {
  return (
    <section id="services" className="bg-dark-header/30 px-4 py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            Meus <span className="text-first-color">Serviços</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-300">
            Soluções completas em desenvolvimento de software para transformar suas ideias em realidade
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            return (
              <article
                key={service.title}
                className="hover-scale group animate-fade-in-up rounded-2xl border border-pink-dark bg-dark-header p-6 transition-all duration-300 hover:border-first-color"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="mb-4 flex items-center gap-4">
                  <Icon className="text-first-color transition-transform duration-300 group-hover:scale-110" size={40} />
                  <h3 className="text-xl font-bold text-white transition-colors group-hover:text-first-color">
                    {service.title}
                  </h3>
                </div>

                <p className="mb-6 leading-relaxed text-gray-300">{service.description}</p>

                <div className="space-y-3">
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-first-color">Tecnologias</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {service.technologies.map((technology) => (
                      <div key={technology} className="flex items-center gap-2 text-sm">
                        <div className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-first-color to-second-color" />
                        <span className="text-gray-400">{technology}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="mb-6 text-gray-300">Tem um projeto em mente? Vamos conversar!</p>
          <a
            href="#contact"
            className="inline-block rounded-full bg-gradient-to-r from-first-color to-color-pink px-8 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-first-color/30"
          >
            Entre em Contato
          </a>
        </div>
      </div>
    </section>
  );
}

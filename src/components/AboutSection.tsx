import { about, profile } from "../data/portfolio";
import { icons } from "./icons";
import { SectionReveal } from "./SectionReveal";

export function AboutSection() {
  const { Download, MapPin } = icons;

  return (
    <section id="about" className="px-4 py-20 md:mt-8">
      <div className="container mx-auto max-w-6xl">
        <SectionReveal className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">
            Sobre <span className="text-first-color">Mim</span>
          </h1>
        </SectionReveal>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <SectionReveal className="flex justify-center lg:justify-start">
            <div className="hover-scale relative">
              <div className="h-80 w-80 rounded-full bg-gradient-to-br from-first-color to-second-color p-1 shadow-2xl shadow-first-color/20 md:h-96 md:w-96 lg:h-[450px] lg:w-[450px]">
                <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-dark-body">
                  <img
                    src={profile.profileImage}
                    alt={`${profile.name} - ${profile.role}`}
                    className="h-[calc(100%-8px)] w-[calc(100%-8px)] rounded-full object-cover"
                  />
                </div>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal className="space-y-6" delay={150}>
            <div>
              <h2 className="mb-4 text-2xl font-bold text-first-color">{profile.role}</h2>
              <p className="mb-6 text-justify text-lg leading-relaxed text-gray-300">{about}</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="hover-lift rounded-lg border border-pink-dark bg-dark-header p-4">
                <div className="mb-2 flex items-center gap-3">
                  <MapPin className="text-first-color" size={20} />
                  <span className="font-semibold">Localização</span>
                </div>
                <p className="text-gray-300">{profile.location}</p>
              </div>

              <div className="hover-lift rounded-lg border border-pink-dark bg-dark-header p-4">
                <div className="mb-2 flex items-start gap-3">
                  <Download className="text-first-color" size={20} />
                  <span className="font-semibold">Disponibilidade para novos projetos</span>
                </div>
                <p className="text-gray-300">{profile.availability}</p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}


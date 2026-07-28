import { education } from "../data/portfolio";
import { icons } from "./icons";
import { SectionReveal } from "./SectionReveal";

export function QualificationsSection() {
  const { CheckCircle, Clock, GraduationCap, MapPin } = icons;

  return (
    <section id="qualifications" className="px-4 py-20">
      <div className="container mx-auto max-w-6xl">
        <SectionReveal className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            Minhas <span className="text-first-color">Qualificações</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-300">
            Minha jornada educacional e profissional na área de tecnologia
          </p>
        </SectionReveal>

        <div className="animate-fade-in space-y-8">
          <h3 className="mb-8 flex items-center justify-center gap-2 bg-gradient-to-r from-first-color to-second-color bg-clip-text text-center text-2xl font-bold text-transparent md:text-3xl">
            <GraduationCap className="text-first-color" size={28} />
            Formação Acadêmica
          </h3>
          <div className="grid gap-6 md:grid-cols-2">
            {education.map((item, index) => (
              <SectionReveal key={item.title} delay={index * 100}>
                <article className="group relative flex h-full flex-col rounded-2xl border border-pink-dark bg-gradient-to-br from-dark-header to-dark-body p-6 transition-all duration-500 hover:-translate-y-2 hover:border-first-color hover:shadow-2xl hover:shadow-first-color/20">
                  <div className="absolute -top-3 right-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                        item.status === "Concluído"
                          ? "bg-emerald-600 text-white shadow-lg shadow-emerald-500/30"
                          : "animate-pulse bg-first-color text-white shadow-lg shadow-first-color/30"
                      }`}
                    >
                      {item.status === "Concluído" ? <CheckCircle size={12} /> : <Clock size={12} />}
                      {item.status}
                    </span>
                  </div>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-first-color shadow-lg shadow-first-color/30 transition-transform duration-300 group-hover:scale-110">
                    <GraduationCap className="text-white" size={24} />
                  </div>
                  <h4 className="mb-3 text-lg font-bold text-white transition-colors group-hover:text-first-color">
                    {item.title}
                  </h4>
                  <p className="mb-4 flex items-center gap-2 font-semibold text-first-color">
                    <GraduationCap size={16} />
                    {item.institution}
                  </p>
                  <p className="mb-4 flex items-center gap-2 text-sm text-gray-400">
                    <MapPin className="text-second-color" size={14} />
                    {item.location}
                  </p>
                  <div className="mb-4 h-px bg-gradient-to-r from-transparent via-pink-dark to-transparent" />
                  <p className="text-sm leading-relaxed text-gray-300">{item.description}</p>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

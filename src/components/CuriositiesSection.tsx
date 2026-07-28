import { curiosities, curiosityImages, curiosityText, galleryImages, profile } from "../data/portfolio";
import { icons } from "./icons";

const galleryGradients = [
  "from-first-color to-color-pink",
  "from-dark-blue-200 to-dark-purple",
  "from-second-color to-first-color",
  "from-dark-purple to-color-pink",
  "from-color-pink to-second-color",
];

const iconMap = {
  camera: icons.Camera,
  cup: icons.Coffee,
  gamepad: icons.Gamepad2,
  heart: icons.Heart,
  music: icons.Music,
  palette: icons.Palette,
};

export function CuriositiesSection() {
  return (
    <section id="curiosities" className="bg-dark-header/30 px-4 py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            <span className="text-first-color">Curiosidades</span> sobre mim
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-300">
            Um pouco mais sobre quem sou além do código
          </p>
        </div>

        <div className="mb-16 grid items-start gap-10 lg:grid-cols-4">
          <div className="mx-auto w-full max-w-[220px] space-y-4 lg:col-span-1">
            <ImageTile image={curiosityImages[0]} className="aspect-[4/3] from-first-color to-color-pink" />
            <ImageTile image={curiosityImages[1]} className="aspect-[3/4] from-dark-blue-200 to-dark-purple" />
            <ImageTile image={curiosityImages[2]} className="aspect-[4/3] from-second-color to-first-color" />
            <ImageTile image={curiosityImages[3]} className="aspect-[4/3] from-dark-purple to-color-pink" />
          </div>

          <div className="columns-1 gap-8 lg:col-span-3 lg:columns-2 xl:columns-3">
            {curiosityText.map((paragraph) => (
              <p key={paragraph} className="mb-5 break-inside-avoid text-justify text-base leading-relaxed text-gray-300">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {curiosities.map((curiosity) => {
            const Icon = iconMap[curiosity.icon as keyof typeof iconMap];
            return (
              <article
                key={curiosity.title}
                className="group rounded-xl border border-pink-dark bg-dark-header p-6 transition-all duration-300 hover:border-first-color"
              >
                <Icon className="mb-4 text-first-color transition-transform duration-300 group-hover:scale-110" size={40} />
                <h3 className="mb-2 text-lg font-bold text-white">{curiosity.title}</h3>
                <p className="text-sm text-gray-300">{curiosity.description}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-16">
          <h3 className="mb-8 text-center text-2xl font-bold text-white">
            Mais um pouco do meu dia a dia
          </h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {galleryImages.map((image, index) => (
              <ImageTile
                key={image.src}
                image={image}
                className={`aspect-square ${galleryGradients[index % galleryGradients.length]}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="mx-auto max-w-4xl rounded-2xl bg-gradient-to-r from-first-color to-second-color p-0.5">
            <div className="rounded-2xl bg-dark-body p-8">
              <blockquote className="text-xl font-light leading-relaxed text-white md:text-2xl">
                “Escrevo código como quem conta histórias: com intenção, com cuidado e com a certeza de que cada detalhe
                importa. Bugs aparecem, refatorações acontecem, mas a narrativa segue. E a cada capítulo, a
                desenvolvedora que sou hoje já superou a de ontem.”
              </blockquote>
              <cite className="mt-4 block font-semibold text-first-color">— {profile.name}</cite>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImageTile({
  className,
  image,
}: {
  className: string;
  image: { src: string; alt: string };
}) {
  return (
    <div
      className={`hover-scale rounded-2xl bg-gradient-to-br p-1.5 shadow-lg shadow-black/40 ${className}`}
    >
      <div className="h-full w-full overflow-hidden rounded-xl border border-white/10 bg-dark-body">
        <img src={image.src} alt={image.alt} className="h-full w-full rounded-xl object-cover" />
      </div>
    </div>
  );
}

const featuredProjects = [
  {
    id: 1,
    image:
      "https://res.cloudinary.com/dajnn3jbw/image/upload/v1769444800/labs/Experiment_Video_Showcase_flpqko.gif",
  },
  {
    id: 2,
    image:
      "https://res.cloudinary.com/dajnn3jbw/image/upload/v1769445250/labs/Experiment_Video_Showcase_1_qufjq8.gif",
  },
  {
    id: 3,
    image:
      "https://res.cloudinary.com/dajnn3jbw/image/upload/v1769445913/labs/Experiment_Video_Showcase_bymec9.gif",
  },
  {
    id: 4,
    image:
      "https://res.cloudinary.com/dajnn3jbw/image/upload/v1771019792/linea-pantheon_osxlo7.png",
  },
];

export function Hero() {
  return (
    <section className="mx-auto max-w-250 px-6 pb-16 pt-12 md:pt-16">
      <div className="max-w-4xl">
        <h1 className="text-2xl leading-tight tracking-tight text-foreground md:text-[2rem]">
          A personal lab for exploring interaction, animation, typography, and
          visual systems on the web.
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          I bring sophisticated ideas to life with research, design, and
          engineering.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {featuredProjects.map((p) => (
          <div key={p.id} className="group cursor-pointer">
            <div className="overflow-hidden">
              {/** biome-ignore lint/performance/noImgElement: false positive */}
              <img
                src={p.image}
                alt={`Featured project ${p.id}`}
                className="w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            {/* <p className="mt-3 text-xs text-muted-foreground">{p.title}</p> */}
          </div>
        ))}
      </div>
    </section>
  );
}

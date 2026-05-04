import Link from "next/link";

const projects = [
  {
    id: 1,
    image:
      "https://res.cloudinary.com/dajnn3jbw/image/upload/v1769444800/labs/Experiment_Video_Showcase_flpqko.gif",
    href: "",
  },
  {
    id: 2,
    image:
      "https://res.cloudinary.com/dajnn3jbw/image/upload/v1769445250/labs/Experiment_Video_Showcase_1_qufjq8.gif",
    href: "",
  },
  {
    id: 3,
    image:
      "https://res.cloudinary.com/dajnn3jbw/image/upload/v1769445913/labs/Experiment_Video_Showcase_bymec9.gif",
    href: "",
  },
  {
    id: 4,
    image:
      "https://res.cloudinary.com/dajnn3jbw/image/upload/v1771019792/linea-pantheon_osxlo7.png",
    href: "https://linea.studio21.studio",
  },
  {
    id: 5,
    image:
      "https://res.cloudinary.com/dajnn3jbw/image/upload/v1769470889/labs/Experiment_Video_Showcase_ufmt3s.gif",
    href: "",
  },
  {
    id: 6,
    image:
      "https://res.cloudinary.com/dajnn3jbw/image/upload/v1771022964/Experiment_Video_Showcase_2_elq7nh.gif",
    href: "",
  },
  {
    id: 7,
    image:
      "https://res.cloudinary.com/dajnn3jbw/video/upload/v1777900926/labs/Experiment_Video_Showcase_yemcct.mp4",
    href: "",
  },
];

export function Project() {
  return (
    <section id="work" className="px-3 py-16">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((src, i) => {
          const isVideo = src.image.match(/\.(mp4|webm|ogg)$/i) || src.image.includes("/video/");
          
          return (
            <Link
              key={src.id}
              href={src.href}
              target="_blank"
              className="overflow-hidden"
            >
              {isVideo ? (
                <video
                  src={src.image}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              ) : (
                /* biome-ignore lint/performance/noImgElement: false positive */
                <img
                  src={src.image}
                  alt={`Project ${i + 1}`}
                  className="w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                  loading="lazy"
                />
              )}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

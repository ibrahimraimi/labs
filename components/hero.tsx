"use client";

import { motion, Variants } from "framer-motion";
import { Media } from "./media";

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
      "https://res.cloudinary.com/dajnn3jbw/image/upload/v1777902258/labs/Experiment_Video_Showcase_erpvln.gif",
  },
];

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Hero() {
  return (
    <section className="mx-auto max-w-250 px-6 pb-16 pt-12 md:pt-16">
      <div className="max-w-4xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-2xl leading-tight tracking-tight text-foreground md:text-[2rem]"
        >
          A personal lab for exploring interaction, animation, typography, and
          visual systems on the web.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="mt-3 text-sm text-muted-foreground"
        >
          I bring sophisticated ideas to life with research, design, and
          engineering.
        </motion.p>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2"
      >
        {featuredProjects.map((p) => (
          <motion.div key={p.id} variants={item} className="group cursor-pointer">
            <Media 
              src={p.image} 
              alt={`Featured project ${p.id}`} 
              autoPlayOnHover={false}
              className="aspect-4/3"
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}



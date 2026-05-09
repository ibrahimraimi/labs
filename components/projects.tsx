"use client";

import Link from "next/link";
import { projects } from "@/libs/data";
import { Media } from "./media";
import { motion, Variants } from "framer-motion";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function Project() {
  return (
    <section id="work" className="px-3 py-16">
      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((src, i) => (
          <motion.div key={src.id} variants={item}>
            <Link
              href={src.href}
              target={src.href ? "_blank" : undefined}
              className="block group"
            >
              <Media 
                src={src.image} 
                alt={`Project ${i + 1}`}
                autoPlayOnHover={true}
              />
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}


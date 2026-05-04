"use client";

import { motion } from "framer-motion";

export function Statement() {
  return (
    <section id="about" className="bg-[#F8F8F8] py-20 md:py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mx-auto max-w-250 px-6 text-start"
      >
        <h2 className="text-xl tracking-tight text-foreground md:text-2xl">
          I craft products that{" "}
          <span className="underline underline-offset-4">speak</span> for
          themselves.
        </h2>
        <p className="mx-auto mt-4 text-[16px] text-[#4e4e4e]">
          I solve the right problems, define strong identities, and build
          quickly, iteratively, and meticulously.
        </p>
      </motion.div>
    </section>
  );
}


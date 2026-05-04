"use client";

import { cn } from "@/libs/utils";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

interface MediaProps {
  src: string;
  alt: string;
  className?: string;
  autoPlayOnHover?: boolean;
}

export function Media({ src, alt, className, autoPlayOnHover = true }: MediaProps) {
  const [isHovered, setIsHovered] = useState(false);
  const isVideo = src.match(/\.(mp4|webm|ogg)$/i) || src.includes("/video/");

  return (
    <motion.div
      className={cn("relative overflow-hidden w-full aspect-video bg-muted/20", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {isVideo ? (
        <video
          src={src}
          autoPlay={!autoPlayOnHover}
          loop
          muted
          playsInline
          controls={false}
          className={cn(
            "w-full h-full object-cover transition-transform duration-500",
            isHovered ? "scale-105" : "scale-100"
          )}
          ref={(el) => {
            if (el && autoPlayOnHover) {
              if (isHovered) {
                el.play().catch(() => {});
              } else {
                el.pause();
                el.currentTime = 0;
              }
            }
          }}
        />
      ) : (
        <div className="relative w-full h-full">
          <img
            src={src}
            alt={alt}
            className={cn(
              "w-full h-full object-cover transition-transform duration-500",
              isHovered ? "scale-105" : "scale-100"
            )}
            loading="lazy"
          />
        </div>
      )}
      
      {/* Subtle overlay */}
      <div className={cn(
        "absolute inset-0 bg-black/0 transition-colors duration-300 pointer-events-none",
        isHovered ? "bg-black/5" : "bg-black/0"
      )} />
    </motion.div>
  );
}

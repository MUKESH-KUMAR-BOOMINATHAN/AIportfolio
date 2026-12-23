"use client";

import React from "react";
import { motion } from "framer-motion";
import ExperienceCard from "@/components/ui/cards/ExperienceCard";
import { EXPERIENCES } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="py-16 md:py-24 px-4 md:px-8 w-full bg-black text-white">
      <div className="max-w-7xl mx-auto">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-16 border-b-2 border-white/20 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <h2 className="text-5xl md:text-7xl font-heading font-black uppercase tracking-tighter">
            Work <br /> <span className="text-accent">Experience</span>
          </h2>
          <p className="text-muted max-w-sm text-sm uppercase font-bold tracking-widest leading-relaxed">
            I started with product pages and APIs at CurrentEdge. At Prodapt, I built a tool to help review insurance claims.
          </p>
        </motion.div>

        <div className="space-y-8">
          {EXPERIENCES.map((exp, idx) => (
            <ExperienceCard key={idx} experience={exp} idx={idx} />
          ))}
        </div>

      </div>
    </section>
  );
}

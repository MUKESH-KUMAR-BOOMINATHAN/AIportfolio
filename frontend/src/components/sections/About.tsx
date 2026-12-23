"use client";

import React from "react";
import Image from "next/image";
import { Download } from "lucide-react";
import { motion } from "framer-motion";
import { PROJECTS } from "@/data/projects";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const STATS = [
  { to: PROJECTS.length, suffix: "", decimals: 0, label: "Projects" },
  { to: 2, suffix: "", decimals: 0, label: "Internships" },
  { to: 8.32, suffix: "", decimals: 2, label: "CGPA" },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 md:py-28 px-4 md:px-8 w-full bg-black text-white border-t border-white/10 overflow-hidden"
    >
      <div aria-hidden className="absolute top-1/3 -right-40 w-[420px] h-[420px] rounded-full bg-accent/15 blur-[130px]" />

      <div className="relative max-w-7xl mx-auto flex flex-col lg:flex-row gap-14 lg:gap-24 items-center">
        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full max-w-sm lg:max-w-none lg:w-5/12 relative group"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-accent to-[#7a0f09] aspect-[4/5]">
            {/* oversized outline word behind the portrait */}
            <span
              aria-hidden
              className="absolute -left-2 top-[6%] font-heading font-black uppercase leading-none tracking-tighter text-transparent text-[7.5rem] sm:text-[9rem] lg:text-[10rem] [-webkit-text-stroke:2px_rgba(255,255,255,0.35)] group-hover:[-webkit-text-stroke:2px_rgba(255,255,255,0.7)] transition-all duration-500 select-none"
            >
              Hello
            </span>
            <div aria-hidden className="absolute inset-0 bg-grid opacity-40" />
            <Image
              src="/profile-bust-v2.webp"
              alt="Mukeshkumar Boominathan"
              fill
              sizes="(max-width: 1024px) 384px, 520px"
              className="object-cover object-[50%_0%] origin-bottom group-hover:scale-105 transition-transform duration-700 ease-out drop-shadow-[0_0_30px_rgba(0,0,0,0.5)]"
            />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/70 to-transparent" />
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="w-full lg:w-7/12 space-y-10"
        >
          <div className="space-y-6">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-accent">01 — Introduction</p>
            <h2 className="text-5xl md:text-7xl font-heading font-black uppercase tracking-tighter leading-[0.95]">
              About <span className="text-accent">me</span>
            </h2>
            <p className="text-muted text-base md:text-lg leading-relaxed font-medium max-w-2xl">
              I’m Mukesh, a software developer based in Chennai. In college, I wrote a Python script
              because I was tired of renaming hundreds of event photos by hand. I still like building
              things that make everyday tasks a little easier.
            </p>
            <p className="text-muted text-base md:text-lg leading-relaxed font-medium max-w-2xl">
              I built Cashthenics for my roommate so he could see how much he could spend each day
              after paying rent and mess fees. When he tried it, he asked, “Can I see my numbers
              without internet?” While testing offline access, I found a bug that erased the data as soon as I saved it.
            </p>
            <p className="text-muted text-base md:text-lg leading-relaxed font-medium max-w-2xl">
              I’m also happy behind a mic. In college, I hosted College Day and Pongal celebrations,
              debated at Milan and wrote a script for the stage.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-xl">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-4 sm:p-5 hover:border-accent/70 transition-colors"
              >
                <div className="text-3xl sm:text-4xl font-heading font-black text-white">
                  <AnimatedCounter to={s.to} suffix={s.suffix} decimals={s.decimals} />
                </div>
                <div className="mt-1 text-[10px] uppercase font-bold tracking-widest text-muted">{s.label}</div>
              </motion.div>
            ))}
          </div>

          <a
            href="/resume.pdf"
            download="Mukeshkumar_Boominathan_Resume.pdf"
            className="group inline-flex items-center gap-4 border-2 border-white rounded-full px-8 py-4 text-xs font-black uppercase tracking-widest hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <span>Download Resume</span>
            <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

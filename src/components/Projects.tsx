"use client";

import { motion } from "framer-motion";
import { ExternalLink, BookOpen } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-mono text-white">
              <span className="text-accent">02.</span> Featured Project
            </h2>
            <div className="h-px bg-white/10 flex-grow max-w-xs" />
          </div>
        </motion.div>

        {/* Featured Project: Picnic Store Intelligence */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          {/* Project Preview */}
          <div className="lg:col-span-7 relative h-[360px] md:h-[440px] rounded-xl overflow-hidden group border border-white/10 hover:border-accent/50 transition-colors shadow-2xl shadow-accent/5">
            {/* Window header */}
            <div className="absolute top-0 left-0 right-0 z-20 bg-[#161616] border-b border-white/5 px-4 py-2.5 flex items-center gap-2 min-w-0">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57] shrink-0" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e] shrink-0" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#28c840] shrink-0" />
              <span className="ml-2 text-xs font-mono text-gray-500 hidden sm:inline shrink-0">Store Layout &amp; Ranking Engine</span>
              <span className="ml-auto text-xs font-mono text-accent/70 truncate">picnic-store-intelligence.vercel.app</span>
            </div>

            {/* Interactive Preview Frame */}
            <div className="absolute inset-0 pt-[38px]">
              <iframe
                src="https://picnic-store-intelligence.vercel.app"
                title="Picnic Store Intelligence Live Demo"
                className="w-full h-full border-0 pointer-events-none"
                loading="lazy"
                sandbox="allow-scripts allow-same-origin"
              />
            </div>

            {/* Hover overlay with action */}
            <div className="absolute inset-0 pt-[38px] bg-gradient-to-t from-[#0a0a0a]/90 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 gap-3">
              <a
                href="https://picnic-store-intelligence.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-black font-mono text-sm font-bold rounded-md hover:bg-accent/90 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Open Live Demo
              </a>
              <a
                href="https://picnic-store-intelligence-production.up.railway.app/swagger-ui.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-card border border-white/10 text-white font-mono text-sm rounded-md hover:border-accent transition-colors"
              >
                <BookOpen className="w-4 h-4 text-accent" />
                Swagger Docs
              </a>
            </div>
          </div>

          {/* Project Content */}
          <div className="lg:col-span-5 lg:text-right relative z-20 flex flex-col items-start lg:items-end">
            <p className="text-accent font-mono text-sm mb-2">Featured Architectural Prototype</p>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-200 mb-6 hover:text-accent transition-colors">
              <a href="https://picnic-store-intelligence.vercel.app" target="_blank" rel="noopener noreferrer">
                Picnic Store Intelligence
              </a>
            </h3>
            
            <div className="bg-card p-6 md:p-8 rounded-xl shadow-2xl border border-white/5 mb-6 text-left w-full lg:-ml-12 hover:border-accent/30 transition-colors">
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                A live full-stack architectural prototype demonstrating two core ideas from Picnic&apos;s <span className="text-accent">Page Platform</span> engineering series: server-driven UI layout control and per-customer section ranking. Implemented a transparent weighted scoring formula based on purchase frequency, recency, and time-of-day signals to dynamically personalize storefront layouts with zero hardcoded frontend logic.
              </p>
            </div>

            <ul className="flex flex-wrap gap-3 text-xs font-mono text-gray-400 mb-8 lg:justify-end">
              <li className="px-2.5 py-1 bg-white/5 rounded border border-white/5">Java 21</li>
              <li className="px-2.5 py-1 bg-white/5 rounded border border-white/5">Spring Boot 3.2</li>
              <li className="px-2.5 py-1 bg-white/5 rounded border border-white/5">PostgreSQL</li>
              <li className="px-2.5 py-1 bg-white/5 rounded border border-white/5">Supabase</li>
              <li className="px-2.5 py-1 bg-white/5 rounded border border-white/5">Railway</li>
              <li className="px-2.5 py-1 bg-white/5 rounded border border-white/5">Vercel</li>
            </ul>

            <div className="flex flex-wrap items-center gap-3">
              <a 
                href="https://picnic-store-intelligence.vercel.app" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent/10 text-accent border border-accent/30 rounded-md font-mono text-sm hover:bg-accent/20 hover:border-accent/60 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
              <a 
                href="https://picnic-store-intelligence-production.up.railway.app/swagger-ui.html" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-card text-gray-300 border border-white/10 rounded-md font-mono text-sm hover:text-accent hover:border-accent/50 transition-all"
              >
                <BookOpen className="w-4 h-4" />
                API Docs
              </a>
              <a 
                href="https://github.com/Vinu2111/picnic-store-intelligence" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-card text-gray-300 border border-white/10 rounded-md font-mono text-sm hover:text-accent hover:border-accent/50 transition-all"
              >
                <FaGithub className="w-4 h-4" />
                GitHub
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

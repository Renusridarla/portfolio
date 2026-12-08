import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Sparkles, CheckCircle2, Play, Calendar } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto space-y-14">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/40 border border-purple-500/20 text-xs font-mono text-purple-300"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>FEATURED WORK</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            AI & <span className="text-gradient-purple">Full-Stack Projects</span>
          </motion.h2>

          <p className="text-slate-400 text-sm max-w-2xl mx-auto">
            Explore live deployed web applications and GitHub source code repositories side by side.
          </p>
        </div>

        {/* Side-by-Side 3-Column Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="glass-panel glass-panel-hover rounded-3xl overflow-hidden border border-purple-500/20 hover:border-purple-400/60 shadow-2xl flex flex-col group"
            >
              {/* Top Image Preview - Direct Link to Live App */}
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative aspect-[16/10] overflow-hidden bg-purple-950/40 group/img cursor-pointer shrink-0"
                title={`Open Live Demo: ${project.title}`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top group-hover/img:scale-105 transition-transform duration-700 opacity-90 group-hover/img:opacity-100"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d071a] via-transparent to-transparent opacity-85" />

                {/* Hover Overlay Badge */}
                <div className="absolute inset-0 bg-purple-950/55 backdrop-blur-[2px] opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-semibold text-xs">
                  <span className="px-4 py-2 rounded-xl bg-purple-600/90 border border-purple-300/40 shadow-[0_0_25px_rgba(168,85,247,0.7)] flex items-center gap-2">
                    <Play className="w-3.5 h-3.5 fill-white" /> Open Live Application
                  </span>
                </div>

                {/* Top Badges */}
                <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
                  {project.badge && (
                    <span className="px-2.5 py-1 text-[11px] font-mono font-bold rounded-full bg-black/75 backdrop-blur-md text-purple-300 border border-purple-500/40 shadow-lg">
                      {project.badge}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono font-medium rounded-full bg-black/75 backdrop-blur-md text-slate-300 border border-purple-500/30">
                    <Calendar className="w-3 h-3 text-purple-400" />
                    {project.date}
                  </span>
                </div>
              </a>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1 justify-between space-y-5">
                <div className="space-y-4">
                  {/* Title & Subtitle */}
                  <div className="space-y-1">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block group/title"
                    >
                      <h3 className="text-xl font-extrabold text-white group-hover/title:text-purple-300 transition-colors flex items-center gap-1.5">
                        <span>{project.title}</span>
                        <ExternalLink className="w-4 h-4 text-purple-400 opacity-75 group-hover/title:opacity-100 transition-opacity shrink-0" />
                      </h3>
                    </a>
                    <p className="text-xs font-mono text-purple-400">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights List */}
                  <div className="space-y-2 pt-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-purple-400 font-semibold block">
                      Key Highlights
                    </span>
                    <div className="space-y-1.5">
                      {project.highlights.map((item) => (
                        <div key={item} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                          <span className="leading-snug">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Tech Stack & Action Links */}
                <div className="space-y-4 pt-3 border-t border-purple-500/15 mt-auto">
                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[10px] font-mono font-medium rounded-md bg-purple-950/60 border border-purple-500/25 text-purple-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Side-by-Side Direct Action Links: Live Link & GitHub */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-violet-700 hover:from-purple-500 hover:to-violet-600 border border-purple-400/40 text-xs font-semibold text-white transition-all duration-300 shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] active:scale-95"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-purple-200 shrink-0" />
                      <span>Live Link</span>
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-purple-900/30 hover:bg-purple-800/50 border border-purple-500/30 hover:border-purple-400/50 text-xs font-semibold text-slate-200 hover:text-white transition-all duration-300 active:scale-95"
                    >
                      <Github className="w-3.5 h-3.5 text-purple-300 shrink-0" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

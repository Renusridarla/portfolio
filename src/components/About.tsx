import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Compass, Code, Brain, Server, Terminal, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO, EDUCATION } from '../data/portfolioData';

export const About: React.FC = () => {
  const interestIcons = [
    { name: "Data Analytics & SQL", icon: Server, color: "text-purple-400" },
    { name: "AI & LLM Workflows", icon: Brain, color: "text-violet-400" },
    { name: "Full-Stack Development", icon: Code, color: "text-indigo-400" },
    { name: "Structured Problem-Solving", icon: Terminal, color: "text-emerald-400" },
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/40 border border-purple-500/20 text-xs font-mono text-purple-300"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>ABOUT ME</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            Academic Foundation & <span className="text-gradient-purple">Technical Focus</span>
          </motion.h2>
        </div>

        {/* Main 3-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Column 1: Featured Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 glass-panel rounded-3xl p-6 border border-purple-500/20 flex flex-col items-center justify-between text-center space-y-5 relative overflow-hidden group"
          >
            <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-purple-600/20 via-purple-900/10 to-transparent pointer-events-none" />

            <div className="relative w-44 h-56 sm:w-48 sm:h-60 rounded-2xl overflow-hidden border-2 border-purple-400/40 shadow-[0_0_30px_rgba(168,85,247,0.3)] bg-[#0c061d] mt-2 group-hover:border-purple-300/70 transition-all duration-300">
              <img
                src="/profile.jpg"
                alt="Darla Renusri Headshot"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c061d]/80 via-transparent to-transparent" />
            </div>

            <div className="space-y-1 z-10 w-full">
              <h3 className="text-xl font-extrabold text-white tracking-wide">{PERSONAL_INFO.name}</h3>
              <p className="text-xs font-mono text-purple-400 font-semibold">{PERSONAL_INFO.headline}</p>

              <div className="pt-2 flex items-center justify-center gap-2 text-[11px] font-mono text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-purple-400" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>

            <div className="w-full p-3 rounded-2xl bg-purple-950/40 border border-purple-500/20 text-[11px] font-mono text-emerald-400 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Open to Analyst & Engineering Roles</span>
            </div>
          </motion.div>

          {/* Column 2: Education Card (B.Tech & Intermediate) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-4 glass-panel rounded-3xl p-6 sm:p-7 space-y-5 flex flex-col justify-between border border-purple-500/20 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-purple-900/40 border border-purple-500/30 flex items-center justify-center text-purple-300 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-purple-400">ACADEMIC RECORD</span>
                  <h3 className="text-lg font-bold text-white">Education</h3>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="bg-purple-950/35 border border-purple-500/20 p-4 rounded-2xl space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 text-[10px] font-mono font-semibold rounded-full bg-purple-900/40 border border-purple-500/25 text-purple-300">
                        {edu.timeline}
                      </span>
                      <span className="text-xs font-extrabold text-emerald-300">
                        {edu.scoreLabel}: {edu.scoreValue}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white leading-snug">
                      {edu.degree}
                    </h4>
                    <p className="text-xs text-purple-200/80">
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-300/80 leading-relaxed border-t border-purple-500/10 pt-3">
              Consistent academic excellence across B.Tech CSE and Intermediate MPC while building analytical and full-stack software solutions.
            </p>
          </motion.div>

          {/* Column 3: Core Technical Focus & Quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-4 glass-panel rounded-3xl p-6 sm:p-7 space-y-5 flex flex-col justify-between border border-purple-500/20"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-900/40 border border-purple-500/30 flex items-center justify-center text-purple-300">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">Core Focus Areas</h3>
              </div>

              <p className="text-xs text-slate-300/80 leading-relaxed">
                {PERSONAL_INFO.careerGoal}
              </p>
            </div>

            {/* Interest Badges Grid */}
            <div className="grid grid-cols-1 gap-2 pt-1">
              {interestIcons.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.name}
                    whileHover={{ scale: 1.02, x: 2 }}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl bg-purple-950/30 border border-purple-500/15 hover:border-purple-400/35 transition-all duration-300"
                  >
                    <div className={`p-1.5 rounded-lg bg-purple-900/40 border border-purple-500/20 ${item.color}`}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs font-semibold text-slate-200">{item.name}</span>
                  </motion.div>
                );
              })}
            </div>

            {/* Quick quote box */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-purple-950/40 to-violet-950/40 border border-purple-500/20 flex items-start gap-2.5">
              <Award className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
              <p className="text-[11px] text-purple-200/90 leading-relaxed italic">
                "Applying analytical rigor, SQL & Python data workflows, and Agile execution to solve real-world business problems."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

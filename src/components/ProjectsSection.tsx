import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS_LIST } from '../data/projects';

export const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <p className="font-mono-tech text-xs font-semibold tracking-[0.16em] text-[#1451F5] uppercase">
            02 / SELECTED WORK
          </p>
          <h2 className="font-serif-editorial mt-3 text-3xl font-bold tracking-[-0.02em] text-[#071536] sm:text-4xl lg:text-[44px]">
            Intelligent Systems. Real Solutions.
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[#53617A] sm:text-[16.5px]">
            A selection of practical AI applications combining machine learning, computer vision,
            secure development, and real-world problem-solving.
          </p>
        </motion.div>

        <div className="mt-12 space-y-10">
          {PROJECTS_LIST.map((project, index) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeOut' }}
              className="glass-panel overflow-hidden rounded-[28px] p-5 sm:p-7 lg:p-8"
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                {/* Project Screenshot Thumbnail */}
                <Link
                  to={project.route}
                  className={`group relative block overflow-hidden rounded-2xl border border-[#D7E1F2] bg-white shadow-[0_14px_34px_-12px_rgba(7,21,54,0.14)] lg:col-span-6 ${
                    index % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                  aria-label={`View ${project.shortTitle} case study`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEF3FC]">
                    <img
                      src={project.thumbnail}
                      alt={project.thumbnailAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071536]/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#071536] opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#1451F5]" aria-hidden="true" />
                  </span>
                </Link>

                {/* Project Editorial Details */}
                <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <p className="font-mono-tech text-[11.5px] font-semibold tracking-[0.12em] text-[#1451F5] uppercase">
                    {project.category}
                  </p>

                  <h3 className="font-serif-editorial mt-2.5 text-2xl font-bold leading-snug tracking-tight text-[#071536] sm:text-[28px]">
                    <Link
                      to={project.route}
                      className="transition-colors hover:text-[#1451F5]"
                    >
                      {project.fullTitle}
                    </Link>
                  </h3>

                  <p className="mt-4 text-[15px] leading-[1.7] text-[#53617A] sm:text-[15.5px]">
                    {project.shortDescription}
                  </p>

                  {/* Technology Stack Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#D7E1F2] bg-white/85 px-3 py-1 font-mono-tech text-xs font-medium text-[#1E2B4D]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      to={project.route}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#071536] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(7,21,54,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0F2458]"
                    >
                      <span>View Project</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[#D7E1F2] bg-white/90 px-4 py-3 text-sm font-semibold text-[#0B1535] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A3C5F5] hover:bg-white"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#1451F5]" aria-hidden="true" />
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[#D7E1F2] bg-white/90 px-4 py-3 text-sm font-semibold text-[#0B1535] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A3C5F5] hover:bg-white"
                    >
                      <Github className="h-4 w-4 text-[#0B1535]" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

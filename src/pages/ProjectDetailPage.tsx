import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bot,
  CheckCircle2,
  ExternalLink,
  Github,
  Info,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import { ProjectData } from '../data/projects';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { ScreenshotGallery } from '../components/ScreenshotGallery';

interface ProjectDetailPageProps {
  project: ProjectData;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ project }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = `${project.shortTitle} | Praburam S`;
  }, [project]);

  const isCivicShield = project.slug === 'civicshield-ai';

  return (
    <div className="min-h-screen bg-[#F5F6FC] text-[#0B1535]">
      <Navbar />

      <main className="pb-20 pt-8 sm:pt-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Back Navigation */}
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 rounded-xl border border-[#D7E1F2] bg-white/85 px-4 py-2 text-sm font-semibold text-[#0B1535] shadow-2xs transition-all hover:-translate-x-0.5 hover:border-[#A3C5F5] hover:text-[#1451F5]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          {/* Educational Disclaimer for CivicShield AI */}
          {project.disclaimer && (
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#A3C5F5] bg-[#DFE8FA]/65 p-4 text-sm text-[#071536]">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1451F5]" aria-hidden="true" />
              <p className="leading-relaxed">{project.disclaimer}</p>
            </div>
          )}

          {/* Project Hero */}
          <section className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="font-mono-tech text-xs font-semibold tracking-[0.14em] text-[#1451F5] uppercase">
                {project.category}
              </p>
              <h1 className="font-serif-editorial mt-3 text-3xl font-bold leading-tight tracking-[-0.02em] text-[#071536] sm:text-4xl lg:text-[46px]">
                {project.fullTitle}
              </h1>
              <p className="mt-5 text-[15.5px] leading-[1.75] text-[#45536E] sm:text-[16.5px]">
                {project.overview}
              </p>

              {/* Tech Stack */}
              <div className="mt-6 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#D7E1F2] bg-white/90 px-3 py-1.5 font-mono-tech text-xs font-semibold text-[#1E2B4D]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#071536] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_26px_-8px_rgba(7,21,54,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#0F2458]"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D7E1F2] bg-white/95 px-6 py-3.5 text-sm font-semibold text-[#0B1535] shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#A3C5F5]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub Repository</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="glass-panel overflow-hidden rounded-[26px] p-3 sm:p-4">
                <img
                  src={project.thumbnail}
                  alt={project.thumbnailAlt}
                  className="w-full rounded-2xl border border-[#D7E1F2] bg-white object-contain shadow-sm"
                />
              </div>
            </div>
          </section>

          {/* Problem Statement & Proposed Solution */}
          <section className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="glass-card-subtle rounded-[24px] p-6 sm:p-8">
              <p className="font-mono-tech text-xs font-semibold tracking-[0.14em] text-[#1451F5] uppercase">
                Problem Statement
              </p>
              <h2 className="font-serif-editorial mt-2 text-2xl font-bold text-[#071536]">
                The Challenge
              </h2>
              <p className="mt-4 text-[15px] leading-[1.75] text-[#45536E]">
                {project.problemStatement}
              </p>
            </div>

            <div className="glass-card-subtle rounded-[24px] p-6 sm:p-8">
              <p className="font-mono-tech text-xs font-semibold tracking-[0.14em] text-[#1451F5] uppercase">
                Proposed Solution
              </p>
              <h2 className="font-serif-editorial mt-2 text-2xl font-bold text-[#071536]">
                The Approach
              </h2>
              <p className="mt-4 text-[15px] leading-[1.75] text-[#45536E]">
                {project.proposedSolution}
              </p>
            </div>
          </section>

          {/* System Architecture */}
          <section className="mt-16">
            <p className="font-mono-tech text-xs font-semibold tracking-[0.14em] text-[#1451F5] uppercase">
              System Workflow
            </p>
            <h2 className="font-serif-editorial mt-2 text-3xl font-bold text-[#071536]">
              System Architecture
            </h2>
            <div className="mt-6">
              <ArchitectureDiagram steps={project.architectureSteps} />
            </div>
          </section>

          {/* CivicShield AI User Roles & JAO AI Highlight */}
          {isCivicShield && (
            <section className="mt-16 space-y-6">
              <div>
                <p className="font-mono-tech text-xs font-semibold tracking-[0.14em] text-[#1451F5] uppercase">
                  Access &amp; Assistance
                </p>
                <h2 className="font-serif-editorial mt-2 text-3xl font-bold text-[#071536]">
                  User Roles &amp; JAO AI Virtual Assistant
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="glass-card-subtle rounded-[22px] p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1451F5]/10 text-[#1451F5]">
                      <Users className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-bold text-[#071536]">Citizen</h3>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-[#45536E]">
                    <li>• Submit complaints via 4-step guided intake</li>
                    <li>• Upload supporting evidence files</li>
                    <li>• Track complaint progress &amp; case updates</li>
                    <li>• Access JAO AI bilingual assistance</li>
                  </ul>
                </div>

                <div className="glass-card-subtle rounded-[22px] p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1451F5]/10 text-[#1451F5]">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-bold text-[#071536]">Administrator</h3>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-[#45536E]">
                    <li>• Review submitted complaints &amp; assign cases</li>
                    <li>• Manage officer directories &amp; user accounts</li>
                    <li>• Access analytics &amp; CSV/PDF reports</li>
                    <li>• Review system audit logs</li>
                  </ul>
                </div>

                <div className="glass-card-subtle rounded-[22px] p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1451F5]/10 text-[#1451F5]">
                      <UserCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-bold text-[#071536]">Police Officer</h3>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-[#45536E]">
                    <li>• View assigned complaints &amp; review evidence</li>
                    <li>• Manage assigned demonstration cases</li>
                    <li>• Update investigation status milestones</li>
                    <li>• Resolve cases within the workflow</li>
                  </ul>
                </div>
              </div>

              <div className="glass-panel rounded-[22px] p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1451F5] text-white">
                    <Bot className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[#071536]">
                      JAO AI — Justice Assistance Officer (Bilingual Virtual Guide)
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#45536E]">
                      JAO stands for Justice Assistance Officer. It serves as a bilingual virtual
                      assistance feature (English and Tamil) that guides citizens through complaint
                      submission, supporting evidence formats, crime category selection, and status
                      tracking. JAO AI provides guided workflow assistance only and does not provide
                      official police services, legal advice, or emergency dispatch.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Core Features */}
          <section className="mt-16">
            <p className="font-mono-tech text-xs font-semibold tracking-[0.14em] text-[#1451F5] uppercase">
              Capabilities &amp; Implementation
            </p>
            <h2 className="font-serif-editorial mt-2 text-3xl font-bold text-[#071536]">
              Main Features
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {project.featureGroups.map((group) => (
                <div
                  key={group.category}
                  className="glass-card-subtle rounded-[24px] p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#071536]">{group.category}</h3>
                    {group.badge && (
                      <span className="rounded-full border border-[#D7E1F2] bg-white px-3 py-1 font-mono-tech text-[11px] font-semibold text-[#1451F5]">
                        {group.badge}
                      </span>
                    )}
                  </div>
                  <ul className="mt-5 space-y-3">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#45536E]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1451F5]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Screenshot Gallery */}
          <section className="mt-16">
            <p className="font-mono-tech text-xs font-semibold tracking-[0.14em] text-[#1451F5] uppercase">
              Visual Documentation ({project.screenshots.length} Original Screenshots)
            </p>
            <h2 className="font-serif-editorial mt-2 text-3xl font-bold text-[#071536]">
              Interface &amp; Workflow Gallery
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-[#53617A]">
              Click any screenshot to open the full-resolution lightbox viewer with zoom and
              keyboard navigation.
            </p>

            <div className="mt-8">
              <ScreenshotGallery
                screenshots={project.screenshots}
                projectName={project.shortTitle}
              />
            </div>
          </section>

          {/* Security Features & Technical Notes / Limitations */}
          <section className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="glass-panel rounded-[24px] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1451F5]/10 text-[#1451F5]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="font-serif-editorial text-2xl font-bold text-[#071536]">
                  Security Architecture
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {project.securityFeatures.map((sec) => (
                  <li
                    key={sec}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1E2B4D]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1451F5]"
                      aria-hidden="true"
                    />
                    <span>{sec}</span>
                  </li>
                ))}
              </ul>

              {project.technicalNotes.length > 0 && (
                <div className="mt-6 border-t border-[#D7E1F2] pt-5">
                  <h3 className="font-mono-tech text-xs font-semibold tracking-wider text-[#53617A] uppercase">
                    Technical Notes
                  </h3>
                  <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#45536E]">
                    {project.technicalNotes.map((note, idx) => (
                      <p key={idx}>{note}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="glass-card-subtle rounded-[24px] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1451F5]/10 text-[#1451F5]">
                  <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="font-serif-editorial text-2xl font-bold text-[#071536]">
                  Limitations &amp; Future Improvements
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {project.limitations.map((lim) => (
                  <li
                    key={lim}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#45536E]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1451F5]" />
                    <span>{lim}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Next Project & Repository Footer Navigation */}
          <section className="mt-16">
            <div className="glass-panel flex flex-col items-start justify-between gap-6 rounded-[26px] p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="font-mono-tech text-xs font-semibold tracking-[0.14em] text-[#1451F5] uppercase">
                  Next Case Study
                </p>
                <h3 className="font-serif-editorial mt-1.5 text-2xl font-bold text-[#071536]">
                  {project.nextProject.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/#projects"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D7E1F2] bg-white px-4 py-3 text-sm font-semibold text-[#0B1535] transition-colors hover:border-[#A3C5F5]"
                >
                  <span>All Projects</span>
                </Link>
                <Link
                  to={project.nextProject.route}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#071536] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#0F2458]"
                >
                  <span>Explore Next Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

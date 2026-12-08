import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Camera,
  Code2,
  GraduationCap,
  Layers,
  Shield,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { ALERTVISION_PROJECT, CIVICSHIELD_PROJECT } from '../data/projects';
import { AIChipIllustration, HeroGlassArtwork } from './HeroGlassArtwork';

export const HeroSection: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const expertiseIcons = [BrainCircuit, Camera, ShieldCheck, Code2, Layers];
  const expertiseLabels = [
    'AI / Machine Learning',
    'Computer Vision',
    'Cyber Security',
    'Python Development',
    'Flask Application Development',
  ];

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-68px)] overflow-hidden pb-10 pt-6 sm:pb-12 sm:pt-8 lg:flex lg:items-center lg:pb-10 lg:pt-6"
    >
      {/* Dedicated 3D Architectural Blue Glass Artwork */}
      <HeroGlassArtwork />

      {/* Left-edge minimalist vertical scroll/section indicator (desktop) */}
      <div
        className="pointer-events-none absolute left-4 top-[42%] hidden -translate-y-1/2 flex-col items-center gap-2.5 lg:flex xl:left-7"
        aria-hidden="true"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#1451F5] shadow-[0_0_0_4px_rgba(20,81,245,0.14)]" />
        <span className="h-28 w-px bg-[#C7D5EC]" />
        <span className="h-2 w-2 rounded-full border border-[#B5C6E3] bg-white/85" />
        <span className="h-2 w-2 rounded-full border border-[#B5C6E3] bg-white/85" />
        <span className="h-2 w-2 rounded-full border border-[#B5C6E3] bg-white/85" />
      </div>

      {/* Main Hero Container (~8% left offset at desktop reference viewport) */}
      <div className="relative z-10 mx-auto w-full max-w-[1648px] px-5 sm:px-8 lg:pl-[7.5%] lg:pr-[4%]">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Column — Editorial Introduction */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="min-w-0 lg:col-span-5 lg:pb-2"
          >
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BDE5CE] bg-[#E3F5EC] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#11693B] shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
              <span>{PERSONAL_INFO.availability}</span>
            </div>

            {/* Technical Label */}
            <p className="mt-5 font-mono-tech text-[11px] font-semibold tracking-[0.16em] text-[#2F4E91] uppercase sm:text-xs">
              {PERSONAL_INFO.heroLabel}
            </p>

            {/* Editorial Serif Headline (~90-96px at large desktop) */}
            <h1 className="font-serif-editorial mt-3 text-[48px] leading-[0.98] font-bold tracking-[-0.025em] text-[#071536] sm:text-[62px] lg:text-[74px] xl:text-[86px] 2xl:text-[94px]">
              Building
              <br />
              Intelligent
              <br />
              <span className="italic text-[#1451F5]">Solutions.</span>
            </h1>

            {/* Concise 3-line Hero Description */}
            <p className="mt-6 max-w-[505px] text-[15px] leading-[1.6] text-[#4C5B78] sm:text-[16px]">
              Final-year CSE (Cyber Security) student &amp; AI Developer who turns real-world
              problems into practical, intelligent applications using AI, Machine Learning and
              Computer Vision.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl bg-[#0A2563] px-6 py-3.5 text-[14px] font-semibold text-white shadow-[0_14px_28px_-10px_rgba(10,37,99,0.52)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1451F5]"
              >
                <span>View My Projects</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#D7E1F2] bg-white/80 px-6 py-3.5 text-[14px] font-semibold text-[#0B1535] shadow-2xs backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A3C5F5] hover:bg-white"
              >
                <span>Get in Touch</span>
              </button>
            </div>

            {/* Scroll to Explore near bottom-left */}
            <div className="mt-10 hidden lg:block xl:mt-14">
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="group inline-flex cursor-pointer items-center gap-3 text-sm font-medium text-[#4C5B78] transition-colors hover:text-[#071536]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D7E1F2] bg-white/85 text-[#071536] shadow-2xs transition-transform duration-200 group-hover:translate-y-0.5 group-hover:border-[#A3C5F5]">
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>Scroll to Explore</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column — Floating Profile Glass Panel + 2 Equal Project Preview Cards */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="flex min-w-0 flex-col gap-5 lg:col-span-7 lg:pt-24 xl:pt-28"
          >
            {/* Compact Floating Profile Glass Panel (~34-36% of viewport width on desktop) */}
            <div className="hero-profile-glass relative w-full rounded-[24px] p-5 sm:p-6 lg:ml-auto lg:w-[74%] xl:w-[66%]">
              {/* Top Header */}
              <div className="flex flex-wrap items-start justify-between gap-2.5">
                <div>
                  <h2 className="text-[20px] font-bold tracking-tight text-[#071536] sm:text-[22px]">
                    {PERSONAL_INFO.fullName}
                  </h2>
                  <p className="mt-0.5 text-[13px] font-medium text-[#4C5B78]">
                    {PERSONAL_INFO.secondaryTitle}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-white/70 px-3 py-1 text-[11.5px] font-semibold text-[#071536] shadow-2xs backdrop-blur-sm">
                  <GraduationCap className="h-3.5 w-3.5 text-[#1451F5]" aria-hidden="true" />
                  <span>{PERSONAL_INFO.panelBadge}</span>
                </span>
              </div>

              {/* Panel Body: Expertise List + 3D AI Chip Graphic */}
              <div className="mt-5 grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
                <ul className="space-y-2.5 sm:col-span-7 sm:border-r sm:border-[#C8D7F2]/80 sm:pr-4">
                  {expertiseLabels.map((skill, idx) => {
                    const Icon = expertiseIcons[idx] || BrainCircuit;
                    return (
                      <li
                        key={skill}
                        className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#162344]"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#1451F5]/12 text-[#1451F5]">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{skill}</span>
                      </li>
                    );
                  })}
                </ul>

                <div className="flex flex-col items-center text-center sm:col-span-5">
                  <AIChipIllustration />
                  <p className="mt-1.5 text-[12.5px] leading-snug text-[#4C5B78]">
                    {PERSONAL_INFO.panelQuote}
                    <br />
                    <span className="font-semibold text-[#1451F5]">
                      {PERSONAL_INFO.panelQuoteAccent}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Two Equal-Width Frosted Project Preview Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:ml-auto lg:w-[92%] xl:w-[88%]">
              {/* AlertVision Card */}
              <Link
                to={ALERTVISION_PROJECT.route}
                className="hero-project-glass group flex items-center justify-between gap-3 rounded-[20px] p-4 sm:p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A3C5F5] hover:shadow-[0_20px_42px_-12px_rgba(20,81,245,0.2)]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B79FB] to-[#1451F5] text-white shadow-[0_8px_18px_-4px_rgba(20,81,245,0.45)]">
                    <Video className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[15.5px] font-bold text-[#071536] transition-colors group-hover:text-[#1451F5]">
                      AlertVision
                    </h3>
                    <p className="text-[13px] font-medium text-[#4C5B78]">
                      AI Video Surveillance
                    </p>
                  </div>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D7E1F2] bg-white/85 text-[#071536] transition-all duration-200 group-hover:border-[#1451F5] group-hover:bg-[#1451F5] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>

              {/* CivicShield AI Card */}
              <Link
                to={CIVICSHIELD_PROJECT.route}
                className="hero-project-glass group flex items-center justify-between gap-3 rounded-[20px] p-4 sm:p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A3C5F5] hover:shadow-[0_20px_42px_-12px_rgba(20,81,245,0.2)]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B79FB] to-[#1451F5] text-white shadow-[0_8px_18px_-4px_rgba(20,81,245,0.45)]">
                    <Shield className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[15.5px] font-bold text-[#071536] transition-colors group-hover:text-[#1451F5]">
                      CivicShield AI
                    </h3>
                    <p className="text-[13px] font-medium text-[#4C5B78]">
                      Crime Complaint System
                    </p>
                  </div>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D7E1F2] bg-white/85 text-[#071536] transition-all duration-200 group-hover:border-[#1451F5] group-hover:bg-[#1451F5] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

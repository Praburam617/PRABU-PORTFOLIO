import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, Eye, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback if clipboard API is unavailable
      const input = document.createElement('input');
      input.value = PERSONAL_INFO.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="glass-panel relative overflow-hidden rounded-[32px] p-7 sm:p-10 lg:p-14"
        >
          {/* Subtle abstract blue glass artwork in background */}
          <div
            className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full opacity-55 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(20,81,245,0.22) 0%, rgba(163,197,245,0.28) 50%, rgba(245,246,252,0) 75%)',
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full opacity-45 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(163,197,245,0.4) 0%, rgba(223,232,250,0) 72%)',
            }}
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Editorial Callout */}
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-xs font-semibold tracking-[0.16em] text-[#1451F5] uppercase">
                06 / GET IN TOUCH
              </p>
              <h2 className="font-serif-editorial mt-3 text-3xl font-bold leading-tight tracking-[-0.02em] text-[#071536] sm:text-4xl lg:text-[46px]">
                Let&apos;s Build Something{' '}
                <span className="italic text-[#1451F5]">Intelligent.</span>
              </h2>
              <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#53617A] sm:text-[16.5px]">
                I&apos;m open to opportunities in Artificial Intelligence, Machine Learning, Computer
                Vision, and Applied AI Development.
              </p>

              {/* Primary Email & Resume Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#071536] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(7,21,54,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0F2458]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send an Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#D7E1F2] bg-white/90 px-5 py-3.5 text-sm font-semibold text-[#0B1535] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A3C5F5] hover:bg-white"
                  aria-live="polite"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                      <span className="text-[#11693B]">Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#1451F5]" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={PERSONAL_INFO.resumePath}
                  download={PERSONAL_INFO.resumeFilename}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D7E1F2] bg-white/90 px-5 py-3.5 text-sm font-semibold text-[#0B1535] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A3C5F5] hover:bg-white"
                >
                  <Download className="h-4 w-4 text-[#1451F5]" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            {/* Right Direct Links Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/90 bg-white/80 p-6 shadow-[0_12px_30px_-10px_rgba(11,21,53,0.08)] backdrop-blur-md">
                <p className="font-mono-tech text-[11px] font-semibold tracking-[0.14em] text-[#53617A] uppercase">
                  Direct Channels
                </p>

                <div className="mt-4 space-y-3">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#D7E1F2] bg-[#F5F6FC]/70 px-4 py-3 text-sm font-medium text-[#0B1535] transition-colors hover:border-[#1451F5]/50 hover:bg-white"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Mail className="h-4 w-4 shrink-0 text-[#1451F5]" aria-hidden="true" />
                      <span className="truncate">{PERSONAL_INFO.email}</span>
                    </span>
                    <span className="text-xs font-semibold text-[#1451F5]">Email</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#D7E1F2] bg-[#F5F6FC]/70 px-4 py-3 text-sm font-medium text-[#0B1535] transition-colors hover:border-[#1451F5]/50 hover:bg-white"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Linkedin className="h-4 w-4 shrink-0 text-[#1451F5]" aria-hidden="true" />
                      <span className="truncate">linkedin.com/in/prabu-ram617</span>
                    </span>
                    <span className="text-xs font-semibold text-[#1451F5]">LinkedIn</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#D7E1F2] bg-[#F5F6FC]/70 px-4 py-3 text-sm font-medium text-[#0B1535] transition-colors hover:border-[#1451F5]/50 hover:bg-white"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Github className="h-4 w-4 shrink-0 text-[#071536]" aria-hidden="true" />
                      <span className="truncate">github.com/Praburam617</span>
                    </span>
                    <span className="text-xs font-semibold text-[#1451F5]">GitHub</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#D7E1F2] bg-[#F5F6FC]/70 px-4 py-3 text-sm font-medium text-[#0B1535] transition-colors hover:border-[#1451F5]/50 hover:bg-white"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Eye className="h-4 w-4 shrink-0 text-[#1451F5]" aria-hidden="true" />
                      <span className="truncate">View Resume (PRABU-CV.pdf)</span>
                    </span>
                    <span className="text-xs font-semibold text-[#1451F5]">PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const NotFoundPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Page Not Found | Praburam S';
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F6FC] text-[#0B1535]">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-5 py-20">
        <div className="glass-panel max-w-lg rounded-[28px] p-8 text-center sm:p-10">
          <p className="font-mono-tech text-xs font-semibold tracking-[0.16em] text-[#1451F5] uppercase">
            404 · Not Found
          </p>
          <h1 className="font-serif-editorial mt-3 text-4xl font-bold text-[#071536]">
            Page Not Found
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#53617A]">
            The page you are looking for does not exist or has been moved. Return to the portfolio
            homepage to explore Praburam S&apos;s AI &amp; Machine Learning projects.
          </p>
          <Link
            to="/"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#071536] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#0F2458]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

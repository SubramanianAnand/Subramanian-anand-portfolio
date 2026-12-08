import { useState, useEffect } from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { profile } from '../data';
import { Github, Linkedin } from '../utils/Icons';

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer className="relative py-12 px-6 border-t border-slate-800/50">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <a href="#hero" className="font-mono text-lg font-semibold gradient-text">
              SA.dev
            </a>
            <p className="text-xs text-slate-500 mt-1">
              © {new Date().getFullYear()} {profile.name}. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-lg glass glass-hover flex items-center justify-center text-slate-400 hover:text-green-400"
            >
              <Linkedin />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-lg glass glass-hover flex items-center justify-center text-slate-400 hover:text-green-400"
            >
              <Github />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="w-9 h-9 rounded-lg glass glass-hover flex items-center justify-center text-slate-400 hover:text-green-400"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Back to top */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full btn-primary text-white flex items-center justify-center shadow-lg"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </footer>
  );
}

import { ArrowRight, FileDown, Mail } from 'lucide-react';
import { profile, stats } from '../data';
import profileImage from "../assets/circle.png";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden noise-bg">
      {/* Animated background orbs */}
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/20 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[150px] animate-pulse-slow" style={{ animationDelay: '0.8s' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16 text-center">
        {/* Profile photo placeholder */}
        <div className="inline-block mb-8 animate-fade-in">
          <div className="relative w-32 h-32 mx-auto">
            <div className="absolute inset-0 rounded-full gradient-border animate-gradient bg-gradient-to-br from-green-500/20 to-cyan-500/20" />
            <div className="absolute inset-1 rounded-full glass overflow-hidden flex items-center justify-center">
              <img
                src={profileImage}
                alt="Profile"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div className="absolute -inset-2 rounded-full border border-green-500/20 animate-pulse-slow" />
          </div>
        </div>

        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <p className="text-sm font-mono text-green-400 mb-3 tracking-widest uppercase">
            {profile.role}
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 tracking-tight">
            {profile.name}
          </h1>
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-6 leading-relaxed">
            {profile.headline}
          </p>
          <p className="text-base text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            {profile.summary}
          </p>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <a
            href="#projects"
            className="btn-primary px-6 py-3 rounded-full text-sm font-medium text-white flex items-center gap-2"
          >
            View Projects <ArrowRight size={16} />
          </a>
          <a
            href={profile.resumeUrl}
            className="btn-outline px-6 py-3 rounded-full text-sm font-medium text-slate-200 flex items-center gap-2"
          >
            <FileDown size={16} /> Download Resume
          </a>
          <a
            href="#contact"
            className="btn-outline px-6 py-3 rounded-full text-sm font-medium text-slate-200 flex items-center gap-2"
          >
            <Mail size={16} /> Contact Me
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.4s' }}>
          {stats.map((s) => (
            <div key={s.label} className="glass glass-hover rounded-xl p-4">
              <div className="text-2xl font-bold gradient-text">{s.value}</div>
              <div className="text-xs text-slate-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-6 h-10 rounded-full border border-slate-600 flex justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-green-400 animate-bounce" />
        </div>
      </div>
    </section>
  );
}

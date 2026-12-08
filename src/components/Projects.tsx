import { ExternalLink, Star, CheckCircle2, Lightbulb, Target, TrendingUp } from 'lucide-react';
import { projects } from '../data';
import { useInView } from '../hooks/useInView';
import { Github } from '../utils/Icons';

export default function Projects() {
  const { ref, inView } = useInView<HTMLDivElement>();
  console.log("INVIEW", inView)

  return (
    <section id="projects" className="relative py-24 px-6">
      <div
        ref={ref}
        // className={`max-w-6xl mx-auto section-fade ${inView ? 'visible' : ''}`}
        className={`max-w-6xl mx-auto`}
      >
        <div className="text-center mb-16">
          <p className="text-sm font-mono text-green-400 tracking-widest uppercase mb-2">Projects</p>
          <h2 className="text-3xl sm:text-4xl font-bold">Featured Work</h2>
          <p className="text-slate-500 mt-3 text-sm max-w-xl mx-auto">
            A selection of projects spanning data infrastructure, mobile apps, and full stack platforms.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <article
              key={p.name}
              className={`project-card glass rounded-2xl overflow-hidden flex flex-col ${p.featured ? 'md:col-span-2' : ''
                }`}
            >
              {/* Screenshot placeholder */}
              {/* <div className="group relative h-56 sm:h-64 bg-slate-900 overflow-hidden">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={`${p.name} project screenshot`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <Star size={30} className="text-green-400 mx-auto mb-2" />
                      <p className="text-xs text-slate-500 font-mono">
                        Screenshot Coming Soon
                      </p>
                    </div>
                  </div>
                )}

                <div className="absolute inset-0 bg-linear-to-t from-slate-950/70 via-transparent to-transparent" />

                {p.featured && (
                  <span className="absolute top-4 right-4 text-xs px-3 py-1.5 rounded-full bg-green-500/20 text-green-400 border border-green-500/30 font-mono backdrop-blur-md">
                    Featured Project
                  </span>
                )}

                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-xs font-mono text-white/70">
                    PROJECT PREVIEW
                  </p>
                </div>
              </div> */}

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-semibold text-white mb-1">{p.name}</h3>
                <p className="text-sm text-cyan-400 mb-3">{p.tagline}</p>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">{p.description}</p>

                <div className="grid sm:grid-cols-2 gap-3 mb-4">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 flex items-center gap-1">
                      <Lightbulb size={12} /> Problem
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed">{p.problem}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 flex items-center gap-1">
                      <CheckCircle2 size={12} /> Contribution
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed">{p.contribution}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5 flex items-center gap-1">
                    <Target size={12} /> Features
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-1">
                    {p.features.map((f) => (
                      <li key={f} className="text-xs text-slate-400 flex items-start gap-1.5">
                        <span className="text-green-500 mt-0.5">›</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 flex items-center gap-1">
                    <TrendingUp size={12} /> Outcome
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed bg-green-500/5 border border-green-500/10 rounded-lg p-2.5">
                    {p.outcome}
                  </p>
                </div>

                <div className="mb-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Challenges</p>
                  <p className="text-xs text-slate-400 leading-relaxed italic">{p.challenges}</p>
                </div>

                <div className="flex flex-wrap gap-2 mb-5">
                  {p.technologies.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-full bg-slate-800/60 text-slate-300 border border-slate-700/50"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className={`${p.demo ? "flex" : "hidden"} gap-3 mt-auto`}>
                  {/* <a
                    href={p.github}
                    className="flex-1 text-sm py-2 rounded-lg glass glass-hover flex items-center justify-center gap-2 text-slate-300"
                  >
                    <Github /> Code
                  </a> */}
                  <a
                    href={p.demo}
                    className="flex-1 text-sm py-2 rounded-lg btn-primary text-white flex items-center justify-center gap-2"
                  >
                    <ExternalLink size={15} /> Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

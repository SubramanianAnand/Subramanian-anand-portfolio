import { Briefcase, MapPin } from 'lucide-react';
import { experience } from '../data';
import { useInView } from '../hooks/useInView';

export default function Experience() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="experience" className="relative py-24 px-6">
      <div
        ref={ref}
        className={`max-w-4xl mx-auto section-fade ${inView ? 'visible' : ''}`}
      >
        <div className="text-center mb-16">
          <p className="text-sm font-mono text-green-400 tracking-widest uppercase mb-2">Experience</p>
          <h2 className="text-3xl sm:text-4xl font-bold">Professional Timeline</h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px timeline-line -translate-x-1/2" />

          <div className="space-y-12">
            {experience.map((exp, i) => (
              <div
                key={exp.company}
                className={`relative flex flex-col md:flex-row gap-6 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-green-400 ring-4 ring-green-500/20 z-10 mt-6" />

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-1/2" />

                {/* Card */}
                <div className="md:w-1/2 pl-12 md:pl-0">
                  <div className={`glass glass-hover rounded-2xl p-6 ${i % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                    <div className="flex items-center gap-2 text-green-400 mb-1">
                      <Briefcase size={16} />
                      <span className="text-xs font-mono">{exp.duration}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-white">{exp.position}</h3>
                    <div className="flex items-center gap-1 text-sm text-cyan-400 mb-4">
                      <span>{exp.company}</span>
                      <span className="text-slate-600">·</span>
                      <span className="text-slate-500 flex items-center gap-1">
                        <MapPin size={12} /> {exp.location}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Responsibilities</p>
                        <ul className="space-y-1.5">
                          {exp.responsibilities.map((r) => (
                            <li key={r} className="text-sm text-slate-400 flex items-start gap-2">
                              <span className="text-green-500 mt-1">•</span>
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Key Achievements</p>
                        <ul className="space-y-1.5">
                          {exp.achievements.map((a) => (
                            <li key={a} className="text-sm text-slate-300 flex items-start gap-2">
                              <span className="text-cyan-400 mt-1">★</span>
                              <span>{a}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {exp.technologies.map((t) => (
                          <span
                            key={t}
                            className="text-xs px-2.5 py-1 rounded-full bg-slate-800/60 text-slate-300 border border-slate-700/50"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { GraduationCap, Calendar } from 'lucide-react';
import { education } from '../data';
import { useInView } from '../hooks/useInView';

export default function Education() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="education" className="relative py-24 px-6">
      <div
        ref={ref}
        className={`max-w-3xl mx-auto section-fade ${inView ? 'visible' : ''}`}
      >
        <div className="text-center mb-16">
          <p className="text-sm font-mono text-green-400 tracking-widest uppercase mb-2">Education</p>
          <h2 className="text-3xl sm:text-4xl font-bold">Academic Background</h2>
        </div>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px timeline-line" />

          <div className="space-y-8">
            {education.map((edu) => (
              <div key={edu.institution} className="relative pl-16">
                <div className="absolute left-6 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan-400 ring-4 ring-cyan-500/20 mt-6" />
                <div className="glass glass-hover rounded-2xl p-6">
                  <div className="flex items-center gap-2 text-cyan-400 mb-1">
                    <GraduationCap size={16} />
                    <span className="text-xs font-mono flex items-center gap-1">
                      <Calendar size={12} /> {edu.duration}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">{edu.institution}</h3>
                  <p className="text-sm text-green-400 mb-2">{edu.degree}</p>
                  <p className="text-sm text-slate-400 leading-relaxed">{edu.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

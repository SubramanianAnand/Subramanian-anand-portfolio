import { Check } from 'lucide-react';
import { about } from '../data';
import { useInView } from '../hooks/useInView';

export default function About() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="about" className="relative py-24 px-6">
      <div
        ref={ref}
        className={`max-w-5xl mx-auto section-fade ${inView ? 'visible' : ''}`}
      >
        <div className="text-center mb-16">
          <p className="text-sm font-mono text-green-400 tracking-widest uppercase mb-2">About Me</p>
          <h2 className="text-3xl sm:text-4xl font-bold">Who I Am</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">My Journey</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{about.journey}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Background</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{about.background}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">What I Specialize In</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{about.specialization}</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">What Motivates Me</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{about.motivation}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">My Strengths</h3>
              <ul className="space-y-2">
                {about.strengths.map((s) => (
                  <li key={s} className="flex items-start gap-2 text-sm text-slate-400">
                    <Check size={16} className="text-green-400 mt-0.5 shrink-0" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Career Goals</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{about.goals}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

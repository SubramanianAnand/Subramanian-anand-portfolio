import {
  Users,
  Zap,
  Trophy,
  Rocket,
  GitBranch,
  Smartphone,
  Award,
} from 'lucide-react';
import { achievements, certifications } from '../data';
import { useInView } from '../hooks/useInView';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Users,
  Zap,
  Trophy,
  Rocket,
  GitBranch,
  Smartphone,
};

export default function Achievements() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="achievements" className="relative py-24 px-6">
      <div
        ref={ref}
        className={`max-w-5xl mx-auto section-fade ${inView ? 'visible' : ''}`}
      >
        <div className="text-center mb-16">
          <p className="text-sm font-mono text-green-400 tracking-widest uppercase mb-2">Achievements</p>
          <h2 className="text-3xl sm:text-4xl font-bold">Milestones & Recognition</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {achievements.map((a) => {
            const Icon = iconMap[a.icon] ?? Trophy;
            return (
              <div key={a.title} className="glass glass-hover rounded-2xl p-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500/20 to-cyan-500/20 flex items-center justify-center mb-3">
                  <Icon size={18} className="text-green-400" />
                </div>
                <h3 className="font-semibold text-white text-sm mb-1.5">{a.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{a.description}</p>
              </div>
            );
          })}
        </div>

        {/* Certifications */}
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Award size={18} className="text-cyan-400" />
            <h3 className="font-semibold text-white">Certifications</h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            {certifications.map((c) => (
              <div key={c} className="text-xs text-slate-400 bg-slate-800/40 rounded-lg p-3 border border-slate-700/40">
                {c}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

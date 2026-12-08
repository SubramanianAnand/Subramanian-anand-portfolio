import {
  Monitor,
  Server,
  Smartphone,
  Database,
  Cloud,
  Code2,
  Layers,
  Wrench,
  Sparkles,
} from 'lucide-react';
import { skillCategories } from '../data';
import { useInView } from '../hooks/useInView';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Monitor,
  Server,
  Smartphone,
  Database,
  Cloud,
  Code2,
  Layers,
  Wrench,
  Sparkles,
};

export default function Skills() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="skills" className="relative py-24 px-6">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto section-fade ${inView ? 'visible' : ''}`}
      >
        <div className="text-center mb-16">
          <p className="text-sm font-mono text-green-400 tracking-widest uppercase mb-2">Skills</p>
          <h2 className="text-3xl sm:text-4xl font-bold">Technical Expertise</h2>
          <p className="text-slate-500 mt-3 text-sm max-w-xl mx-auto">
            A comprehensive toolkit spanning frontend, mobile, backend, data, and cloud infrastructure.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat) => {
            const Icon = iconMap[cat.icon] ?? Code2;
            return (
              <div key={cat.category} className="glass glass-hover rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500/20 to-cyan-500/20 flex items-center justify-center">
                    <Icon size={18} className="text-green-400" />
                  </div>
                  <h3 className="font-semibold text-white">{cat.category}</h3>
                </div>

                <div className="space-y-3">
                  {cat.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-slate-300">{skill.name}</span>
                        <span className="text-xs font-mono text-slate-500">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-800/60 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-green-500 to-cyan-500 transition-all duration-700 ease-out"
                          style={{
                            width: inView ? `${skill.level}%` : '0%',
                            transitionDelay: '0.2s',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Badge cloud */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {skillCategories.flatMap((c) => c.skills).map((s) => (
            <span
              key={s.name}
              className="skill-badge text-xs px-3 py-1.5 rounded-full glass text-slate-300 cursor-default"
            >
              {s.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

import { HeartPulse, Brain, Bone, Baby, Ribbon, Siren, Flower2, Eye, type LucideIcon } from 'lucide-react';
import { departments } from '../data/content';

const icons: Record<string, LucideIcon> = { HeartPulse, Brain, Bone, Baby, Ribbon, Siren, Flower2, Eye };

export default function Departments() {
  return (
    <section id="departments" className="max-w-7xl mx-auto px-6 py-20">
      <div className="max-w-2xl mx-auto text-center mb-14">
        <span className="text-teal-600 font-semibold text-sm">Our Departments</span>
        <h2 className="mt-2 text-3xl md:text-4xl font-bold text-slate-900">Specialized care under one roof</h2>
        <p className="mt-4 text-slate-600">
          Eight dedicated departments staffed by leading specialists, backed by advanced diagnostic and treatment technology.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {departments.map((d) => {
          const Icon = icons[d.icon];
          return (
            <div
              key={d.name}
              className="group rounded-2xl border border-slate-100 p-6 hover:border-teal-200 hover:shadow-lg hover:shadow-teal-900/5 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                <Icon size={22} />
              </div>
              <h3 className="font-semibold text-slate-900">{d.name}</h3>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">{d.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

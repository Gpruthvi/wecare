import { Siren, Scan, Pill, ClipboardCheck, Ambulance, Video, type LucideIcon } from 'lucide-react';
import { services } from '../data/content';

const icons: Record<string, LucideIcon> = { Siren, Scan, Pill, ClipboardCheck, Ambulance, Video };

export default function Services() {
  return (
    <section id="services" className="max-w-7xl mx-auto px-6 py-20">
      <div className="max-w-2xl mx-auto text-center mb-14">
        <span className="text-teal-600 font-semibold text-sm">Our Services</span>
        <h2 className="mt-2 text-3xl md:text-4xl font-bold text-slate-900">Everything you need, on site</h2>
        <p className="mt-4 text-slate-600">From emergency response to preventive checkups, we cover the full spectrum of care.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => {
          const Icon = icons[s.icon];
          return (
            <div key={s.title} className="flex gap-4 p-6 rounded-2xl bg-white border border-slate-100 hover:shadow-lg transition-shadow">
              <div className="w-11 h-11 shrink-0 rounded-xl bg-teal-600 text-white flex items-center justify-center">
                <Icon size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">{s.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

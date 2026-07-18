import { ShieldCheck, Users, Clock } from 'lucide-react';

const stats = [
  { icon: Users, label: 'Patients treated', value: '120,000+' },
  { icon: ShieldCheck, label: 'Specialist doctors', value: '85+' },
  { icon: Clock, label: 'Years of service', value: '25+' },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-teal-50 to-white">
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold px-4 py-1.5 mb-6">
            Trusted healthcare since 2001
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
            Compassionate care, <span className="text-teal-600">world-class</span> medicine.
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-xl">
            We Care Hospital brings together expert specialists, modern diagnostics, and a
            patient-first approach — so you and your family always get the care you deserve.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#appointment"
              className="rounded-full bg-teal-600 text-white font-semibold px-7 py-3.5 hover:bg-teal-700 transition-colors"
            >
              Book an Appointment
            </a>
            <a
              href="#departments"
              className="rounded-full border border-slate-300 text-slate-700 font-semibold px-7 py-3.5 hover:border-teal-600 hover:text-teal-700 transition-colors"
            >
              Explore Departments
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            {stats.map((s) => (
              <div key={s.label}>
                <s.icon className="text-teal-600 mb-2" size={22} />
                <div className="text-xl font-bold text-slate-900">{s.value}</div>
                <div className="text-xs text-slate-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-teal-900/10">
            <img
              src="https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1200&auto=format&fit=crop"
              alt="Doctors at We Care Hospital"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 max-w-[220px] hidden sm:block">
            <div className="flex items-center gap-2 text-teal-600 font-bold text-sm mb-1">
              <ShieldCheck size={18} />
              24/7 Emergency
            </div>
            <p className="text-xs text-slate-500">Always open, always ready for you and your loved ones.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

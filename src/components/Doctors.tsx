import { doctors } from '../data/content';
import { Stethoscope } from 'lucide-react';

export default function Doctors() {
  return (
    <section id="doctors" className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span className="text-teal-600 font-semibold text-sm">Our Doctors</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-slate-900">Meet our specialists</h2>
          <p className="mt-4 text-slate-600">
            Experienced physicians and surgeons dedicated to giving you personal, evidence-based care.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doc) => (
            <div key={doc.name} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={doc.image} alt={doc.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-slate-900">{doc.name}</h3>
                <p className="text-teal-600 text-sm font-medium">{doc.specialty}</p>
                <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Stethoscope size={14} />
                    {doc.department}
                  </span>
                  <span>{doc.experience}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

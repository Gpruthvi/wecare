import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data/content';

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-teal-900 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span className="text-teal-300 font-semibold text-sm">Patient Stories</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-white">What our patients say</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white/10 backdrop-blur rounded-2xl p-6 text-white">
              <Quote className="text-teal-300 mb-4" size={28} />
              <p className="text-sm text-teal-50 leading-relaxed">"{t.quote}"</p>
              <div className="mt-5 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className={i < t.rating ? 'fill-amber-400 text-amber-400' : 'text-teal-700'} />
                ))}
              </div>
              <div className="mt-3">
                <div className="font-semibold text-sm">{t.name}</div>
                <div className="text-xs text-teal-300">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

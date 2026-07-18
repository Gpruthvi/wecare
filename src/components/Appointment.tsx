import { useState, type FormEvent } from 'react';
import { CalendarCheck, CheckCircle2, MapPin, Phone, Mail, Loader2 } from 'lucide-react';
import { departments } from '../data/content';

const WEB3FORMS_ACCESS_KEY = 'fdfbc048-8dff-4940-9051-84ea50fa748e';

export default function Appointment() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    formData.append('access_key', WEB3FORMS_ACCESS_KEY);
    formData.append('subject', 'New appointment request — We Care Hospital');
    formData.append('from_name', 'We Care Hospital Website');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const result = await res.json();
      if (result.success) {
        setSubmitted(true);
        e.currentTarget.reset();
      } else {
        setError('Something went wrong. Please try again or call us directly.');
      }
    } catch {
      setError('Something went wrong. Please try again or call us directly.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="appointment" className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid lg:grid-cols-5 gap-10 rounded-3xl bg-white border border-slate-100 shadow-xl shadow-slate-900/5 overflow-hidden">
        <div className="lg:col-span-2 bg-teal-600 text-white p-10 flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold bg-white/15 rounded-full px-4 py-1.5">
              <CalendarCheck size={14} />
              Book an Appointment
            </span>
            <h2 className="mt-4 text-3xl font-bold">Let's get you the right care</h2>
            <p className="mt-3 text-teal-50 text-sm leading-relaxed">
              Fill in your details and our patient care team will confirm your slot within a few hours.
            </p>
          </div>

          <div className="mt-10 space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <Phone size={16} />
              +91 12345 67890
            </div>
            <div className="flex items-center gap-3">
              <Mail size={16} />
              gupta.shreya260512@gmail.com
            </div>
            <div className="flex items-center gap-3">
              <MapPin size={16} />
              221B Wellness Road, New Delhi, India
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 p-10">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <CheckCircle2 className="text-teal-600" size={48} />
              <h3 className="mt-4 text-xl font-bold text-slate-900">Request received!</h3>
              <p className="mt-2 text-slate-500 max-w-sm">
                Thank you for reaching out. Our care coordinator will call you shortly to confirm your appointment.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm font-semibold text-teal-600 hover:text-teal-700"
              >
                Book another appointment
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-5">
              <div className="sm:col-span-1">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Full name</label>
                <input required name="name" type="text" placeholder="Jane Doe" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
              </div>
              <div className="sm:col-span-1">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone number</label>
                <input required name="phone" type="tel" placeholder="+91 98765 43210" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                <input required name="email" type="email" placeholder="jane@example.com" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
              </div>
              <div className="sm:col-span-1">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Department</label>
                <select required name="department" defaultValue="" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">
                  <option value="" disabled>Select department</option>
                  {departments.map((d) => (
                    <option key={d.name} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-1">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Preferred date</label>
                <input required name="preferred_date" type="date" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Message (optional)</label>
                <textarea rows={3} name="message" placeholder="Briefly describe your concern" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
              </div>
              {error && <p className="sm:col-span-2 text-sm text-red-600">{error}</p>}
              <button
                type="submit"
                disabled={submitting}
                className="sm:col-span-2 rounded-full bg-teal-600 text-white font-semibold py-3.5 hover:bg-teal-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {submitting && <Loader2 size={18} className="animate-spin" />}
                {submitting ? 'Sending…' : 'Request Appointment'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

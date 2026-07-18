import { HeartPulse, Facebook, Instagram, Twitter } from 'lucide-react';

const columns = [
  {
    title: 'Departments',
    links: ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics'],
  },
  {
    title: 'Hospital',
    links: ['About Us', 'Our Doctors', 'Careers', 'Contact'],
  },
  {
    title: 'Patients',
    links: ['Book Appointment', 'Insurance', 'Patient Rights', 'FAQs'],
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="max-w-7xl mx-auto px-6 py-16 grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 font-bold text-white text-lg">
            <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-teal-600 text-white">
              <HeartPulse size={20} />
            </span>
            We Care Hospital
          </div>
          <p className="mt-4 text-sm leading-relaxed max-w-sm">
            A modern, multi-specialty hospital dedicated to compassionate, evidence-based care for every patient who walks through our doors.
          </p>
          <div className="mt-6 flex gap-3">
            {[Facebook, Instagram, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-teal-600 hover:text-white transition-colors">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-white font-semibold text-sm mb-4">{col.title}</h4>
            <ul className="space-y-2.5 text-sm">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-teal-400 transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 text-xs flex flex-col sm:flex-row justify-between gap-2">
          <span>&copy; {new Date().getFullYear()} We Care Hospital. All rights reserved.</span>
          <span>221B Wellness Road, New Delhi, India · +91 12345 67890</span>
        </div>
      </div>
    </footer>
  );
}

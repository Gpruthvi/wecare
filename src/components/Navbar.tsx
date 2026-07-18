import { useState } from 'react';
import { HeartPulse, Menu, X, Phone } from 'lucide-react';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Departments', href: '#departments' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Services', href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#appointment' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#home" className="flex items-center gap-2 font-bold text-slate-900 text-lg">
          <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-teal-600 text-white">
            <HeartPulse size={20} />
          </span>
          We Care Hospital
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-slate-600 hover:text-teal-700 transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a href="tel:+911234567890" className="flex items-center gap-2 text-sm font-semibold text-teal-700">
            <Phone size={16} />
            +91 12345 67890
          </a>
          <a
            href="#appointment"
            className="rounded-full bg-teal-600 text-white text-sm font-semibold px-5 py-2.5 hover:bg-teal-700 transition-colors"
          >
            Book Appointment
          </a>
        </div>

        <button className="md:hidden text-slate-700" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-100 bg-white px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm font-medium text-slate-700">
              {l.label}
            </a>
          ))}
          <a
            href="#appointment"
            onClick={() => setOpen(false)}
            className="rounded-full bg-teal-600 text-white text-sm font-semibold px-5 py-2.5 text-center"
          >
            Book Appointment
          </a>
        </div>
      )}
    </header>
  );
}

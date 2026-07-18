import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Departments from './components/Departments';
import Doctors from './components/Doctors';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Appointment from './components/Appointment';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <Hero />
      <Departments />
      <Doctors />
      <Services />
      <Testimonials />
      <Appointment />
      <Footer />
    </div>
  );
}

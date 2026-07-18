export interface Department {
  name: string;
  description: string;
  icon: string;
}

export const departments: Department[] = [
  { name: 'Cardiology', description: 'Comprehensive heart care from diagnostics to advanced surgery.', icon: 'HeartPulse' },
  { name: 'Neurology', description: 'Expert treatment for brain, spine, and nervous system conditions.', icon: 'Brain' },
  { name: 'Orthopedics', description: 'Joint replacement, sports medicine, and bone & muscle care.', icon: 'Bone' },
  { name: 'Pediatrics', description: 'Compassionate, specialized care for infants, children, and teens.', icon: 'Baby' },
  { name: 'Oncology', description: 'Multidisciplinary cancer diagnosis, treatment, and support.', icon: 'Ribbon' },
  { name: 'Emergency Medicine', description: '24/7 emergency and trauma care with rapid response teams.', icon: 'Siren' },
  { name: 'Gynecology', description: "Complete women's health, maternity, and prenatal services.", icon: 'Flower2' },
  { name: 'Ophthalmology', description: 'Eye care, vision correction, and surgical treatments.', icon: 'Eye' },
];

export interface Doctor {
  name: string;
  specialty: string;
  department: string;
  experience: string;
  image: string;
}

export const doctors: Doctor[] = [
  { name: 'Dr. Anjali Mehta', specialty: 'Senior Cardiologist', department: 'Cardiology', experience: '18 yrs experience', image: 'https://i.pravatar.cc/300?img=47' },
  { name: 'Dr. Rohan Kapoor', specialty: 'Consultant Neurologist', department: 'Neurology', experience: '14 yrs experience', image: 'https://i.pravatar.cc/300?img=12' },
  { name: 'Dr. Sana Sheikh', specialty: 'Orthopedic Surgeon', department: 'Orthopedics', experience: '12 yrs experience', image: 'https://i.pravatar.cc/300?img=32' },
  { name: 'Dr. Vikram Rao', specialty: 'Pediatric Specialist', department: 'Pediatrics', experience: '16 yrs experience', image: 'https://i.pravatar.cc/300?img=13' },
  { name: 'Dr. Priya Nair', specialty: 'Oncologist', department: 'Oncology', experience: '20 yrs experience', image: 'https://i.pravatar.cc/300?img=45' },
  { name: 'Dr. Aditya Verma', specialty: 'Emergency Physician', department: 'Emergency Medicine', experience: '10 yrs experience', image: 'https://i.pravatar.cc/300?img=14' },
];

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export const services: Service[] = [
  { title: '24/7 Emergency Care', description: 'Round-the-clock emergency response with a fully equipped trauma unit.', icon: 'Siren' },
  { title: 'Diagnostic Imaging', description: 'MRI, CT, X-ray, and ultrasound with rapid, accurate reporting.', icon: 'Scan' },
  { title: 'On-site Pharmacy', description: 'Full-service pharmacy stocked with prescription and OTC medication.', icon: 'Pill' },
  { title: 'Health Checkups', description: 'Preventive screening packages tailored to age and risk factors.', icon: 'ClipboardCheck' },
  { title: 'Ambulance Service', description: 'GPS-tracked ambulances with paramedics for rapid patient transport.', icon: 'Ambulance' },
  { title: 'Telehealth Consults', description: 'Video consultations with specialists from the comfort of home.', icon: 'Video' },
];

export interface Testimonial {
  name: string;
  quote: string;
  rating: number;
  role: string;
}

export const testimonials: Testimonial[] = [
  { name: 'Meera Iyer', role: 'Cardiology patient', quote: 'The care team at We Care made a frightening diagnosis feel manageable. Dr. Mehta explained every step clearly.', rating: 5 },
  { name: 'Arjun Malhotra', role: "Parent, Pediatrics", quote: "Booking was effortless and the pediatric ward is so calming for kids. Couldn't have asked for better care for my son.", rating: 5 },
  { name: 'Farah Khan', role: 'Orthopedics patient', quote: 'From my knee surgery to physiotherapy, the whole journey was smooth, professional, and genuinely caring.', rating: 4 },
];

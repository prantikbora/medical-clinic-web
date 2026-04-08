import React from 'react';
import Link from 'next/link';
import { HeartPulse, Activity, Stethoscope, Syringe, Brain, Bone, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Our Medical Services | VitalsClinic',
  description: 'Explore the comprehensive range of medical services offered at VitalsClinic, including Cardiology, Neurology, Orthopedics, and Preventive Care.',
  keywords: 'medical services, cardiology, neurology, orthopedics, general medicine, clinic services',
  openGraph: {
    title: 'Our Medical Services | VitalsClinic',
    description: 'Explore our comprehensive medical services.',
  }
};

export default function ServicesPage() {
  const services = [
    { id: 1, title: 'Cardiology', icon: <HeartPulse size={32}/>, desc: 'Advanced heart care, diagnostics, and prevention programs.' },
    { id: 2, title: 'Neurology', icon: <Brain size={32}/>, desc: 'Expert treatment for disorders of the nervous system and brain.' },
    { id: 3, title: 'Orthopedics', icon: <Bone size={32}/>, desc: 'Care for bones, joints, ligaments, tendons, and muscles.' },
    { id: 4, title: 'General Medicine', icon: <Activity size={32}/>, desc: 'Comprehensive care for common illnesses and chronic conditions.' },
    { id: 5, title: 'Pediatrics', icon: <Stethoscope size={32}/>, desc: 'Specialized healthcare for infants, children, and adolescents.' },
    { id: 6, title: 'Vaccinations', icon: <Syringe size={32}/>, desc: 'Essential immunizations for travel and routine health maintenance.' }
  ];

  return (
    <div style={{ paddingBottom: '4rem' }}>
      <section className="section bg-light" style={{ padding: '6rem 0 4rem' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 className="text-gradient">Our Services</h1>
          <p className="subtitle" style={{ margin: '1rem auto 0' }}>
            We provide a wide array of specialized medical services designed for your complete health.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {services.map((srv) => (
              <div key={srv.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div className="card-icon-wrapper" style={{ marginBottom: '1.5rem' }}>
                  {srv.icon}
                </div>
                <h3 style={{ marginBottom: '1rem' }}>{srv.title}</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', flexGrow: 1 }}>{srv.desc}</p>
                <Link href="/book" style={{ color: 'var(--primary-color)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: 'auto' }}>
                  Book {srv.title} Consultation <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section text-center">
        <div className="container" style={{ maxWidth: '800px', background: 'var(--primary-light)', padding: '4rem 2rem', borderRadius: 'var(--radius-xl)' }}>
          <h2 style={{ color: 'var(--primary-dark)' }}>Need a specialized service not listed?</h2>
          <p style={{ margin: '1rem auto 2rem', color: 'var(--text-main)', fontSize: '1.125rem' }}>
            Contact our front desk. We partner with top specialists across the country.
          </p>
          <Link href="/book" className="btn btn-primary">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}

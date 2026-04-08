import React from 'react';
import Link from 'next/link';
import { Award, Users, Clock, Shield } from 'lucide-react';

export const metadata = {
  title: 'About Us | VitalsClinic',
  description: 'Learn about VitalsClinic, our history, our expert medical team, and our commitment to providing premium patient care.',
  keywords: 'about VitalsClinic, clinic history, doctors, medical team, healthcare commitment',
  openGraph: {
    title: 'About Us | VitalsClinic',
    description: 'Learn about VitalsClinic, our history, and our expert medical team.',
  }
};

export default function AboutPage() {
  return (
    <div style={{ paddingBottom: '4rem' }}>
      <section className="section bg-light" style={{ padding: '6rem 0 4rem' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 className="text-gradient">About VitalsClinic</h1>
          <p className="subtitle" style={{ margin: '1rem auto 0' }}>
            A legacy of excellence in healthcare. We are dedicated to your wellbeing.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '4rem', alignItems: 'center' }}>
            <div>
              <h2>Our Mission</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '1.125rem' }}>
                At VitalsClinic, our mission is to provide compassionate, comprehensive, and high-quality healthcare to our community. We believe in empowering our patients through education, preventive care, and advanced medical treatments.
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem' }}>
                Since our founding, we have been at the forefront of medical innovation, constantly updating our facilities and practices to ensure you receive the best care possible in a comfortable environment.
              </p>
            </div>
            <div style={{ 
              borderRadius: 'var(--radius-xl)', 
              background: 'linear-gradient(135deg, var(--primary-light), var(--secondary-light))',
              height: '400px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-md)'
            }}>
              <Shield size={120} color="var(--primary-color)" style={{ opacity: 0.5 }} />
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>Why Choose Us</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div className="card">
              <Award size={40} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
              <h3>Excellence</h3>
              <p style={{ color: 'var(--text-muted)' }}>Award-winning medical staff dedicated to the highest standards of care.</p>
            </div>
            <div className="card">
              <Users size={40} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
              <h3>Patient First</h3>
              <p style={{ color: 'var(--text-muted)' }}>Every decision we make is centered around the wellbeing of our patients.</p>
            </div>
            <div className="card">
              <Clock size={40} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
              <h3>Efficiency</h3>
              <p style={{ color: 'var(--text-muted)' }}>Streamlined processes from booking to treatment to respect your time.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

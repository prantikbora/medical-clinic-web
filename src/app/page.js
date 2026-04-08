import Link from 'next/link';
import { HeartPulse, Activity, ShieldCheck, ArrowRight, CalendarPlus } from 'lucide-react';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroBlob}></div>
        <div className="container">
          <div className={`${styles.heroContent} animate-fade-in`}>
            <div className={styles.heroBadge}>Modern Medical Care</div>
            <h1 className="text-gradient">Your Health is Our Greatest Priority</h1>
            <p className="subtitle" style={{ marginTop: '1.5rem' }}>
              Experience world-class healthcare with our team of expert medical professionals. We combine advanced technology with a compassionate, patient-first approach.
            </p>
            <div className={styles.heroBtns}>
              <Link href="/book" className="btn btn-primary">
                Book Appointment <ArrowRight size={20} />
              </Link>
              <Link href="/services" className="btn btn-outline">
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2>Exceptional Services</h2>
            <p className="subtitle" style={{ margin: '0 auto' }}>Comprehensive medical solutions tailored to your unique needs.</p>
          </div>
          
          <div className={styles.servicesGrid}>
            <div className="card">
              <div className="card-icon-wrapper">
                <HeartPulse size={32} />
              </div>
              <h3>Cardiology</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', flexGrow: 1 }}>
                State-of-the-art heart care including diagnostics, treatment, and preventive cardiology to keep your heart healthy.
              </p>
              <Link href="/services" style={{ color: 'var(--primary-color)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Learn more <ArrowRight size={16} />
              </Link>
            </div>

            <div className="card" style={{ transitionDelay: '100ms' }}>
              <div className="card-icon-wrapper">
                <Activity size={32} />
              </div>
              <h3>General Medicine</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', flexGrow: 1 }}>
                Comprehensive care for acute and chronic illnesses, providing the foundation for your long-term wellbeing.
              </p>
              <Link href="/services" style={{ color: 'var(--primary-color)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Learn more <ArrowRight size={16} />
              </Link>
            </div>

            <div className="card" style={{ transitionDelay: '200ms' }}>
              <div className="card-icon-wrapper">
                <ShieldCheck size={32} />
              </div>
              <h3>Preventive Care</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', flexGrow: 1 }}>
                Proactive health screenings and wellness programs to detect and prevent diseases before they become serious.
              </p>
              <Link href="/services" style={{ color: 'var(--primary-color)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Learn more <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container">
        <div className={styles.statsSection}>
          <div className="container" style={{ padding: '0 2rem' }}>
            <div className={styles.statsGrid}>
              <div>
                <div className={styles.statNumber}>15+</div>
                <div className={styles.statLabel}>Years Experience</div>
              </div>
              <div>
                <div className={styles.statNumber}>50+</div>
                <div className={styles.statLabel}>Specialist Doctors</div>
              </div>
              <div>
                <div className={styles.statNumber}>10k+</div>
                <div className={styles.statLabel}>Happy Patients</div>
              </div>
              <div>
                <div className={styles.statNumber}>24/7</div>
                <div className={styles.statLabel}>Emergency Care</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section text-center" style={{ marginBottom: '4rem' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2>Ready to take control of your health?</h2>
          <p className="subtitle" style={{ margin: '1rem auto 2rem' }}>
            Schedule a consultation with our experienced specialists today. We offer flexible appointment times to fit your busy life.
          </p>
          <Link href="/book" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
            <CalendarPlus style={{ marginRight: '0.5rem' }} /> Book Your Visit Now
          </Link>
        </div>
      </section>
    </>
  );
}

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Stethoscope } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div className={styles.footerCol}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--primary-color)', fontWeight: 700, fontSize: '1.5rem' }}>
            <Stethoscope size={28} />
            <span>VitalsClinic</span>
          </Link>
          <p style={{ color: 'var(--text-muted)' }}>
            Providing world-class healthcare with a patient-first approach. Your health is our priority.
          </p>
        </div>

        <div className={styles.footerCol}>
          <h4>Quick Links</h4>
          <div className={styles.footerLinks}>
            <Link href="/" className={styles.footerLink}>Home</Link>
            <Link href="/about" className={styles.footerLink}>About Us</Link>
            <Link href="/services" className={styles.footerLink}>Our Services</Link>
            <Link href="/book" className={styles.footerLink}>Book Appointment</Link>
          </div>
        </div>

        <div className={styles.footerCol}>
          <h4>Contact Us</h4>
          <div className={styles.contactInfo}>
            <div className={styles.contactItem}>
              <Phone className={styles.contactIcon} size={20} />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className={styles.contactItem}>
              <Mail className={styles.contactIcon} size={20} />
              <span>contact@vitalsclinic.com</span>
            </div>
            <div className={styles.contactItem}>
              <MapPin className={styles.contactIcon} size={20} />
              <span>123 Health Ave, Medical District, NY 10001</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className={`container ${styles.bottomBar}`}>
        <p>&copy; {new Date().getFullYear()} VitalsClinic. All rights reserved.</p>
      </div>
    </footer>
  );
}

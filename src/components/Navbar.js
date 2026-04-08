"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Stethoscope, Menu } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path) => pathname === path ? styles.navLinkActive : '';

  return (
    <nav className={`${styles.navbar} glass`}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <Stethoscope className={styles.logoIcon} size={32} />
          <span>VitalsClinic</span>
        </Link>
        
        <div className={styles.navLinks}>
          <Link href="/" className={`${styles.navLink} ${isActive('/')}`}>Home</Link>
          <Link href="/services" className={`${styles.navLink} ${isActive('/services')}`}>Services</Link>
          <Link href="/about" className={`${styles.navLink} ${isActive('/about')}`}>About</Link>
          <Link href="/book" className="btn btn-primary">Book Appointment</Link>
        </div>

        <button className={styles.mobileMenuBtn}>
          <Menu size={28} />
        </button>
      </div>
    </nav>
  );
}

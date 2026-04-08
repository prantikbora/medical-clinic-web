"use client";
import React, { useState } from 'react';
import { Calendar, User, Mail, Phone, Clock, FileText } from 'lucide-react';

export default function BookPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      e.target.reset();
    }, 5000);
  };

  return (
    <div style={{ paddingBottom: '4rem' }}>
      <title>Book an Appointment | VitalsClinic</title>
      <meta name="description" content="Schedule your medical appointment at VitalsClinic easily online. Choose your preferred doctor and time slot." />
      
      <section className="section bg-light" style={{ padding: '6rem 0 4rem' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
          <h1 className="text-gradient">Book an Appointment</h1>
          <p className="subtitle" style={{ margin: '1rem auto 0' }}>
            Take the first step towards better health. Fill out the form below and our team will confirm your slot.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="card">
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem' }} className="animate-fade-in">
                <div style={{ display: 'inline-flex', padding: '1rem', backgroundColor: 'var(--primary-light)', borderRadius: '50%', color: 'var(--primary-color)', marginBottom: '1.5rem' }}>
                  <Calendar size={48} />
                </div>
                <h2>Request Received!</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem', marginTop: '1rem' }}>
                  Thank you for choosing VitalsClinic. We will review your request and send a confirmation email shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label"><User size={16} style={{ display: 'inline', marginRight: '0.5rem', marginBottom: '-2px' }}/> Full Name</label>
                    <input type="text" className="form-control" placeholder="John Doe" required />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label"><Mail size={16} style={{ display: 'inline', marginRight: '0.5rem', marginBottom: '-2px' }}/> Email Address</label>
                    <input type="email" className="form-control" placeholder="john@example.com" required />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label"><Phone size={16} style={{ display: 'inline', marginRight: '0.5rem', marginBottom: '-2px' }}/> Phone Number</label>
                    <input type="tel" className="form-control" placeholder="(555) 123-4567" required />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label"><Calendar size={16} style={{ display: 'inline', marginRight: '0.5rem', marginBottom: '-2px' }}/> Preferred Date</label>
                    <input type="date" className="form-control" required />
                  </div>
                </div>

                <div className="form-group" style={{ marginTop: '1.5rem' }}>
                  <label className="form-label"><FileText size={16} style={{ display: 'inline', marginRight: '0.5rem', marginBottom: '-2px' }}/> Reason for Visit</label>
                  <select className="form-control" required>
                    <option value="">Select a service</option>
                    <option value="general">General Checkup</option>
                    <option value="cardio">Cardiology Consultation</option>
                    <option value="neuro">Neurology Consultation</option>
                    <option value="ortho">Orthopedics</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Additional Notes</label>
                  <textarea className="form-control" placeholder="Any specific symptoms or requests..."></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.125rem' }}>
                  Submit Request
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

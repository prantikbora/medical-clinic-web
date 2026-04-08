import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata = {
  title: 'VitalsClinic | Premium Medical Healthcare Services',
  description: 'VitalsClinic provides world-class medical services with experienced doctors, state-of-the-art facilities, and a patient-first approach. Book your appointment today.',
  keywords: 'medical clinic, healthcare, doctor appointment, premium health services, VitalsClinic',
  openGraph: {
    title: 'VitalsClinic | Premium Medical Healthcare',
    description: 'World-class medical services with experienced doctors.',
    url: 'https://vitalsclinic-example.com',
    siteName: 'VitalsClinic',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main style={{ paddingTop: 'var(--nav-height)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

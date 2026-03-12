import { Mail, Linkedin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" style={{ backgroundColor: '#0a0b0e', position: 'relative', overflow: 'hidden', marginTop: '4rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '4rem', paddingBottom: '2rem' }}>
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '2rem', marginBottom: '3rem' }}>
          
          <div style={{ flex: '1 1 300px' }}>
            <a href="#home" style={{ fontSize: '2rem', fontWeight: 700, color: '#f8f9fa', display: 'inline-block', marginBottom: '1rem' }}>
              KA<span style={{ color: '#6366f1' }}>.</span>
            </a>
            <p style={{ color: '#6c757d', maxWidth: '300px' }}>
              Dedicated to supporting and inspiring through engaging instruction and efficient administrative support.
            </p>
          </div>

          <div style={{ flex: '1 1 300px' }}>
            <h4 style={{ color: '#f8f9fa', fontSize: '1.2rem', marginBottom: '1.5rem' }}>Contact Info</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li>
                <a href="mailto:karimalamin99@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#adb5bd' }}>
                  <Mail size={18} color="var(--accent-primary)" /> karimalamin99@gmail.com
                </a>
              </li>
              <li>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#adb5bd' }}>
                  <Phone size={18} color="var(--accent-primary)" /> +961 81-981-324
                </span>
              </li>
              <li>
                <a href="https://linkedin.com/in/karim-al-amine-b55510371" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#adb5bd' }}>
                  <Linkedin size={18} color="var(--accent-primary)" /> LinkedIn Profile
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div style={{ textAlign: 'center', color: '#6c757d', fontSize: '0.9rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <p>&copy; {new Date().getFullYear()} Karim Al Amine. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

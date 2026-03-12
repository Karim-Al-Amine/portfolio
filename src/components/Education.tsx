import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Education & Certifications
        </motion.h2>

        <div className="grid grid-cols-2" style={{ marginTop: '3rem', gap: '3rem' }}>
          
          {/* Education Box */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ background: 'var(--accent-glow)', padding: '0.75rem', borderRadius: '12px' }}>
                <GraduationCap size={28} color="var(--accent-primary)" />
              </div>
              <h3 style={{ fontSize: '1.8rem', color: '#f8f9fa', margin: 0 }}>Education</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div className="glass-panel" style={{ padding: '2rem' }}>
                <h4 style={{ fontSize: '1.25rem', color: '#f8f9fa', marginBottom: '0.25rem' }}>BS in TESL</h4>
                <p style={{ color: 'var(--accent-secondary)', fontWeight: 500, marginBottom: '1rem' }}>Lebanese International University | 2022 - Present</p>
                <p style={{ color: '#adb5bd', margin: 0 }}>
                  Learnt the conventions of academic writing, utilizing technology to facilitate instruction, maximize learning outcomes, and create a classroom environment conducive to learning across various subjects and age groups.
                </p>
              </div>

              <div className="glass-panel" style={{ padding: '2rem' }}>
                <h4 style={{ fontSize: '1.25rem', color: '#f8f9fa', marginBottom: '0.25rem' }}>Technical Baccalaureate in IT</h4>
                <p style={{ color: 'var(--accent-secondary)', fontWeight: 500, marginBottom: '1rem' }}>CIS College | 2018 - 2020</p>
                <p style={{ color: '#adb5bd', margin: 0 }}>
                  Grasped core IT concepts including systems operations, basic networking, troubleshooting, and problem-solving. Developed analytical thinking and adaptability in technical environments.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Certificates Box */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ background: 'var(--accent-glow)', padding: '0.75rem', borderRadius: '12px' }}>
                <Award size={28} color="var(--accent-primary)" />
              </div>
              <h3 style={{ fontSize: '1.8rem', color: '#f8f9fa', margin: 0 }}>Certifications</h3>
            </div>

            <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', height: '100%', justifyContent: 'center' }}>
              <div style={{ 
                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))', 
                padding: '2rem', 
                borderRadius: '50%',
                marginBottom: '1.5rem',
                border: '1px solid var(--border-color)'
              }}>
                <Award size={64} color="var(--accent-secondary)" />
              </div>
              <h4 style={{ fontSize: '1.5rem', color: '#f8f9fa', marginBottom: '0.5rem' }}>Virtual Assistant Internship</h4>
              <p style={{ color: 'var(--accent-primary)', fontWeight: 500, marginBottom: '1.5rem' }}>XRWorkout | Nov 2025 – Jan 2026</p>
              <p style={{ color: '#adb5bd', marginBottom: '2rem' }}>
                Successfully completed a rigorous internship program focusing on administrative support, calendar management, and cross-timezone coordination.
              </p>
              <a 
                href={`${import.meta.env.BASE_URL}certificate.pdf`} 
                target="_blank" 
                rel="noreferrer" 
                className="btn btn-primary"
                style={{ alignSelf: 'center' }}
              >
                View Certificate
              </a>
            </div>
          </motion.div>

        </div>
      </div>
      <style>{`
        @media (max-width: 992px) {
          #education .grid-cols-2 {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default Education;

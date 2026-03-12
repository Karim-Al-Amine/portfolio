import { motion } from 'framer-motion';
import { BookOpen, Monitor, PenTool } from 'lucide-react';

const About = () => {
  const cards = [
    {
      icon: <BookOpen size={32} color="#f5ec72ff" />,
      title: 'Educator',
      description: 'Dedicated to supporting and inspiring young minds through engaging, thoughtful instruction.'
    },
    {
      icon: <Monitor size={32} color="#81dbd6ff" />,
      title: 'Virtual Assistant',
      description: 'Providing comprehensive administrative, scheduling, and project coordination support.'
    },
    {
      icon: <PenTool size={32} color="#e28e34ff" />,
      title: 'Writer & Proofreader',
      description: 'Ensuring clarity, precision, and impact in written communication.'
    }
  ];

  return (
    <section id="about" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.5fr)', gap: '4rem', alignItems: 'center', marginBottom: '4rem' }} className="about-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: '#f8f9fa' }}>
              Making a meaningful impact through education and organization.
            </h3>
            <p style={{ color: '#adb5bd', fontSize: '1.1rem', marginBottom: '1.5rem', lineHeight: 1.8 }}>
              Motivated undergraduate in Education TESL at the Lebanese International University, 
              with a strong passion for teaching and writing. I am driven by the goal of making a 
              meaningful impact on future generations through structured education.
            </p>
            <p style={{ color: '#adb5bd', fontSize: '1.1rem', lineHeight: 1.8 }}>
              Beyond the classroom, I excel as a Virtual Assistant, bringing strong analytical thinking, 
              time management, and adaptable problem-solving skills to every team I support across different time zones.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {cards.map((card, index) => (
              <motion.div
                key={card.title}
                className="glass-panel"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
                style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', padding: '1.5rem' }}
              >
                <div style={{ 
                  background: 'rgba(255,255,255,0.05)', 
                  padding: '1rem', 
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {card.icon}
                </div>
                <div>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#f8f9fa' }}>{card.title}</h4>
                  <p style={{ color: '#adb5bd', margin: 0 }}>{card.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 992px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default About;

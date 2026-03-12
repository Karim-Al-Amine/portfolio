import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: 'Virtual Assistant',
      company: 'XRWorkout',
      location: 'NYC, USA',
      period: 'November 2025 – January 2026',
      description: [
        'Provided administrative and operational support including scheduling and calendar management across time zones.',
        'Assisted with meeting preparation and summaries, research tasks, data organization, and client communication.'
      ]
    },
    {
      role: 'Educator',
      company: 'Genius Factory',
      location: 'Local',
      period: 'April 2023 - August 2023',
      description: [
        'Provided students with remedial lectures in various subjects for the upcoming school year.',
        'Prepared quizzes, assessments, and engaging science experiments.'
      ]
    },
    {
      role: 'Self-Employed Tutor / Agenda Teacher',
      company: 'Freelance',
      location: 'Local',
      period: 'September 2020 – Present',
      description: [
        'Helped increase students\' overall average, especially in core subjects like English, Science, and Math.'
      ]
    },
    {
      role: 'Crew Member',
      company: 'McDonald’s',
      location: 'Local',
      period: 'March 2021 - April 2023',
      description: [
        'Delivered high-quality customer service in a fast-paced environment, ensuring accurate order handling.',
        'Operated POS systems efficiently and supported teamwork under pressure.'
      ]
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container" style={{ maxWidth: '800px' }}>
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Work Experience
        </motion.h2>

        <div style={{ position: 'relative', marginTop: '4rem' }}>
          {/* Timeline Line */}
          <div style={{
            position: 'absolute',
            left: '20px',
            top: 0,
            bottom: 0,
            width: '2px',
            background: 'var(--border-color)',
            zIndex: 0
          }} />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.1 }}
              style={{
                position: 'relative',
                paddingLeft: '3rem',
                marginBottom: index === experiences.length - 1 ? 0 : '3rem',
                zIndex: 1
              }}
            >
              {/* Timeline Dot */}
              <div style={{
                position: 'absolute',
                left: '16px',
                top: '5px',
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: 'var(--accent-primary)',
                boxShadow: '0 0 10px var(--accent-primary)',
              }} />

              <div className="glass-panel" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', gap: '1rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.5rem', color: '#f8f9fa', marginBottom: '0.25rem' }}>{exp.role}</h3>
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--accent-secondary)', fontWeight: 500, margin: 0 }}>{exp.company}</h4>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      <Calendar size={16} /> {exp.period}
                    </div>
                    {exp.location !== 'Local' && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        <MapPin size={16} /> {exp.location}
                      </div>
                    )}
                  </div>
                </div>

                <ul style={{ paddingLeft: '1.2rem', color: '#adb5bd', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {exp.description.map((item, i) => (
                    <li key={i} style={{ lineHeight: 1.6 }}>{item}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

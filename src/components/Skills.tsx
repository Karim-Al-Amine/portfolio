import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Teaching / Education',
      skills: ['ESL / EFL', 'Online Teaching', 'Curriculum Development', 'Lesson Planning', 'Google Classroom LMS', 'Student Assessment']
    },
    {
      title: 'Language Instruction',
      skills: ['Conversational English', 'Grammar Instruction', 'Listening Comprehension', 'Vocabulary Development', 'Reading Comprehension', 'Accent Training']
    },
    {
      title: 'Virtual Assistance',
      skills: ['Calendar Management', 'Meeting Coordination', 'Time Zone Management', 'Email & Inbox Management', 'Note-Taking', 'Data Entry']
    },
    {
      title: 'Team & Leadership',
      skills: ['Progress Tracking', 'Presentation Skills', 'Conflict Resolution', 'Analytical Thinking', 'Time Management', 'Cross-Cultural Communication']
    }
  ];

  return (
    <section id="skills" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          My Skills
        </motion.h2>

        <div className="grid grid-cols-2" style={{ marginTop: '3rem' }}>
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              className="glass-panel"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <h3 style={{ fontSize: '1.3rem', color: '#f8f9fa', marginBottom: '1.5rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
                {category.title}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {category.skills.map((skill) => (
                  <span 
                    key={skill}
                    style={{
                      background: 'rgba(99, 102, 241, 0.1)',
                      color: '#e2e8f0',
                      border: '1px solid rgba(99, 102, 241, 0.2)',
                      padding: '0.5rem 1rem',
                      borderRadius: '50px',
                      fontSize: '0.9rem',
                      transition: 'all 0.2s ease',
                      cursor: 'default'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(99, 102, 241, 0.3)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(99, 102, 241, 0.1)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

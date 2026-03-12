import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '100px' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ maxWidth: '800px' }}
          >
            <h2 style={{ fontSize: '1.25rem', color: '#6366f1', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem', fontWeight: 600 }}>
              Welcome to my portfolio
            </h2>
            <h1 style={{ fontSize: '4.5rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>
              <span className="gradient-text">Karim Al Amine</span>
            </h1>
            <p style={{ fontSize: '1.25rem', color: '#adb5bd', marginBottom: '2.5rem', marginLeft: 'auto', marginRight: 'auto', maxWidth: '600px' }}>
              Educator | Proofreader | Ghostwriter | Writer
            </p>
            
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <a href="#contact" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                Let's Talk <ArrowRight size={20} />
              </a>
              <a href="/cv.docx" download="Karim_Al_Amine_CV.docx" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem', borderColor: 'rgba(255,255,255,0.2)' }}>
                Download CV <Download size={20} />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;

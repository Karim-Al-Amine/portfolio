import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '100px' }}>
      <div className="container" style={{ textAlign: 'left' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'start', justifyContent: 'center' }}>
          
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ maxWidth: '800px' }}
          >
            <h1 style={{ fontSize: '4.5rem', }}>
              <span className="gradient-text">Karim Al Amine</span>
            </h1>
            <p style={{ fontSize: '1.25rem', color: '#ffe9b3ff', marginTop: '-1em',marginLeft: 'auto', marginRight: 'auto', maxWidth: '600px' }}>
              Inspiring thought through every word taught.
            </p>
            <p style={{ fontSize: '1.25rem', color: '#adb5bd', marginBottom: '2.5rem', marginLeft: 'auto', marginRight: 'auto', maxWidth: '600px' }}>
              Educator | Proofreader | Ghostwriter | Writer
            </p>
            
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'start' }}>
              <a href="#contact" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                Let's Talk <ArrowRight size={20} />
              </a>
              <a href={`${import.meta.env.BASE_URL}cv.docx`} download="Karim_Al_Amine_CV.docx" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem', borderColor: 'rgba(255,255,255,0.2)' }}>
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

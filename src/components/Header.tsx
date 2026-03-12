import { useEffect, useState } from 'react';


const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'backdrop-blur-md bg-[#0f1115]/80 border-b border-white/10 py-4 shadow-lg' : 'bg-transparent py-6'
      }`}
      style={{
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
        backgroundColor: scrolled ? 'rgba(21, 17, 15, 0.3)' : 'transparent',
        borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.1)' : 'none',
        padding: scrolled ? '1rem 0' : '1.5rem 0',
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <a href="#home" style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f8f9fa' }}>
          KA<span style={{ color: '#ffda76ff' }}>.</span>
        </a>

        <nav style={{ display: 'flex', gap: '2rem' }}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              style={{
                fontSize: '0.9rem',
                fontWeight: 500,
                color: '#adb5bd',
                textTransform: 'uppercase',
                letterSpacing: '1px',
              }}
              className="nav-link"
              onMouseEnter={(e) => (e.currentTarget.style.color = '#f8f9fa')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#adb5bd')}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <a
          href={`${import.meta.env.BASE_URL}cv.docx`}
          download="Karim_Al_Amine_CV.docx"
          className="btn btn-outline"
          style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
        >
          Resume
        </a>
      </div>
    </header>
  );
};

export default Header;

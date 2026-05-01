export default function LogoSection() {
  return (
    <section className="logo-section">
      <div className="logo-section-content">
        <span className="logo-badge">IAIAC Learning</span>
        
        <img 
          src="/assets/content/LOGO/Logo.png" 
          alt="IAIAC - Institute of Artificial Intelligence & Application Centre" 
        />
        
        <p className="logo-section-text">
          <span className="logo-section-accent">IAIAC</span> is India's premier institute for <span className="logo-section-accent">Artificial Intelligence</span> and <span className="logo-section-accent">Applied Computing</span>, dedicated to empowering the next generation of AI innovators and leaders.
        </p>
        
        <p className="logo-section-text" style={{ fontSize: '14px', color: '#D1BFDF', marginTop: '8px' }}>
          🚀 Empowering the Next Generation of AI & Digital Innovation Leaders
        </p>
      </div>
    </section>
  );
}

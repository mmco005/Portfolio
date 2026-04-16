import './About.css';

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text">
            <p className="about-para">
              Hi! I'm <span className="highlight">Maryneil Co</span>, the youngest of three siblings, 
              born to Wilma G. Co and Nilo P. Co. From an early age, I demonstrated a strong commitment 
              to academic excellence and have maintained this dedication throughout my education.
            </p>
            
            <p className="about-para">
              I completed my elementary through senior high school education at 
              <span className="highlight"> National Teachers College</span>, where I consistently achieved 
              high honors. The rigorous academic environment helped shape my work ethic and passion for excellence.
            </p>
            
            <p className="about-para">
              Currently, I'm pursuing a degree in <span className="highlight">Computer Engineering</span> at 
              the <span className="highlight">Technological Institute of the Philippines (TIP) Manila</span>, 
              located in Quiapo. Driven by curiosity and determination, I'm building my knowledge and skills 
              in the field of technology, aiming to contribute meaningfully to the ever-evolving world of computing.
            </p>

            <div className="about-highlights">
              <div className="highlight-box">
                <span className="emoji">📚</span>
                <p>National Teachers College</p>
              </div>
              <div className="highlight-box">
                <span className="emoji">💻</span>
                <p>Computer Engineering</p>
              </div>
              <div className="highlight-box">
                <span className="emoji">🎓</span>
                <p>TIP Manila - Quiapo</p>
              </div>
            </div>
          </div>

          <div className="about-image">
            <div className="photo-frame">
              <div className="frame-decorations">
                <span className="decoration-top-left">🎀</span>
                <span className="decoration-top-right">✨</span>
                <span className="decoration-bottom-left">💕</span>
                <span className="decoration-bottom-right">🌸</span>
              </div>
              <div className="frame-border">
                <img 
                  src="/maryneil.JPG" 
                  alt="Maryneil Co Portrait" 
                  className="profile-photo"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

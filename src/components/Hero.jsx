import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-name">Maryneil Co</h1>
          <p className="hero-subtitle">Computer Engineering Student & Tech Enthusiast</p>
          <p className="hero-description">
            Creating elegant solutions with code at the Technological Institute of the Philippines
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">View My Work</button>
            <button className="btn btn-secondary">Get In Touch</button>
          </div>
        </div>
        <div className="hero-decoration">
          <div className="decoration-item">💕</div>
          <div className="decoration-item">✨</div>
          <div className="decoration-item">🎀</div>
        </div>
      </div>
    </section>
  );
}

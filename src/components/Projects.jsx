import './Projects.css';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Portfolio Website",
      description: "A beautiful coquette-themed portfolio showcasing work, skills, and achievements with React and Vite.",
      tags: ["React", "Vite", "CSS", "Responsive"],
      emoji: "💻",
      link: "https://coquette-portfolio-lyart-psi.vercel.app/"
    },
    {
      id: 2,
      title: "Crypto-Pulse",
      description: "A crypto market dashboard with real-time prices, trading trends, and portfolio insight.",
      tags: ["JavaScript", "Node.js", "MongoDB", "React"],
      emoji: "📈",
      link: "https://crypto-pulse-gold-seven.vercel.app/"
    },
    {
      id: 3,
      title: "Weather App",
      description: "A weather dashboard that delivers forecasts, current conditions, and city lookup.",
      tags: ["React", "API", "JavaScript", "Weather"],
      emoji: "🌤️",
      link: "https://weather.com/"
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        
        <div className="projects-grid">
          {projects.map((project, idx) => (
            <div key={project.id} className="project-card" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="project-emoji">{project.emoji}</div>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag, i) => (
                  <span key={i} className="project-tag">{tag}</span>
                ))}
              </div>
              {project.link ? (
                <a href={project.link} target="_blank" rel="noreferrer" className="project-btn">View Project →</a>
              ) : (
                <button className="project-btn">View Project →</button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

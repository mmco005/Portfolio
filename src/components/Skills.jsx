import './Skills.css';

export default function Skills() {
  const skillCategories = [
    {
      category: "Programming Languages",
      skills: ["Python", "JavaScript", "C++", "Java"]
    },
    {
      category: "Web Development",
      skills: ["React", "HTML", "CSS", "Vite"]
    },
    {
      category: "Tools & Technologies",
      skills: ["Git", "VS Code", "Linux", "MySQL"]
    },
    {
      category: "Soft Skills",
      skills: ["Problem Solving", "Teamwork", "Communication", "Creativity"]
    }
  ];

  return (
    <section className="skills" id="skills">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        
        <div className="skills-grid">
          {skillCategories.map((cat, idx) => (
            <div key={idx} className="skill-card" style={{ animationDelay: `${idx * 0.1}s` }}>
              <h3>{cat.category}</h3>
              <div className="skill-tags">
                {cat.skills.map((skill, i) => (
                  <span key={i} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

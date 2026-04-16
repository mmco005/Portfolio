import './Achievements.css';

export default function Achievements() {
  const achievements = [
    {
      id: 1,
      icon: "🏆",
      title: "High Honors Graduate",
      description: "Consistently achieved high honors throughout elementary and senior high school at National Teachers College"
    },
    {
      id: 2,
      icon: "🎓",
      title: "Computer Engineering Student",
      description: "Currently pursuing Bachelor of Science in Computer Engineering at Technological Institute of the Philippines"
    },
    {
      id: 3,
      icon: "💡",
      title: "Tech Innovator",
      description: "Passionate about creating innovative solutions and contributing to the field of computing"
    },
    {
      id: 4,
      icon: "🎯",
      title: "Dedicated Learner",
      description: "Committed to continuous learning and staying updated with latest technologies and industry trends"
    },
    {
      id: 5,
      icon: "🤝",
      title: "Team Player",
      description: "Excellent collaboration skills and experience working effectively in team environments"
    },
    {
      id: 6,
      icon: "⚡",
      title: "Problem Solver",
      description: "Strong analytical and problem-solving skills developed through coursework and projects"
    }
  ];

  return (
    <section className="achievements" id="achievements">
      <div className="container">
        <h2 className="section-title">Achievements & Milestones</h2>
        
        <div className="achievements-grid">
          {achievements.map((achievement, idx) => (
            <div key={achievement.id} className="achievement-card" style={{ animationDelay: `${idx * 0.08}s` }}>
              <div className="achievement-icon">{achievement.icon}</div>
              <h3>{achievement.title}</h3>
              <p>{achievement.description}</p>
              <div className="achievement-accent"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

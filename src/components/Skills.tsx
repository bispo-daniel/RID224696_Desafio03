import { skills } from "../data/skills";

const Skills: React.FC = () => {
  return (
    <section id="skills" className="section">
      <header className="section-header">
        <p className="section-kicker">STACK</p>
        <h2 className="section-title">Tecnologias que utilizo</h2>
      </header>

      <div className="skills-grid">
        {skills.map((skill) => (
          <span key={skill} className="skill-pill">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Skills;

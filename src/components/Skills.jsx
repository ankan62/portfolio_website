
import {
  Code2,
  Database,
  BrainCircuit,
  Globe,
  Wrench
} from 'lucide-react'

function Skills() {
  const skillGroups = [
    {
      title: 'Programming',
      icon: <Code2 />,
      skills: ['Python', 'C', 'SQL']
    },
    {
      title: 'Data Analysis',
      icon: <Database />,
      skills: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn']
    },
    {
      title: 'AI & Machine Learning',
      icon: <BrainCircuit />,
      skills: ['Machine Learning', 'Deep Learning', 'CNN', 'NLP', 'RAG']
    },
    {
      title: 'Web Development',
      icon: <Globe />,
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Flask', 'Streamlit']
    },
    {
      title: 'Tools & Platforms',
      icon: <Wrench />,
      skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'FAISS']
    }
  ]

  return (
    <section className="skills section" id="skills">
      <div className="section-heading">
        <p>WHAT I WORK WITH</p>
        <h2>Technical <span>Skills</span></h2>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.title}>
            <div className="skill-title">
              {group.icon}
              <h3>{group.title}</h3>
            </div>

            <div className="skill-list">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills

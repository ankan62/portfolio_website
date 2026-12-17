
import { GraduationCap, Code2, BrainCircuit } from 'lucide-react'

function About() {
  return (
    <section className="about section" id="about">
      <div className="section-heading">
        <p>GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h3>Passionate about building with technology.</h3>

          <p>
            I'm Ankan Mondal, an aspiring AI/ML Developer interested
            in building intelligent solutions to real-world problems.
          </p>

          <p>
            I work with Python, Machine Learning, Deep Learning and
            Generative AI. I enjoy learning new technologies and
            developing practical projects that turn ideas into reality.
          </p>

          <p>
            Currently, I'm focused on improving my technical skills
            and looking for opportunities to contribute to real-world
            AI and Machine Learning projects.
          </p>
        </div>

        <div className="about-cards">
          <div className="about-card">
            <GraduationCap />
            <h4>Education</h4>
            <p>Computer Science / Related Field</p>
          </div>

          <div className="about-card">
            <Code2 />
            <h4>Development</h4>
            <p>Python & AI Applications</p>
          </div>

          <div className="about-card">
            <BrainCircuit />
            <h4>Interests</h4>
            <p>Machine Learning & Generative AI</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

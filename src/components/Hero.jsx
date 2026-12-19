
import { ArrowUpRight, Download } from 'lucide-react'
import { siGithub} from 'simple-icons'

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <div className="availability">
          <span className="status-dot"></span>
          Open to internship opportunities
        </div>

        <p className="hero-intro">HELLO, I'M</p>

        <h1>
          Ankan Mondal.
        </h1>

        <h2>
          AI/ML Developer
        </h2>

        <p className="hero-description">
          I build intelligent applications using Python,
          Machine Learning and Generative AI.
          Passionate about turning ideas into real-world solutions.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">
            Explore My Work <ArrowUpRight size={18} />
          </a>

          <a
            href="/cv.pdf"
            download="Ankan_Mondal_CV.pdf"
            className="btn btn-primary"
          >
            <Download size={18} />
            Download CV
          </a>
        </div>

        <div className="hero-socials">
  <a href="https://github.com/ankan62" target="_blank" rel="noreferrer">
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
      <path d={siGithub.path} />
    </svg>
  </a>

  {/* <a href="https://linkedin.com/in/ankan62" target="_blank" rel="noreferrer">
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
      <path d={siLinkedin.path} />
    </svg>
  </a> */}
</div>

      </div>

      <div className="hero-visual">
        <div className="visual-card">
          <div className="code-header">
            <span></span><span></span><span></span>
            <p>developer.py</p>
          </div>

          <div className="code-content">
            <p><span className="code-purple">class</span> Developer:</p>
            <p className="indent">
              name = <span className="code-green">"Ankan Mondal"</span>
            </p>
            <p className="indent">
              role = <span className="code-green">"AI/ML Developer"</span>
            </p>
            <p className="indent">
              skills = [
            </p>
            <p className="indent2">"Python", "ML",</p>
            <p className="indent2">"Deep Learning",</p>
            <p className="indent2">"Generative AI"</p>
            <p className="indent">]</p>
            <br />
            <p>
              <span className="code-purple">def</span> build_future():
            </p>
            <p className="indent">
              <span className="code-purple">return</span> "Keep Learning"
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

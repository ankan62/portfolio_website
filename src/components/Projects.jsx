
import { ExternalLink, FileText, BrainCircuit, Code2 } from 'lucide-react'
function Projects() {
  const projects = [
    {
      title: 'PDF RAG Chatbot',
      description:
        'An AI-powered application that allows users to upload PDF documents and ask questions. Uses semantic search and Gemini to generate context-aware answers.',
      tech: ['Python', 'FAISS', 'Gemini', 'Flask', 'Streamlit'],
      icon: <FileText />,
      github: 'https://github.com/YOUR_USERNAME/YOUR_REPO',
      status: 'Built'
    },
    {
      title: 'CNN Image Classification',
      description:
        'A deep learning project using Convolutional Neural Networks to classify images and explore computer vision applications.',
      tech: ['Python', 'TensorFlow', 'CNN', 'Deep Learning'],
      icon: <BrainCircuit />,
      github: 'https://github.com/YOUR_USERNAME/YOUR_REPO',
      status: 'Built'
    },
    {
      title: 'Smart City AI Project',
      description:
        'An AI-based smart city concept focused on identifying road damage and analyzing air pollution to support better urban management.',
      tech: ['Python', 'Machine Learning', 'Computer Vision'],
      icon: <Code2 />,
      github: 'https://github.com/YOUR_USERNAME/YOUR_REPO',
      status: 'In Progress'
    }
  ]

  return (
    <section className="projects section" id="projects">
      <div className="section-heading">
        <p>MY RECENT WORK</p>
        <h2>Featured <span>Projects</span></h2>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <div className="project-top">
              <div className="project-icon">{project.icon}</div>
              <span className="project-status">{project.status}</span>
            </div>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-tech">
              {project.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="project-links">
              <a href={project.github} target="_blank" rel="noreferrer">
                <ExternalLink size={17} /> GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects

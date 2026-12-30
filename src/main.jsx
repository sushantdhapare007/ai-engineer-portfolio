
import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  Mail,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Database,
  Bot,
  FileText,
  Menu,
  Download
} from 'lucide-react';

import './styles.css';

const projects = [
  {
    number: '01',
    title: 'AI PDF RAG Chatbot',
    category: 'GENERATIVE AI · RAG',
    description:
      'A modular PDF question-answering system that loads documents, splits content into chunks, creates vector embeddings, retrieves relevant context and streams grounded answers.',
    stack: ['Python', 'LangChain LCEL', 'ChromaDB', 'Ollama', 'FastAPI'],
    icon: FileText,
    github: 'https://github.com/your-username'
  },
  {
    number: '02',
    title: 'AI Document Assistant',
    category: 'NLP · DEEP LEARNING',
    description:
      'A document-processing project exploring text classification, named-entity recognition, translation, summarization, question answering and image-text understanding.',
    stack: ['Python', 'Transformers', 'Hugging Face', 'NLP', 'CLIP'],
    icon: BrainCircuit,
    github: 'https://github.com/your-username'
  },
  {
    number: '03',
    title: 'Car Price Prediction API',
    category: 'MACHINE LEARNING · BACKEND',
    description:
      'A machine-learning prediction service built with FastAPI, with API endpoints for serving car-price predictions and learning backend integration.',
    stack: ['Python', 'FastAPI', 'Scikit-learn', 'Pydantic', 'REST API'],
    icon: Code2,
    github: 'https://github.com/your-username'
  },
  {
    number: '04',
    title: 'Cat vs Dog Image Classifier',
    category: 'COMPUTER VISION · DEEP LEARNING',
    description:
      'An image-classification model built with TensorFlow, with experiments in CNN training and transfer learning using VGG16.',
    stack: ['Python', 'TensorFlow', 'Keras', 'CNN', 'VGG16'],
    icon: Bot,
    github: 'https://github.com/your-username'
  }
];

const skills = [
  {
    title: 'Programming',
    icon: Code2,
    items: ['Python', 'OOP', 'Data Structures', 'REST APIs']
  },
  {
    title: 'AI & Machine Learning',
    icon: BrainCircuit,
    items: [
      'Machine Learning',
      'Deep Learning',
      'Scikit-learn',
      'TensorFlow',
      'PyTorch'
    ]
  },
  {
    title: 'Generative AI',
    icon: Bot,
    items: [
      'LLMs',
      'RAG',
      'LangChain / LCEL',
      'Hugging Face',
      'Prompt Engineering'
    ]
  },
  {
    title: 'Data & Tools',
    icon: Database,
    items: [
      'NumPy',
      'Pandas',
      'Matplotlib',
      'ChromaDB',
      'Git',
      'Docker'
    ]
  }
];

function App() {
  return (
    <div className="app">

      {/* NAVIGATION */}
      <nav className="nav wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">AI</span>
          <span>
            Sushant Dhapare<span className="dot">.</span>
          </span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a className="nav-cta" href="#contact">
          Let's connect <ArrowUpRight size={15} />
        </a>

        <a className="mobile-menu" href="#contact" aria-label="Contact">
          <Menu size={22} />
        </a>
      </nav>

      <main>

        {/* HOME SECTION */}
        <section className="hero wrap" id="home">

          <div className="hero-copy">

            <div className="eyebrow">
              <span className="pulse" />
              OPEN TO AI / ML OPPORTUNITIES
            </div>

            <p className="hello">Hello, I'm</p>

            <h1>
              AI Engineer
              <span className="accent"> in the making.</span>
            </h1>

            <p className="hero-desc">
              I build practical AI solutions with Python, machine learning,
              deep learning and generative AI. I enjoy turning complex ideas
              into useful applications.
            </p>

            <div className="hero-actions">
              <a className="button primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a className="button secondary" href="#contact">
                Get in touch <Mail size={16} />
              </a>

              <a
              className="button primary"
              href="/Sushant_Dhapare_resume.pdf"
              download="Sushant_Dhapare_resume.pdf"
            >
              <Download size={17} />
              Download Resume
            </a>
            </div>

            <div className="social-row">
              <a
                href="https://github.com/sushantdhapare007"
                target="_blank"
                rel="noreferrer"
              >
                <Code2 size={17} /> GitHub
              </a>
            </div>

          </div>

          <div className="hero-visual">

            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="core">
              <BrainCircuit size={74} strokeWidth={1.15} />
              <span>
                BUILDING
                <br />
                INTELLIGENCE
              </span>
            </div>

            <div className="float-card card-python">
              <span className="mini-icon">Py</span>
              <div>
                <b>Python</b>
                <small>Core language</small>
              </div>
            </div>

            <div className="float-card card-llm">
              <Bot size={20} />
              <div>
                <b>Generative AI</b>
                <small>LLMs · RAG</small>
              </div>
            </div>

            <div className="float-card card-ml">
              <Database size={19} />
              <div>
                <b>Machine Learning</b>
                <small>Models · Data</small>
              </div>
            </div>

            <div className="visual-grid" />

          </div>

          <div className="hero-bottom">
            <span>BASED IN INDIA</span>
            <span>PYTHON · AI · ML · GENAI</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>

        </section>

        {/* ABOUT SECTION */}
        <section className="section wrap" id="about">

          <div className="section-kicker">
            01 / ABOUT ME
          </div>

          <div className="about-grid">

            <h2>
              Curious mind.
              <br />
              <span className="muted">Builder mindset.</span>
            </h2>

            <div className="about-text">

              <p>
                I'm a Information Technology graduate focused on becoming an
                AI Engineer. My learning journey covers the foundations
                of Python and data science through machine learning,
                deep learning, NLP and large language models.
              </p>

              <p>
                I learn by building. My projects include a
                retrieval-augmented generation chatbot for PDF documents,
                an AI document assistant, a prediction API and a
                computer-vision classifier. I'm continuing to strengthen
                my engineering skills and build AI applications that
                solve real problems.
              </p>

              <div className="facts">

                <div>
                  <b>B.Tech</b>
                  <span>Information Technology</span>
                </div>

                <div>
                  <b>AI / ML</b>
                  <span>Career focus</span>
                </div>

                <div>
                  <b>Hands-on</b>
                  <span>Project learning</span>
                </div>

              </div>

            </div>

          </div>

        </section>

        {/* SKILLS SECTION */}
        <section className="section wrap" id="skills">

          <div className="section-kicker">
            02 / TECHNICAL SKILLS
          </div>

          <div className="section-heading">

            <h2>
              Tools I work <span className="muted">with.</span>
            </h2>

            <p>
              A growing toolkit for developing intelligent applications.
            </p>

          </div>

          <div className="skills-grid">

            {skills.map((s) => {
              const Icon = s.icon;

              return (
                <article className="skill-card" key={s.title}>

                  <div className="skill-icon">
                    <Icon size={21} />
                  </div>

                  <h3>{s.title}</h3>

                  <div className="tags">
                    {s.items.map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </div>

                </article>
              );
            })}

          </div>

        </section>

        {/* PROJECTS SECTION */}
        <section className="section wrap" id="projects">

          <div className="section-kicker">
            03 / SELECTED PROJECTS
          </div>

          <div className="section-heading">

            <h2>
              Things I've <span className="muted">built.</span>
            </h2>

            <p>
              Practical projects across GenAI, NLP, machine learning
              and computer vision.
            </p>

          </div>

          <div className="projects-grid">

            {projects.map((p) => {
              const Icon = p.icon;

              return (
                <article className="project-card" key={p.number}>

                  <div className="project-top">
                    <span>{p.number} / PROJECT</span>
                    <Icon size={23} />
                  </div>

                  <p className="project-category">
                    {p.category}
                  </p>

                  <h3>{p.title}</h3>

                  <p className="project-desc">
                    {p.description}
                  </p>

                  <div className="tags">
                    {p.stack.map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </div>

                  

                </article>
              );
            })}

          </div>

        </section>

        {/* EDUCATION SECTION */}
        <section className="section wrap education">

          <div className="section-kicker">
            04 / EDUCATION & LEARNING
          </div>

          <div className="education-card">

            <div>
              <span className="project-category">
                EDUCATION
              </span>

              <h3>Bachelor of Technology</h3>

              <p>Information Technology</p>
            </div>

            <div className="education-side">
              <span className="status-dot" />
              Focused on continuous learning
              <br />
              and practical AI development.
            </div>

          </div>

        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section" id="contact">

          <div className="wrap contact-inner">

            <div className="section-kicker">
              05 / CONTACT
            </div>

            <h2>
              Have an opportunity
              <br />
              or an idea? <span className="accent">Let's talk.</span>
            </h2>

            <p>
              I'm interested in AI / ML opportunities, internships
              and projects where I can learn, contribute and grow.
            </p>

            <div className="contact-actions">

              <a
              className="button primary"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=sushantd7499@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Mail size={17} />
              Email me
            </a>

            </div>

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer wrap">

        <a className="brand" href="#home">
          <span className="brand-mark">AI</span>
          Sushant Dhapare<span className="dot">.</span>
        </a>

        <span>Designed & built with curiosity.</span>

        <a href="#home">
          Back to top ↑
        </a>

      </footer>

    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import './App.css'

function App() {
  const [copied, setCopied] = useState(false)
  const [activeFilter, setActiveFilter] = useState('all')

  useEffect(() => {
    const handleScroll = () => {
      const backToTopButton = document.getElementById('back-to-top')
      if (window.scrollY > 300) {
        backToTopButton.classList.add('show')
      } else {
        backToTopButton.classList.remove('show')
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleFilterClick = (filter) => {
    setActiveFilter(filter)
  }

  const copyEmail = () => {
    navigator.clipboard.writeText('your.email@example.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="app">
      {/* Navigation */}
      {/* Tab Sidebar */}
      <nav className="tab-sidebar">
        <div className="tab-nav">
          <a href="#home" className="tab-link" title="Home" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
            <span className="tab-icon"><i className="fa-solid fa-house"></i></span>
          </a>
          <a href="#about" className="tab-link" title="About">
            <span className="tab-icon"><i className="fa-solid fa-user"></i></span>
          </a>
          <a href="#portfolio" className="tab-link" title="Portfolio">
            <span className="tab-icon"><i className="fa-solid fa-briefcase"></i></span>
          </a>
          <a href="#contact" className="tab-link" title="Contact">
            <span className="tab-icon"><i className="fa-solid fa-paper-plane"></i></span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="cityscape">
        </div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="hero-subtitle">Building high-impact digital solutions for everyone.</p>
          <h1 className="hero-title">
            <span>I </span>
            <motion.span
              className="animated-word"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {['c', 'r', 'e', 'a', 't', 'e'].map((letter, i) => (
                <span
                  key={i}
                  className="animated-letter"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {letter}
                </span>
              ))}
            </motion.span>
            <motion.span
              className="animated-word"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {['d', 'i', 'g', 'i', 't', 'a', 'l'].map((letter, i) => (
                <span
                  key={i}
                  className="animated-letter"
                  style={{ animationDelay: `${i * 0.1 + 0.6}s` }}
                >
                  {letter}
                </span>
              ))}
            </motion.span>
            <motion.span
              className="animated-word"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              {['e', 'x', 'p', 'e', 'r', 'i', 'e', 'n', 'c', 'e', 's'].map((letter, i) => (
                <span
                  key={i}
                  className="animated-letter"
                  style={{ animationDelay: `${i * 0.1 + 1.2}s` }}
                >
                  {letter}
                </span>
              ))}
            </motion.span>
          </h1>
          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <a href="https://wa.me/60123024855" target="_blank" rel="noopener noreferrer" className="btn-primary btn-large">
                <i className="fab fa-whatsapp"></i> Hire Me
              </a>
            <a href="#portfolio" className="btn-secondary btn-large">View Work</a>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="section-header">
          <p className="section-label">BEHIND THE MASK</p>
          <h2 className="section-title">Greetings! Your friendly neighbourhood developer.</h2>
        </div>

        <div className="about-content">
          <motion.div
            className="profile-card"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="/assets/image/huzairul-picture.jpeg"
              alt="Profile"
              className="profile-image"
            />
            <h3 className="profile-name">Huzairul</h3>
            <p className="profile-description">Software Developer</p>
          </motion.div>

          <motion.div
            className="about-bio"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bio-grid">
              <div className="bio-item">
                <h4>Mission</h4>
                <p>To create innovative digital solutions that solve real-world problems and enhance user experiences through cutting-edge technology and thoughtful design.</p>
              </div>
              <div className="bio-item">
                <h4>Vision</h4>
                <p>A digitally empowered world where technology bridges gaps, connects communities, and enables individuals and businesses to achieve their full potential.</p>
              </div>
              <div className="bio-item bio-item-full">
                <h4>Current Projects</h4>
                <div className="project-info">
                  <span className="project-name">Rajin.my</span>
                  <p className="project-desc">Job placement platform for Malaysia</p>
                </div>
                <div className="project-info" style={{marginTop: '1rem'}}>
                  <span className="project-name">WorkList</span>
                  <p className="project-desc">Collaborative task management platform</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section">
        <div className="section-header">
          <p className="section-label">MY ARSENAL</p>
          <h2 className="section-title">Skills & Technologies</h2>
        </div>

        <div className="skills-container">
          <div className="skills-categories">
            <div className="skill-category">
              <h3>Frontend</h3>
              <div className="skill-tags">
                <span>HTML5</span>
                <span>CSS3</span>
                <span>JavaScript</span>
                <span>React</span>
                <span>Bootstrap</span>
                <span>Ionic</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Backend</h3>
              <div className="skill-tags">
                <span>PHP</span>
                <span>Node.js</span>
                <span>Firebase</span>
                <span>MySQL</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Tools</h3>
              <div className="skill-tags">
                <span>Git</span>
                <span>GitHub</span>
                <span>WordPress</span>
                <span>Photoshop</span>
                <span>Figma</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="portfolio section-bg">
        <div className="container">
          <div className="section-title text-center">
            <p className="section-label">MY PORTFOLIO</p>
            <h2>Showcasing innovative projects that solve real-world problems</h2>
          </div>

          <div className="row" style={{ marginTop: '20px' }}>
            <div className="col-lg-12 d-flex justify-content-center">
              <ul id="portfolio-filters">
                <li
                  className={activeFilter === 'all' ? 'filter-active' : ''}
                  onClick={() => handleFilterClick('all')}
                >
                  All
                </li>
                <li
                  className={activeFilter === 'app' ? 'filter-active' : ''}
                  onClick={() => handleFilterClick('app')}
                >
                  App
                </li>
                <li
                  className={activeFilter === 'web' ? 'filter-active' : ''}
                  onClick={() => handleFilterClick('web')}
                >
                  Web
                </li>
              </ul>
            </div>
          </div>

          <div className="row portfolio-container">
            {[
              {
                id: 1,
                category: 'app',
                title: 'MyBaiki Apps',
                image: '/assets/portfolio/Portfolio-MyBaiki.png',
                problem: 'Difficulty in finding reliable mechanics for urgent repairs.',
                solution: 'On-demand mechanic booking platform with real-time tracking.'
              },
              {
                id: 2,
                category: 'app',
                title: 'Getudio Apps',
                image: '/assets/portfolio/Portfolio-Getudio.png',
                problem: 'Clients want to book facilities or studios.',
                solution: 'Mobile app that helps users easily book facilities.'
              },
              {
                id: 3,
                category: 'app',
                title: 'MyAestic Apps',
                image: '/assets/portfolio/Portfolio-MyAestic.png',
                problem: 'Users want to do treatments in Malaysia and know prices.',
                solution: 'App that lists all treatments available in Malaysia.'
              },
              {
                id: 4,
                category: 'web',
                title: 'Getudio Website',
                image: '/assets/portfolio/Portfolio-Getudio Website.png',
                problem: 'Clients need an online platform to book facilities or studios.',
                solution: 'Web platform that helps users easily book facilities online.'
              },
              {
                id: 5,
                category: 'web',
                title: 'Altica Website',
                image: '/assets/portfolio/Portfolio-altica-website.png',
                problem: 'Corporate client needed a modern digital identity.',
                solution: 'Sleek, corporate website with CMS integration.'
              },
              {
                id: 6,
                category: 'web',
                title: 'Fitness Gym Website',
                image: '/assets/portfolio/fitness-gym.png',
                problem: 'Gym members need to check their BMI easily.',
                solution: 'Simple BMI calculator and health tracking tool.'
              },
              {
                id: 7,
                category: 'web',
                title: 'Todo React App',
                image: '/assets/portfolio/react-todo.png',
                problem: 'Need for a simple, efficient task management tool.',
                solution: 'React-based application with local storage persistence.'
              },
              {
                id: 8,
                category: 'web',
                title: 'Rajin.my',
                image: '/assets/portfolio/rajin-portfolio.png',
                problem: 'People need help finding jobs and connecting with employers.',
                solution: 'Job placement platform connecting job seekers with employers.'
              },
              {
                id: 9,
                category: 'web',
                title: 'WorkList',
                image: '/assets/portfolio/portfolio-worklist.png',
                problem: 'Teams needed a better way to track daily tasks.',
                solution: 'Collaborative task board with real-time updates.'
              }
            ].filter(item => activeFilter === 'all' || item.category === activeFilter).map((project, index) => (
              <motion.div
                key={project.id}
                className={`col-lg-4 col-md-6 portfolio-item filter-${project.category}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="portfolio-wrap">
                  <img
                    src={project.image}
                    className="img-fluid"
                    alt={project.title}
                  />
                  <div className="portfolio-info">
                    <h4>{project.title}</h4>
                    <p className="portfolio-cat">{project.category}</p>
                    <div className="portfolio-desc">
                      <p><strong>Problem:</strong> {project.problem}</p>
                      <p><strong>Solution:</strong> {project.solution}</p>
                    </div>
                    <div className="portfolio-links">
                      <a href="#" data-gallery="portfolioGallery" className="portfolio-lightbox" title={project.title}><i className="bx bx-plus"></i></a>
                      <a href="#" className="portfolio-details-lightbox" data-glightbox="type: external" title="Portfolio Details"><i className="bx bx-link"></i></a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="section-header">
            <p className="section-label">GET IN TOUCH</p>
            <h2 className="section-title">Let's work together</h2>
          </div>
          <div className="contact-content">
            <p className="contact-text">
              Have a project in mind or want to discuss a potential collaboration?
              I'm always open to new opportunities and challenges.
            </p>
            <div className="contact-actions">
              <a href="https://wa.me/60123024855" target="_blank" rel="noopener noreferrer" className="btn-primary btn-large">
                <i className="fab fa-whatsapp"></i> Hire Me
              </a>
              <a href="https://www.linkedin.com/in/huzairul-shazmey-005027176/" target="_blank" rel="noopener noreferrer" className="btn-secondary btn-large">
                <i className="fab fa-linkedin"></i> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-section">
        <div className="footer-content">
          <div className="footer-mission">
            <h6>Vision & Mission</h6>
            <p className="text-justify">
              To create innovative digital solutions that solve real-world problems and enhance user experiences through cutting-edge technology and thoughtful design. A digitally empowered world where technology bridges gaps, connects communities, and enables individuals and businesses to achieve their full potential.
            </p>
          </div>

          <div className="footer-quick-links">
            <h6>Quick Links</h6>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-brand">Huzairul &copy; {new Date().getFullYear()}</p>
          <div className="footer-socials">
            <a href="https://www.linkedin.com/in/huzairul-shazmey-005027176/" className="social-link">
              <i className="bx bxl-linkedin"></i>
            </a>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button
        id="back-to-top"
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        title="Back to Top"
      >
        <i className="fas fa-arrow-up"></i>
      </button>
    </div>
  )
}

export default App

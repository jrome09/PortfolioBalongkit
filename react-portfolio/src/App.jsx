import { useMemo, useState, useEffect } from 'react';

const FLOWISE_ENDPOINT = 'https://cloud.flowiseai.com/api/v1/prediction/68ded770-2638-492c-8d2f-0e609efcbfa2';

export async function queryFlowise(data) {
  const response = await fetch(FLOWISE_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Flowise request failed: ${response.status} ${response.statusText}`);
  }

  const result = await response.json();
  return result;
}

const projectsSeed = [
  {
    title: 'RestNest Homes',
    description:
      'Complete redesign of a home rental platform focusing on user experience and booking optimization. Creating an experience where comfort and homeliness go hand in hand.',
    image: '/img/Home.png',
    figmaLink:
      'https://www.figma.com/design/JP4KRuiIn9PP4sIzApM3bN/Home-Owner-Reservation--Original-?node-id=0-1&t=js68jpdJzFXu7VbT-1',
  },
  {
    title: 'Master Bicycle',
    description:
      'Modern e-commerce website for premium fixed-gear bicycles. Sleek design showcasing the Tsunami Fixed Geared 2024 with minimalist aesthetic and dark theme.',
    image: '/img/bike.png',
    figmaLink: 'https://www.figma.com/design/6t7pq8v0IbrjdfrsMVD5Uc/Master-bicycle?node-id=0-1&p=f',
  },
  {
    title: 'Inatu Chili Sauce',
    description:
      'Spicy food product website featuring premium chili garlic oil sauce. Dynamic design highlighting the heat and flavor of exotic chillies with vibrant red accents.',
    image: '/img/Chili.png',
    figmaLink: 'https://www.figma.com/design/95ZnWXdcxttSqSzF2Fut9d/Chili-Garlic?t=js68jpdJzFXu7VbT-1',
  },
];

function App() {
  const projects = useMemo(() => projectsSeed, []);
  const [currentProject, setCurrentProject] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToId = (id) => {
    const target = document.getElementById(id);
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    const subject = encodeURIComponent(`Portfolio Contact: ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    const mailtoLink = `mailto:balongkitjerome09@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;
  };

  useEffect(() => {
    const name = 'Balongkit Jerome';
    const typingElement = document.getElementById('typingName');
    if (!typingElement) return;
    let i = 0;
    typingElement.textContent = '';
    const timer = setInterval(() => {
      typingElement.textContent += name.charAt(i);
      i += 1;
      if (i >= name.length) clearInterval(timer);
    }, 150);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, observerOptions);
    const animated = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');
    animated.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const navbar = document.querySelector('.navbar');
    const onScroll = () => {
      if (!navbar) return;
      if (window.scrollY > 100) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const loadingScreen = document.getElementById('loadingScreen');
    const timer = setTimeout(() => {
      if (loadingScreen) {
        loadingScreen.classList.add('fade-out');
        setTimeout(() => {
          if (loadingScreen) loadingScreen.style.display = 'none';
        }, 500);
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    return undefined;
  }, []);

  // Load Flowise embedded chatbot
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const mod = await import('https://cdn.jsdelivr.net/npm/flowise-embed/dist/web.js');
        if (cancelled) return;
        const Chatbot = mod.default || mod;
        Chatbot.init({
          chatflowid: '68ded770-2638-492c-8d2f-0e609efcbfa2',
          apiHost: 'https://cloud.flowiseai.com',
        });
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Failed to load Flowise chatbot', err);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <div className="loading-screen" id="loadingScreen">
        <div className="loading-spinner"></div>
      </div>

      <header>
        <nav className="navbar">
          <div className="logo">Balongkit Jerome</div>
          <div className={`burger-menu ${menuOpen ? 'active' : ''}`} onClick={() => setMenuOpen((v) => !v)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
          <ul className={`nav-links ${menuOpen ? 'active' : ''}`} id="navLinks">
            <li>
              <a href="#about" onClick={(e) => { e.preventDefault(); scrollToId('about'); }}>
                About
              </a>
            </li>
            <li>
              <a href="#work" onClick={(e) => { e.preventDefault(); scrollToId('work'); }}>
                My Works
              </a>
            </li>
            <li>
              <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToId('contact'); }}>
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h1 className="fade-in">
            Hi, I&apos;m <span className="typing-text" id="typingName"></span>
            <span className="cursor">|</span>
          </h1>
          <p className="fade-in fade-in-delay-1">
            Front-End Developer &amp; UI/UX Designer passionate about creating beautiful, functional digital experiences
            that make a difference.
          </p>
          <div className="buttons fade-in fade-in-delay-2">
            <button className="btn primary" onClick={() => scrollToId('work')}>
              View My Work
            </button>
            <button className="btn secondary" onClick={() => scrollToId('contact')}>
              Get In Touch
            </button>
          </div>
        </section>

        <section className="about" id="about">
          <div className="about-container">
            <div className="about-photo slide-in-left">
              <img src="/img/profile.jpg" alt="Balongkit Jerome - UI/UX Designer" />
            </div>
            <div className="about-content slide-in-right">
              <h2>About Me</h2>
              <p>
                I am an aspiring UI/UX designer with a strong passion for creating intuitive and engaging digital
                experiences. While I am at the beginning of my professional journey, I am highly motivated to learn,
                grow, and refine my skills in design.
              </p>
              <p>
                I specialize in user research, interface design, and prototyping. Whether it&apos;s designing mobile
                apps, web platforms, or complex dashboards, I approach every project with empathy, creativity, and a
                data-driven mindset.
              </p>
              <p>
                I approach every project with dedication and a commitment to delivering thoughtful, user-centered
                solutions. My goal is to continuously expand my expertise and contribute to building designs that make
                technology more accessible, meaningful, and impactful for users.
              </p>
              <div className="social-links">
                <a
                  href="https://www.instagram.com/_jromeq/?igsh=MXFhaGx1MTl0MWRkcA%3D%3D&fbclid=IwY2xjawMzb8hleHRuA2FlbQIxMABicmlkETBGc1lmRkVuWTI3WmZ5V1dmAR4asM6ocww8uISmSwTdmbBayiMXiHKSnUws0Z8PMXbYegJoeqkfl6AYGxYOmQ_aem_Bkr2-SFCMcWlUb2P3vo3Zw#"
                  target="_blank"
                  rel="noreferrer"
                  className="social-link instagram"
                >
                  <i className="fab fa-instagram"></i> Instagram
                </a>
                <a
                  href="https://www.facebook.com/balongkit.jerome"
                  target="_blank"
                  rel="noreferrer"
                  className="social-link facebook"
                >
                  <i className="fab fa-facebook"></i> Facebook
                </a>
                <a href="mailto:balongkitjerome09@gmail.com" className="social-link email">
                  <i className="fas fa-envelope"></i> Email
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="skills" id="skills">
          <div className="container">
            <h2 className="fade-in">Skills &amp; Expertise</h2>
            <p className="fade-in fade-in-delay-1">
              I work with industry-standard tools and methodologies to deliver exceptional design solutions that meet
              both user needs and business goals.
            </p>
          </div>
        </section>

        <section className="projects" id="work">
          <div className="container">
            <h2 className="fade-in">Featured Projects</h2>
            <p className="fade-in fade-in-delay-1">
              Here are some of my recent projects that showcase my design process and problem-solving approach.
            </p>

            <div className="project-card scale-in">
              <div className="project-info">
                <h3>{projects[currentProject].title}</h3>
                <p>{projects[currentProject].description}</p>
                <div className="project-buttons">
                  <button
                    className="btn primary project-btn"
                    onClick={() => window.open(projects[currentProject].figmaLink, '_blank')}
                  >
                    <i className="fas fa-external-link-alt"></i> View Project
                  </button>
                </div>
              </div>
              <div className="project-visual">
                <img
                  src={projects[currentProject].image}
                  alt={projects[currentProject].title}
                  className="project-image"
                />
              </div>
            </div>

            <div className="project-navigation fade-in fade-in-delay-2">
              <button className="nav-arrow" onClick={() => setCurrentProject((p) => (p - 1 + projects.length) % projects.length)}>
                <i className="fas fa-chevron-left"></i>
              </button>
              <button className="nav-arrow" onClick={() => setCurrentProject((p) => (p + 1) % projects.length)}>
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="container">
            <h2 className="fade-in">Get In Touch</h2>
            <p className="fade-in fade-in-delay-1">
              I&apos;m always interested in new opportunities and collaborations. Let&apos;s discuss how we can work
              together to bring your ideas to life.
            </p>

            <div className="contact-content">
              <div className="contact-info slide-in-left">
                <h3>Contact Information</h3>
                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div className="contact-details">
                    <span className="contact-label">Email</span>
                    <span className="contact-value">balongkitjerome09@gmail.com</span>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fas fa-phone"></i>
                  </div>
                  <div className="contact-details">
                    <span className="contact-label">Phone</span>
                    <span className="contact-value">09166906321</span>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div className="contact-details">
                    <span className="contact-label">Location</span>
                    <span className="contact-value">All Seaon III, Cogon Pardo, Cebu City, 6000, Philippines</span>
                  </div>
                </div>
              </div>

              <div className="contact-form slide-in-right">
                <h3>Send a Message</h3>
                <form onSubmit={handleContactSubmit}>
                  <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" placeholder="Your Name" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="email@example.com" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea id="message" name="message" placeholder="Your message here..." rows="5" required></textarea>
                  </div>
                  <button type="submit" className="btn primary send-btn">
                    <i className="fas fa-paper-plane"></i> Send
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Balongkit Jerome. All Rights Reserved</p>
        </div>
      </footer>
    </>
  );
}

export default App;


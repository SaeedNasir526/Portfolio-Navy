const App = {
  data: {
    services: [
      {
        id: 'web-dev',
        icon: 'fa-globe',
        title: 'Web Development',
        tagline: 'Modern, responsive, and performant web applications',
        description: 'I build custom websites and web applications using cutting-edge technologies like React, Vue, Node.js, and more. From simple landing pages to complex enterprise platforms, I deliver clean, scalable code that drives results.',
        features: ['Custom Website Development', 'Single Page Applications', 'E-Commerce Solutions', 'Progressive Web Apps', 'API Design & Integration', 'Performance Optimization'],
        tech: ['React', 'Vue.js', 'Node.js', 'TypeScript', 'Next.js', 'Tailwind CSS']
      },
      {
        id: 'mobile-dev',
        icon: 'fa-mobile-alt',
        title: 'Mobile Development',
        tagline: 'Native and cross-platform mobile experiences',
        description: 'I create seamless mobile applications for iOS and Android using React Native and Flutter. Each app is crafted with a focus on smooth performance, intuitive navigation, and pixel-perfect design.',
        features: ['Cross-Platform Apps', 'iOS & Android Development', 'App Store Deployment', 'Push Notifications', 'Offline Support', 'Real-Time Sync'],
        tech: ['React Native', 'Flutter', 'Firebase', 'Redux', 'GraphQL', 'App Center']
      },
      {
        id: 'ui-ux',
        icon: 'fa-paint-brush',
        title: 'UI/UX Design',
        tagline: 'User-centered designs that delight and engage',
        description: 'I design intuitive and beautiful user interfaces backed by thorough user research and usability testing. My design process ensures every pixel serves a purpose and every interaction feels natural.',
        features: ['User Research & Testing', 'Wireframing & Prototyping', 'Visual Design', 'Design Systems', 'Accessibility Audits', 'Interaction Design'],
        tech: ['Figma', 'Adobe XD', 'Sketch', 'Framer', 'Principle', 'Zeplin']
      },
      {
        id: 'cloud-devops',
        icon: 'fa-cloud',
        title: 'Cloud & DevOps',
        tagline: 'Scalable infrastructure and automated deployment pipelines',
        description: 'I architect and manage cloud infrastructure on AWS, Azure, and GCP. From CI/CD pipelines to container orchestration, I ensure your applications are reliable, scalable, and secure.',
        features: ['Cloud Architecture', 'CI/CD Pipelines', 'Containerization', 'Infrastructure as Code', 'Monitoring & Logging', 'Auto Scaling'],
        tech: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Datadog']
      },
      {
        id: 'data-ai',
        icon: 'fa-brain',
        title: 'Data Analytics & AI',
        tagline: 'Turn data into actionable insights with AI-powered solutions',
        description: 'I help businesses leverage data through advanced analytics, machine learning models, and AI-driven automation. I build dashboards, predictive models, and intelligent systems that drive better decisions.',
        features: ['Data Pipeline Engineering', 'Business Intelligence Dashboards', 'Machine Learning Models', 'Natural Language Processing', 'Predictive Analytics', 'Data Visualization'],
        tech: ['Python', 'TensorFlow', 'PyTorch', 'Pandas', 'Tableau', 'Apache Spark']
      },
      {
        id: 'cybersecurity',
        icon: 'fa-shield-alt',
        title: 'Cybersecurity',
        tagline: 'Protect your digital assets with robust security measures',
        description: 'I provide comprehensive cybersecurity services including vulnerability assessments, penetration testing, security architecture, and incident response planning to keep your systems safe from threats.',
        features: ['Vulnerability Assessment', 'Penetration Testing', 'Security Architecture', 'Incident Response', 'Compliance Audits', 'Security Training'],
        tech: ['Kali Linux', 'Wireshark', 'Metasploit', 'Nessus', 'Burp Suite', 'Splunk']
      }
    ],
    projects: [
      {
        title: 'E-Commerce App',
        desc: 'A full-stack e-commerce platform with cart, checkout, and payment integration.',
        gradient: 'linear-gradient(135deg, #3b82f6, #0a2540)',
        icon: 'fa-shopping-cart',
        tags: ['React', 'Node.js', 'MongoDB']
      },
      {
        title: 'Weather Dashboard',
        desc: 'Real-time weather data with interactive charts and location-based forecasts.',
        gradient: 'linear-gradient(135deg, #60a5fa, #1e3a8a)',
        icon: 'fa-cloud',
        tags: ['JavaScript', 'API', 'Chart.js']
      },
      {
        title: 'Task Manager',
        desc: 'A Kanban-style task management app with drag-and-drop and real-time sync.',
        gradient: 'linear-gradient(135deg, #2563eb, #0f172a)',
        icon: 'fa-tasks',
        tags: ['React', 'Firebase', 'DnD']
      },
      {
        title: 'AI Chat Assistant',
        desc: 'Intelligent chatbot powered by NLP with context-aware conversations.',
        gradient: 'linear-gradient(135deg, #38bdf8, #1e40af)',
        icon: 'fa-robot',
        tags: ['Python', 'TensorFlow', 'React']
      },
      {
        title: 'Fitness Tracker',
        desc: 'Health monitoring app with workout plans, nutrition tracking, and progress charts.',
        gradient: 'linear-gradient(135deg, #7dd3fc, #0a2540)',
        icon: 'fa-heartbeat',
        tags: ['Flutter', 'Firebase', 'D3.js']
      },
      {
        title: 'Portfolio CMS',
        desc: 'Headless CMS for developers with markdown support and GitHub integration.',
        gradient: 'linear-gradient(135deg, #93c5fd, #1e3a8a)',
        icon: 'fa-pen-fancy',
        tags: ['Next.js', 'GraphQL', 'MDX']
      }
    ],
    stats: [
      { number: '3+', label: 'Years Experience' },
      { number: '20+', label: 'Projects Completed' },
      { number: '10+', label: 'Happy Clients' },
      { number: '6+', label: 'Services Offered' }
    ]
  },

  typeWriter(element, text, speed = 80) {
    let i = 0;
    function type() {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    }
    type();
  },

  startNeuralNetwork(canvas) {
    const ctx = canvas.getContext('2d');
    let w = canvas.width = canvas.offsetWidth;
    let h = canvas.height = canvas.offsetHeight;
    let animId;

    const nodes = [];
    const nodeCount = 50;
    const connectionDist = 140;
    const nodeRadius = 2.5;

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1.5
      });
    }

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }
    window.addEventListener('resize', resize);

    function draw() {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(59, 130, 246, 0.7)';
        ctx.fill();

        const glow = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.size * 4);
        glow.addColorStop(0, 'rgba(59, 130, 246, 0.15)');
        glow.addColorStop(1, 'rgba(59, 130, 246, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.size * 4, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * 0.4;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    }

    draw();

    canvas._neuralStop = () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  },

  stopNeuralNetwork(canvas) {
    if (canvas && canvas._neuralStop) {
      canvas._neuralStop();
    }
  },

  toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
  },

  closeMenu() {
    document.querySelector('.nav-links').classList.remove('active');
  },

  navigate(hash) {
    const page = hash.replace('#', '') || 'home';
    this.renderPage(page);
    this.closeMenu();
  },

  renderPage(page) {
    const app = document.getElementById('app');
    const oldCanvas = document.getElementById('neural-canvas');
    if (oldCanvas) this.stopNeuralNetwork(oldCanvas);

    switch (page) {
      case 'home':
        this.renderHome(app);
        requestAnimationFrame(() => {
          const canvas = document.getElementById('neural-canvas');
          if (canvas) this.startNeuralNetwork(canvas);
          const nameEl = document.querySelector('.hero-name');
          if (nameEl) this.typeWriter(nameEl, 'Your Name', 100);
        });
        break;
      case 'about': this.renderAbout(app); break;
      case 'services': this.renderServices(app); break;
      case 'projects': this.renderProjects(app); break;
      case 'contact': this.renderContact(app); break;
      default:
        if (page.startsWith('service-')) {
          this.renderServiceDetail(app, page.replace('service-', ''));
        } else {
          this.renderHome(app);
        }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    requestAnimationFrame(() => {
      this.initObservers();
    });
  },

  renderHome(app) {
    app.innerHTML = `
      <section id="home" class="page">
        <canvas id="neural-canvas"></canvas>
        <div class="floating-shapes">
          <div class="floating-shape"></div>
          <div class="floating-shape"></div>
          <div class="floating-shape"></div>
          <div class="floating-shape"></div>
          <div class="floating-shape"></div>
          <div class="floating-shape"></div>
        </div>
        <div class="hero-content">
          <div class="ai-badge"><i class="fas fa-brain"></i> AI-Powered Solutions</div>
          <h1><span class="hero-name"></span><span class="typing-cursor"></span></h1>
          <p class="subtitle">Full-Stack Developer & Designer</p>
          <p class="tagline">Building digital experiences that matter</p>
          <div class="hero-buttons">
            <a href="#projects" class="btn btn-primary">View My Work</a>
            <a href="#contact" class="btn btn-secondary">Get In Touch</a>
          </div>
        </div>
      </section>

      <section id="home-services" class="section">
        <div class="container">
          <h2 class="section-title">What I Do</h2>
          <div class="services-grid">
            ${this.data.services.slice(0, 3).map(s => `
              <a href="#service-${s.id}" class="service-card fade-in">
                <i class="fas ${s.icon}"></i>
                <h3>${s.title}</h3>
                <p>${s.tagline}</p>
                <span class="service-link">Learn More <i class="fas fa-arrow-right"></i></span>
              </a>
            `).join('')}
          </div>
          <div class="text-center" style="margin-top: 32px;">
            <a href="#services" class="btn btn-secondary">View All Services</a>
          </div>
        </div>
      </section>

      <section id="home-stats" class="section section-alt">
        <div class="container">
          <div class="stats-row">
            ${this.data.stats.map(s => `
              <div class="stat-card fade-in">
                <span class="stat-number">${s.number}</span>
                <span class="stat-label">${s.label}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <section id="home-cta" class="section">
        <div class="container text-center">
          <h2 class="section-title">Let's Work Together</h2>
          <p style="color: #475569; margin-bottom: 32px; font-size: 1.1rem;">
            Have a project in mind? I'd love to hear about it.
          </p>
          <a href="#contact" class="btn btn-primary">Get In Touch</a>
        </div>
      </section>
    `;
  },

  renderAbout(app) {
    app.innerHTML = `
      <section id="about" class="page section">
        <div class="container">
          <h2 class="section-title">About Me</h2>
          <div class="about-content">
            <div class="about-text fade-in">
              <p>I'm a passionate developer who loves building clean, user-friendly web applications. With expertise in modern web technologies, I create solutions that are both performant and visually appealing.</p>
              <p>When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or writing about my experiences in tech.</p>
              <p>I believe in writing clean, maintainable code and building products that make a real difference in people's lives. Every project is an opportunity to learn something new and push creative boundaries.</p>
            </div>
            <div class="about-stats fade-in">
              ${this.data.stats.map(s => `
                <div class="stat">
                  <span class="stat-number">${s.number}</span>
                  <span class="stat-label">${s.label}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <section id="about-skills" class="section section-alt">
        <div class="container">
          <h2 class="section-title">Technologies I Use</h2>
          <div class="skills-grid">
            ${[
              { icon: 'fab fa-html5', name: 'HTML & CSS', level: 95 },
              { icon: 'fab fa-js', name: 'JavaScript', level: 90 },
              { icon: 'fab fa-react', name: 'React', level: 85 },
              { icon: 'fab fa-node-js', name: 'Node.js', level: 80 },
              { icon: 'fab fa-python', name: 'Python', level: 75 },
              { icon: 'fas fa-database', name: 'Databases', level: 80 }
            ].map(skill => `
              <div class="skill-card fade-in">
                <i class="${skill.icon}"></i>
                <h3>${skill.name}</h3>
                <div class="skill-bar"><div class="skill-fill" style="width: 0" data-width="${skill.level}"></div></div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  },

  renderServices(app) {
    app.innerHTML = `
      <section id="services" class="page section">
        <div class="container">
          <h2 class="section-title">My Services</h2>
          <p class="text-center" style="color: #475569; margin-bottom: 48px; font-size: 1.1rem;">
            Comprehensive digital solutions tailored to your needs
          </p>
          <div class="services-grid">
            ${this.data.services.map(s => `
              <a href="#service-${s.id}" class="service-card fade-in">
                <i class="fas ${s.icon}"></i>
                <h3>${s.title}</h3>
                <p>${s.tagline}</p>
                <div class="service-tags">
                  ${s.tech.slice(0, 4).map(t => `<span>${t}</span>`).join('')}
                </div>
                <span class="service-link">Learn More <i class="fas fa-arrow-right"></i></span>
              </a>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  },

  renderServiceDetail(app, serviceId) {
    const service = this.data.services.find(s => s.id === serviceId);
    if (!service) {
      this.renderServices(app);
      return;
    }

    app.innerHTML = `
      <section id="service-detail" class="page section">
        <div class="container">
          <a href="#services" class="back-link fade-in"><i class="fas fa-arrow-left"></i> Back to Services</a>
          <div class="service-detail-header fade-in">
            <i class="fas ${service.icon} service-detail-icon"></i>
            <h1>${service.title}</h1>
            <p class="service-detail-tagline">${service.tagline}</p>
          </div>
          <div class="service-detail-body">
            <div class="service-desc fade-in">
              <h3>Overview</h3>
              <p>${service.description}</p>
            </div>
            <div class="service-features fade-in">
              <h3>What I Offer</h3>
              <ul class="features-list">
                ${service.features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('')}
              </ul>
            </div>
            <div class="service-tech fade-in">
              <h3>Technologies</h3>
              <div class="tech-chips">
                ${service.tech.map(t => `<span class="chip">${t}</span>`).join('')}
              </div>
            </div>
          </div>
          <div class="text-center fade-in" style="margin-top: 48px;">
            <p style="margin-bottom: 16px; color: #475569;">Interested in this service?</p>
            <a href="#contact" class="btn btn-primary">Get a Quote</a>
          </div>
        </div>
      </section>

      <section class="section section-alt">
        <div class="container">
          <h2 class="section-title">Other Services</h2>
          <div class="services-grid">
            ${this.data.services.filter(s => s.id !== serviceId).slice(0, 3).map(s => `
              <a href="#service-${s.id}" class="service-card fade-in">
                <i class="fas ${s.icon}"></i>
                <h3>${s.title}</h3>
                <p>${s.tagline}</p>
                <span class="service-link">Learn More <i class="fas fa-arrow-right"></i></span>
              </a>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  },

  renderProjects(app) {
    app.innerHTML = `
      <section id="projects" class="page section">
        <div class="container">
          <h2 class="section-title">Featured Projects</h2>
          <p class="text-center" style="color: #475569; margin-bottom: 48px; font-size: 1.1rem;">
            A selection of projects I've built with passion and precision
          </p>
          <div class="projects-grid">
            ${this.data.projects.map(p => `
              <div class="project-card fade-in">
                <div class="project-image" style="background: ${p.gradient}">
                  <i class="fas ${p.icon}"></i>
                </div>
                <div class="project-info">
                  <h3>${p.title}</h3>
                  <p>${p.desc}</p>
                  <div class="project-tags">
                    ${p.tags.map(t => `<span>${t}</span>`).join('')}
                  </div>
                  <div class="project-links">
                    <a href="#"><i class="fab fa-github"></i> Code</a>
                    <a href="#"><i class="fas fa-external-link-alt"></i> Live</a>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  },

  renderContact(app) {
    app.innerHTML = `
      <section id="contact" class="page section">
        <div class="container">
          <h2 class="section-title">Get In Touch</h2>
          <p class="text-center" style="color: #475569; margin-bottom: 40px; font-size: 1.1rem;">
            I'm always open to new opportunities and collaborations. Feel free to reach out!
          </p>
          <div class="contact-wrapper">
            <div class="contact-info fade-in">
              <div class="contact-item">
                <i class="fas fa-envelope"></i>
                <div>
                  <h4>Email</h4>
                  <p>hello@yourname.com</p>
                </div>
              </div>
              <div class="contact-item">
                <i class="fas fa-map-marker-alt"></i>
                <div>
                  <h4>Location</h4>
                  <p>San Francisco, CA</p>
                </div>
              </div>
              <div class="contact-item">
                <i class="fas fa-clock"></i>
                <div>
                  <h4>Availability</h4>
                  <p>Mon-Fri, 9AM-6PM PST</p>
                </div>
              </div>
            </div>
            <form id="contact-form" class="fade-in">
              <div class="form-group">
                <input type="text" id="name" placeholder="Your Name" required>
              </div>
              <div class="form-group">
                <input type="email" id="email" placeholder="Your Email" required>
              </div>
              <div class="form-group">
                <select id="service-interest">
                  <option value="">Select a service...</option>
                  ${this.data.services.map(s => `<option value="${s.id}">${s.title}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <textarea id="message" rows="5" placeholder="Tell me about your project..." required></textarea>
              </div>
              <button type="submit" class="btn btn-primary">Send Message</button>
            </form>
          </div>
          <div class="social-links fade-in">
            <a href="#"><i class="fab fa-github"></i></a>
            <a href="#"><i class="fab fa-linkedin"></i></a>
            <a href="#"><i class="fab fa-twitter"></i></a>
            <a href="#"><i class="fab fa-dev"></i></a>
          </div>
        </div>
      </section>
    `;

    this.attachFormHandler();
  },

  attachFormHandler() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = this.querySelector('button');
      const original = btn.textContent;
      btn.textContent = 'Message Sent!';
      btn.style.background = 'linear-gradient(135deg, #3b82f6, #0a2540)';
      this.reset();
      setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
      }, 3000);
    });
  },

  initObservers() {
    const fadeEls = document.querySelectorAll('.fade-in');
    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          fadeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    fadeEls.forEach(el => fadeObserver.observe(el));

    const skillBars = document.querySelectorAll('.skill-fill[data-width]');
    if (skillBars.length) {
      const barObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const bar = entry.target;
            bar.style.width = bar.dataset.width + '%';
            barObserver.unobserve(bar);
          }
        });
      }, { threshold: 0.3 });
      skillBars.forEach(bar => barObserver.observe(bar));
    }
  }
};

window.addEventListener('hashchange', () => App.navigate(location.hash));
window.addEventListener('load', () => App.navigate(location.hash || '#home'));

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => App.closeMenu());
});

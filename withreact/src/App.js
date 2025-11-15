import './App.css';
import Navbar from './components/Navbar';
import { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import mailgenImage from './mailgen.png';
import att from './att.png';
import stock from './stocksite.png';
import Admin from './components/Admin';
import emailjs from '@emailjs/browser';

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    date: '',
  });
  const form = useRef();

  const texts = ['Web Developer', 'Programmer', 'Problem Solver', 'Full-Stack Developer'];

  const projects = [
    {
      id: 1,
      title: "Mail Generator",
      description: "A modern email template generator with dynamic content creation and responsive design.",
      image: mailgenImage,
      technologies: ["React", "Node.js", "CSS3"],
      link: "/admin"
    },
    {
      id: 2,
      title: "Attendance System",
      description: "Smart attendance tracking system with facial recognition and real-time analytics.",
      image: att,
      technologies: ["Express", "Node.js", "MongoDB"],
      link: "https://zerotothepower1.github.io/atendance-app/"
    },
    {
      id: 3,
      title: "Stock Analytics",
      description: "Real-time stock market analysis platform with predictive insights and portfolio management.",
      image: stock,
      technologies: ["JavaScript", "API"],
      link: "https://zerotothepower1.github.io/stockapp/index.html"
    }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  function getDate() {
    const date = new Date();
    return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()} : ${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`;
  }

  async function postData(data) {
    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    };
    try {
      const response = await fetch('http://localhost:3000/data', options);
      if (!response.ok) {
        throw new Error('HTTP error! status: ' + response.status);
      }
      const responseData = await response.json();
      console.log("we chill", responseData);
      return responseData;
    } catch (err) {
      console.log("Error:", err);
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const sendEmail = () => {
    if (form.current) {
      emailjs
        .sendForm('your_service_id', 'your_template_id', form.current, {
          publicKey: 'your_public_key',
        })
        .then(
          () => {
            console.log('Email sent successfully!');
          },
          (error) => {
            console.log('Email failed...', error.text);
          },
        );
    } else {
      console.log('Form reference not found');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all fields');
      return;
    }
    
    const updatedFormData = {
      ...formData,
      date: getDate()
    };
    
    console.log('Submitting:', updatedFormData);
    
    try {
     
      await postData(updatedFormData);
      
   
      sendEmail();

   
      setFormData({
        name: '',
        email: '',
        message: '',
      });

      alert('Message sent successfully!');
    } catch (error) {
      console.log('Error sending message:', error);
      alert('Failed to send message. Please try again.');
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % texts.length);
        setFade(true);
      }, 500);
    }, 2000);

    return () => clearInterval(interval);
  }, [texts.length]);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/admin" element={<Admin />} />
          <Route path="/" element={
            <>
              <div className='background' id="home">
                <Navbar scrollToSection={scrollToSection} />
                <div className='center'>
                  <div className='de'>
                    <p className='txt'>Hello I am a </p>
                    <div className="rotating-text">
                      <span className={`text-fade ${fade ? 'fade-in' : 'fade-out'}`}>
                        {texts[currentIndex]}
                      </span>
                    </div>

                    <button
                      className='arrbtn'
                      onClick={() => scrollToSection('projects')}
                    >
                      ↓
                    </button>
                  </div>
                </div>
              </div>

              <div className="projects-section" id="projects">
                <div className="projects-container">
                  <div className="projects-header">
                    <h2 className="projects-title">My Projects</h2>
                    <p className="projects-subtitle">Crafting digital experiences with modern technologies</p>
                    <div className="title-underline"></div>
                  </div>

                  <div className="projects-grid">
                    {projects.map((project) => (
                      <div key={project.id} className="project-card">
                        <div className="card-glow"></div>
                        <div className="project-image-container">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="project-image"
                          />
                          <div className="project-overlay">
                            <div className="project-links">
                              <a
                                href={project.link}
                                className="project-link"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                Live Demo
                              </a>
                            </div>
                          </div>
                        </div>

                        <div className="project-content">
                          <h3 className="project-title">{project.title}</h3>
                          <p className="project-description">{project.description}</p>

                          <div className="project-technologies">
                            {project.technologies.map((tech, techIndex) => (
                              <span key={techIndex} className="tech-tag">{tech}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="contact-section" id="contact">
                <div className="contact-container">
                  <div className="contact-header">
                    <h2 className="contact-title">Get In Touch</h2>
                    <p className="contact-subtitle">Let's work together on your next project</p>
                    <div className="title-underline"></div>
                  </div>

                  <div className="contact-content">
                    <div className="contact-form-container">
                      <div className="form-glow"></div>
                      <form ref={form} className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                          <input
                            type="text"
                            name="name"
                            className="form-input"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                          />
                        </div>

                        <div className="form-group">
                          <input
                            type="email"
                            name="email"
                            className="form-input"
                            placeholder="Your Email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                          />
                        </div>

                        <div className="form-group">
                          <textarea
                            name="message"
                            className="form-textarea"
                            placeholder="Your Message"
                            rows="5"
                            value={formData.message}
                            onChange={handleInputChange}
                            required
                          ></textarea>
                        </div>

                        <button type="submit" className="form-submit-btn">
                          Send Message
                          <span className="btn-glow"></span>
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
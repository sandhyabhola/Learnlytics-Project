import React from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXTwitter,
  faLinkedinIn,
  faFacebookF,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import {
  faEnvelope,
  faPhone,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import "./Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-wrapper">
      {/* Modern Navbar with Glass Effect */}
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-logo">
            <span className="logo-icon">📊</span>
            <span className="logo-text">Learnlytics</span>
          </div>

          <ul className="navbar-links">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#features">Features</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#careers">Careers</a>
            </li>
            <li>
              <a href="#contact">Contact Us</a>
            </li>
          </ul>

          <div className="navbar-buttons">
            {/* UPDATED: Log In --> Get Started */}
            <button className="login-btn" onClick={() => navigate("/login")}>
              Get Started
            </button>

            {/* Removed second Get Started button */}
            {/* <button className="signup-btn" onClick={() => navigate("/signup")}>
              Get Started
            </button> */}
          </div>
        </div>
      </nav>

      {/* Hero Section with Modern Gradient */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-icon">✨</span>
            <span>Next-Gen Education Analytics</span>
          </div>

          <h1 className="hero-title">
            Transform Learning with
            <span className="gradient-text"> Smart Analytics</span>
          </h1>

          <p className="hero-text">
            Learnlytics empowers students, parents, and educators through
            real-time academic tracking and actionable insights for personalized
            growth.
          </p>

          <div className="hero-buttons">
            {/* UPDATED: Start Free Trial goes to /login */}
            <button className="primary-btn" onClick={() => navigate("/login")}>
              <span>Start Free Trial</span>
              <span className="btn-icon">→</span>
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <h3>50K+</h3>
              <p>Active Students</p>
            </div>
            <div className="stat-item">
              <h3>1,200+</h3>
              <p>Schools</p>
            </div>
            <div className="stat-item">
              <h3>98%</h3>
              <p>Satisfaction Rate</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="floating-card card-1">
            <div className="card-icon">📈</div>
            <div className="card-content">
              <h4>Progress Tracking</h4>
              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
              <p className="progress-text">87% Complete</p>
            </div>
          </div>

          <div className="floating-card card-2">
            <div className="card-icon">🎯</div>
            <div className="card-content">
              <h4>Goal Achievement</h4>
              <p className="metric">+24%</p>
            </div>
          </div>

          <div className="floating-card card-3">
            <div className="card-icon">⭐</div>
            <div className="card-content">
              <h4>Performance</h4>
              <div className="star-rating">★★★★★</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <div className="section-header">
          <span className="section-badge">About Platform</span>
          <h2 className="section-title">Built for Collaborative Learning</h2>
          <p className="section-description">
            Transform raw academic data into actionable insights that drive
            personalized growth for every student.
          </p>
        </div>

        <div className="about-cards">
          <div className="about-card">
            <div className="card-number">01</div>
            <h3>Real-Time Insights</h3>
            <p>
              Track academic progress with live dashboards and instant
              notifications.
            </p>
          </div>
          <div className="about-card">
            <div className="card-number">02</div>
            <h3>Smart Analytics</h3>
            <p>
              AI-powered recommendations tailored to individual learning
              patterns.
            </p>
          </div>
          <div className="about-card">
            <div className="card-number">03</div>
            <h3>Collaborative Tools</h3>
            <p>
              Connect students, parents, and educators in one unified platform.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <div className="section-header">
          <span className="section-badge">Features</span>
          <h2 className="section-title">Powerful Tools for Everyone</h2>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon student-icon">👨‍🎓</div>
            <h3>For Students</h3>
            <p>
              Personalized goals, progress dashboards, and skill tracking to
              excel in learning.
            </p>
            <ul className="feature-list">
              <li>✓ Personal learning dashboard</li>
              <li>✓ Goal setting & tracking</li>
              <li>✓ Skill development metrics</li>
              <li>✓ Performance analytics</li>
            </ul>
            <button className="feature-btn">Learn More →</button>
          </div>

          <div className="feature-card featured">
            <div className="featured-badge">Most Popular</div>
            <div className="feature-icon teacher-icon">👨‍🏫</div>
            <h3>For Teachers</h3>
            <p>
              Classroom analytics, trend identification, and automated reports
              for better teaching.
            </p>
            <ul className="feature-list">
              <li>✓ Classroom insights</li>
              <li>✓ Automated reporting</li>
              <li>✓ Student performance trends</li>
              <li>✓ Customizable assessments</li>
            </ul>
            <button className="feature-btn primary">Get Started →</button>
          </div>

          <div className="feature-card">
            <div className="feature-icon parent-icon">👨‍👩‍👧</div>
            <h3>For Parents</h3>
            <p>
              Monitor academic milestones and support your child's learning
              journey effectively.
            </p>
            <ul className="feature-list">
              <li>✓ Real-time progress updates</li>
              <li>✓ Parent-teacher communication</li>
              <li>✓ Milestone tracking</li>
              <li>✓ Learning recommendations</li>
            </ul>
            <button className="feature-btn">Learn More →</button>
          </div>
        </div>
      </section>

      {/* Career Section */}
      <section className="career-section" id="careers">
        <div className="career-content">
          <div className="career-text">
            <h2>Join Our Mission</h2>
            <p>
              We're shaping the future of education analytics. Join our team to
              make a lasting impact on learning worldwide.
            </p>
            <button className="career-btn">View Open Positions →</button>
          </div>
          <div className="career-stats">
            <div className="career-stat">
              <h3>25+</h3>
              <p>Team Members</p>
            </div>
            <div className="career-stat">
              <h3>12+</h3>
              <p>Countries</p>
            </div>
            <div className="career-stat">
              <h3>100%</h3>
              <p>Remote Friendly</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="logo-icon">📊</span>
            <span className="logo-text">Learnlytics</span>
          </div>
          <p className="footer-description">
            Empowering education through intelligent analytics and collaborative
            learning tools.
          </p>

          <div className="social-links">
            <a href="#" className="social-icon twitter">
              <FontAwesomeIcon icon={faXTwitter} />
            </a>
            <a href="#" className="social-icon linkedin">
              <FontAwesomeIcon icon={faLinkedinIn} />
            </a>
            <a href="#" className="social-icon facebook">
              <FontAwesomeIcon icon={faFacebookF} />
            </a>
            <a href="#" className="social-icon instagram">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
          </div>
        </div>

        {/* Contact Section */}
        <div id="contact" className="contact-section">
          <h3>Contact Us</h3>
          <p>
            We’d love to hear from you! Reach out anytime for support or
            collaboration.
          </p>
          <div className="contact-details">
            <div className="contact-item">
              <i className="fa-solid fa-envelope"></i>
              <span>support@learnlytics.com</span>
            </div>
            <div className="contact-item">
              <i className="fa-solid fa-phone"></i>
              <span>+91 98765 43210</span>
            </div>
            <div className="contact-item">
              <i className="fa-solid fa-location-dot"></i>
              <span>Bangalore, India</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 Learnlytics. All rights reserved.</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;

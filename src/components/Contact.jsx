import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        
        <div className="contact-content">
          <div className="contact-info">
            <h3>Let's Connect!</h3>
            <p>I'm always interested in hearing about new projects and opportunities. Feel free to reach out!</p>
            
            <div className="contact-methods">
              <div className="method">
                <span className="method-icon">📧</span>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:maryneilco@email.com">maryneilco@email.com</a>
                </div>
              </div>
              
              <div className="method">
                <span className="method-icon">💼</span>
                <div>
                  <h4>LinkedIn</h4>
                  <a href="#">linkedin.com/in/maryneilco</a>
                </div>
              </div>
              
              <div className="method">
                <span className="method-icon">🐙</span>
                <div>
                  <h4>GitHub</h4>
                  <a href="#">github.com/maryneilco</a>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Your message here..."
                rows="5"
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary">Send Message</button>
            
            {submitted && (
              <div className="success-message">✨ Message sent successfully!</div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  function handleChange(e) {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });
  }

  function handleSubmit(e) {

    e.preventDefault();

    alert("Message Sent Successfully!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  }

  return (
    <div className="contact-page">

      <div className="contact-container">

        <div className="contact-info">

          <h1>Contact Us</h1>

          <p>
            Have questions or need support?
            Contact our management team anytime.
          </p>

          <div className="contact-details">

            <div className="contact-item">
              <h3>Address</h3>
              <p>Amman, Jordan</p>
            </div>

            <div className="contact-item">
              <h3>Phone</h3>
              <p>+962 78 123 4567</p>
            </div>

            <div className="contact-item">
              <h3>Email</h3>
              <p>khashashnehrazan4@gmail.com</p>
            </div>

          </div>

        </div>

        <div className="contact-form-box">

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
            />

            <textarea
              name="message"
              placeholder="Write your message..."
              value={formData.message}
              onChange={handleChange}
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Contact;
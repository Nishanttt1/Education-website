import "./Contact.css";
import { useState } from "react";
import msg_icon from "../assets/msg-icon.png";
import mail_icon from "../assets/mail-icon.png";
import phone_icon from "../assets/phone-icon.png";
import location_icon from "../assets/location-icon.png";
import white_arrow from "../assets/white-arrow.png";


const Contact = () => {
  const [result, setResult] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setResult("Thank you! Your message has been received.");
    event.currentTarget.reset();
  };

  return (
    <div className="contact">
      <div className="contact-col">
        <h3>
          Contact Us <img src={msg_icon} alt="" />
        </h3>
        <p>
          Feel free to reach out through the contact form or use the details
          below. Your feedback, questions, and suggestions are
          important to us as we strive to provide exceptional service to our
          university community.
        </p>
        <ul>
          <li>
            <img src={mail_icon} alt="" />
            <a href="mailto:contact@greatstack.dev">contact@greatstack.dev</a>
          </li>
          <li>
            <img src={phone_icon} alt="" />
            <a href="tel:+11234567890">+1 (123) 456-7890</a>
          </li>
          <li>
            <img src={location_icon} alt="" />
            <span>77 Massachusetts Ave, Cambridge, MA 02142</span>
          </li>
        </ul>
      </div>
      <div className="contact-col">
        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Your name</label>
          <input id="name" type="text" name="name" placeholder="Enter your name" required />

          <label htmlFor="phone">Phone number</label>
          <input id="phone" type="tel" name="phone" placeholder="Enter your mobile number" required />

          <label htmlFor="message">Write your message here</label>
          <textarea id="message" name="message" rows="6" placeholder="Enter your message here" required></textarea>

          <button type="submit" className="btn contact-btn">
            Send message <img src={white_arrow} alt="" />
          </button>

          {result && <p className="form-result">{result}</p>}
        </form>
      </div>
    </div>
  );
};

export default Contact;

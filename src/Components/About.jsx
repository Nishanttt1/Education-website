import "./About.css";
import about_img from "../assets/about.png";
import play_icon from "../assets/play-icon.png";

const About = () => {
  return (
    <div className="about">
      <div className="about-left">
        <img src={about_img} alt="About Us" />
        <img src={play_icon} alt="Play Icon" />
      </div>

      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>
          Embark on a transformative educational journey with our university's
          comprehensive educational programs. Our cutting-edge curriculum is
          designed to empower students with the skills and knowledge they need
          to excel in the dynamic field of technology.
        </h2>
        <p>
          Discover a world of knowledge and opportunity at our university. With
          a commitment to academic excellence, we offer a diverse range of
          programs designed to empower students to achieve their goals. Join us
          in shaping the future through education, innovation, and community
          engagement.
        </p>
      </div>
    </div>
  );
};

export default About;

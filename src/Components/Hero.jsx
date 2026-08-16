import "./Hero.css";
import dark_arrow from "../assets/dark-arrow.png";

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-text">
        <h1>We Ensure better education for a better world</h1>
        <p>
          our cutting-edge curriculum is designed to empower students with the
          skills and knowledge they need to excel in the dynamic field of
          technology.
        </p>
        <button className="btn">Explore more <img src={dark_arrow} alt="" /></button>
      </div>
      
    </div>
  );
};

export default Hero;

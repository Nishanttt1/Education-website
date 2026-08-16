import { useEffect, useState } from "react";
import "./Navbar.css";
import logo from "../assets/logo.png";
import menu_icon from "../assets/menu-icon.png";

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      window.scrollY > 50 ? setSticky(true) : setSticky(false);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`${sticky ? "navbar" : ""}`}>
      <img src={logo} alt="Logo" className="logo" />
      <ul className={mobileMenu ? "show-mobile-menu" : ""}>
        <li>Home</li>
        <li>Program</li>
        <li>About Us</li>
        <li>Campus</li>
        <li>Testimonials</li>
        <li>
          <button className="btn">Contact Us</button>
        </li>
      </ul>
      <button
        className="menu-btn"
        type="button"
        aria-label="Toggle navigation menu"
        onClick={() => setMobileMenu(!mobileMenu)}
      >
        <img src={menu_icon} alt="" />
      </button>
    </nav>
  );
};

export default Navbar;

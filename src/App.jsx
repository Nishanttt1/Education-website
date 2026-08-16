import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Programs from "./Components/Programs";
import "./index.css";
import Title from "./Components/Title";
import About from "./Components/About";
import Campus from "./Components/Campus";
import Testimonials from "./Components/Testimonials";
import Contact from "./Components/Contact";


const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <div>
        <Title subTitle="OUR PROGRAM" title="What We Offer" />
        <Programs />
        <About />
        <Title subTitle="Gallery" title="Campus Photos" /> 
        <Campus />
        <Title subTitle="TESTIMONIALS" title="What Our Students Say" />
        <Testimonials />
        <Title subTitle="Contact Us" title="Get in Touch" />
        <Contact /> 
      </div>
    </div>
  );
};

export default App;

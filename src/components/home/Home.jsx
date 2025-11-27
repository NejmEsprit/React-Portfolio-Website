import React from "react";
import "./home.css";
import Me from "../../assets/me.png";
import CV from "../../assets/cv.pdf";
import HomeSocials from "./HomeSocials";

const Home = () => {
  return (
    <div className="home">
      <div className="container home-container">
        <h4>Hello I'm</h4>
        <h1>NejmEddine Ammar</h1>
        <h4 className="text-light">fullstack developer</h4>
        <div className="btns">
          <a href={CV} className="btn" download>
            Download CV
          </a>
          <a href="#" className="btn btn-primary">
            Let's talk
          </a>
        </div>
        <div className="me">
          <img src={Me} alt="" />
        </div>
        <a href="#about" className="scroll_down">Scroll Down</a>
        <HomeSocials />
      </div>
    </div>
  );
};

export default Home;

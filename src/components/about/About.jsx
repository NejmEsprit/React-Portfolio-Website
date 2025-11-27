import "./about.css";
import IMageME from "../../assets/me-about.jpg";
import { FaAward } from "react-icons/fa";
import { FiUser } from "react-icons/fi";
import { VscFolderLibrary } from "react-icons/vsc";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="top_section">
        <h5>Get To Know</h5>
        <h2>About Me</h2>
      </div>
      <div className="container about-container">
        <div className="about_me">
          <div className="about_me_image">
            <img src={IMageME} alt="" />
          </div>
        </div>
        <div className="about_content">
          <div className="about_cards">
            <div className="about_card">
              <FaAward className="about_icon" />
              <h5>Experience</h5>
              <small>3+ years working</small>
            </div>
            <div className="about_card">
              <FiUser className="about_icon" />
              <h5>Clients</h5>
              <small>200+ worldwide</small>
            </div>
            <div className="about_card">
              <VscFolderLibrary className="about_icon" />
              <h5>Projects</h5>
              <small>80+ Completed</small>
            </div>
          </div>

          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nulla
            quisquam incidunt nam quos, a exercitationem ratione rerum cumque
            voluptatem molestias, blanditiis quis reprehenderit sunt voluptate
            natus odit at laudantium sapiente?
          </p>
          <a href="#contact" className="btn btn-primary">
            Let's Talk
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;

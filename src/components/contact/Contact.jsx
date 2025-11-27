import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import "./contact.css";
import { MdOutlineEmail } from "react-icons/md";
import { RiMessengerLine } from "react-icons/ri";
import { BsWhatsapp } from "react-icons/bs";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_ajmchfo",
        "template_lmi7wfs",
        form.current,
        "49P6Vy_HrEeml4_mA"
      )
      e.target.reset()
  };
  const ContactData = [
    {
      id: 1,
      icon: <MdOutlineEmail />,
      title: "Email",
      info: "Redatech@gmail.com",
      link: "mailto:nejmammar4@gmail.com",
    },
    {
      id: 2,
      icon: <RiMessengerLine />,
      title: "Messenger",
      info: "RedaTech",
      link: "https://m.me/houdareda.99",
    },
    {
      id: 3,
      icon: <BsWhatsapp />,
      title: "WhatsApp",
      info: "0123456789",
      link: "https://api.whatsapp.com/send?phone=201112119676",
    },
  ];
  return (
    <section className="contact" id="contact">
      <div className="top_section">
        <h5>Get In Touch</h5>
        <h2>Conatct Me</h2>
      </div>
      <div className="container contact_container">
        <div className="contact_options">
          {ContactData.map(({ id, icon, title, info, link }) => (
            <article key={id} className="contact_option">
              {icon}
              <h4>{title}</h4>
              <h5>{info}</h5>
              <a href={link} target="_blank">
                Send Message
              </a>
            </article>
          ))}
        </div>
        <form ref={form}  onSubmit={sendEmail}>
          <input type="text" placeholder="Full Name" name="name" />
          <input type="email" placeholder="Your Email" name="email" />
          <textarea
            rows={10}
            name="message"
            id=""
            placeholder="Enter Your message"
          ></textarea>
          <button className="btn btn_primary">Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;

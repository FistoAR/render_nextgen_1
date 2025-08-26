import React, { useEffect, useState } from "react";
import contact_style from "./contact_us.module.css";
import Footer from "../Components/footer";
import contactimg from "../assets/contact/contactmain1.png";
import callimg from "../assets/contact/contactcall.png";
import mailimg from "../assets/contact/contactmsg.png";
import locationimg from "../assets/contact/contactlocation.png";
import Galleryimg2 from "../assets/gallery/galleryimg2.png";
import { FourSquare } from "react-loading-indicators";
import build_gif from "../assets/gallery/buliding_500.gif";
import Preloader from "../Function/preloader";

const ContactUs = () => {
  // const [loading, setLoading] = useState(true);

  const preloader = (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ height: "90vh" }}
    >
      <FourSquare color="#1e97c6" size="medium" text="" textColor="" />
    </div>
  );

  // useEffect(() => {
  //   // Show preloader for 3 seconds
  //   const timer = setTimeout(() => {
  //     setLoading(false);
  //   }, 2000);
  //   return () => clearTimeout(timer);
  // }, []);

  // if (loading) {
  //   return <Preloader/>;
  // }

  return (
    <>
      <div className={contact_style.main}>
        <img
          src={contactimg}
          alt="Contact Us"
          className={contact_style.contactimg}
          loading="eager"
          title="Contact Us"
        />
        <div className={contact_style.container}>
          <div className={contact_style.content}>
            <p className="fs-2 fw-semibold">Get in Touch With Us</p>
            <p className={`fs-5 text-secondary ${contact_style.description}`}>
              For high-quality, economical solutions in Scaffold and Formwork,
              contact Nextgen Engineering & Scaffolding Pte Ltd. Our expert team
              is ready to assist with your project needs.
            </p>
            <div className={contact_style.info}>
              <div>
                <img
                  src={callimg}
                  className={contact_style.infoIcon}
                  alt="Call"
                  title="Call"
                  loading="eager"
                />
              </div>
              <div className={contact_style.infoText}>
                <p className="fs-5 m-0 " style={{ color: "#858585ff" }}>
                  Have any question?
                </p>
                <p
                  className="fs-6 m-0 fw-semibold "
                  style={{ color: "#313131ff" }}
                >
                  6241 3140
                </p>
              </div>
            </div>
            <div className={contact_style.info}>
              <div>
                <img
                  src={mailimg}
                  className={contact_style.infoIcon}
                  alt="Call"
                  title="Call"
                  loading="eager"
                />
              </div>
              <div className={contact_style.infoText}>
                <p className="fs-5 m-0" style={{ color: "#858585ff" }}>
                  Write email
                </p>
                <p
                  className="fs-5 m-0 fw-semibold "
                  style={{ color: "#313131ff" }}
                >
                  admin@nextgenscaffold.com.sg
                </p>
              </div>
            </div>
            <div className={contact_style.info}>
              <div>
                <img
                  src={locationimg}
                  alt="Call"
                  title="Call"
                  loading="eager"
                  className={contact_style.infoIcon}
                />
              </div>
              <div className={contact_style.infoText}>
                <p className="fs-5 m-0" style={{ color: "#858585ff" }}>
                  Visit anytime
                </p>
                <p
                  className="fs-6 m-0 fw-semibold "
                  style={{ color: "#313131ff" }}
                >
                  2 Defu Lane 10, #02-501 Defu Industrial Estate, Singapore
                  539183
                </p>
              </div>
            </div>
          </div>
          <div className={contact_style.formContainer}>
            <p className="fs-2 fw-semibold text-center">Request A Call Back!</p>
            <form className={contact_style.form}>
              <input
                type="text"
                placeholder="Your Name"
                className={contact_style.input}
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                className={contact_style.input}
                required
              />
              <input
                type="text"
                placeholder="Phone Number"
                className={contact_style.input}
                required
              />
              <input
                type="email"
                placeholder="Subject"
                className={contact_style.input}
                required
              />
              <textarea
                placeholder="Message..."
                className={contact_style.textarea}
                required
              ></textarea>
              <button type="submit" className={contact_style.button}>
                Submit
              </button>
            </form>
          </div>
        </div>
        <div className={contact_style.gif_container}>
          <img
            src={build_gif}
            alt="Building GIF"
            className={contact_style.gallerygif}
          />
          <img
            src={Galleryimg2}
            alt="Gallery"
            className={contact_style.galleryimg}
            loading="eager"
            title="Gallery"
          />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ContactUs;

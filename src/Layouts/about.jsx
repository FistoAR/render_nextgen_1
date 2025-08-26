import React, { useEffect, useState } from "react";
import Footer from "../Components/footer";
import about_style from "./about.module.css";
import aboutimg from "../assets/about/aboutmain1.png";
import img_2022 from "../assets/about/2022.png";
import construction1  from "../assets/about/Construction.png";
import construction2 from "../assets/about/Construction2.png";
import expandimg from "../assets/about/client1.jpg";
import satoimg from "../assets/about/client3.jpg";
import koyoimg from "../assets/about/client14.jpg";
import ensystimg from "../assets/about/client11.jpg";
import ugme from "../assets/about/client5.jpg";
import shinryo from "../assets/about/client10.jpg";
import sembcorp from "../assets/about/client4.png";
import engie from "../assets/about/client9.jpg";
import vigcon from "../assets/about/client15.jpg";
import welltech from "../assets/about/client6.jpg";
import chinarailway from "../assets/about/client7.jpg";
import chinaconstruction from "../assets/about/client12.jpg";
import cnqc from "../assets/about/client2.jpg";
import singaporeeng from "../assets/about/client13.jpg";
import singaporeEngineer from "../assets/about/client16.jpg";
import { FourSquare } from "react-loading-indicators";
import Preloader from "../Function/preloader";

const About = () => {
  const logoList = [
    { src: expandimg, alt: "Expand" },
    { src: satoimg, alt: "Sato Kogyo" },
    { src: koyoimg, alt: "Koyo" },
    { src: ensystimg, alt: "En-Syst" },
    { src: ugme, alt: "UG M&E" },
    { src: shinryo, alt: "Shinryo" },
    { src: sembcorp, alt: "Sembcorp" },
    { src: engie, alt: "Engie" },
    { src: vigcon, alt: "Vigcon Construction Pte Ltd" },
    { src: welltech, alt: "Welltech Construction Pte Ltd" },
    {
      src: chinarailway,
      alt: "China Railway Construction Corporation Limited",
    },
    { src: chinaconstruction, alt: "China Construction South Pacific" },
    { src: cnqc, alt: "CNQC Qingjian South Pacific" },
    {
      src: singaporeeng,
      alt: "Singapore Engineering & Construction Pte Ltd",
    },
    { src: singaporeEngineer, alt: "Singapore Engineer" },
  ];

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
      <div className={about_style.main}>
        <div>
          <img
            src={aboutimg}
            alt="About Us"
            loading="eager"
            title="About Us"
            className={about_style.aboutimg}
          />
        </div>
        <div className={`row ${about_style.year_box} my-5`}>
          <div
            className={`${about_style.year_container} col-lg-5 col-12 d-flex flex-column justify-content-center align-items-center align-items-lg-start`}
          >
            <div className="fs-3 fw-bold mb-3">Since the inception on</div>
            <img
              src={img_2022}
              alt="2022"
              className={about_style.aboutimg_2022}
            />
          </div>
          <div
            className={`col-lg-7 col-12 mt-3 d-flex justify-content-end lh-1 align-items-center align-items-lg-start ps-5 flex-column ${about_style.year_text_container}`}
          >
            <p className="fs-2 fw-bold">Excellence in Scaffold</p>
            <p className="fs-2 fw-bold">and Formwork</p>
          </div>
        </div>
        <div className={`${about_style.about_text_container}`}>
          <div className={`${about_style.about_text}`}>
            <p className="fs-5 mb-4">
              Established in 2022, Nextgen Engineering & Scaffolding Pte Ltd has
              emerged as the preferred scaffold provider in Singapore, offering
              safe and efficient scaffold and formwork systems. As a recognized
              MOM Approved Scaffold contractor, we uphold rigorous standards in
              safety and performance, ensuring compliance and reliability for
              our clients.
            </p>
            <p className="fs-5 mb-4">
              Over the years, we have cultivated a legacy of excellence,
              leveraging deep industry knowledge and a strong commitment to
              safety awareness. Our success is driven by the expertise and
              dedication of our skilled professionals, who continually innovate
              and deliver tailored solutions that meet the unique needs of each
              project.
            </p>
          </div>
          <div className={`${about_style.about_imgperson}`}>
            <img
              src={construction1}
              alt="About Person"
              className={about_style.about_person_img}
            />
          </div>
        </div>
        <div className={`${about_style.core_values_container}`}>
          <div className={`${about_style.core_values_img_container}`}>
            <div
              className={`${about_style.core_values_imgdescription} fw-semibold mb-3`}
            >
              We provide all types of scaffolding equipment <br />
              <span className="text-dark">across various sectors</span>
            </div>
            <img
              src={construction2}
              alt="core values"
              className={about_style.core_img}
            />
          </div>
          <div className={`${about_style.core_values_text_container}`}>
            <div className={`${about_style.core_values_title} mb-2`}>
              Discover Our Core Values
            </div>
            <div className={`${about_style.core_values_description} mb-4`}>
              At Nextgen Engineering & Scaffolding Pte Ltd, our core values
              guide our actions and define our culture. They represent our
              commitment to safety, excellence, integrity, and customer focus,
              ensuring the highest standards and satisfaction for our clients
              and partners.
            </div>
            <div>
              <div className={`${about_style.core_values_list}`}>
                <div className={`${about_style.core_value_item}`}>
                  <div className={about_style.core_value_icon}>
                    <i class="fa-solid fa-user-helmet-safety"></i>
                  </div>
                  <div className={about_style.core_value_text}>
                    {/* <p className={about_style.core_value_number}>14K+</p> */}
                    <p className={about_style.core_value_label}>Safety</p>
                  </div>
                </div>
                <div className={`${about_style.core_value_item}`}>
                  <div className={about_style.core_value_icon}>
                    <i class="fa-solid fa-star-christmas"></i>
                  </div>
                  <div className={about_style.core_value_text}>
                    {/* <p className={about_style.core_value_number}>4.5K+</p> */}
                    <p className={about_style.core_value_label}>
                      Fostering Excellence
                    </p>
                  </div>
                </div>
                <div className={`${about_style.core_value_item}`}>
                  <div className={about_style.core_value_icon}>
                    <i class="fa-solid fa-handshake"></i>
                  </div>
                  <div className={about_style.core_value_text}>
                    {/* <p className={about_style.core_value_number}>100+</p> */}
                    <p className={about_style.core_value_label}>Integrity</p>
                  </div>
                </div>
                <div className={`${about_style.core_value_item}`}>
                  <div className={about_style.core_value_icon}>
                    <i class="fa-solid fa-users"></i>
                  </div>
                  <div className={about_style.core_value_text}>
                    {/* <p className={about_style.core_value_number}>8+</p> */}
                    <p className={about_style.core_value_label}>
                      Customer Focus
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
        <div className={about_style.mission_cointainer}>
          <div className={about_style.mission_side}>
            {/* <div className={about_style.circle}></div>
            <div className={about_style.bar}></div> */}
            <div className={about_style.mission_text_container}>
              <p
                className={`${about_style.mission_title} text-light fs-3 fw-bold`}
              >
                VISION
              </p>
              <p
                className={`${about_style.mission_description} text-light fw-semibold`}
              >
                At Nextgen Engineering & Scaffolding Pte Ltd, our vision is to
                lead in providing innovative, high-quality, and reliable
                engineering and scaffolding solutions, exceeding client
                expectations through safety and precision.
              </p>
            </div>
          </div>

          <div className={about_style.mission_side}>
            <div className={about_style.mission_text_container2}>
              <p
                className={`${about_style.mission_title2} text-light fs-3 fw-bold`}
              >
                MISSION
              </p>
              <p
                className={`${about_style.mission_description2} text-light fw-semibold`}
              >
                At Nextgen Engineering & Scaffolding Pte Ltd, our mission is to
                provide innovative, safe, and reliable engineering and
                scaffolding solutions, ensuring customer satisfaction and
                continuous improvement.
              </p>
            </div>
            {/* <div className={about_style.bar}></div>
            <div className={about_style.circle}></div> */}
          </div>
        </div>

        <div className={about_style.logo_container}>
          <p className="fs-3 fw-bold text-center my-4">OUR CLIENTS</p>
          <div className={about_style.logoGrid}>
            {logoList.map((logo, idx) => (
              <div key={idx} className={about_style.logoItem}>
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className={about_style.logoImage}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default About;

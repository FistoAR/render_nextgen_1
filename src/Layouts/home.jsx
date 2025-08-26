import React, { useEffect, useRef, useState } from "react";
import home_style from "./home.module.css";
import Footer from "../Components/footer";
import { Typewriter } from "react-simple-typewriter";
import certificate1 from "../assets/index/certificate1.jpg";
import certificate2 from "../assets/index/certificate2.jpg";
import certificate3 from "../assets/index/certificate3.jpg";
import certificate4 from "../assets/index/certificate4.jpg";
import { FourSquare } from "react-loading-indicators";
import Preloader from "../Function/preloader";

const Home = () => {
  const sectionRef = useRef(null);
  const [animate, setAnimate] = useState(false);
  // const [loading, setLoading] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const top = sectionRef.current.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (top < windowHeight * 0.8) {
        setAnimate(true);
      } else {
        setAnimate(false); // Reverse animation when scrolling up past section
      }
    };

    window.addEventListener("scroll", onScroll);
    onScroll(); // Initialize on mount

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      <div className={home_style.main}>
        <div className={home_style.img1_container}>
          <div className={home_style.img_main}></div>
          <div className={home_style.img1_text}>
            <p className="fs-5 lead m-0 fw-semibold" style={{ color: "#1e97c6" }}>
              Your Dream is Our Passion
            </p>
            <div className="lh-md">
              <p className="text-light mb-0 transform-upper">
                Reliable Scaffolding Solutions
              </p>
              <p className="text-light mb-0">Built with Passion</p>
            </div>
            <p className="fs-1 lead m-0" style={{ color: "#1e97c6" }}>
              FOR YOUR PROJECT
            </p>
            <div className={`lh-lg`}>
              <p className="fs-6 p-0 m-0" style={{color: "#c0c0c0ff"}}>
                Passion and reliability drive our scaffolding services,
                delivering safety,{" "}
              </p>
              <p className="fs-6 p-0 m-0" style={{color: "#c0c0c0ff"}}>
                strength, and support for every project's future.
              </p>
            </div>
          </div>
        </div>
        <div className={home_style.section2_container}>
          <div className="row">
            <div className="col-12 col-md-6">
              <div
                ref={sectionRef}
                className={`${home_style.work} ${
                  animate ? home_style.work_animate : ""
                }`}
              >
                <h1 className={home_style.work_title}>What We Do</h1>
                <div className={home_style.work_description}>
                  <p>Total Access and</p>
                  <p>Formwork Solutions for</p>
                  <p>a Safer workplace</p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6">
              <p
                ref={sectionRef}
                className={`${home_style.work_data} ${
                  animate ? home_style.work_data_animate : ""
                }`}
              >
                <span className="fw-semibold">
                  Nextgen Engineering & Scaffolding Pte Ltd
                </span>{" "}
                is well positioned to support today's safety focused
                construction industry seeking total access and formwork
                solutions. Through our expertise in our scaffold business, we
                deliver the safest access & formwork system which are aligned
                with our client's construction activities.
              </p>
            </div>
          </div>
        </div>
        <div className={home_style.section3_container}>
          <div className={home_style.section3_work}>
            <div className="row">
              <div className="col-12 col-lg-6 my-auto">
                <div className={home_style.section3_text}>
                  <p className={home_style.section3_title}>HOW WE DO IT</p>
                  <p className={home_style.section3_description}>
                    <ul className={home_style.list}>
                      <li className={home_style.listItem}>
                        Dedicated team committed to serving every client with
                        excellence.
                      </li>
                      <li className={home_style.listItem}>
                        Highly skilled scaffold supervisors and erectors
                        recognized for their responsiveness and hard work.
                      </li>
                      <li className={home_style.listItem}>
                        Direct employment of the entire labor force for better
                        control and accountability.
                      </li>
                      <li className={home_style.listItem}>
                        Premier standard of workmanship maintained across all
                        projects.
                      </li>
                      <li className={home_style.listItem}>
                        Consistent reliability and quality ensured from start to
                        finish.
                      </li>
                    </ul>
                  </p>
                </div>
              </div>
              <div className="col-12 col-lg-6">
                <div className={home_style.section3_img}></div>
              </div>
            </div>
          </div>
        </div>
        <div className={home_style.section4_container}>
          <div className="row">
            <div className="col-12 col-lg-7 mx-auto">
              <div className={home_style.section4_img}></div>
            </div>
            <div className="col-12 col-lg-5 my-auto">
              <div className={home_style.section4_text}>
                <p className={home_style.section4_title}>FOCUS ON SAFETY</p>
                <p className={home_style.section4_description}>
                  <ul className={home_style.list}>
                      <li className={home_style.listItem}>
                        We ensure the safety of both our team and our clients.
                      </li>
                      <li className={home_style.listItem}>
                        Achieved BizSAFE Star Level certification for scaffolding services.
                      </li>
                      <li className={home_style.listItem}>
                        Certification reflects our commitment to rigorous safety standards.
                      </li>
                      <li className={home_style.listItem}>
                        Dedicated to achieving even higher benchmarks in safety.
                      </li>
                      <li className={home_style.listItem}>
                        Continuously improving practices to enhance safety and well-being.
                      </li>
                       <li className={home_style.listItem}>
                        Strive to ensure safe working environments on every project.
                      </li>
                    </ul>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className={home_style.section5_container}>
          <div className={`${home_style.section5_work}`}>
            <div className="mx-auto">
              <div className={`${home_style.section5_workimg}`}>
                <div className={`${home_style.section5_img1} `}></div>
                <div className={`${home_style.section5_img2} `}></div>
                <div className={`${home_style.section5_img3} `}></div>
                <div className={`${home_style.section5_img4} `}></div>
              </div>
            </div>
            <div className="row my-3">
              <div className="col-12 col-lg-4 my-auto">
                <p className={home_style.section5_title}>
                  Expert Solutions for Every Project
                </p>
              </div>
              <div className="col-12 col-lg-8">
                <p className={home_style.section5_description}>
                  At Nextgen Engineering & Scaffolding Pte Ltd specializes in
                  high-quality scaffolding solutions, including Birdcage
                  Scaffold for heavy load support, External Scaffolds for safe
                  access, and RingLock System Shoring Scaffold for flexible and
                  Access Scaffolds for safe access strong structures, ensuring
                  superior quality, safety, and reliability in every project.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className={`${home_style.section6_container}`}>
          <div className={home_style.section6_background}></div>
          <div className={home_style.section6_content}>
            <p className={`${home_style.section6_title} mt-4 fs-2 text-center`}>
              <Typewriter
                words={["OUR CERTIFICATIONS"]}
                loop={false}
                cursor
                cursorStyle="|"
                typeSpeed={100}
                deleteSpeed={100}
                delaySpeed={2000}
              />
            </p>
            <p className="fw-semibold fs-2 text-center">
              Authenticity You Can Trust
            </p>
            <div className={`row mx-5 gap-3 ${home_style.section6_cert_row}`}>
              <div className="col-12 col-md">
                <img
                  className={`${home_style.section6_cert_image}`}
                  src={certificate1}
                  alt="Certificate 1"
                  title="Certificate 1"
                  loading="eager"
                />
              </div>
              <div className="col-12 col-md">
                <img
                  className={`${home_style.section6_cert_image}`}
                  src={certificate2}
                  alt="Certificate 2"
                  title="Certificate 2"
                  loading="eager"
                />
              </div>
              <div className="col-12 col-md">
                <img
                  className={`${home_style.section6_cert_image}`}
                  src={certificate3}
                  alt="Certificate 3"
                  title="Certificate 3"
                  loading="eager"
                />
              </div>
              <div className="col-12 col-md">
                <img
                  className={`${home_style.section6_cert_image}`}
                  src={certificate4}
                  alt="Certificate 4"
                  title="Certificate 4"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Home;

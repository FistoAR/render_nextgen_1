import React, { useEffect, useState } from "react";
import services_style from "./services.module.css";
import Footer from "../Components/footer";
import servicemain1 from "../assets/service/servicemain1.png";
import service1 from "../assets/service/image1.png";
import service2 from "../assets/service/image2.png";
import service3 from "../assets/service/image3.png";
import service4 from "../assets/service/image4.png";
import service5 from "../assets/service/image5.png";
import service6 from "../assets/service/image6.png";
import service7 from "../assets/service/image7.png";
import service8 from "../assets/service/image8.png";
import service9 from "../assets/service/image9.png";
import Card from "../Function/card";
import { Typewriter } from "react-simple-typewriter";
import { FourSquare } from "react-loading-indicators";
import Preloader from "../Function/preloader";

const Services = () => {

  // const [loading, setLoading] = useState(true);

  const preloader = (
    <div className="d-flex justify-content-center align-items-center" style={{ height: "90vh" }}>
      <FourSquare color="#1e97c6" size="medium" text="" textColor=""/>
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

  const data = [
    {
      img: service1,
      title: "Construction Industries",
      text: `"Expert scaffolding solutions tailored for the construction industry. Safe, reliable, and efficient services"`,
      link: "/link1",
    },
    {
      img: service2,
      title: "Petrochemical Industries",
      text: `"Specialized scaffolding services for petrochemical plants. Ensuring safety and compliance with industry standards."`,
      link: "/link1",
    },
    {
      img: service3,
      title: "Pharmaceutical Industries",
      text: `"Safe scaffolding services for pharmaceutical plants. Compliant with health and safety regulations."`,
      link: "/link1",
    },
  ];

  const data2 = [
    {
      img: service4,
      title: "Sales of Scaffolding Materials",
      text: `"Offering high-quality scaffolding materials for purchase. Durable and reliable products for your projects."`,
      link: "/link1",
    },
    {
      img: service5,
      title: "Buyback of Used Scaffolding materials",
      text: `"Buying back used scaffolding materials. Providing a cost-effective and sustainable solution."`,
      link: "/link1",
    },
    {
      img: service6,
      title: "Supply of Scaffold Supervisors",
      text: `"Providing experienced scaffold supervisors for your projects. Ensuring safety and efficiency on-site."`,
      link: "/link1",
    },
  ];

  const data3 = [
    {
      img: service7,
      title: "Supply of Scaffold Erectors",
      text: `"Skilled scaffold erectors available for hire. Professional and safe scaffolding assembly."`,
      link: "/link1",
    },
    {
      img: service8,
      title: "Supply of General Workers",
      text: `"Reliable general workers for various construction tasks. Skilled and ready to support your project needs."`,
      link: "/link1",
    },
    {
      img: service9,
      title: "Scaffold Consultancy Services",
      text: `"Expert scaffold consultancy to optimize your projects. Professional advice for safe and efficient scaffolding solutions."`,
      link: "/link1",
    },
  ];

  return (
    <>
      <div className={services_style.main}>
        <img
          src={servicemain1}
          alt="Service Main"
          className={services_style.serviceimg}
          loading="eager"
          title="Service Main"
        />
        <div className={`${services_style.maintitle} `}>
          <p className="fw-bold fs-1 text-center text-lg-start">Find Out</p>
          <p className="fw-bold fs-1 text-center text-lg-start">
            How We Can Help
          </p>
        </div>
        <div className={`${services_style.mainsubtitle}`}>
          <p className="text-center">
            <Typewriter
              words={["SCAFFOLD SERVICES"]}
              loop={false}
              cursor
              cursorStyle="|"
              typeSpeed={100}
              deleteSpeed={100}
              delaySpeed={2000}
            />
          </p>
          <div
            className={`${services_style.cardContainer}`}
          >
            {data.map((item, index) => (
              <Card
                key={index}
                img={item.img}
                title={item.title}
                text={item.text}
                link={item.link}
              />
            ))}
          </div>
          <p className="text-center">
            <Typewriter
              words={["OTHER SERVICES"]}
              loop={false}
              cursor
              cursorStyle="|"
              typeSpeed={100}
              deleteSpeed={100}
              delaySpeed={2000}
            />
          </p>
          <div
            className={`${services_style.cardContainer}`}
          >
            {data2.map((item, index) => (
              <Card
                key={index}
                img={item.img}
                title={item.title}
                text={item.text}
                link={item.link}
              />
            ))}
          </div>
          <div
            className={`${services_style.cardContainer}`}
          >
            {data3.map((item, index) => (
              <Card
                key={index}
                img={item.img}
                title={item.title}
                text={item.text}
                link={item.link}
              />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Services;

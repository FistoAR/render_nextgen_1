import React from "react";
import footer_style from "./footer.module.css";
import main_logo from "../assets/index/logo.png";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react/dist/iconify.js";

const Footer = () => {

  function JumpingText({ children, className }) {
  return (
    <span className={className}>
      {children.split("").map((char, i) => (
        <span key={i} className="jumpingLetter">{char}</span>
      ))}
    </span>
  );
}

  return (
    <>
      <footer className={footer_style.footerBg}>
        <div className={`container ${footer_style.containerCustom}`}>
          <div className={`row ${footer_style.mb4}`}>
            {/* Logo + About */}
            <div className="col-lg-4 col-12 text-lg-start text-center mb-4 mb-lg-0">
              <div className="d-flex justify-content-center justify-content-lg-start mb-2">
                <img
                src="/logo.png"
                alt="NextGen Logo"
                className={footer_style.footerLogo}
              />
              </div>
              <p className={footer_style.footerAbout}>
                Nextgen Engineering & Scaffolding Pte Ltd provides safe,
                reliable, and cost-effective scaffolding solutions with expert
                workmanship and unwavering safety commitment.
              </p>
              <div className="mx-auto text-lg-start text-center">
                <ul className={footer_style.list}>
                  <li className={footer_style.item}>
                    <a href="#" className={footer_style.link}>
                      <i class="fa-brands fa-whatsapp"></i>
                    </a>
                  </li>
                  <li className={footer_style.item}>
                    <a href="#" className={footer_style.link}>
                      <i class="fa-brands fa-x-twitter"></i>
                    </a>
                  </li>
                  <li className={footer_style.item}>
                    <a href="#" className={footer_style.link}>
                      <i class="fa-brands fa-linkedin"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-lg-4 col-12 text-lg-start ms-0 ps-lg-5 text-center">
              <h5 className={footer_style.sectionTitle}>QUICK LINKS</h5>
              <ul className="list-unstyled">
                <li>
                  <Link to="/" className={footer_style.footerLink}>
                    <Icon icon="si:arrow-right-line" width="24" height="24" />{" "}
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className={footer_style.footerLink}>
                    <Icon icon="si:arrow-right-line" width="24" height="24" />{" "}
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className={footer_style.footerLink}>
                    <Icon icon="si:arrow-right-line" width="24" height="24" />{" "}
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/services" className={footer_style.footerLink}>
                    <Icon icon="si:arrow-right-line" width="24" height="24" />{" "}
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className={footer_style.footerLink}>
                    <Icon icon="si:arrow-right-line" width="24" height="24" />{" "}
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Now */}
            <div className="col-lg-4 col-12 text-lg-start text-center mt-3 mt-lg-0">
              <h5 className={`${footer_style.sectionTitle}`}>CONTACT NOW</h5>
              <p
                className={`${footer_style.textLeft} text-lg-start text-center fw-bold`}
              >
                Nextgen Engineering & Scaffolding Pte Ltd
              </p>
              <div className="d-flex align-items-center justify-content-lg-start justify-content-center gap-2" id={footer_style.contactAddress}>
                <div className={`${footer_style.iconContainer} d-none d-lg-flex` } style={{alignSelf:'start'}}>
                  <i class="fa-regular fa-location-dot"></i>
                </div>
                <p
                  className={`mb-2 ${footer_style.textLeft} text-lg-start text-center`}
                  style={{ width: "250px" }}
                >
                  2 Defu Lane 10, #02-501 Defu Industrial Estate, Singapore
                  539183
                </p>
              </div>
              <div className="d-flex align-items-center justify-content-lg-start justify-content-center gap-2" id={footer_style.contactPhone}>
                <div className={`${footer_style.iconContainer} d-none d-lg-flex`}>
                  <i class="fa-regular fa-phone"></i>
                </div>
                <p
                  className={`mb-2 ${footer_style.textLeft} text-lg-start text-center`}
                >
                  <a href="tel:+61 62413140" className="text-dark text-decoration-none">6241 3140</a>
                </p>
              </div>
              <div className="d-flex align-items-center justify-content-lg-start justify-content-center gap-2" id={footer_style.contactEmail}>
                <div className={`${footer_style.iconContainer} d-none d-lg-flex`}>
                  <i class="fa-regular fa-envelope"></i>
                </div>
                <p
                  className={`${footer_style.textLeft} text-lg-start text-center`}
                >
                  <a href="mailto:admin@nextgenscaffold.com.sg" className="text-dark text-decoration-none">admin@nextgenscaffold.com.sg</a>
                </p>
              </div>
            </div>
          </div>

          <div className={`row ${footer_style.flexRow} ${footer_style.mt2}`}>
            <div className="col-md-7 col-12 text-md-start text-center">
              <small>
                Copyright © 2025{" "}
                <span className={footer_style.footerBrand}>
                  Nextgen Engineering & Scaffolding Pte Ltd
                </span>{" "}
                All Rights Reserved.
              </small>
            </div>
            <div className="col-md-5 col-12 text-md-end text-center mt-2 mt-md-0">
              <small>
                <Link to="/" className={footer_style.footerPolicyLink}>
                  Privacy Policy
                </Link>{" "}
                |{" "}
                <Link to="/" className={footer_style.footerPolicyLink}>
                  Terms of Use
                </Link>
              </small>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;

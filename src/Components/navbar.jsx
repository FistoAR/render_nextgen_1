import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import nav_style from "./navbar.module.css";
import Next_Gen_Logo from "../assets/index/logo.png";

const Navbar = () => {
  const [showOffcanvas, setShowOffcanvas] = useState(false);

  const toggleOffcanvas = () => setShowOffcanvas(!showOffcanvas);
  const closeOffcanvas = () => setShowOffcanvas(false);

  return (
    <nav className={`navbar navbar-expand-lg fixed-top ${nav_style.navbar}`}>
      <div className="container-fluid">
        {/* Logo */}
        <Link to="/" className="navbar-brand" onClick={closeOffcanvas}>
          <img
            src={Next_Gen_Logo}
            className={nav_style.logo}
            alt="Next Gen Logo"
            loading="eager"
            title="Next Gen Logo"
          />
        </Link>

        {/* Offcanvas Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={toggleOffcanvas}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Offcanvas Menu */}
        <div
          className={`offcanvas offcanvas-end ${showOffcanvas ? "show" : ""}`}
          tabIndex="-1"
          id="offcanvasNavbar"
          aria-labelledby="offcanvasNavbarLabel"
          style={{ visibility: showOffcanvas ? "visible" : "hidden" }}
          aria-modal={showOffcanvas}
          role="dialog"
        >
          <div className="offcanvas-header">
            <h5 className="offcanvas-title" id="offcanvasNavbarLabel">
              Menu
            </h5>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={closeOffcanvas}
            ></button>
          </div>

          <div className="offcanvas-body">
            <ul
              className={`navbar-nav ms-auto align-items-center mb-2 mb-lg-0 gap-3 fw-semibold gap-lg-5 fs-5 me-3`}
            >
              {[
                { path: "/", label: "Home" },
                { path: "/about", label: "About" },
                { path: "/gallery", label: "Gallery" },
                { path: "/services", label: "Services" },
                { path: "/contact", label: "Contact Us" },
              ].map(({ path, label }) => (
                <li key={path} className={nav_style.navItem}>
                  <NavLink
                    to={path}
                    end={path === "/"}
                    className={({ isActive }) =>
                      isActive
                        ? `${nav_style.navLink} ${nav_style.active}`
                        : nav_style.navLink
                    }
                    aria-current={path === "/" ? "page" : undefined}
                    onClick={closeOffcanvas}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Overlay for offcanvas */}
        {showOffcanvas && (
          <div
            className="offcanvas-backdrop fade show"
            onClick={closeOffcanvas}
          ></div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;


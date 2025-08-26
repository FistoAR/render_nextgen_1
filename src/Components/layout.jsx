import React, { useEffect, useState } from "react";
import Navbar from "./navbar";
import { Outlet } from "react-router-dom";
import layout_style from "./layout.module.css";
import ScrollToTop from "../Function/scroll";
import Preloader from "../Function/preloader";

const Layout = () => {
  const [loading, setLoading] = useState(true);

useEffect(() => {
    // Show preloader for 3 seconds
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Preloader/>;
  }

  return (
    <div>
      <div className={`${layout_style.navcontainer}`}>
        <Navbar />
      </div>
      <div className={`${layout_style.outletcontainer}`}>
        <Outlet />
      </div>
      <ScrollToTop/>
    </div>
  );
};

export default Layout;

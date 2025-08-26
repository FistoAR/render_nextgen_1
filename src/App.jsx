import React from "react";
import "./App.css";
import Navbar from "./Components/navbar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Layouts/home";
import About from "./Layouts/about";
import Gallery from "./Layouts/gallery";
import Services from "./Layouts/services";
import ContactUs from "./Layouts/contact_us";
import Layout from "./Components/layout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="services" element={<Services />} />
          <Route path="contact" element={<ContactUs />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import React, { useEffect, useState } from "react";
import gallery_style from "./gallery.module.css";
import Footer from "../Components/footer";
import galleryimg from "../assets/gallery/gallerymain1.png";
import projectimg from "../assets/gallery/galleryimg1.png";
import GalleryGrid from "../Function/gallery_grid";
import Galleryimg2 from "../assets/gallery/galleryimg2.png";
import { FourSquare } from "react-loading-indicators";
import build_gif from "../assets/gallery/buliding_500.gif";
import Preloader from "../Function/preloader";

const Gallery = () => {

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

  return (
    <>
      <div className={gallery_style.main}>
        <div>
          <img
            src={galleryimg}
            alt="Gallery"
            loading="eager"
            title="Gallery"
            className={gallery_style.galleryimg}
          />
        </div>
        <div className={gallery_style.project_section}>
          <p className="fs-2 fw-semibold m-0 text-md-start text-center ">Take a peek at the exceptional</p>
          <img src={projectimg} alt="Project" className={gallery_style.galleryimg} loading="eager" title="Project"/>
           <p className="fs-2 fw-semibold m-0 text-md-end text-center">we've created for our beloved clients!</p>
        </div>
        <div>
          <GalleryGrid/>
        </div>
        <div className={gallery_style.gif_container}>
          <img src={build_gif} alt="Building GIF" className={gallery_style.gallerygif} />
          <img src={Galleryimg2} alt="Gallery" className={gallery_style.galleryimg} loading="eager" title="Gallery"/>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Gallery;

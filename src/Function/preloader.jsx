import React from "react";
import styles from "./Preloader.module.css";
import preloaderImage from "../assets/nextgen.svg"; // Replace with your image path

const Preloader = () => {
  return (
    <div className={styles.preloaderContainer}>
      <img
        src={preloaderImage}
        alt="Loading..."
        className={styles.preloaderImage}
      />
    </div>
  );
};

export default Preloader;


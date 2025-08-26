import React from "react";
import styles from "./homeimg1.module.css";
import img2 from "../assets/index/Rectangle_1911.png"; // Replace with your first image path
import img1 from "../assets/index/Rectangle_1910.png"; // Replace with your second image path

const HomeImg1 = () => (
  <div className={styles.collageContainer}>
    <div className={`${styles.imgWrapper} ${styles.leftImage}`}>
      <img src={img1} alt="Building" />
    </div>
    <div className={`${styles.imgWrapper} ${styles.rightImage}`}>
      <img src={img2} alt="Scaffolding Interior" />
    </div>
  </div>
);

export default HomeImg1;

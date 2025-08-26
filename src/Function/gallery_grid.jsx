import React, { useState, useRef, useEffect } from 'react';
import styles from './gallery_grid.module.css';
import gal1 from "../assets/gallery/gal1.png";
import gal2 from "../assets/gallery/gal2.png";
import gal3 from "../assets/gallery/gal3.png";
import gal4 from "../assets/gallery/gal4.png";
import gal5 from "../assets/gallery/gal5.png";
import gal6 from "../assets/gallery/gal6.png";
import gal7 from "../assets/gallery/gal7.png";
import gal8 from "../assets/gallery/gallery8.jpg";

// Add your own image URLs here
const images = [
  gal1,
  gal2,
  gal3,
  gal4,
  gal5,
  gal6,
  gal7,
  gal8
];

const LazyImage = ({ src, alt }) => {
  const imgRef = useRef();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry], observerInstance) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observerInstance.disconnect();
        }
      },
      {
        rootMargin: '200px',
        threshold: 0,
      }
    );
    if (imgRef.current) {
      observer.observe(imgRef.current);
    }
    return () => {
      if (observer && imgRef.current) observer.unobserve(imgRef.current);
    };
  }, []);

  return (
    <img
      ref={imgRef}
      src={isVisible ? src : ''}
      alt={alt}
      className={`${styles.image} ${isVisible ? styles.visible : ''}`}
      loading="eager"
      title={alt}
    />
  );
};

const GalleryGrid = () => {
  return (
    <div className={styles.wrapper}>
      <ul className={styles.gallery}>
        {images.map((src, index) => (
          <li key={index} className={styles.galleryItem}>
            <LazyImage src={src} alt={`Gallery image ${index + 1}`} title={`Gallery image ${index + 1}`} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default GalleryGrid;


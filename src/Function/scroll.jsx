import { useEffect, useState } from "react";
import scroll_style from "./scroll.module.css";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisible = () => {
      setVisible(window.scrollY > 100);
    };

    window.addEventListener("scroll", toggleVisible);
    return () => window.removeEventListener("scroll", toggleVisible);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`${scroll_style.scrollToTop} ${visible ? scroll_style.visible : ''}`}
    >
      <i className="fa-solid fa-arrow-up-to-line"></i>
    </button>
  );
};

export default ScrollToTop;


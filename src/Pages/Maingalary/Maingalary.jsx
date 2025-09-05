import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


import "./Maingalary.css";

const MainGalary = () => {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [images, setImages] = useState([]);

  // Each grid image can have its own set of images
  const galleryGroups = {
    d1: ["d1.jpeg", "k1.jpeg", "k2.jpeg", "k3.jpeg", "k4.jpeg"],
    d2: ["d2.jpeg", "j1.jpeg", "j2.jpeg", "j3.jpeg", "j4.jpeg"],
    d3: ["d3.jpeg", "i1.jpeg"],
    d4: ["d4.jpeg", "h1.jpeg"],
    d5: ["d5.jpeg", "e1.jpeg"],
    d6: ["d6.jpeg", "f1.jpeg", "f2.jpeg", "f3.jpeg"],
    d7: ["d7.jpeg", "g1.jpeg", "g2.jpeg", "g3.jpeg"],
    d8: ["d8.jpeg", "c1.jpeg", "c2.jpeg"],
    d9: ["d9.jpeg", "a1.jpeg", "a2.jpeg", "a3.jpeg"],
    d10: ["1a.jpeg", "1b.jpeg"], // empty for future image
    d11: ["2a.jpeg", "2b.jpeg", "2c.jpeg"]  // empty for future image
  };

  const openCarousel = (key) => {
    setImages(galleryGroups[key]);
    setCurrentIndex(0);
    setIsOpen(true);
  };

  const closeCarousel = () => setIsOpen(false);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="main-container">
      {/* BACKGROUND */}
      <div className="background"></div>

      {/* BACK BUTTON */}
      <button className="back-btn" onClick={() => navigate("/")}>
        &#8592; 
      </button>

      {/* HEADING */}
      <div className="heading">
        <p>Ｍｙ Ａｒｔ Ｇａｌｌｅｒｙ</p>
      </div>

      {/* GRID */}
      <div className="parent" id="galleryy">
        <div className="div9" onClick={() => openCarousel("d1")}><img src="d1.jpeg" alt="d1" /></div>
        <div className="div10" onClick={() => openCarousel("d2")}><img src="d2.jpeg" alt="d2" /></div>
        <div className="div11" onClick={() => openCarousel("d3")}><img src="d3.jpeg" alt="d3" /></div>
        <div className="div12" onClick={() => openCarousel("d4")}><img src="d4.jpeg" alt="d4" /></div>
        <div className="div13" onClick={() => openCarousel("d5")}><img src="d5.jpeg" alt="d5" /></div>
        <div className="div14" onClick={() => openCarousel("d6")}><img src="d6.jpeg" alt="d6" /></div>
        <div className="div15" onClick={() => openCarousel("d7")}><img src="d7.jpeg" alt="d7" /></div>
        <div className="div16" onClick={() => openCarousel("d8")}><img src="d8.jpeg" alt="d8" /></div>
        <div className="div17" onClick={() => openCarousel("d9")}><img src="d9.jpeg" alt="d9" /></div>
        <div className="div18" onClick={() => openCarousel("d10")}><img src="1a.jpeg" alt="d9" /></div> 
        <div className="div19" onClick={() => openCarousel("d11")}><img src="2a.jpeg" alt="d9" /></div> 
      </div>

      {/* POPUP CAROUSEL */}
      {isOpen && (
        <div className="modal">
          <span className="close" onClick={closeCarousel}>&times;</span>
          {images.length > 0 && <button className="prev" onClick={prevSlide}>&#10094;</button>}
          {images.length > 0 ? (
            <img src={images[currentIndex]} alt="carousel" className="carousel-img" />
          ) : (
            <div className="empty-slide">No Images Yet</div>
          )}
          {images.length > 0 && <button className="next" onClick={nextSlide}>&#10095;</button>}
        </div>
      )}
    </div>
  );
};

export default MainGalary;

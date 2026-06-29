import React, { useState } from 'react';

import img2 from '../assets/LayihələrImg2.png';
import img1 from '../assets/LayihələrImg1.jpg';
import img5 from '../assets/LayihələrImg5.jpg';
import img3 from '../assets/LayihələrImg3.jpg';
import img4 from '../assets/LayihələrImg4.jpg';
import img7 from '../assets/LayihələrImg7.jpg';

const PhotoGallery = () => {
  const images = [
    img2, img1, img5,
    img3, img4, img4,
    img5, img7, img3
  ];

  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <main id="main">
  <div className="media-gal-wrapper">
    <h2 className="media-gal-title">Foto qalereya</h2>

    <div className="media-gal-grid">
      {images.map((img, index) => (
        <div 
          key={index} 
          className="media-gal-item" 
          onClick={() => setSelectedImg(img)}
        >
          <img src={img} alt={`Qalereya şəkli ${index + 1}`} />
        </div>
      ))}
    </div>

    {selectedImg && (
      <div className="media-modal" onClick={() => setSelectedImg(null)}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <button className="close-btn" onClick={() => setSelectedImg(null)}>×</button>
          <img src={selectedImg} alt="Böyük görünüş" />
        </div>
      </div>
    )}
  </div>
</main>
  );
};

export default PhotoGallery;
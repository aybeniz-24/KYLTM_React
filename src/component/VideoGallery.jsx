import React, { useState } from 'react';

import video2 from '../assets/video1.mp4';
import video1 from '../assets/video2.mp4';
import video5 from '../assets/video3.mp4';
import video3 from '../assets/video4.mp4';
import video4 from '../assets/video5.mp4';
import video7 from '../assets/video6.mp4';

const VideoGallery = () => {
  const videos = [
    video2, video1, video5,
    video3, video4, video4,
    video5, video7, video3
  ];

  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <main id="main">
      <div className="vg-container">
        <h2 className="vg-title">Video qalereya</h2>

        <div className="vg-grid">
          {videos.map((vid, index) => (
            <div key={index} className="vg-item" onClick={() => setSelectedVideo(vid)}>
              <video src={vid} />
            </div>
          ))}
        </div>

        {selectedVideo && (
          <div className="vg-modal" onClick={() => setSelectedVideo(null)}>
            <div className="vg-modal__content" onClick={(e) => e.stopPropagation()}>
              <button className="vg-modal__close" onClick={() => setSelectedVideo(null)}>×</button>
              <video src={selectedVideo} className="vg-modal__video" controls autoPlay />
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default VideoGallery;
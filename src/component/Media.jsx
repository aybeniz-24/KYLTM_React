import { useState, useEffect } from "react";

import media1 from "../assets/media1.png";
import media2 from "../assets/media2.png";
import media3 from "../assets/media3.jpg";
import media4 from "../assets/media4.png";
import media5 from "../assets/media5.png";

const mediaData = [
  {
    image: media1,
    type: "XƏBƏR",
    title: "İpoteka krediti əldə edən zaman ən çox girov qoyulan əmlaklar",
  },
  {
    image: media2,
    type: "ELAN",
    title: "Kiçik, orta və iri sahibkarlıq subyektlərinin nəzərinə",
  },
  {
    image: media3,
    type: "XƏBƏR",
    title: "Texniki pasport dair plan və ölçü sənədlərin verilməsi elektronlaşdırılıb",
  },
  {
    image: media4,
    type: "XƏBƏR",
    title: "Yeni layihələrin təqdimatı keçirildi.",
  },
  {
    image: media5,
    type: "ELAN",
    title: "Elektron xidmətlər istifadəyə verildi.",
  },
];

function Media() {
  const [current, setCurrent] = useState(0);
  const [cards, setCards] = useState(3);

  useEffect(() => {
    const resize = () => {
      if (window.innerWidth <= 768) {
        setCards(1);
      } else if (window.innerWidth <= 1100) {
        setCards(2);
      } else {
        setCards(3);
      }
    };

    resize();

    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, []);

  const nextSlide = () => {
    if (current + cards >= mediaData.length) {
      setCurrent(0);
    } else {
      setCurrent(current + 1);
    }
  };

  const prevSlide = () => {
    if (current === 0) {
      setCurrent(mediaData.length - cards);
    } else {
      setCurrent(current - 1);
    }
  };

  return (
    <section className="mediaSection">

      <div className="mediaTop">

        <h2 className="title">Media</h2>

        <div className="mediaBtns">
          <button onClick={prevSlide}>←</button>
          <button onClick={nextSlide}>→</button>
        </div>

      </div>

      <div className="mediaWrapper">

        <div
          className="mediaSlider"
          style={{
            transform: `translateX(-${current * (100 / cards)}%)`,
          }}
        >
          {mediaData.map((item, index) => (
            <div
              className="mediaCard"
              key={index}
              style={{
                minWidth: `${100 / cards}%`,
              }}
            >
              <div className="mediaImg">
                <img src={item.image} alt="" />
              </div>

              <span>{item.type}</span>

              <h3>{item.title}</h3>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}

export default Media;
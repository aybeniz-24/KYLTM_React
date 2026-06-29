import { useEffect, useState } from "react";

import img1 from "../assets/LayihələrImg1.jpg";
import img2 from "../assets/LayihələrImg2.png";
import img3 from "../assets/LayihələrImg3.jpg";
import img4 from "../assets/LayihələrImg4.jpg";
import img5 from "../assets/LayihələrImg5.jpg";
import img6 from "../assets/LayihələrImg6.jpg";
const projects = [
  {
    image: img1,
    title: "Naxçıvan MR ərazisində AzPOS şəbəkəsinin yaradılması",
  },
  {
    image: img2,
    title: "AzPOS xidmətlərinin elektronlaşdırılması",
  },
  {
    image: img3,
    title: "ÜRİS-in müasir standartlar əsasında yeni texnologiyaların tətbiqi",
  },
  {
    image: img4,
    title: "Xocalı və Xocavənd rayonları ərazisində aparılan torpaqların elektron uçotu işləri",
  },
  {
    image: img5,
    title: "Yengicə su anbarının tikintisi",
  },
  {
    image: img6,
    title: "Əlicançay su anbarının tikintisi",
  },
];

function Layiheler() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % projects.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="projects">

      <h2 className="title">Layihələr</h2>

      <div className="slider">

        <div
          className="slider-track"
          style={{
            transform: `translateX(-${current * 100}%)`,
          }}
        >
          {projects.map((item, index) => (
            <div className="slide" key={index}>

              <img src={item.image} alt="" />

              <div className="overlay">
                <h2>{item.title}</h2>
              </div>

            </div>
          ))}
        </div>

      </div>

    </section>
  );
}

export default Layiheler;
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./Navbar";

import slide1 from "../assets/slide1.jpg";
import slide2 from "../assets/slide2.jpg";
import slide3 from "../assets/slide3.jpg";

const slides = [
  {
    image: slide1,
    title: "Kadastr və torpaq idarəçiliyi sahəsində aparıcı ekspert",
    text: "Dövlət kadastrlarının dəqiq yenilənməsi və idarə edilməsi",
  },
  {
    image: slide2,
    title: "Torpaq istifadəsinin planlaşdırılması üçün məlumatların dəqiqliyini təmin etmək",
    text: "Dəqiq aerofotoqrafiyası və ətraflı ortofotokartların yaradılması",
  },
  {
    image: slide3,
    title: "Dəqiq Torpaq ölçmələri üçün qabaqcıl Geodeziya avadanlığı",
    text: "Torpaq idarəçiliyi və kadastr işlərində dəqiqlik və etibarlılığı təmin etmək üçün qabaqcıl texnologiyaların tətbiqi",
  },
];

function Header() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="hero">

      <AnimatePresence mode="sync">
        <motion.img
          key={current}
          src={slides[current].image}
          alt=""
          className="hero-image"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
      </AnimatePresence>

      <div className="overlay"></div>

      <nav className="navbar">
        <Navbar />
      </nav>

      <AnimatePresence mode="wait">
        <motion.div
          key={`text-${current}`}
          className="hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -25 }}
          transition={{ duration: 0.7 }}
        >
          <h1>{slides[current].title}</h1>
          <p>{slides[current].text}</p>
        </motion.div>
      </AnimatePresence>

    </header>
  );
}

export default Header;
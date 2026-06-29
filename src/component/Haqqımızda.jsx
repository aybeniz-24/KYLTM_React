import { useEffect, useRef, useState } from "react";
import aboutImg from "../assets/about.jpg";

function Haqqimizda() {
  const sectionRef = useRef(null);

  const [projects, setProjects] = useState(0);
  const [employees, setEmployees] = useState(0);
  const [partners, setPartners] = useState(0);

  useEffect(() => {
    const animateCounter = (target, setter, plus = false) => {
      let current = 0;
      const speed = 200;
      const increment = target / speed;

      const update = () => {
        current += increment;

        if (current < target) {
          setter(Math.ceil(current));
          requestAnimationFrame(update);
        } else {
          setter(plus ? `${target}+` : target);
        }
      };

      update();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animateCounter(525, setProjects);
          animateCounter(50, setEmployees, true);
          animateCounter(812, setPartners);

          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="DivContainer" ref={sectionRef}>
      <div className="aboutLeft">
        <div>
          <h2 className="title">Haqqımızda</h2>

          <p className="mainText">
            “Kadastr və Yerquruluşu Layihə-Tədqiqat Mərkəzi”
            kadastr və yerquruluşu xidmətləri sahəsində fəaliyyət
            göstərən Məhdud Məsuliyyətli Cəmiyyətdir.
            Əsas fəaliyyət sahələrinə yerquruluşu və xüsusi
            (sahəvi) təyinatlı geodeziya işlərinin aparılması,
            daşınmaz əmlakın vahid dövlət kadastrının,
            dövlət torpaq kadastrının və ünvan reyestrinin
            tərtibi və aparılması, coğrafi mövqeləndirmə
            şəbəkəsi vasitəsilə geodeziya xidmətlərinin
            göstərilməsi, aeroşəkillərin çəkilməsi və
            ortofotoxəritələrinin hazırlanması daxildir.
          </p>
        </div>

        <div className="counterSection">

          <div className="counterBox">
            <span className="counter">{projects}</span>
            <span className="counterText">
              Tamamlanmış layihələr
            </span>
          </div>

          <hr />

          <div className="counterBox">
            <span className="counter">{employees}</span>
            <span className="counterText">
              İnsan resursları
            </span>
          </div>

          <hr />

          <div className="counterBox">
            <span className="counter">{partners}</span>
            <span className="counterText">
              Biznes partnyorlar
            </span>
          </div>

          <hr />

        </div>
      </div>

      <div className="aboutRight">
        <img src={aboutImg} alt="Haqqımızda" />
      </div>
    </section>
  );
}

export default Haqqimizda;
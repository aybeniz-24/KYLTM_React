import { useState, useEffect } from "react";

import T1 from "../assets/T1.png";
import T2 from "../assets/T2.png";
import T3 from "../assets/T3.png";
import T4 from "../assets/T4.png";
import T5 from "../assets/T5.png";
import T6 from "../assets/T6.png";
import T7 from "../assets/T7.png";
import T8 from "../assets/T8.png";
import T9 from "../assets/T9.png";
import T10 from "../assets/T10.png";
import T11 from "../assets/T11.png";
import T12 from "../assets/T12.png";

const partners = [
  T1,
  T2,
  T3,
  T4,
  T5,
  T6,
  T7,
  T8,
  T9,
  T10,
  T11,
  T12,
];

function Terefdaslarimiz() {
  const [page, setPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(12);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 480) {
        setItemsPerPage(2); 
      } else if (window.innerWidth <= 768) {
        setItemsPerPage(4); 
      } else if (window.innerWidth <= 1200) {
        setItemsPerPage(6); 
      } else {
        setItemsPerPage(12); 
      }

      setPage(0);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalPages = Math.ceil(partners.length / itemsPerPage);

  const visiblePartners = partners.slice(
    page * itemsPerPage,
    page * itemsPerPage + itemsPerPage
  );

  const prevPage = () => {
    setPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const nextPage = () => {
    setPage((prev) => (prev + 1) % totalPages);
  };

  return (
    <section className="partnerSection">
      <div className="partnerSectionTop">
        <h2 className="title">Tərəfdaşlarımız</h2>

        {itemsPerPage < 12 && (
          <div className="partnerSectionButtons">
            <button className="partnerSectionBtn" onClick={prevPage}>
              ←
            </button>

            <button className="partnerSectionBtn" onClick={nextPage}>
              →
            </button>
          </div>
        )}
      </div>

      <div className="partnerSectionGrid">
        {visiblePartners.map((logo, index) => (
          <div className="partnerSectionCard" key={index}>
            <img src={logo} alt={`Partner ${index + 1}`} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Terefdaslarimiz;
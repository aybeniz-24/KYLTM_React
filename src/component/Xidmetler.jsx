import { useState } from "react";



const services = [
  {
    id: 1,
    title: "Geodeziya işləri",
  
    text: "Geodeziya işləri kadastr və torpaq idarəçiliyi sahəsində son dərəcə vacib bir sahədir. Torpaq sahələrinin dəqiq ölçülməsi, xəritələşdirilməsi və layihələndirilməsi istiqamətində peşəkar xidmətlər göstərilir.",
  },
  {
    id: 2,
    title: "Dövlət daşınmaz əmlak kadastrının hazırlanması",
  
    text: "Daşınmaz əmlakın dövlət kadastrı hazırlanır, məlumat bazası yaradılır və müasir texnologiyalar vasitəsilə idarə olunur.",
  },
  {
    id: 3,
    title: "Torpaq idarəçiliyi və torpaq istifadəsinin planlaşdırılması",
  
    text: "Torpaq ehtiyatlarının səmərəli istifadəsi, planlaşdırılması və idarə olunması üzrə layihələr hazırlanır.",
  },
  {
    id: 4,
    title: "Hava fotoqrafiyası və ortofotokartların yaradılması",
   
    text: "PUA və digər müasir avadanlıqlarla hava fotoşəkilləri çəkilir və ortofotokartlar hazırlanır.",
  },
  {
    id: 5,
    title: "Torpaq məsləhət və hüquqi xidmətlər",
   
    text: "Torpaq münasibətləri, hüquqi sənədləşmə və mülkiyyət məsələləri üzrə məsləhət xidmətləri göstərilir.",
  },
];

function Xidmetler() {
  const [active, setActive] = useState(1);

  const toggleAccordion = (id) => {
    setActive(active === id ? null : id);
  };

  return (
    <section className="DivContainer">
      <div className="container">

        <h2 className="services-title">Xidmətlər</h2>

        {services.map((item, index) => (
          <div className="accordion-item" key={item.id}>

            <div
              className="accordion-header"
              onClick={() => toggleAccordion(item.id)}
            >
              <div className="left">

                <span className="number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{item.title}</h3>

              </div>

              <span className="icon">
                {active === item.id ? "−" : "+"}
              </span>
            </div>

            <div
              className={
                active === item.id
                  ? "accordion-content active"
                  : "accordion-content"
              }
            >
              <div className="content">

                <div className="content-text">
                  <p>{item.text}</p>
                </div>

                

              </div>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Xidmetler;
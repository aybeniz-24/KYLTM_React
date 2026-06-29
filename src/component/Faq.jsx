import React, { useState } from 'react';


const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqData = [
    {
      question: "AzPOS-a qoşulmaq üçün nə etməliyəm?",
      answer: "AzPOS sisteminə qoşulmaq üçün tərəfinizdən müraciət məktubu hazırlanaraq (Hüquqi və ya fiziki şəxs kimi) \"Kadastr və Yerquruluşu Layihə-Tədqiqat Mərkəzi\" MMC-yə rəsmi olaraq müraciət edilməlidir."
    },
    {
      question: "AzPOS ilə işğaldan azad edilən ərazilərdə ölçmə işləri aparmaq mümkündürmü?",
      answer: "Bəli, müvafiq icazələr alındıqdan sonra AzPOS şəbəkəsi vasitəsilə həmin ərazilərdə yüksək dəqiqlikli koordinat ölçmələri aparmaq mümkündür."
    },
    {
      question: "Torpaq idarəçiliyi və torpaq istifadəsinin planlaşdırılması",
      answer: "Bu xidmət çərçivəsində torpaq sahələrinin təyinatına uyğun istifadəsi və dövlət torpaq kadastrı məlumatları əsasında planlaşdırma işləri icra edilir."
    },
    {
      question: "Hava fotoqrafiyası və ortofotokartların yaradılması",
      answer: "Məlumat yaxın zamanda yenilənəcək."
    },
    {
      question: "Torpaq məsləhət və hüquqi xidmətlər",
      answer: "Məlumat yaxın zamanda yenilənəcək."
    },
    {
      question: "Ləğv edilmiş Dövlət Torpaq və Xəritəçəkmə Komitəsi tərəfindən tərtib edilmiş olan və ölçü sənədin ilkin torpaq ayırma sənədləri üçün ƏMDX-nin hansı struktur bölməsinə müraciət etməliyəm?",
      answer: "Məlumat yaxın zamanda yenilənəcək."
    }
  ];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <main className="faq-wrapper">
      <p className="title">Tez-tez verilən suallar</p>
      <div className="faq-container">
        <div className="accordion">
          {faqData.map((item, index) => (
            <div key={index} className={`accordion-item ${activeIndex === index ? 'active' : ''}`}>
              <button className="accordion-header" onClick={() => toggleAccordion(index)}>
                <span>{item.question}</span>
                <i className={`icon ${activeIndex === index ? 'fa-minus' : 'fa-plus'}`}>
                  {activeIndex === index ? '-' : '+'}
                </i>
              </button>
              <div className="accordion-content">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Faq;
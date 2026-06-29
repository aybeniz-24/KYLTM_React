import React, { useState } from 'react';
import img1 from '../assets/LayihələrImg2.png';
import img2 from '../assets/LayihələrImg7.jpg';
import img3 from '../assets/LayihələrImg3.jpg';
import img4 from '../assets/LayihələrImg4.jpg';
import img5 from '../assets/LayihələrImg5.jpg';
import img6 from '../assets/LayihələrImg2.png';

const Elanlar = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedNews, setSelectedNews] = useState(null);


const newsData = [
  { 
    id: 1, 
    date: "07 İyun 2026", 
    title: "İpoteka krediti əldə edən zaman ən çox girov qoyulan əmlaklar", 
    img: img1, 
    content: "Azərbaycan Respublikası Konstitusiyasının 109-cu maddəsinin 32-ci bəndini rəhbər tutaraq, Azərbaycan Respublikası İqtisadiyyat Nazirliyinin fəaliyyətinin təkmilləşdirilməsi məqsədilə yeni qaydalar tətbiq olunub. İpoteka krediti zamanı tələb olunan girov əmlaklarının qiymətləndirilməsi artıq daha şəffaf şəkildə həyata keçirilir." 
  },
  { 
    id: 2, 
    date: "12 İyun 2026", 
    title: "Texniki pasport dair plan və ölçü sənədlərin verilməsi elektronlaşdırılıb", 
    img: img2, 
    content: "Vətəndaşların rahatlığını təmin etmək məqsədilə texniki pasportların və plan-ölçü sənədlərinin verilməsi tam elektron qaydaya keçirilib. Artıq heç bir quruma getmədən onlayn müraciət etmək mümkündür." 
  },
  { 
    id: 3, 
    date: "18 İyun 2026", 
    title: "Daşınmaz əmlakın dövlət reyestrindən çıxarışların verilməsində yeni qaydalar", 
    img: img3, 
    content: "Daşınmaz əmlakın qeydiyyatı ilə bağlı prosedurlar sadələşdirilib. Yeni qərara əsasən, reyestrdən çıxarışların alınması müddəti 3 iş gününə endirilib." 
  },
  { 
    id: 4, 
    date: "22 İyun 2026", 
    title: "Regionlarda əmlakların inventarlaşdırılması prosesi davam edir", 
    img: img4, 
    content: "Respublikanın bütün bölgələrində əmlakların dəqiq uçotunun aparılması üçün inventarlaşdırma işləri sürətləndirilib. Bu proses əmlak hüquqlarının qorunmasında mühüm rol oynayır." 
  },
  { 
    id: 5, 
    date: "25 İyun 2026", 
    title: "Torpaq sahələrinin təyinatının dəyişdirilməsi üzrə maarifləndirici seminar", 
    img: img5, 
    content: "Torpaq sahələrinin təyinatının dəyişdirilməsi prosesi haqqında sahibkarlar və fiziki şəxslər üçün növbəti maarifləndirici seminar təşkil olunub." 
  },
  { 
    id: 6, 
    date: "28 İyun 2026", 
    title: "Dövlət əmlakının özəlləşdirilməsində yeni elektron hərraclar", 
    img: img6, 
    content: "Dövlət əmlakının daha səmərəli idarə edilməsi və özəlləşdirilməsi məqsədilə yeni elektron hərrac platforması istifadəyə verilib." 
  }
];

  return (
    <main className="news-main-wrapper">
      <p className="title">Elanlar</p>

      {!selectedNews ? (
        <div className="news-grid-area">
          {newsData.map((news) => (
            <div key={news.id} className="news-card-item" onClick={() => setSelectedNews(news)}>
              <img src={news.img} className="news-card-img" alt={news.title} />
              <div className="news-card-body">
                <span className="news-card-date">{news.date}</span>
                <p className="news-card-text">{news.title}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
    <div className="news-detail-view">
      <h1 className="news-detail-title">{selectedNews.title}</h1>
      
      <img src={selectedNews.img} className="news-detail-img" alt="Xəbər şəkli" />
      
      <div className="news-detail-content">
        <p>{selectedNews.content}</p>
      </div>

      <button className="news-back-btn" onClick={() => setSelectedNews(null)}>
        ← Geri qayıt
      </button>
    </div>
  )}
    </main>
  );
};

export default Elanlar;
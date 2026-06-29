import React from 'react';


import img1 from '../assets/xidemetler1.jpg';
import img2 from '../assets/xidemetler2.png';
import img3 from '../assets/xidemetler3.jpg';

const servicesData = [
  {
    title: "Torpaq tədqiqatı",
    image: img1,
    description: "Torpaq tədqiqatı üzrə aşağıdakı xidmətlərdən istifadə edə bilərsiniz:",
    list: [
      "Geodeziya işləri",
      "Dövlət daşınmaz əmlak kadastrının hazırlanması",
      "Torpaq idarəçiliyi və torpaq istifadəsinin planlaşdırılması",
      "Hava fotoqrafiyası və ortofotoxəritələrin yaradılması",
      "Torpaq məsləhət və hüquqi xidmətlər",
      "Şoran və şorakət torpaqlar üçün kompleks təsərrüfatdaxili layihələrin hazırlanması",
      "Dağ müəssisələri, dağ-mədən ayırma işlərinə başlamazdan əvvəl rekultivasiya layihələrinin hazırlanması"
    ]
  },
  {
    title: "Geobotaniki tədqiqat",
    image: img2,
    description: "Geobotaniki tədqiqat üzrə aşağıdakı xidmətlərdən istifadə edə bilərsiniz:",
    list: [
      "Dövlət mülkiyyətində və Bələdiyyənin ehtiyat fondunda olan örüş (otlaq) və biçənək sahələrinin heyvandarlığın inkişafı məqsədilə hüquqi və fiziki şəxslərin icarəsinə və istifadəsinə verilən zaman bitki növlərinin təyini, örüş-otlaq sahələrinin tutumunun (1 hektara düşən baş sayı) və yem vahidinin hesablanması",
      "Hüquqi və fiziki şəxslərin müraciətləri əsasında torpaq örtüyü korlanmış örüş (otlaq) və biçənək sahələrində geobotaniki tədqiqatın aparılması və rekultivasiya layihələrinin hazırlanması"
    ]
  },
  {
    title: "Torpaq və bitkilərin laborator analizləri",
    image: img3,
    description: "Torpaq və bitkilərin laborator analizləri üzrə aşağıdakı xidmətlərdən istifadə edə bilərsiniz:",
    list: [
      "Hüquqi və fiziki şəxslərin mülkiyyətində, istifadəsində və icarəsində olan əkin torpaqlarında aparılan ümumi analizlərlə (humus, torpağın qranulometrik tərkibi, pH, hiqroskopik nəmlik, udulmuş əsaslar Ca,Mg,Na, karbonatlıq, şorlaşma və şorakətləşmiş torpaqların analizləri) yanaşı, aqrokimyəvi analizlərin (N-azot, P-fosfor, K-kalium) aparılması",
      "Hüquqi və fiziki şəxslərin mülkiyyətində, istifadəsində və icarəsində olan torpaqlarda aqrokimyəvi tədqiqatın aparılması zamanı əlavə analizlərin (mikroelementlər - Mis (Cu), Sink (Zn), Kükürd (S), Manqan (Mn), Bor (B) və s.) aparılması",
      "Hüquqi və fiziki şəxslərin mülkiyyətində, istifadəsində və icarəsində olan torpaqlarda əsaslı tikinti işlərinin aparılması ilə əlaqədar olaraq torpaqlarda struktur analizinin (süxurların qatları üzrə) aparılması",
      "Hüquqi və fiziki şəxslərin müraciətləri əsasında torpaqların bonitet balı və keyfiyyət göstəriciləri barədə məlumatların hazırlanması",
      "İcarəyə və istifadəyə verilən torpaqların icarə müddəti bitdiyi zaman və ya yenidən ona icarəyə verilən zaman icarəçinin hesabına torpaqların və bitki örtüyünün keyfiyyətinə nəzarət etmək və yaxşılaşdırılmasına dair layihələrin hazırlanması"
    ]
  }
];

const Services = () => {
  return (
    <main id="main" className="services-page">
      <p className="title">Xidmətlər</p>
      <div className="services-container">
        {servicesData && servicesData.map((service, index) => (
          <section key={index} className="service-section">
            <h2 className="service-section-title">{service.title}</h2>
            <div className="service-image-box">
              <img src={service.image} alt={service.title} />
            </div>
            <p className="service-section-subtitle">{service.description}</p>
            <ol className="service-list">
              {service.list && service.list.map((item, i) => (
                <li key={i}><span>{item}</span></li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </main>
  );
};

export default Services;
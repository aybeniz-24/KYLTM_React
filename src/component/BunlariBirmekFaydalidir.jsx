import React from 'react';

const BunlariBirmekFaydalidir = () => {
  const documents = [
    { title: "Azərbaycan Respublikasının Torpaq Məcəlləsi" },
    { title: "“Dövlət torpaq kadastrı, torpaqların monitorinqi və yerquruluşu haqqında” Azərbaycan Respublikası Qanunu" },
    { title: "“Ərazi quruluşu və inzibati ərazi bölgüsü haqqında” Azərbaycan Respublikasının Qanunu" },
    { title: "Geodeziya və kartoqrafiya haqqında Azərbaycan Respublikasının Qanunu" },
    { title: "Torpaq islahatı haqqında Azərbaycan Respublikasının Qanunu" },
    { title: "Azərbaycan Respublikası Nazirlər Kabinetinin 1999-cu il 7 iyun tarixli 94 nömrəli qərarı ilə təsdiq edilmiş “Torpaqların texniki uçotunun aparılması qaydaları”" },
    { title: "Azərbaycan Respublikası Nazirlər Kabinetinin 2000-ci il 15 mart tarixli, 42 nömrəli qərarı ilə təsdiq edilmiş “Örüş, otlaq və biçənək sahələrinin istifadəyə və icarəyə verilməsi, habelə istifadə edilməsi” Qaydaları" },
    { title: "Azərbaycan Respublikasının 15 mart 2002-ci il tarixli 274-IIQ nömrəli Qanunu ilə təsdiq edilmiş “Bələdiyyə torpaqlarının ayrılmasına dair sənədlərin hazırlanması və razılaşdırılması qaydaları haqqında Əsasnamə”" },
    { title: "Azərbaycan Respublikası Prezidentinin 2010-cu il 10 fevral tarixli 218 nömrəli fərmanı ilə təsdiq edilmiş “Azərbaycan Respublikasının ərazi vahidlərinin, inzibati ərazi dairələrinin və sahə inzibati ərazi dairələrinin xəritəsinin hazırlanması Qaydası”" },
    { title: "“Torpaqların dövlət ehtiyacları üçün alınması haqqında” 20 aprel 2010-cu il tarixli 987-IIIQ nömrəli Azərbaycan Respublikasının Qanunu" }
  ];


   return (
    <main className="bl-container">
      <p className="title">Bunları bilmək faydalıdır</p>

     <div className="bl-tabs">
    <button className="bl-tab-btn legal">
        Hüquqi sənədlər
    </button>
    <button className="bl-tab-btn others">
        Digər sənədlər
    </button>
</div>

      <ul className="bl-doc-list">
        {documents.map((doc, index) => (
          <li key={index} className="bl-doc-item">
            <a href="#" className="bl-doc-link">
              <span>{doc.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
};


export default BunlariBirmekFaydalidir;
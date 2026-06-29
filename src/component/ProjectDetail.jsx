import React from 'react';
import { useParams, Link } from 'react-router-dom';
import img3 from '../assets/LayihələrImg3.jpg';
import img4 from '../assets/LayihələrImg4.jpg';
import img5 from '../assets/LayihələrImg5.jpg';
import img6 from '../assets/LayihələrImg2.png';

const projectsData = [
  { id: 1, title: "Naxçıvan MR ərazisində AzPOS şəbəkəsinin yaradılması", img: img6, desc: "Ətraflı təsvir 1..." },
  { id: 2, title: "AzPOS xidmətlərinin elektronlaşdırılması", img: img3, desc: "Ətraflı təsvir 2..." },
  { id: 3, title: "ÜRİS-in müasir standartlar əsasında yeni texnologiyaların tətbiqi...", img: img4, desc: "Ətraflı təsvir 3..." },
];

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projectsData.find(p => p.id === parseInt(id));

  if (!project) {
    return <div>Layihə tapılmadı</div>;
  }

  return (
    <main id="main" className="project-detail-page">
      <div className="detail-container">
        <div className="detail-gallery-side">
          <div className="main-display-box">
            <img src={project.img} alt={project.title} />
          </div>
        </div>
        <div className="detail-content-side">
          <h1 className="project-main-title">{project.title}</h1>
          <p className="project-sub-desc">{project.desc}</p>
        </div>
      </div>
      <div className="detail-container">
        <div className="back-btn-container">
          <Link to="/projects" className="back-to-projects-btn">
            <span className="btn-arrow">&larr;</span> Layihələrə geri dön
          </Link>
        </div>
      </div>
    </main>
  );
};

export default ProjectDetail;
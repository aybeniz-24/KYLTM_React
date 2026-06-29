import React from 'react';
import { Link } from 'react-router-dom';

import img3 from '../assets/LayihələrImg3.jpg';
import img4 from '../assets/LayihələrImg4.jpg';
import img5 from '../assets/LayihələrImg5.jpg';
import img6 from '../assets/LayihələrImg2.png';

const projectsData = [
  { id: 1, title: "Naxçıvan MR ərazisində AzPOS şəbəkəsinin yaradılması", img: img3, desc: "Ətraflı təsvir 1..." },
  { id: 2, title: "AzPOS xidmətlərinin elektronlaşdırılması", img: img4, desc: "Ətraflı təsvir 2..." },
  { id: 3, title: "ÜRİS-in müasir standartlar əsasında yeni texnologiyaların tətbiqi...", img: img5, desc: "Ətraflı təsvir 3..." },
];

const ProjectsList = () => {
  return (
    <main id="main" className="projects-page">
      <div className="projects-container">
        <p className="titleText">Layihələr</p>
        <div className="projects-grid">
          {projectsData.map(proj => (
            <Link to={`/project/${proj.id}`} key={proj.id} className="project-item">
              <img src={proj.img} alt={proj.title} />
              <div className="project-text-overlay">
                <p>{proj.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
};

export default ProjectsList;
import React from 'react';

const ContactInfo = () => {
  return (
    <main className="contact-main">
      <p className="title">Əlaqə məlumatları</p>

      <div className="container">
        <div className="info-grid">
          <div className="info-block">
            <h3>Telefon:</h3>
            <p>
              (+994 12) 497-69-02<br />
              (+994 12) 497-69-01<br />
              (+994 12) 533-19-58<br />
              (+994 12) 433-18-17
            </p>
          </div>

          <div className="info-block">
            <h3>Ünvan:</h3>
            <p>Azərbaycan, Bakı şəhəri, Heydər Əliyev Prospekti 103B</p>
          </div>

          <div className="info-block">
            <h3>Faks:</h3>
            <p>(+994 12) 533-19-58</p>
          </div>

          <div className="info-block">
            <h3>E-poçt:</h3>
            <p>kadastrxidmeti@emdk.gov.az</p>
          </div>
        </div>
      </div>

      <div className="map-container">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3038.334464197368!2d49.8916323!3d40.4014168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307d40a02fbf81%3A0xa2a1cb133d6b0d9c!2sHeyd%C9%99r%20%C9%99liyev%20Pr.%20103B%2C%20Bak%C4%B1!5e0!3m2!1saz!2saz!4v1700000000000!5m2!1saz!2saz"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Location Map"
        ></iframe>
      </div>
    </main>
  );
};

export default ContactInfo;
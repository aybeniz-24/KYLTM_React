import { Routes, Route } from "react-router-dom";

import Header from "./component/Header";
import Footer from "./component/Footer";
import Home from "./component/Home";
import TeskilatHaqqinda from "./component/TeskilatHaqqinda";
import DaxiliNavbar from "./component/DaxiliNavbar";
import Struktur from "./component/Sturuktur";
import BunlariBirmekFaydalidir from "./component/BunlariBirmekFaydalidir";
import Faq from "./component/Faq";
import ContactInfo from "./component/ContactInfo";
import News from "./component/News";
import Elanlar from "./component/Elanlar";
import PhotoGallery from "./component/PhotoGallery";
import VideoGallery from "./component/VideoGallery";
import Services from "./component/Services";
import ProjectsList from "./component/ProjectsList";
import ProjectDetail from "./component/ProjectDetail";

function App() {
  return (
    <Routes>

      <Route
        path="/"
        element={
          <>
            <Header />
            <Home />
            <Footer />
          </>
        }
      />

      <Route
        path="/teskilat-haqqinda"
        element={
          <>
            <DaxiliNavbar />
            <TeskilatHaqqinda />
            <Footer />
          </>
        }
      />

      <Route
        path="/sturuktur"
        element={
          <>
            <DaxiliNavbar />
            <Struktur />
            <Footer />
          </>
        }
      />

      <Route
        path="/bunlari-bilmek-faydalidir"
        element={
          <>
            <DaxiliNavbar />
            <BunlariBirmekFaydalidir />
            <Footer />
          </>
        }
      />


      <Route
        path="/Tez-tez-verilən-suallar"
        element={
          <>
            <DaxiliNavbar />
            <Faq />
            <Footer />
          </>
        }
      />

      <Route
        path="/elaqə-məlumatları"
        element={
          <>
            <DaxiliNavbar />
            <ContactInfo />
            <Footer />
          </>
        }
      />



      <Route
        path="/xeberler"
        element={
          <>
            <DaxiliNavbar />
            <News />
            <Footer />
          </>
        }
      />

      <Route
        path="/elanlar"
        element={
          <>
            <DaxiliNavbar />
            <Elanlar />
            <Footer />
          </>
        }
      />


      <Route
        path="/foto-qalereya"
        element={
          <>
            <DaxiliNavbar />
            <PhotoGallery />
            <Footer />
          </>
        }
      />


      <Route
        path="/video-qalereya"
        element={
          <>
            <DaxiliNavbar />
            <VideoGallery />
            <Footer />
          </>
        }
      />

      <Route
        path="/Services"
        element={
          <>
            <DaxiliNavbar />
            <Services />
            <Footer />
          </>
        }
      />



      <Route
        path="/Services"
        element={
          <>
            <DaxiliNavbar />
            <Services />
            <Footer />
          </>
        }
      />



      <Route path="/projects" element={<><DaxiliNavbar />
      <ProjectsList />
      <Footer /></>} />

      <Route path="/project/:id" element={<><DaxiliNavbar />
      
       <ProjectDetail />
      <Footer /></>} />

    </Routes>
  );
}

export default App;
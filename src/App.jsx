import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import TypeBeatsPage from "./pages/TypeBeatsPage";
import TypeBeatPage from "./pages/TypeBeatPage";
import SuccessPage from "./pages/SuccessPage";
import AboutPage from "./pages/AboutPage";
import { FitnessPage, JournalPage, MusicPage } from "./pages/SimplePages";
import "./styles.css";

function loadSoundCloudApi() {
  if (window.SC || document.querySelector("script[data-sc-api]")) return;
  const script = document.createElement("script");
  script.src = "https://w.soundcloud.com/player/api.js";
  script.async = true;
  script.dataset.scApi = "true";
  document.body.appendChild(script);
}

export default function App() {
  useEffect(() => {
    loadSoundCloudApi();
  }, []);

  return (
    <BrowserRouter>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/type-beats" element={<TypeBeatsPage />} />
          <Route path="/type-beats/:slug" element={<TypeBeatPage />} />
          <Route path="/success" element={<SuccessPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/music" element={<MusicPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/fitness" element={<FitnessPage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import TopBanner from "./components/TopBanner";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import TrainingsSection from "./components/TrainingsSection";
import StartSection from "./components/StartSection";
import StorySection from "./components/StorySection";
import HelpSection from "./components/HelpSection";
import FreeTrainingSection from "./components/FreeTrainingSection";
import AboutSection from "./components/AboutSection";
import BlogSection from "./components/BlogSection";
import BrandsSection from "./components/BrandsSection";
import MasterclassSection from "./components/MasterclassSection";
import SkillsTabSection from "./components/SkillsTabSection";
import Footer from "./components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen">
      <TopBanner />
      <Header />
      <HeroSection />
      <TrainingsSection />
      <StartSection />
      <StorySection />
      <HelpSection />
      <FreeTrainingSection />
      <AboutSection />
      <BlogSection />
      <BrandsSection />
      <MasterclassSection />
      <SkillsTabSection />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

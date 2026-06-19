import React from 'react'
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Analytics } from '@vercel/analytics/react';
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Projects from './pages/Projects'
import ProjectDetails from './pages/ProjectDetails'
import ContactForm from './pages/ContactForm'
import Contact from './pages/Contact'
import About from './pages/About'
import ScrollToTop from './components/ScrollToTop'

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Projects" element={<Projects />} />
          <Route path="/Projects/:title" element={<ProjectDetails />} />
          <Route path="/ContactForm" element={<ContactForm />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/About" element={<About />} />
        </Routes>
        <Analytics />
      </div>
    </Router>
  );
}

export default App;

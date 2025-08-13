import React, { useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './sections/Home';
import About from './sections/About';
import Work from './sections/Work';
import Skills from './sections/Skills';
import Resume from './sections/Resume';
import { ActiveSectionProvider } from './contexts/ActiveSectionContext';

const pathToIdMap: Record<string, string> = {
  '/': 'home',
  '/about': 'about',
  '/work': 'work',
  '/skills': 'skills',
  '/resume': 'resume'
};

const App: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // When route changes, scroll to section with corresponding id
  useEffect(() => {
    const id = pathToIdMap[location.pathname] || 'home';
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      // If the element does not exist yet (first load), navigate home after a tick
      setTimeout(() => {
        const el2 = document.getElementById(id);
        if (el2) el2.scrollIntoView({ behavior: 'smooth' });
      }, 200);
    }
  }, [location.pathname]);

  return (
    <ActiveSectionProvider>
      <div className="min-h-screen bg-gray-900 text-white flex">
        <Sidebar />
        <div className="ml-96 flex-1 bg-gray-900">
          <Navbar/>
          <Routes>
            {/* We'll use each route to render full page — each section includes id so IntersectionObserver works */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/work" element={<Work />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/resume" element={<Resume />} />
            {/* fallback */}
            <Route path="*" element={<Home />} />
          </Routes>
          <Footer />
        </div>
      </div>
    </ActiveSectionProvider>
  );
};

export default App;

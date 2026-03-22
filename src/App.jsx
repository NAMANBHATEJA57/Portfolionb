import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Work from './pages/Work';
import IdentityCaseStudy from './pages/IdentityCaseStudy';
import SidebarNav from './components/SidebarNav';

function AppContent() {
  const location = useLocation();
  const isCaseStudy = location.pathname.startsWith('/work/');

  return (
    <div className="bg-[#FAF9F6] flex flex-col items-center justify-start relative w-full font-inter min-h-screen">
      <div className="flex justify-center relative shrink-0 w-full z-10 px-[20px] lg:px-[40px]">
        {/* Only show SidebarNav if not on a case study page */}
        {!isCaseStudy && <SidebarNav />}
        
        {/* Page Content Container expands for case studies */}
        <div className={`flex relative w-full ${isCaseStudy ? 'max-w-[1200px]' : 'max-w-[800px]'} shrink-0 justify-center`}>
          <main className="w-full flex justify-center">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/work" element={<Work />} />
              <Route path="/work/identity" element={<IdentityCaseStudy />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </main>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;

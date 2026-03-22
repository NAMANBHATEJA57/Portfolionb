import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Work from './pages/Work';
import SidebarNav from './components/SidebarNav';

function App() {
  return (
    <BrowserRouter>
      <div className="bg-background-primary flex flex-col items-center justify-start relative w-full font-inter min-h-screen">
        <div className="flex justify-center relative shrink-0 w-full z-10 px-[20px] lg:px-[40px]">
          <SidebarNav />
          {/* Page Content Container exactly centered */}
          <div className="flex relative w-full max-w-[800px] shrink-0">
            <main className="w-full">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/work" element={<Work />} />
                <Route path="/about" element={<About />} />
              </Routes>
            </main>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';

// ✅ Lazy imports for all your pages
const Home = lazy(() => import('./Home'));
const About = lazy(() => import('./components/sections/founder-hero'));
const Projects = lazy(() => import('./components/ui/sticky-scroll'));
const Services = lazy(() => import('./components/sections/glowing-cards'));
const Contact = lazy(() => import('./components/ui/contact-form'));

// ✅ Main App Component
function App() {
  return (
    <Router>
      {/* Suspense is used to show a fallback while the page is loading */}
      <Suspense
        fallback={
          <div className="flex justify-center items-center h-screen text-gray-400 text-xl">
            Loading...
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;

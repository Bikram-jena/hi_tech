import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import Admissions from './pages/Admissions';
import Faculty from './pages/Faculty';
import Facilities from './pages/Facilities';
import StudentLife from './pages/StudentLife';
import Results from './pages/Results';
import HallOfFame from './pages/HallOfFame';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Calendar from './pages/Calendar';
import ResultSystem from './pages/ResultSystem';
import './styles/global.css';
import './pages/Home.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Layout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/student-life" element={<StudentLife />} />
          <Route path="/results" element={<Results />} />
          <Route path="/hall-of-fame" element={<HallOfFame />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/result-portal" element={<ResultSystem />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

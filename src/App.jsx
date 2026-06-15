import './App.css';
import Navbar from './components/navbar/navbar';
import Home from './components/home/home';
import About from './components/aboutUs/about';
import Blogs from './components/blogs/blogs';
import Services from './components/services/services';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/services" element={<Services />} />
      </Routes>
    </>
  );
}

export default App;
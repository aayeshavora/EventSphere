
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './views/components/Navbar';
import Footer from './views/components/Footer';

import Home from './views/pages/Home';
import About from './views/pages/About';
import Services from './views/pages/Services';
import Events from './views/pages/Events';
import Contact from './views/pages/Contact';
import Gallery from './views/pages/Gallery';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/events" element={<Events />} />
        <Route path="/contact" element={<Contact />} />
      <Route path="/gallery" element={<Gallery />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;

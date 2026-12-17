import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Footer from './components/Footer';
import MatrixBackground from './components/MatrixBackground';
import ChristmasEffects from './components/ChristmasEffects';
import ScrollEffects from './components/ScrollEffects';

export default function App() {
  return <div className="app-container christmas-theme">
    <ScrollEffects />
    <MatrixBackground />
    <ChristmasEffects />
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar />
    <main id="main"><Hero /><About /><Skills /><Projects /></main>
    <Footer />
  </div>;
}

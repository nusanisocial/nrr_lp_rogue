import Header from './components/Header';
import Hero from './components/Hero';
import ModelLineup from './components/ModelLineup';
import Features from './components/Features';
import Gallery from './components/Gallery';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-black min-h-screen">
      <Header />
      <Hero />
      <ModelLineup />
      <Features />
      <Gallery />
      <CTABanner />
      <Footer />
    </div>
  );
}

export default App;

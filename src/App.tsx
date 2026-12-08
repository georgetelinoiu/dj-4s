import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Equipment from './components/Equipment';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import VideoPortfolio from './components/VideoPortfolio';

function App({ pathname = '/' }: { pathname?: string }) {
  if (pathname === '/portofoliu-video' || pathname === '/portofoliu-video/') {
    return <VideoPortfolio />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Equipment />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/services";
import HowItWorks from "./components/HowItWorks";
import WhyChooseMe from "./components/WhyChooseMe";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import MobileContactBar from "./components/MobileContactBar";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <About />

        <Services />

        <HowItWorks />

        <WhyChooseMe />

        <Contact />
      </main>

      <Footer />

      <MobileContactBar />
    </>
  );
}

export default App;
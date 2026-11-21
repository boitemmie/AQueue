import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks"
import Features from "./components/Features";
import CTA from "./components/Cta";
import Footer from "./components/Footer";

function App() {
  return (
    <>
    <Navbar />

    <main id="main-content" tabIndex={-1}>
        <Hero />
        <HowItWorks />
        <Features />
        <CTA />
        <Footer />
    </main>
    </>
  );
}

export default App;

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks"
import Features from "./components/Features";

function App() {
  return (
    <>
    <Navbar />

    <main id="main-content" tabIndex={-1}>
        <Hero />
        <HowItWorks />
        <Features />
    </main>
    </>
  );
}

export default App;

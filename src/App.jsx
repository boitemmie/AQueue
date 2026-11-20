import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks"

function App() {
  return (
    <>
    <Navbar />

    <main id="main-content" tabIndex={-1}>
        <Hero />
        <HowItWorks />
    </main>
    </>
  );
}

export default App;

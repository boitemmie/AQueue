import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App() {
  return (
    <>
    <Navbar />

    <main id="main-content" tabIndex={-1}>
        <Hero />
    </main>
    </>
  );
}

export default App;

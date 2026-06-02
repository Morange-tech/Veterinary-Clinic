import Navbar from "../components/Layout/Navbar";
import Hero from "../components/Layout/Hero";
import Features from "../components/Layout/Features";
import About from "../components/Layout/About";
import Contact from "../components/Layout/Contact";
import Footer from "../components/Layout/Footer";

const Home = () => {
  return (
    <main className="bg-emerald-50 min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Contact />
      <Footer />
    </main>
  );
};

export default Home;
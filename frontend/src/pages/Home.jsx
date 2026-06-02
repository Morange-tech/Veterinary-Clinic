import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import About from "../components/home/About";
import Contact from "../components/home/Contact";
import Footer from "../components/layout/Footer";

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
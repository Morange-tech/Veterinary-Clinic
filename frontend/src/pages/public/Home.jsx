import Hero from "../../components/home/Hero";
import Features from "../../components/home/Features";
import About from "../../components/home/About";
import TalkToVetSection from "../../components/home/TalkToVetSection";
import PageMeta from "../../components/seo/PageMeta";

const Home = () => {
  return (
    <main className="bg-emerald-50 min-h-screen">
      <PageMeta />
      <Hero />
      <Features />
      <About />
      <TalkToVetSection />
    </main>
  );
};

export default Home;
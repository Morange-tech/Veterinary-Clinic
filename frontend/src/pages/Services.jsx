import Navbar from "../components/Layout/Navbar";
import QuickServices from "../components/services/QuickServices";
import CategoryFilter from "../components/services/CategoryFilter";
import ServiceList from "../components/services/ServiceList";
import EmergencyModal from "../components/services/EmergencyModal"
import Footer from "../components/Layout/Footer";

const Services = () => {
  return (
    <>
      <Navbar />

      <main className="bg-emerald-50 min-h-screen pt-24">
        <QuickServices />

        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <CategoryFilter />
            <ServiceList />
          </div>
        </div>
      </main>

      <EmergencyModal />
      <Footer />
    </>
  );
};

export default Services;
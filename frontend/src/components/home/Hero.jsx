import { Link } from 'react-router-dom';
import image1 from '../../assets/imag1.jpg'
const Hero = () => {
  return (
    <section
      className="h-screen flex items-center justify-center text-center bg-cover bg-center relative"
      style={{
        backgroundImage:
          `url(${image1})`,
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 px-4">
        <h1 className="text-5xl md:text-7xl font-bold text-white">
          Caring for Your Pets Made Easy
        </h1>

        <p className="text-white mt-6 max-w-2xl mx-auto text-lg">
          Book veterinary appointments online, explore our
          professional services, and give your pets the care
          they deserve.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <Link to="/appointments/book"><button className="bg-emerald-400 hover:bg-emerald-500 text-white px-8 py-3 rounded-full font-semibold transition">
            Book Appointment
          </button></Link>

          <Link to='/services'><button className="border border-white text-white hover:bg-white hover:text-emerald-500 px-8 py-3 rounded-full font-semibold transition">
            View Services
          </button> </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
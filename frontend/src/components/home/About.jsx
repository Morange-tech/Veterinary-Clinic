const About = () => {
  return (
    <section
      id="about"
      className="max-w-6xl mx-auto px-6 py-24"
    >
      <div className="bg-gradient-to-br from-white to-emerald-50 rounded-3xl shadow-lg p-12 border-l-8 border-emerald-400 hover:-translate-y-2 transition">
        <h2 className="text-4xl font-bold text-emerald-700 mb-6">
          About VetCare
        </h2>

        <p className="text-gray-600 leading-8 mb-4">
          At{" "}
          <span className="font-semibold text-emerald-500">
            VetCare
          </span>
          , we believe pets are family.
        </p>

        <p className="text-gray-600 leading-8 mb-4">
          Our mission is to deliver compassionate,
          reliable, and modern veterinary care that keeps
          your companions healthy and happy.
        </p>

        <p className="text-gray-600 leading-8">
          VetCare combines technology, professional
          expertise, and genuine care to give your pets the
          attention they deserve.
        </p>
      </div>
    </section>
  );
};

export default About;
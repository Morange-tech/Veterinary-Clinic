import proCare from '../../assets/pro care.jfif'
import easyBook from '../../assets/easyBook.jpg'
import Friendly from '../../assets/pet friendly.jfif'
const Features = () => {
  const features = [
    {
      icon: proCare,
      title: "Professional Care",
      description:
        "Experienced veterinarians ensuring quality treatment.",
    },
    {
      icon: easyBook,
      title: "Easy Booking",
      description:
        "Schedule appointments anytime, anywhere.",
    },
    {
      icon: Friendly,
      title: "Pet Friendly",
      description:
        "We treat your pets with love and compassion.",
    },
  ];

  return (
    <section className="-mt-24 relative z-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-white rounded-3xl shadow-xl p-10">
          <h2 className="text-center text-4xl font-bold text-emerald-500">
            Why Choose VetCare?
          </h2>

          <p className="text-center text-gray-600 mt-4 mb-12">
            Trusted veterinary services with modern technology.
          </p>

          <div className="grid md:grid-cols-3 gap-10">
            {features.map((item) => (
              <div
                key={item.title}
                className="text-center p-6 hover:-translate-y-2 transition"
              >
                <div className="text-emerald-500 flex justify-center mb-4">
                  <img src={item.icon} className='rounded-lg' alt='pet image'/>
                </div>

                <h3 className="font-bold text-xl mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
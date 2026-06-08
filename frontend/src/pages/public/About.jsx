import {
  PawPrint,
  CalendarDays,
  Bell,
  ShoppingBag,
  ShieldCheck,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

export default function About() {
  const features = [
    {
      icon: PawPrint,
      title: "Pet Management",
      description:
        "Keep all your pet information, medical notes and records in one secure place.",
    },
    {
      icon: CalendarDays,
      title: "Appointment Booking",
      description:
        "Book veterinary appointments quickly and manage your schedule with ease.",
    },
    {
      icon: Bell,
      title: "Smart Notifications",
      description:
        "Receive reminders, appointment updates and important veterinary alerts.",
    },
    {
      icon: ShoppingBag,
      title: "Pet Shop",
      description:
        "Access trusted pet products, accessories and healthcare essentials.",
    },
  ];

  const values = [
    {
      icon: ShieldCheck,
      title: "Reliable",
      description:
        "Built to provide dependable veterinary services and pet care management.",
    },
    {
      icon: HeartHandshake,
      title: "Pet First",
      description:
        "Every feature is designed around improving the well-being of pets.",
    },
    {
      icon: PawPrint,
      title: "Accessible",
      description:
        "Easy access to veterinary care from anywhere at any time.",
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">

      {/* HERO */}
      <section className="bg-linear-to-r from-emerald-600 to-emerald-500 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-bold">
            About VetCare
          </h1>

          <p className="max-w-3xl mx-auto mt-6 text-lg md:text-xl text-emerald-50">
            VetCare helps pet owners connect with veterinary services,
            manage pet records, schedule appointments and access
            essential pet products through one modern platform.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-300/60 p-10 md:p-14">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">
            Our Mission
          </h2>

          <p className="text-slate-600 leading-relaxed text-lg">
            Our mission is to simplify veterinary care by bringing pet
            management, appointment scheduling, communication and
            healthcare services into a single digital experience.
            We believe every pet deserves timely access to quality care,
            and every pet owner deserves tools that make managing that
            care effortless.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            What We Offer
          </h2>

          <p className="text-slate-500 mt-4">
            Powerful tools designed for modern pet care.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-sm borde border-slate-300/60 hover:shadow-lg transition"
              >
                <div className="bg-emerald-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-5">
                  <Icon
                    className="text-emerald-600"
                    size={28}
                  />
                </div>

                <h3 className="font-bold text-xl mb-3">
                  {feature.title}
                </h3>

                <p className="text-slate-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">
              Why Choose VetCare
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <div
                  key={index}
                  className="text-center"
                >
                  <div className="bg-emerald-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5">
                    <Icon
                      size={30}
                      className="text-emerald-600"
                    />
                  </div>

                  <h3 className="font-bold text-xl mb-3">
                    {value.title}
                  </h3>

                  <p className="text-slate-600">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-emerald-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold">
            Ready to Care for Your Pets Better?
          </h2>

          <p className="mt-4 text-emerald-50">
            Join VetCare and simplify your veterinary experience today.
          </p>

          <Link
            to="/appointments/book"
            className="inline-flex items-center gap-2 bg-white text-emerald-600 font-semibold px-6 py-3 rounded-xl mt-8 hover:bg-slate-100 transition"
          >
            Book Appointment
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
}
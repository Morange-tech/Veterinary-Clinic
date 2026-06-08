import { Stethoscope, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function TalkToVetSection() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="
          relative
          overflow-hidden
          rounded-3xl
          bg-linear-to-r
          from-emerald-600
          to-emerald-500
          text-white
          p-10
          md:p-16
        ">

          {/* Decorative circles */}

          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-24 translate-x-24" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-20 -translate-x-20" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">

            <div>

              <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6">
                <Stethoscope size={18} />
                <span>Professional Veterinary Care</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Need Veterinary Advice?
              </h2>

              <p className="mt-6 text-lg text-emerald-50 max-w-xl">
                Find qualified veterinarians from trusted
                clinics and find a solution to your pet's health in just a few clicks.
              </p>

              <Link
                to="/find-vet"
                className="
                  inline-flex
                  items-center
                  gap-2
                  mt-8
                  bg-white
                  text-emerald-600
                  px-6
                  py-3
                  rounded-xl
                  font-semibold
                  hover:bg-slate-100
                  transition
                "
              >
                Talk To A Vet
                <ArrowRight size={18} />
              </Link>

            </div>

            <div className="hidden lg:flex justify-center">

              <div className="
                bg-white/15
                backdrop-blur-sm
                rounded-3xl
                p-8
                w-full
                max-w-md
              ">
                <div className="space-y-4">

                  <div className="bg-white rounded-2xl p-4 text-slate-800">
                     Vaccination Consultation
                  </div>

                  <div className="bg-white rounded-2xl p-4 text-slate-800">
                     General Health Checkup
                  </div>

                  <div className="bg-white rounded-2xl p-4 text-slate-800">
                     Nutrition & Diet Advice
                  </div>

                  <div className="bg-white rounded-2xl p-4 text-slate-800">
                     Emergency Guidance
                  </div>

                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
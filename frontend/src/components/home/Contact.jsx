import { Mail, Phone, MapPin, Clock } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="max-w-6xl mx-auto px-6 pb-24"
    >
      <div className="bg-white rounded-3xl shadow-lg p-10">
        <h2 className="text-center text-4xl font-bold text-emerald-500 mb-10">
          Contact Us
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="flex gap-4">
              <Mail className="text-emerald-500" />
              <p>info@vetclinic.com</p>
            </div>

            <div className="flex gap-4">
              <Phone className="text-emerald-500" />
              <p>09854698789</p>
            </div>

            <div className="flex gap-4">
              <MapPin className="text-emerald-500" />
              <p>XYZ Street, There City</p>
            </div>

            <div className="flex gap-4">
              <Clock className="text-emerald-500" />
              <p>9:00 AM - 5:00 PM</p>
            </div>
          </div>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border-b p-3 outline-none"
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full border-b p-3 outline-none"
            />

            <input
              type="text"
              placeholder="Contact Number"
              className="w-full border-b p-3 outline-none"
            />

            <textarea
              rows="4"
              placeholder="Message"
              className="w-full border-b p-3 outline-none"
            ></textarea>

            <button className="bg-emerald-400 hover:bg-emerald-500 text-white px-8 py-3 rounded-full font-semibold transition">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
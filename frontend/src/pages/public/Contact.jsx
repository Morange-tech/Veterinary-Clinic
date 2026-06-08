import {
  Phone,
  Mail,
  MapPin,
  Clock3,
  Send,
} from "lucide-react";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    alert("Message sent successfully.");
  };

  return (
    <div className="bg-slate-50 min-h-screen">

      {/* HERO */}
      <section className="bg-linear-to-r from-emerald-600 to-emerald-500 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl font-bold">
            Contact Us
          </h1>

          <p className="mt-5 text-lg text-emerald-50">
            We are here to help with your veterinary and pet care needs.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid lg:grid-cols-2 gap-10">

          {/* CONTACT INFO */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-300/60 p-8">

            <h2 className="text-3xl font-bold mb-8">
              Get In Touch
            </h2>

            <div className="space-y-6">

              <div className="flex gap-4">
                <Phone className="text-emerald-600" />
                <div>
                  <h3 className="font-semibold">
                    Phone
                  </h3>
                  <p className="text-slate-600">
                    +237 699 123 456
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail className="text-emerald-600" />
                <div>
                  <h3 className="font-semibold">
                    Email
                  </h3>
                  <p className="text-slate-600">
                    support@vetcare.cm
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <MapPin className="text-emerald-600" />
                <div>
                  <h3 className="font-semibold">
                    Address
                  </h3>
                  <p className="text-slate-600">
                    Douala, Cameroon
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock3 className="text-emerald-600" />
                <div>
                  <h3 className="font-semibold">
                    Working Hours
                  </h3>
                  <p className="text-slate-600">
                    Everyday
                  </p>
                  <p className="text-slate-600">
                    24 / 7
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* FORM */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-300/60 p-8">

            <h2 className="text-3xl font-bold mb-8">
              Send a Message
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              <input
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) =>
                  handleChange(
                    "name",
                    e.target.value
                  )
                }
                className="w-full border border-slate-300/60 rounded-xl px-4 py-3"
              />

              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) =>
                  handleChange(
                    "email",
                    e.target.value
                  )
                }
                className="w-full border border-slate-300/60 rounded-xl px-4 py-3"
              />

              <input
                type="text"
                placeholder="Subject"
                value={formData.subject}
                onChange={(e) =>
                  handleChange(
                    "subject",
                    e.target.value
                  )
                }
                className="w-full border border-slate-300/60 rounded-xl px-4 py-3"
              />

              <textarea
                rows="6"
                placeholder="Your message..."
                value={formData.message}
                onChange={(e) =>
                  handleChange(
                    "message",
                    e.target.value
                  )
                }
                className="w-full border border-slate-300/60 rounded-xl px-4 py-3"
              />

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl"
              >
                <Send size={18} />
                Send Message
              </button>

            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
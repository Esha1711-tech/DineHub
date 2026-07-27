import {
  MapPin,
  Mail,
  Phone,
} from "lucide-react";

function ContactPage() {
  return (
    <div className="bg-gray-50 min-h-screen">

      <section className="bg-primary text-white py-20">
        <div className="max-w-5xl mx-auto text-center">

          <h1 className="text-5xl font-bold">
            Contact Us
          </h1>

          <p className="mt-4 text-lg text-white/90">
            We'd love to hear from you.
          </p>

        </div>
      </section>

      <div className="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-12">

        {/* Contact Info */}

        <div>

          <h2 className="text-3xl font-bold text-primary mb-8">
            Get In Touch
          </h2>

          <div className="space-y-6">

            <div className="flex items-center gap-4">
              <MapPin className="text-primary" />
              <span>Lahore, Pakistan</span>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-primary" />
              <span>+92 300 1234567</span>
            </div>

            <div className="flex items-center gap-4">
              <Mail className="text-primary" />
              <span> dinehubofficial@gmail.com</span>
            </div>

          </div>

        </div>

        {/* Contact Form */}

        <form className="bg-white p-8 rounded-2xl shadow-lg space-y-5">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full border rounded-xl p-3"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full border rounded-xl p-3"
          />

          <input
            type="text"
            placeholder="Subject"
            className="w-full border rounded-xl p-3"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full border rounded-xl p-3"
          ></textarea>

          <button className="bg-primary text-white px-8 py-3 rounded-xl hover:opacity-90 transition">
            Send Message
          </button>

        </form>

      </div>

    </div>
  );
}

export default ContactPage;
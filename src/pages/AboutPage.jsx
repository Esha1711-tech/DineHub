function AboutPage() {
  return (
    <div className="bg-gray-50">

      {/* Hero Section */}
      <section className="bg-primary text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">
            About Dine Hub
          </h1>

          <p className="text-lg text-white/90 max-w-3xl mx-auto">
            Connecting food lovers with amazing restaurants through one smart,
            modern and user-friendly platform.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-primary mb-6">
            Our Story
          </h2>

          <p className="text-gray-600 leading-8">
            Dine Hub was developed to simplify the dining experience for
            customers and restaurant owners. Instead of using multiple apps for
            reservations, food ordering, and restaurant management, Dine Hub
            provides everything in one platform.
          </p>

        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">

          <div className="bg-white shadow-lg rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-primary mb-4">
              Our Mission
            </h3>

            <p className="text-gray-600">
              To make restaurant discovery, table reservation and food ordering
              easier, faster and smarter for everyone.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-primary mb-4">
              Our Vision
            </h3>

            <p className="text-gray-600">
              To become Pakistan's leading restaurant management and dining
              platform through innovation and technology.
            </p>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center mb-10 text-primary">
            Why Choose Dine Hub?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="font-bold text-xl mb-3">
                Easy Reservations
              </h3>
              <p className="text-gray-600">
                Book tables in just a few clicks.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="font-bold text-xl mb-3">
                Smart Restaurant Management
              </h3>
              <p className="text-gray-600">
                Restaurant owners can manage menus, orders and analytics easily.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h3 className="font-bold text-xl mb-3">
                Secure Platform
              </h3>
              <p className="text-gray-600">
                Reliable and user-friendly experience for everyone.
              </p>
            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default AboutPage;
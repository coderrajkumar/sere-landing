import React from "react";

export default function App() {
  return (
    <div className="font-sans bg-gray-100">

      {/* HERO */}
      <section className="bg-gradient-to-r from-green-800 to-green-500 text-white py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          {/* LEFT */}
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold">
              Sere Innovations
            </h1>

            <p className="mt-6 text-lg">
              Helping farmers hatch their own future with affordable smart incubators.
            </p>

            <button className="mt-8 bg-white text-green-700 px-8 py-3 rounded-full shadow-lg hover:scale-110 transition duration-300">
              Enquire Now
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div>
            <img
              src="/src/assets/hero.png"
              alt="Poultry Farming"
              className="rounded-xl shadow-xl w-full"
            />
          </div>

        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">The Problem</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              "Dependence on external hatcheries",
              "Increased cost for small farmers",
              "Loss of operational control",
              "Real difficulty at farm level",
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow hover:shadow-2xl hover:-translate-y-2 transition duration-300 text-center">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="py-20 px-6 bg-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Our Solution</h2>

          <p className="text-gray-600">
            Sere Innovations provides a smart, affordable incubator that enables farmers
            to hatch eggs on their own, without technical complexity.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Features</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              "Easy to Use",
              "Temperature Control",
              "Humidity Control",
              "Automatic Egg Turning",
              "Affordable (~₹10,000)",
              "Farmer-Friendly Design",
            ].map((f, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow hover:shadow-2xl hover:-translate-y-2 transition duration-300 text-center">
                {f}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-20 px-6 bg-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-10">Benefits</h2>

          <div className="space-y-4 text-lg">
            <p>✔ More control for farmers</p>
            <p>✔ Independence from hatcheries</p>
            <p>✔ Cost efficiency</p>
            <p>✔ Simpler operations</p>
            <p>✔ Increased income potential</p>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="py-20 px-6 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-12">Why Trust Us</h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <h3 className="font-semibold text-lg mb-2">Built for Farmers</h3>
            <p className="text-gray-600 text-sm">
              Designed based on real problems faced by small poultry farmers.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <h3 className="font-semibold text-lg mb-2">Simple to Use</h3>
            <p className="text-gray-600 text-sm">
              No technical knowledge required. Easy setup and operation.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <h3 className="font-semibold text-lg mb-2">Affordable Solution</h3>
            <p className="text-gray-600 text-sm">
              Designed to be cost-effective for rural and small-scale farmers.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-green-700 text-white text-center">
        <h2 className="text-4xl font-bold">Start Your Own Hatchery Today</h2>

        <button className="mt-8 bg-white text-green-700 px-10 py-4 rounded-full shadow-lg hover:scale-110 transition duration-300">
          Request Demo
        </button>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white text-center py-6">
        <p>Sere Innovations</p>
        <p>Email: contact@sereinnovations.com</p>
      </footer>

    </div>
  );
}
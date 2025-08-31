"use client";
import { useState } from "react";

export default function TripPlanner() {
  const [place, setPlace] = useState("");
  const [days, setDays] = useState("");
  const [tripPlan, setTripPlan] = useState(null);

  const generatePlan = () => {
    // For now dummy data, later connect to backend/AI API
    setTripPlan({
      destination: place,
      duration: days,
      itinerary: [
        { day: 1, plan: "Arrival + Local Darshan" },
        { day: 2, plan: "Visit major temples + Cultural activities" },
        { day: 3, plan: "Nearby sightseeing + Evening Aarti" },
      ],
      transport: {
        bus: "₹500",
        train: "₹1200",
        cab: "₹2000",
      },
      estimatedBudget: "₹5,000 - ₹7,000"
    });
  };

  return (
    <section className="max-w-4xl mx-auto px-6 py-16 text-center">
      <h1 className="text-5xl font-extrabold text-[#FF9933] mb-6">
        AI Trip Planner
      </h1>
      <p className="text-lg text-gray-700 mb-8">
        Enter your destination & number of days, and let our AI create the best trip 
        with budget, itinerary, and transport options.
      </p>

      {/* Input Form */}
      <div className="flex flex-col md:flex-row gap-4 justify-center mb-6">
        <input
          type="text"
          placeholder="Enter Destination"
          value={place}
          onChange={(e) => setPlace(e.target.value)}
          className="px-4 py-3 border rounded-xl shadow-md w-full md:w-1/2"
        />
        <input
          type="number"
          placeholder="Number of Days"
          value={days}
          onChange={(e) => setDays(e.target.value)}
          className="px-4 py-3 border rounded-xl shadow-md w-full md:w-1/4"
        />
        <button
          onClick={generatePlan}
          className="px-6 py-3 bg-[#FF9933] text-white font-semibold rounded-xl shadow-md hover:bg-[#cc7a29] transition"
        >
          Generate Trip
        </button>
      </div>

      {/* Trip Result */}
      {tripPlan && (
        <div className="bg-white shadow-lg rounded-2xl p-6 text-left">
          <h2 className="text-2xl font-bold text-[#FF9933] mb-4">
            Your Trip to {tripPlan.destination} ({tripPlan.duration} Days)
          </h2>
          <ul className="space-y-2 mb-4">
            {tripPlan.itinerary.map((item, idx) => (
              <li key={idx} className="text-gray-700">
                <b>Day {item.day}:</b> {item.plan}
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Transport Options:</h3>
          <ul className="text-gray-700 mb-4">
            <li>🚌 Bus: {tripPlan.transport.bus}</li>
            <li>🚆 Train: {tripPlan.transport.train}</li>
            <li>🚖 Cab: {tripPlan.transport.cab}</li>
          </ul>
          <p className="text-lg font-bold text-green-700">
            Estimated Budget: {tripPlan.estimatedBudget}
          </p>
        </div>
      )}
    </section>
  );
}

"use client";
import { useState } from "react";

export default function Join() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="max-w-2xl mx-auto px-6 py-16 text-center">
      <h2 className="text-4xl font-bold mb-6">Join Us</h2>
      {!submitted ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="flex flex-col space-y-4"
        >
          <input type="text" placeholder="Your Name" className="p-3 rounded text-black" required />
          <input type="email" placeholder="Your Email" className="p-3 rounded text-black" required />
          <select className="p-3 rounded text-black">
            <option>Role: Developer</option>
            <option>Role: Volunteer</option>
            <option>Role: Investor</option>
            <option>Role: Pilgrim</option>
          </select>
          <button type="submit" className="bg-white text-orange-700 py-3 rounded-lg font-bold hover:bg-yellow-100">
            Submit
          </button>
        </form>
      ) : (
        <p className="text-yellow-200 text-lg mt-4">🌸 Thank you for joining us!</p>
      )}
    </section>
  );
}

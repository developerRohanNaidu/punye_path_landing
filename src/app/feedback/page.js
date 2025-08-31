"use client";
import { useState } from "react";

export default function Feedback() {
  const [sent, setSent] = useState(false);

  return (
    <section className="max-w-2xl mx-auto px-6 py-16 text-center">
      <h2 className="text-4xl font-bold mb-6">We Value Your Feedback</h2>
      {!sent ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="flex flex-col space-y-4"
        >
          <input type="text" placeholder="Your Name" className="p-3 rounded text-black" />
          <input type="email" placeholder="Your Email" className="p-3 rounded text-black" />
          <textarea placeholder="Your Feedback" className="p-3 rounded text-black" rows="4"></textarea>
          <button type="submit" className="bg-white text-orange-700 py-3 rounded-lg font-bold hover:bg-yellow-100">
            Submit Feedback
          </button>
        </form>
      ) : (
        <p className="text-yellow-200 text-lg mt-4">🙏 Thank you for sharing your thoughts!</p>
      )}
    </section>
  );
}

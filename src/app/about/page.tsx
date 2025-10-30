"use client";

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-blue-600 mb-4">About EduSpark</h2>
      <p className="text-lg mb-6">
        EduSpark is an educational hub designed to inspire learning and growth.
        Our instructors are dedicated professionals who guide students to reach
        their full potential.
      </p>
      <img
        src="learn.jpg"
        alt="Instructor teaching"
        className="rounded-2xl shadow-md mx-auto max-w-lg"
      />
    </div>
  );
}

"use client";

export default function HomePage() {
  return (
    <div className="text-center">
      <h2 className="text-4xl font-bold text-blue-600 mb-4">Welcome to EduSpark</h2>
      <p className="text-lg mb-6">
        Empower your mind with knowledge and practical learning tips.
      </p>
      <img
        src="learning.jpg"
        alt="Students learning"
        className="rounded-2xl shadow-md mx-auto max-w-lg"
      />
    </div>
  );
}

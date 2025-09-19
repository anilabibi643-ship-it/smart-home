"use client";
import React from "react";

const Page: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white max-w-2xl w-full p-8 rounded-2xl shadow-md">
        {/* Page Heading */}
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          About Us
        </h1>

        {/* Image Section */}
        <div className="flex justify-center mb-6">
          <img
            src="/logo.png"
            alt="About Logo"
            className="w-32 h-32 rounded-full shadow-md"
          />
        </div>

        {/* About Text */}
        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          Welcome to <span className="font-semibold">AI Project Website</span>.
          This project is built with <span className="text-blue-600">Next.js
          15</span>, <span className="text-green-600">TypeScript</span>, and{" "}
          <span className="text-indigo-600">Tailwind CSS</span>. The purpose of
          this demo website is to showcase how simple and powerful modern web
          technologies are for building interactive applications.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed">
          Our mission is to create smart, AI-powered solutions that make life
          easier and more productive. Stay tuned for more exciting features in
          this project!
        </p>
      </div>
    </main>
  );
};

export default Page;

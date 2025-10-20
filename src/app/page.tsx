"use client";
import React from "react";
import Image from "next/image";

export default function DreamGalaxy() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-950 via-purple-900 to-black text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-5xl font-bold text-purple-400 mb-6 animate-pulse">
        ✨ Dream Galaxy ✨
      </h1>

      <nav className="flex space-x-8 text-lg mb-8">
        <a href="#home" className="hover:text-purple-300 transition">Home</a>
        <a href="#about" className="hover:text-purple-300 transition">About</a>
        <a href="#contact" className="hover:text-purple-300 transition">Contact</a>
      </nav>

      {/* Home */}
      <section id="home" className="text-center max-w-3xl mb-16">
        <h2 className="text-3xl font-semibold mb-4 text-purple-300">Explore Your Own Universe</h2>
        <p className="text-lg leading-relaxed">
          Every dream lives somewhere among the stars. Step into the Dream Galaxy,
          where imagination has no limits, and every star tells a story of hope and wonder.
        </p>
        <div className="mt-6">
          <Image
            src="/ga.jpg"
            alt="Beautiful galaxy"
            width={600}
            height={400}
            className="rounded-2xl shadow-lg hover:scale-105 transition"
          />
        </div>
      </section>

      {/* About */}
      <section id="about" className="text-center max-w-3xl mb-16">
        <h2 className="text-3xl font-semibold mb-4 text-purple-300">About Dream Galaxy</h2>
        <p className="text-lg leading-relaxed">
          Dream Galaxy is a space for dreamers and thinkers. It’s where creativity
          meets the cosmos, blending imagination and science into a universe of possibility.
        </p>
        <div className="mt-6">
          <Image
            src="/s.jpg"
            alt="Shining stars"
            width={600}
            height={400}
            className="rounded-2xl shadow-lg hover:scale-105 transition"
          />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="text-center max-w-3xl">
        <h2 className="text-3xl font-semibold mb-4 text-purple-300">Contact Us</h2>
        <p className="text-lg mb-4">Want to join our galaxy of creators? Send a message below!</p>
        <form className="space-y-4">
          <input type="text" placeholder="Your Name" className="w-full p-2 rounded-lg text-black" />
          <input type="email" placeholder="Your Email" className="w-full p-2 rounded-lg text-black" />
          <textarea placeholder="Your Message" className="w-full p-2 rounded-lg text-black"></textarea>
          <button type="submit" className="bg-purple-600 px-6 py-2 rounded-lg hover:bg-purple-700 transition">
            Send
          </button>
        </form>
      </section>

      <footer className="mt-16 text-sm text-gray-400">
        © 2025 Dream Galaxy | Created by Samra ✨
      </footer>
    </main>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { FC, useState, useEffect } from "react";
import Navbar from "./components/Navbar";

const images = [
  "/image/cbt-5.webp",
  "/image/cbt-2.png",
  "/image/cbt-3.jpg"
];

const Home: FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 7000); // Change image every 5 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen bg-white text-gray-800 dark:text-gray-100 transition-colors duration-300 flex flex-col">
      <Navbar />
      {/* Hero Section with Image Carousel */}
      <section className="relative flex flex-col items-center justify-center text-center py-24 px-6 min-h-[600px]">
        {/* Image Carousel */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          {images.map((image, index) => (
            <div
              key={image}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
                index === currentImageIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={image}
                alt={`Slide ${index + 1}`}
                fill
                className="object-cover"
                priority={index === 0}
              />
            </div>
          ))}
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        {/* Hero Content */}
        <div className="relative z-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 tracking-tight text-white">
            SmartSchool Manager
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 max-w-2xl">
            Simplify school operations — manage, track, and schedule everything in one place.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {[
          {
            title: "Easy Management",
            desc: "Handle students, teachers, and classes effortlessly with a unified dashboard.",
          },
          {
            title: "Track Progress",
            desc: "Monitor academic performance and attendance in real-time.",
          },
          {
            title: "Smart Scheduling",
            desc: "Plan lessons, exams, and meetings intelligently with calendar integration.",
          },
        ].map((feature, i) => (
          <div
            key={i}
            className="bg-gray-50 dark:bg-gray-900 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
          </div>
        ))}
      </section>

      {/* Portals Section */}
      <section className="py-16 px-6 bg-gray-100 dark:bg-gray-900/60">
        <h2 className="text-2xl font-bold text-center mb-10">Access Portals</h2>
        <div className="max-w-4xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { emoji: "🧑‍💼", title: "Admin", href: "/auth" },
            { emoji: "👩‍🏫", title: "Teacher", href: "/auth" },
            { emoji: "🧑‍🎓", title: "Student", href: "/auth" },
          ].map((portal, i) => (
            <Link
              key={i}
              href={portal.href}
              className="flex flex-col items-center bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition duration-300"
            >
              <span className="text-4xl mb-3">{portal.emoji}</span>
              <h3 className="text-lg font-medium">{portal.title} Portal</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-8 text-center text-sm text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-800">
        <div className="flex justify-center space-x-6 mb-4">
          {[
            { label: "Home", href: "/" },
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
          ].map((link, i) => (
            <Link
              key={i}
              href={link.href}
              className="hover:text-gray-900 dark:hover:text-white transition"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <p>© {new Date().getFullYear()} SmartSchool Manager. All rights reserved.</p>
      </footer>
    </main>
  );
};

export default Home;

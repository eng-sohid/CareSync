"use client";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-teal-700 px-4 py-20 text-center text-white"
    >
      <h1 className="text-4xl font-bold md:text-5xl">
        Find the right specialist, book in minutes
      </h1>
      <p className="mt-3">Verified doctors, clear fees, online or in-person</p>
      <form action="/doctors" className="mx-auto mt-8 flex max-w-xl gap-2">
        <input
          name="search"
          placeholder="Specialty or city"
          className="min-w-0 flex-1 rounded-lg bg-white p-3 text-black"
        />
        <button className="rounded-lg bg-black px-6">Search</button>
      </form>
    </motion.section>
  );
}

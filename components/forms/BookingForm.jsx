"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { services } from "@/lib/data";

const initialState = {
  name: "",
  service: services[0]?.title ?? "",
  date: "",
  time: "",
};

export default function BookingForm() {
  const [form, setForm] = useState(initialState);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitted(true);
    setForm(initialState);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="pink-ring soft-shadow space-y-5 rounded-[1.85rem] bg-white/92 p-8 backdrop-blur-sm sm:p-10"
    >
      <div>
        <label
          htmlFor="name"
          className="mb-2 block text-sm font-semibold uppercase tracking-[0.12em] text-zinc-500"
        >
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter your full name"
          required
          className="w-full rounded-2xl border border-pink-100 bg-white/90 px-4 py-3 text-sm text-zinc-700 outline-none transition-all duration-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100/80"
        />
      </div>

      <div>
        <label
          htmlFor="service"
          className="mb-2 block text-sm font-semibold uppercase tracking-[0.12em] text-zinc-500"
        >
          Service
        </label>
        <select
          id="service"
          name="service"
          value={form.service}
          onChange={handleChange}
          required
          className="w-full rounded-2xl border border-pink-100 bg-white/90 px-4 py-3 text-sm text-zinc-700 outline-none transition-all duration-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100/80"
        >
          {services.map((service) => (
            <option key={service.title} value={service.title}>
              {service.title}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="date"
            className="mb-2 block text-sm font-semibold uppercase tracking-[0.12em] text-zinc-500"
          >
            Date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            required
            className="w-full rounded-2xl border border-pink-100 bg-white/90 px-4 py-3 text-sm text-zinc-700 outline-none transition-all duration-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100/80"
          />
        </div>
        <div>
          <label
            htmlFor="time"
            className="mb-2 block text-sm font-semibold uppercase tracking-[0.12em] text-zinc-500"
          >
            Time
          </label>
          <input
            id="time"
            name="time"
            type="time"
            value={form.time}
            onChange={handleChange}
            required
            className="w-full rounded-2xl border border-pink-100 bg-white/90 px-4 py-3 text-sm text-zinc-700 outline-none transition-all duration-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100/80"
          />
        </div>
      </div>

      <motion.button
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-200/70 transition-all duration-300 hover:-translate-y-0.5 hover:from-pink-600 hover:to-rose-500"
      >
        <i className="fa-solid fa-calendar-check mr-2 text-xs" aria-hidden="true" />
        Confirm Booking
      </motion.button>

      {isSubmitted ? (
        <p className="rounded-2xl bg-pink-50/90 px-4 py-3 text-sm text-pink-700">
          Your request has been received. Our team will contact you shortly.
        </p>
      ) : null}
    </form>
  );
}

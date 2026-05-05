"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const initialState = {
  name: "",
  email: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [sent, setSent] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
    setForm(initialState);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="pink-ring space-y-5 rounded-[1.85rem] bg-white/92 p-7 shadow-[0_16px_36px_rgba(178,102,146,0.15)] backdrop-blur-sm sm:p-9"
    >
      <div>
        <label
          htmlFor="contact-name"
          className="mb-2 block text-sm font-semibold uppercase tracking-[0.12em] text-zinc-500"
        >
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          placeholder="Your name"
          required
          className="w-full rounded-2xl border border-pink-100 bg-white/90 px-4 py-3 text-sm text-zinc-700 outline-none transition-all duration-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100/80"
        />
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="mb-2 block text-sm font-semibold uppercase tracking-[0.12em] text-zinc-500"
        >
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          required
          className="w-full rounded-2xl border border-pink-100 bg-white/90 px-4 py-3 text-sm text-zinc-700 outline-none transition-all duration-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100/80"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-2 block text-sm font-semibold uppercase tracking-[0.12em] text-zinc-500"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us how we can help."
          rows={5}
          required
          className="w-full rounded-2xl border border-pink-100 bg-white/90 px-4 py-3 text-sm text-zinc-700 outline-none transition-all duration-300 focus:border-pink-400 focus:ring-4 focus:ring-pink-100/80"
        />
      </div>

      <motion.button
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="rounded-full bg-gradient-to-r from-zinc-900 to-zinc-700 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:from-zinc-800 hover:to-zinc-600"
      >
        <i className="fa-solid fa-paper-plane mr-2 text-xs" aria-hidden="true" />
        Send Message
      </motion.button>

      {sent ? (
        <p className="rounded-2xl bg-pink-50/90 px-4 py-3 text-sm text-pink-700">
          Thanks for reaching out. We will respond soon.
        </p>
      ) : null}
    </form>
  );
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ServiceCard({ service }) {
  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ duration: 0.28 }}
      className="group overflow-hidden rounded-[1.65rem] border border-pink-100/80 bg-white/90 shadow-[0_14px_34px_rgba(178,102,146,0.14)] backdrop-blur-sm"
    >
      <div className="relative h-52 overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <span className="icon-pill absolute left-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-pink-600">
          <i className="fa-solid fa-spa text-sm" aria-hidden="true" />
        </span>
      </div>
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between">
          <h3 className="display-font text-[1.58rem] leading-tight text-zinc-900">{service.title}</h3>
          <span className="rounded-full bg-pink-50/90 px-3 py-1 text-xs font-semibold text-pink-700">
            {service.duration}
          </span>
        </div>
        <p className="text-sm leading-7 text-zinc-600">{service.description}</p>
        <div className="flex items-center justify-between">
          <p className="text-lg font-semibold text-pink-700">{service.price}</p>
          <i
            className="fa-solid fa-arrow-right text-sm text-pink-500 transition duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </div>
    </motion.article>
  );
}

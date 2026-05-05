"use client";

import { motion } from "framer-motion";

export default function AnimatedSection({
  className = "",
  delay = 0,
  children,
  ...props
}) {
  return (
    <motion.section
      {...props}
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.section>
  );
}

"use client";

import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import PageTransition from "@/components/layout/PageTransition";
import ScrollIndicator from "@/components/layout/ScrollIndicator";

export default function SiteShell({ children }) {
  return (
    <>
      <ScrollIndicator />
      <div className="relative flex min-h-screen flex-col">
        <Navbar />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </div>
    </>
  );
}

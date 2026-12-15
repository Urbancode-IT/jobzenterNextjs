"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";

const EnquiryFormModal = dynamic(() => import("./enquiryForm/EnquiryFormModal"), {
  ssr: false,
});

export default function HeroEnrollButton({ className = "hero-btn-dark" }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className={`btn ${className}`}
      >
        Enquire Now <ArrowRight aria-hidden="true" size={16} />
      </button>
      {isModalOpen && (
        <EnquiryFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
}

"use client";

import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { submitLeadToApi } from "@/lib/leads/submitLead";
import BiIcon from "@/components/common/BiIcon";
import "./StudyAbroadEnquiryModal.css";

const StudyAbroadEnquiryModal = ({
  isOpen,
  onClose,
  selectedCountry,
  interest = "",
}) => {
  const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
  const EMAILJS_AUTO_REPLY_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_AUTO_REPLY_TEMPLATE_ID;
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    country: "",
    educationLevel: "",
    email: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      // Only prefill country when it is a real destination — not a course label
      setFormData((prev) => ({
        ...prev,
        country: selectedCountry || "",
      }));
      setErrors({});
      setStatus({ type: "", message: "" });
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, selectedCountry]);

  const enquiryInterest = (interest || "").trim();
  const mailSubject = enquiryInterest
    ? `Study Abroad Enquiry — ${enquiryInterest}`
    : "Study Abroad Enquiry";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setStatus({ type: "", message: "" });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required.";
    if (!formData.phone.trim()) newErrors.phone = "Mobile number is required.";
    else if (formData.phone.replace(/\D/g, "").length < 10)
      newErrors.phone = "Enter a valid 10-digit number.";
    if (!formData.country) newErrors.country = "Please select a country.";
    if (!formData.educationLevel) newErrors.educationLevel = "Please select education level.";
    if (!formData.email.trim()) newErrors.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Invalid email format.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setStatus({
        type: "error",
        message:
          "Mail setup missing. Add NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY.",
      });
      return;
    }

    setLoading(true);
    setStatus({ type: "loading", message: "Sending your enquiry..." });

    const fullMessage = [
      "Study Abroad Enquiry",
      enquiryInterest
        ? `Enroll / Interest: ${enquiryInterest}`
        : null,
      enquiryInterest
        ? "Section: Master your English score for global admissions"
        : null,
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone}`,
      `Country: ${formData.country || "-"}`,
      `Education Level: ${formData.educationLevel || "-"}`,
    ]
      .filter(Boolean)
      .join("\n");

    const emailPayload = {
      first_name: formData.name,
      last_name: "",
      from_email: formData.email,
      phone: formData.phone,
      subject: mailSubject,
      message: fullMessage,
      source: enquiryInterest
        ? "EnglishTrainingEnroll"
        : "StudyAbroadEnquiry",
      interest: enquiryInterest || "-",
      country: formData.country || "-",
      education_level: formData.educationLevel || "-",
    };

    try {
      const leadResult = await submitLeadToApi(
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          course: enquiryInterest || formData.country || "Study Abroad Enquiry",
          message: fullMessage,
        },
        {
          sectionName: enquiryInterest ? "english-training" : "study-abroad-enquiry",
          formName: "study-abroad-enquiry",
          buttonName: "Submit Enquiry",
          leadSource: enquiryInterest ? "EnglishTrainingEnroll" : "StudyAbroadEnquiry",
        }
      );
      if (!leadResult.success) {
        console.error("Lead capture failed:", leadResult.error);
      }

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        emailPayload,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      if (EMAILJS_AUTO_REPLY_TEMPLATE_ID) {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_AUTO_REPLY_TEMPLATE_ID,
          {
            ...emailPayload,
            to_email: formData.email,
            to_name: formData.name,
          },
          { publicKey: EMAILJS_PUBLIC_KEY }
        );
      }
      setStatus({
        type: "success",
        message: "Enquiry submitted successfully! We'll contact you soon.",
      });
      setFormData({
        name: "",
        phone: "",
        country: "",
        educationLevel: "",
        email: "",
      });
      setTimeout(() => {
        setStatus({ type: "", message: "" });
        onClose();
      }, 1500);
    } catch {
      setStatus({
        type: "error",
        message: "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const countries = [
    "United States",
    "United Kingdom",
    "Canada",
    "Australia",
    "Germany",
    "Ireland",
    "New Zealand",
    "Singapore",
    "Russia",
    "Georgia",
    "Kazakhstan",
    "Uzbekistan",
    "Kyrgyzstan",
    "Philippines",
  ];

  const educationLevels = [
    "Undergraduate",
    "Postgraduate",
    "PhD",
    "Diploma",
  ];

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="study-abroad-enquiry-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="study-abroad-enquiry-modal"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="study-abroad-enquiry-close"
              onClick={onClose}
              aria-label="Close"
            >
              ×
            </button>

            <div className="study-abroad-enquiry-header">
              <h2 className="study-abroad-enquiry-title">Study Abroad Enquiry</h2>
              <p className="study-abroad-enquiry-subtitle">
                Take the first step towards your global education.
              </p>
              {enquiryInterest ? (
                <p className="study-abroad-enquiry-interest" role="status">
                  Enrolling for: <strong>{enquiryInterest}</strong>
                </p>
              ) : null}
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="study-abroad-enquiry-form">
              <div className="study-abroad-enquiry-field">
                <div className="study-abroad-enquiry-input-wrap">
                  <BiIcon name="person" className="study-abroad-enquiry-icon" aria-hidden />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className="study-abroad-enquiry-input"
                  />
                </div>
                {errors.name && (
                  <span className="study-abroad-enquiry-error">{errors.name}</span>
                )}
              </div>

              <div className="study-abroad-enquiry-field">
                <div className="study-abroad-enquiry-input-wrap">
                  <BiIcon name="telephone" className="study-abroad-enquiry-icon" aria-hidden />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Mobile Number"
                    className="study-abroad-enquiry-input"
                  />
                </div>
                {errors.phone && (
                  <span className="study-abroad-enquiry-error">{errors.phone}</span>
                )}
              </div>

              <div className="study-abroad-enquiry-field">
                <div className="study-abroad-enquiry-input-wrap">
                  <BiIcon name="globe" className="study-abroad-enquiry-icon" aria-hidden />
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="study-abroad-enquiry-input study-abroad-enquiry-select"
                  >
                    <option value="">Select Country</option>
                    {countries.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <BiIcon name="chevron-down" className="study-abroad-enquiry-chevron" aria-hidden />
                </div>
                {errors.country && (
                  <span className="study-abroad-enquiry-error">{errors.country}</span>
                )}
              </div>

              <div className="study-abroad-enquiry-field">
                <div className="study-abroad-enquiry-input-wrap">
                  <BiIcon name="mortarboard" className="study-abroad-enquiry-icon" aria-hidden />
                  <select
                    name="educationLevel"
                    value={formData.educationLevel}
                    onChange={handleChange}
                    className="study-abroad-enquiry-input study-abroad-enquiry-select"
                  >
                    <option value="">Education Level</option>
                    {educationLevels.map((l) => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                  <BiIcon name="chevron-down" className="study-abroad-enquiry-chevron" aria-hidden />
                </div>
                {errors.educationLevel && (
                  <span className="study-abroad-enquiry-error">{errors.educationLevel}</span>
                )}
              </div>

              <div className="study-abroad-enquiry-field">
                <div className="study-abroad-enquiry-input-wrap">
                  <BiIcon name="envelope" className="study-abroad-enquiry-icon" aria-hidden />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email ID"
                    className="study-abroad-enquiry-input"
                  />
                </div>
                {errors.email && (
                  <span className="study-abroad-enquiry-error">{errors.email}</span>
                )}
              </div>

              {status.message && (
                <div className={`study-abroad-enquiry-status study-abroad-enquiry-status-${status.type}`}>
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                className="study-abroad-enquiry-submit"
                disabled={loading}
              >
                {loading ? "Sending..." : "Submit Enquiry"}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default StudyAbroadEnquiryModal;
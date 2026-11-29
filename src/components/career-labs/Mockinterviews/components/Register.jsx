'use client';
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import BiIcon from "@/components/common/BiIcon";

import "./Register.css";
import { sendEmail } from '../../../../lib/emailjsClient';
import { submitLeadToApi } from '../../../../lib/leads/submitLead';

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    agree: false,
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [titleVisible, setTitleVisible] = useState(false);
  const titleRef = useRef(null);

  useEffect(() => {
    if (!titleRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTitleVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
    setError("");
    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, mobile, agree } = formData;

    if (!name || !email || !mobile) {
      setError("Please fill all fields before registering.");
      return;
    }
    if (!agree) {
      setError("Please agree to the Privacy Policy and Terms & Conditions.");
      return;
    }

    const templateParams = {
      name: formData.name || '',
      email: formData.email || '',
      phone: formData.mobile || '',
      course: '',
      pincode: '',
      message: '',
      mode: '',
      country: '',
      education: '',
      via: 'MockInterviewRegister',
    };

    (async () => {
      const leadResult = await submitLeadToApi(
        {
          name: templateParams.name,
          email: templateParams.email,
          phone: templateParams.phone,
          course: "Mock Interview",
          message: "Mock interview registration",
        },
        {
          sectionName: "mock-interview-register",
          formName: "mock-interview-register",
          buttonName: "Register",
          leadSource: "MockInterviewRegister",
        }
      );
      if (!leadResult.success) {
        console.error("Lead capture failed:", leadResult.error);
      }

      try {
        await sendEmail(templateParams);
        setSuccess("✅ Registration successful! Email sent to admin.");
        setError("");
        setFormData({ name: "", email: "", mobile: "", agree: false });
      } catch (err) {
        console.error("EmailJS Error:", err);
        setError("❌ Something went wrong while sending the email. Please try again.");
      }
    })();
  };

  return (
    <section id="mock-interview-register" className="register-section">
      <div className="register-container">
        <h2 ref={titleRef} className={`register-title ${titleVisible ? "title-sweep-benefits" : ""}`}>Register Using The Form</h2>
        <p className="subtext">
          It’s easy to register for the bootcamp — just fill out the form and click submit.
          You’ll be registered for one of the best Java bootcamps in the industry.
        </p>

        <div className="register-layout">
          {/* Info Cards */}
          <div className="info-card-wrapper">
            <div className="info-card">
              <BiIcon name="cloud-check-fill" className="icon" size={30} aria-hidden />
              <p className="info-text">Complete your registration details</p>
            </div>
            <div className="info-card">
              <BiIcon name="shield-check" className="icon" size={30} aria-hidden />
              <p className="info-text">It’s safe with us and will not be used for marketing.</p>
            </div>
            <div className="info-card">
              <BiIcon name="clock-history" className="icon" size={30} aria-hidden />
              <p className="info-text">You will receive a confirmation email in less than 24h.</p>
            </div>
          </div>

          {/* Form */}
          <form className="register-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Enter Name"
                value={formData.name}
                onChange={handleChange}
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
              />
              <input
                type="text"
                name="mobile"
                placeholder="Mobile No"
                value={formData.mobile}
                onChange={handleChange}
              />
            </div>

            <div className="checkbox-row">
              <input
                type="checkbox"
                id="agree"
                name="agree"
                checked={formData.agree}
                onChange={handleChange}
              />
              <label htmlFor="agree">
                I’ve read and agree to Jobzenter’s{" "}
                <Link href="/privacy-policy" className="link">Privacy Policy</Link> and{" "}
                <Link href="/terms-conditions" className="link">Terms & Conditions</Link>.
              </label>
            </div>

            {error && <p className="error-text">{error}</p>}
            {success && <p className="success-text">{success}</p>}

            <div className="button-container">
              <button type="submit" className="btn-outline-dark">
                Register
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Register;

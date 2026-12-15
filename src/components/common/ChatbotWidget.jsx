"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import BiIcon from "@/components/common/BiIcon";
import { trackLeadEvent } from "@/lib/leads/trackLeadEvent";
import "./Chatbot.css";

const Chatbot = dynamic(() => import("./Chatbot"), { ssr: false });
const EnquiryFormModal = dynamic(() => import("../enquiryForm/EnquiryFormModal"), {
  ssr: false,
});

const ChatbotWidget = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [portalReady, setPortalReady] = useState(false);

  const chatbotTriggerRef = useRef(null);
  const chatbotContainerRef = useRef(null);

  useEffect(() => {
    setPortalReady(true);
  }, []);

  const isClickInsideChatbot = (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return false;

    if (chatbotContainerRef.current?.contains(target)) return true;
    if (chatbotTriggerRef.current?.contains(target)) return true;

    const path = typeof event.composedPath === "function" ? event.composedPath() : [];
    return path.some(
      (node) =>
        node === chatbotContainerRef.current ||
        node === chatbotTriggerRef.current ||
        (node instanceof Element && node.closest?.("[data-chatbot-ui]"))
    );
  };

  useEffect(() => {
    const handleOutsidePointerDown = (event) => {
      if (!isChatOpen || isClickInsideChatbot(event)) return;
      setIsChatOpen(false);
    };

    document.addEventListener("pointerdown", handleOutsidePointerDown);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointerDown);
    };
  }, [isChatOpen]);

  return portalReady
    ? createPortal(
        <>
          {/* Quick contact icons (WhatsApp + Phone) */}
          <div className="quick-contact-float" aria-label="Quick contact">
            <a
              href="https://wa.me/919057770577"
              target="_blank"
              rel="noopener noreferrer"
              className="quick-contact-btn whatsapp"
              aria-label="Chat on WhatsApp"
              onClick={() =>
                trackLeadEvent("whatsapp_click", {
                  sectionName: "floating-quick-contact",
                  buttonName: "WhatsApp Float",
                  leadSource: "whatsapp",
                })
              }
            >
              <BiIcon name="whatsapp" />
            </a>
            <a
              href="tel:+919057770577"
              className="quick-contact-btn phone"
              aria-label="Call us"
              onClick={() =>
                trackLeadEvent("call_click", {
                  sectionName: "floating-quick-contact",
                  buttonName: "Call Float",
                  leadSource: "call",
                })
              }
            >
              <BiIcon name="telephone-fill" />
            </a>
          </div>

          {/* Chatbot Trigger + teaser (Urbancode-style bubble above icon) */}
          <div
            id="chatbot-trigger"
            ref={chatbotTriggerRef}
            className="chatbot-trigger"
            onClick={(e) => {
              e.stopPropagation();
              setIsChatOpen((prev) => !prev);
            }}
          >
            <div className="chatbot-offer-bubble" aria-live="polite">
              <span className="chatbot-offer-line1">How may I assist you today?</span>
              <button
                type="button"
                className="chatbot-offer-cta"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsDemoOpen(true);
                }}
              >
                Please ask here →
              </button>
            </div>
            <div className="chatbot-icon-stack">
              <div className="chatbot-icon">
                <Image
                  src="/bee.webp"
                  width={60}
                  height={60}
                  alt="Chat with us"
                  className="rounded-circle"
                />
              </div>
              <span className="chatbot-pulse" aria-hidden />
            </div>
          </div>

          {/* Chatbot Container */}
          <div
            id="chatbot-container"
            ref={chatbotContainerRef}
            data-chatbot-ui="container"
            className={`chatbot-container ${isChatOpen ? "active" : ""}`}
            onClick={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
          >
            <div
              className="chatbot-close"
              onClick={() => setIsChatOpen(false)}
              role="button"
              aria-label="Close chat"
              tabIndex={0}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18 6L6 18M6 6L18 18"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <Chatbot />
          </div>

          {isDemoOpen && (
            <EnquiryFormModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
          )}
        </>,
        document.body
      )
    : null;
};

export default ChatbotWidget;

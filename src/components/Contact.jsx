import React, { useEffect, useRef, useState } from "react";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "YOUR_WEB3FORMS_ACCESS_KEY";
const MAX_TEXTAREA_HEIGHT = 360;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const textareaRef = useRef(null);

  const adjustTextareaHeight = () => {
    const el = textareaRef.current;
    if (!el) return;

    if (!el.value) {
      el.style.height = "";
      el.style.overflowY = "hidden";
      return;
    }

    el.style.height = "auto";
    const borderOffset = el.offsetHeight - el.clientHeight;
    const nextHeight = el.scrollHeight + borderOffset;

    if (nextHeight > MAX_TEXTAREA_HEIGHT) {
      el.style.height = `${MAX_TEXTAREA_HEIGHT}px`;
      el.style.overflowY = "auto";
    } else {
      el.style.height = `${nextHeight}px`;
      el.style.overflowY = "hidden";
    }
  };

  useEffect(() => {
    window.addEventListener("resize", adjustTextareaHeight);
    return () => window.removeEventListener("resize", adjustTextareaHeight);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!ACCESS_KEY || ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
      setStatus({
        type: "error",
        message:
          "Web3Forms Access Key is not configured yet. Add VITE_WEB3FORMS_ACCESS_KEY in .env.local (or email directly below).",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    const formData = new FormData(form);
    const payload = {
      access_key: ACCESS_KEY,
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject") || "New Portfolio Message",
      message: formData.get("message"),
      from_name: "Santhiya K Portfolio",
      botcheck: formData.get("botcheck"),
    };

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({
          type: "success",
          message: "Message sent successfully! Thank you for reaching out.",
        });
        form.reset();
        adjustTextareaHeight();
      } else {
        setStatus({
          type: "error",
          message:
            data.message ||
            "Unable to send message right now. Please try again or email directly.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while sending. Please check your connection or email directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact section-card">
      <div className="section-header">
        <span className="section-eyebrow">Connect</span>
        <h2 className="section-title">Get In Touch</h2>
      </div>

      <div className="con-container">
        <form onSubmit={handleSubmit}>
          {/* Hidden spam-protection honeypot supported by Web3Forms */}
          <input
            type="checkbox"
            name="botcheck"
            className="honeypot-field"
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="split right">
            <input type="text" name="name" placeholder="Name*" required />
            <input type="email" name="email" placeholder="Email*" required />
          </div>
          <input type="text" name="subject" placeholder="Subject" />
          <textarea
            ref={textareaRef}
            name="message"
            placeholder="Message*"
            rows="5"
            onInput={adjustTextareaHeight}
            required
          />

          {status.message && (
            <div
              className={`form-status ${
                status.type === "success" ? "form-status-success" : "form-status-error"
              }`}
              role="status"
            >
              {status.message}
            </div>
          )}

          <button type="submit" className="btn" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>

        <div className="split left">
          <h4>Santhiya K</h4>
          <p className="contact-subtitle">
            Software Engineer • Open to impactful engineering roles and
            collaborations.
          </p>

          <div className="contact-meta">
            <div>
              <span className="contact-label">Location</span>
              <p>Karur, Tamil Nadu, India</p>
            </div>

            <div>
              <span className="contact-label">Phone</span>
              <a href="tel:+919363187749" className="contact-detail-link">
                +91 936-318-7749
              </a>
            </div>

            <div>
              <span className="contact-label">Email</span>
              <a
                href="mailto:santhiyakanniyappan2004@gmail.com"
                className="contact-detail-link"
              >
                santhiyakanniyappan2004@gmail.com
              </a>
            </div>
          </div>

          <div className="social-links">
            <a
              href="https://www.linkedin.com/in/santhiya-kanniyappan-b18077286/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/santhiyaer"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <FaGithub />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

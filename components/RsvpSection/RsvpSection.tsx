"use client";

import { useState, useRef } from "react";
import "./rsvp.css";
import { clickrsvp } from "@/app/actions/rsvp";
import { useToast } from "@/app/providers/toast-provider";

export default function RsvpSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const { showToast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    
    if (!email || !email.includes("@")) {
      showToast("Please enter a valid email address", "error");
      setIsSubmitting(false);
      return;
    }
    
    try {
      await clickrsvp(formData);
      showToast("thanks for connecting!", "success");
      if (formRef.current) {
        formRef.current.reset();
      }
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : "Failed to submit",
        "error"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="rsvp-section">
      <div className="rsvp-container">
        <form ref={formRef} onSubmit={handleSubmit}>
          <div className="rsvp-input-row">
            <div className="input-wrapper">
              <span className="mail-icon">✉</span>
              <input
                type="email"
                name="email"
                required
                placeholder="Enter your work email to confirm your attendance"
                disabled={isSubmitting}
              />
            </div>
            <button type="submit" disabled={isSubmitting} className="rsvp-btn">
              {isSubmitting ? (
                <>
                  <span className="processing-dots">
                    <span>.</span>
                    <span>.</span>
                    <span>.</span>
                  </span>
                  Please wait
                </>
              ) : (
                "RSVP Now"
              )}
            </button>
          </div>
        </form>

        <p className="rsvp-paragraph">
          AI is accelerating change across every operational layer. Roles are
          shifting. Leadership models are collapsing and reforming. Frontline and
          mid-level managers will soon lead teams of people and intelligent agents.
        </p>

        <p className="rsvp-paragraph">
          But even the most advanced enterprises are asking the same question:
        </p>

        <h2 className="rsvp-highlight">
          Which capabilities will matter most,
          <br />
          and how do we build them at scale?
        </h2>

        <p className="rsvp-paragraph">
          This invite-only roundtable gathers CHROs, CLOs, and enterprise workforce
          leaders for a candid, senior-level discussion on what's coming next.
        </p>
      </div>
    </section>
  );
}
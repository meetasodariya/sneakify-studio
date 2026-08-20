"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";
import styles from "./contact.module.css";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className={styles.page}>
      <div className={styles.heroSection}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>Get in Touch</span>
          <h1 className={styles.heroTitle}>
            We'd Love to Hear <span className={styles.accent}>From You</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Have questions about custom orders, corporate collaborations, or order tracking? Drop us a line.
          </p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.contactLayout}>
          {/* Info Side */}
          <div className={styles.infoCards}>
            <div className={styles.infoCard}>
              <Mail className={styles.infoIcon} />
              <div>
                <h3>Email Us</h3>
                <p>support@sneakify.studio</p>
                <p>custom@sneakify.studio</p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <Phone className={styles.infoIcon} />
              <div>
                <h3>Call Us</h3>
                <p>+91 (800) 123-4567</p>
                <p>Mon - Sat, 9am - 7pm IST</p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <MapPin className={styles.infoIcon} />
              <div>
                <h3>Studio HQ</h3>
                <p>Sneakify Flagship Studio</p>
                <p>Indiranagar 100ft Rd, Bengaluru, KA 560038</p>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className={styles.formCard}>
            {submitted ? (
              <div className={styles.submittedMsg}>
                <MessageSquare size={48} className={styles.submittedIcon} />
                <h2>Message Sent!</h2>
                <p>Thank you for reaching out. Our team will respond within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form}>
                <h2>Send a Message</h2>
                <div className={styles.inputGroup}>
                  <label>Your Name</label>
                  <input type="text" placeholder="John Doe" required />
                </div>

                <div className={styles.inputGroup}>
                  <label>Email Address</label>
                  <input type="email" placeholder="john@example.com" required />
                </div>

                <div className={styles.inputGroup}>
                  <label>Subject</label>
                  <input type="text" placeholder="Custom order inquiry" required />
                </div>

                <div className={styles.inputGroup}>
                  <label>Message</label>
                  <textarea rows={5} placeholder="Tell us how we can help..." required />
                </div>

                <button type="submit" className={styles.submitBtn}>
                  <span>Send Message</span>
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

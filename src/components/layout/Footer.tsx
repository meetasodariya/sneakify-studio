"use client";

import Link from "next/link";
import {
  Palette,
  Share2,
  Globe,
  Send,
  MessageCircle,
  Mail,
  ArrowRight,
} from "lucide-react";
import styles from "./Footer.module.css";

const footerLinks = {
  shop: [
    { label: "All Collections", href: "/categories" },
    { label: "Customize", href: "/customize" },
    { label: "Bestsellers", href: "/categories?sort=popular" },
    { label: "New Arrivals", href: "/categories?sort=new" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
  ],
  support: [
    { label: "Help Center", href: "#" },
    { label: "Shipping", href: "#" },
    { label: "Returns", href: "#" },
    { label: "Size Guide", href: "#" },
  ],
};

const socials = [
  { icon: Share2, href: "#", label: "Instagram" },
  { icon: Globe, href: "#", label: "Website" },
  { icon: Send, href: "#", label: "Twitter" },
  { icon: MessageCircle, href: "#", label: "Community" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* Top Section */}
        <div className={styles.topSection}>
          {/* Brand Column */}
          <div className={styles.brandColumn}>
            <Link href="/" className={styles.logo}>
              <Palette className={styles.logoIcon} />
              <span className={styles.logoText}>SNEAKIFY</span>
              <span className={styles.logoDot}>.</span>
            </Link>
            <p className={styles.brandDescription}>
              Design your sole, define your style. Premium sneaker
              customization for those who dare to be different.
            </p>
            <div className={styles.socials}>
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className={styles.socialLink}
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className={styles.linksGrid}>
            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Shop</h4>
              {footerLinks.shop.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={styles.link}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Company</h4>
              {footerLinks.company.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={styles.link}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className={styles.linkColumn}>
              <h4 className={styles.columnTitle}>Support</h4>
              {footerLinks.support.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={styles.link}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className={styles.newsletterColumn}>
            <h4 className={styles.columnTitle}>Stay Updated</h4>
            <p className={styles.newsletterText}>
              Get early access to new drops and exclusive customization
              options.
            </p>
            <form
              className={styles.newsletterForm}
              onSubmit={(e) => e.preventDefault()}
            >
              <div className={styles.inputWrapper}>
                <Mail size={16} className={styles.inputIcon} />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className={styles.input}
                />
              </div>
              <button type="submit" className={styles.submitBtn}>
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Bottom */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Sneakify. All rights reserved.
          </p>
          <div className={styles.bottomLinks}>
            <a href="#" className={styles.bottomLink}>
              Privacy Policy
            </a>
            <a href="#" className={styles.bottomLink}>
              Terms of Service
            </a>
            <a href="#" className={styles.bottomLink}>
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

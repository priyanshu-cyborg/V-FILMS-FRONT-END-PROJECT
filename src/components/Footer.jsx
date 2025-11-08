import React, { useState } from "react";

const SOCIAL = {
  youtube: "https://www.youtube.com/@VFilmsOfficial",
  instagram: "https://www.instagram.com/vfilms_official",
  linkedin: "https://www.linkedin.com/company/ez-works/",
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const year = new Date().getFullYear();

  const handleSubscribe = (e) => {
    e.preventDefault();
    const val = email.trim();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(val)) {
      setMessage("⚠️ Please enter a valid email.");
      return;
    }
    setMessage("✅ Thanks — you'll hear from us soon!");
    setEmail("");
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <footer className="bg-[#f8ede8] text-[#1a1a1a]">
      {/* Top Border Line */}
      <div className="w-full h-1 bg-[#e76a2d]" />

      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white rounded-md flex items-center justify-center shadow">
              <span className="text-2xl font-serif text-[#e76a2d]">V</span>
            </div>
            <h3 className="text-xl font-semibold font-serif">V Films</h3>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed">
            Varnas Films crafts cinematic stories and studio experiences — from
            idea to screen.
          </p>

          <div className="flex gap-3 mt-4">
            <a href={SOCIAL.youtube} target="_blank" rel="noreferrer" aria-label="YouTube">
              <svg className="w-6 h-6 text-[#e76a2d]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23 7.1a3 3 0 00-2.1-2.1C19.6 4 12 4 12 4s-7.6 0-8.9.9A3 3 0 001 7.1C0 8.4 0 12 0 12s0 3.6 1 4.9a3 3 0 002.1 2.1C4.4 20 12 20 12 20s7.6 0 8.9-.9a3 3 0 002.1-2.1C24 15.6 24 12 24 12s0-3.6-1-4.9zM9.8 15.2V8.8l6.2 3.2-6.2 3.2z" />
              </svg>
            </a>
            <a href={SOCIAL.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg className="w-6 h-6 text-[#e76a2d]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 5.8a4.2 4.2 0 100 8.4 4.2 4.2 0 000-8.4zm6.3-.8a1 1 0 11-2 0 1 1 0 012 0z" />
              </svg>
            </a>
            <a href={SOCIAL.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg className="w-6 h-6 text-[#e76a2d]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.8 0-5 2.2-5 5v14c0 2.8 2.2 5 5 5h14c2.8 0 5-2.2 5-5v-14c0-2.8-2.2-5-5-5zm-11.2 20h-2.8v-9h2.8v9zm-1.4-10.3c-.9 0-1.6-.7-1.6-1.6 0-.9.7-1.6 1.6-1.6s1.6.7 1.6 1.6c0 .9-.7 1.6-1.6 1.6zm12.6 10.3h-2.8v-4.8c0-1.1 0-2.5-1.5-2.5-1.5 0-1.8 1.2-1.8 2.4v4.9h-2.8v-9h2.7v1.2h.1c.4-.7 1.4-1.4 2.9-1.4 3.1 0 3.7 2 3.7 4.6v4.6z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-lg font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-700">
            {["About", "Gallery", "Studio", "Stats", "Contact"].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} className="hover:text-[#e76a2d]">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold mb-3">Contact</h4>
          <p className="text-sm text-gray-700">Kasra No. 903, Sector 62, Gurugram, Haryana 122413</p>
          <p className="text-sm mt-2">
            📞 <a href="tel:+911234567890" className="hover:text-[#e76a2d]">+91 12345 67890</a>
          </p>
          <p className="text-sm mt-1">
            ✉️ <a href="mailto:hello@vfilms.com" className="hover:text-[#e76a2d]">hello@vfilms.com</a>
          </p>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-lg font-semibold mb-3">Newsletter</h4>
          <p className="text-sm text-gray-700 mb-2">
            Subscribe for updates and behind-the-scenes news.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
            <input
              type="email"
              value={email}
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
              className="px-3 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-[#e76a2d] outline-none"
              required
            />
            <button
              type="submit"
              className="px-3 py-2 bg-[#e76a2d] text-white text-sm rounded-md hover:opacity-90 transition"
            >
              Subscribe
            </button>
            {message && <p className="text-xs text-gray-600 mt-1">{message}</p>}
          </form>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-[#e0c8bb] py-4 text-center text-sm text-gray-700">
        © {year} V Films — All Rights Reserved.
      </div>
    </footer>
  );
}

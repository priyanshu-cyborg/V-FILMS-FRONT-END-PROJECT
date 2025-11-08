import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "name") {
      setForm((p) => ({ ...p, [name]: value.replace(/[^a-zA-Z\s]/g, "") }));
    } else if (name === "phone") {
      setForm((p) => ({ ...p, [name]: value.replace(/[^0-9]/g, "") }));
    } else {
      setForm((p) => ({ ...p, [name]: value }));
    }
    setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!emailRegex.test(form.email.trim())) e.email = "Enter a valid email";
    if (!form.phone.trim()) e.phone = "Phone is required";
    if (!form.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) {
      setStatus("⚠️ Please fix the errors above.");
      setToast({ type: "error", text: "Please fix the form errors" });
      return;
    }

    setLoading(true);
    setStatus("");
    try {
      const res = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("Form Submitted");
        setToast({ type: "success", text: "Form Submitted" });
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("❌ Failed to send");
        setToast({ type: "error", text: "Failed to send" });
      }
    } catch {
      setStatus("❌ Failed to send");
      setToast({ type: "error", text: "Network error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-[#fdf7f4] text-[#1a1a1a]">
      <motion.div
        className="max-w-2xl mx-auto px-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-serif font-semibold text-center mb-10 text-[#2b2b2b]">
          Get in Touch with{" "}
          <span className="text-[#e76a2d] border-b-2 border-[#e76a2d]">V Films</span>
        </h2>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl p-6 md:p-8 shadow-lg space-y-4"
          noValidate
        >
          <div>
            <label className="text-sm font-medium text-gray-700">Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              className={`mt-1 w-full px-4 py-2 rounded-md border ${
                errors.name ? "border-red-400" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-[#e76a2d]`}
            />
            {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              className={`mt-1 w-full px-4 py-2 rounded-md border ${
                errors.email ? "border-red-400" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-[#e76a2d]`}
            />
            {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Your phone number"
              value={form.phone}
              onChange={handleChange}
              className={`mt-1 w-full px-4 py-2 rounded-md border ${
                errors.phone ? "border-red-400" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-[#e76a2d]`}
            />
            {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Message</label>
            <textarea
              name="message"
              rows="4"
              placeholder="Write your message here..."
              value={form.message}
              onChange={handleChange}
              className={`mt-1 w-full px-4 py-2 rounded-md border ${
                errors.message ? "border-red-400" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-[#e76a2d]`}
            ></textarea>
            {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
          </div>

          {status && <p className="text-sm text-gray-600 italic">{status}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 bg-[#e76a2d] text-white font-semibold rounded-md shadow-md hover:brightness-105 transition disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </motion.div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`fixed top-6 right-6 z-[9999] px-4 py-3 rounded-md shadow-lg ${
              toast.type === "success" ? "bg-green-600 text-white" : "bg-red-600 text-white"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <strong>{toast.type === "success" ? "Success" : "Error"}:</strong> {toast.text}
              </div>
              <button onClick={() => setToast(null)} className="ml-2">✕</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

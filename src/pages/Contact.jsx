/* eslint-disable no-undef */
import React, { useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    number: "",
    generator: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const generators = [
    "Silent 25 kVA – Weddings & Events",
    "Heavy-Duty 125 kVA – Construction",
    "Compact 15 kVA – Shops",
    "Portable 40 kVA – Film Shoots",
    "Emergency 60 kVA – Hospitals",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setStatus("");

    // Your actual EmailJS values here
    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    const templateParams = {
      from_name: formData.name,
      from_number: formData.number,
      generator_choice: formData.generator,
      message: formData.message,
      time: new Date().toLocaleString(),
    };

    emailjs
      .send(serviceID, templateID, templateParams, publicKey)
      .then(() => {
        setStatus("Message sent successfully!");
        setFormData({ name: "", number: "", generator: "", message: "" });
        setSending(false);
      })
      .catch((error) => {
        console.error("Email send error:", error);
        setStatus("Failed to send. Please try again.");
        setSending(false);
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 text-black">
      <form
        onSubmit={handleSubmit}
        className="bg-white/50 p-6 rounded-lg shadow-md w-full max-w-lg space-y-5"
      >
        <h2 className="text-2xl font-bold text-center text-primary">
          Contact Us
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          value={formData.name}
          onChange={handleChange}
          className="w-full p-3 border rounded-md"
        />

        <input
          type="tel"
          name="number"
          placeholder="Mobile Number"
          required
          value={formData.number}
          onChange={handleChange}
          className="w-full p-3 border rounded-md"
        />

        <select
          name="generator"
          required
          value={formData.generator}
          onChange={handleChange}
          className="w-full p-3 border rounded-md"
        >
          <option value="">Select Generator Type & Range</option>
          {generators.map((gen, index) => (
            <option key={index} value={gen}>
              {gen}
            </option>
          ))}
        </select>

        <textarea
          name="message"
          placeholder="Type your message here..."
          rows="4"
          value={formData.message}
          onChange={handleChange}
          className="w-full p-3 border rounded-md"
        />

        <button
          type="submit"
          disabled={sending}
          className={`w-full py-2 rounded transition ${
            sending
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          {sending ? "Sending..." : "Send Request"}
        </button>

        {status && (
          <p
            className={`text-center text-sm font-medium ${
              status.includes("successfully")
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {status}
          </p>
        )}
      </form>
    </div>
  );
}

export default Contact;

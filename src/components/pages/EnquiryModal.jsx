import { useState } from "react";
import { trackClick } from "../../utils/analytics";

export default function EnquiryModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    course: "",
    email: "",
  });

  // Submit handler with Google Calendar redirect
  const handleSubmit = (e) => {
    e.preventDefault();
    trackClick("Book My Demo - " + formData.course, "Enquiry Form");
    window.open("https://calendar.app.google/nUtjT7z2F4t39rSWA", "_blank");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="z-[999] fixed inset-0 flex justify-center items-center bg-black/60 backdrop-blur-sm px-4">
      {/* Modal Box */}
      <div className="relative bg-background-light shadow-2xl p-8 rounded-2xl w-full max-w-lg animate-fadeIn">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="top-4 right-4 absolute text-text-muted hover:text-black text-xl"
        >
          ✕
        </button>

        <h2 className="mb-2 font-bold text-3xl text-center">
          Book Free Demo Class
        </h2>
        <p className="mb-6 text-text-muted text-center">
          Fill in your details and our team will contact you.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="p-3 border border-primary-200 rounded-lg outline-none focus:ring-[#665D1E] focus:ring-2 w-full"
          />
          <input
            type="tel"
            placeholder="WhatsApp Number *"
            required
            value={formData.whatsapp}
            onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
            className="p-3 border border-primary-200 rounded-lg outline-none focus:ring-[#665D1E] focus:ring-2 w-full"
          />
          <select
            required
            value={formData.course}
            onChange={(e) => setFormData({ ...formData, course: e.target.value })}
            className="p-3 border border-primary-200 rounded-lg outline-none focus:ring-[#665D1E] focus:ring-2 w-full"
          >
            <option value="">Select Course</option>
            <option>UI/UX Design</option>
            <option>Animation & VFX</option>
            <option>2D Animation</option>
            <option>3D Animation</option>
            <option>Film Making</option>
            <option>Photography</option>
            <option>Graphic Design</option>
            <option>Interior Design (BID)</option>
            <option>Digital Marketing</option>
            <option>Web Development</option>
            <option>Game Development</option>
            <option>Artificial Intelligence (AI)</option>
          </select>
          <input
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="p-3 border border-primary-200 rounded-lg outline-none focus:ring-[#665D1E] focus:ring-2 w-full"
          />
          <button
            type="submit"
            className="bg-[#665D1E] py-3 rounded-lg w-full font-bold text-black hover:scale-[1.02] transition"
          >
            Book My Demo
          </button>
        </form>
      </div>
    </div>
  );
}
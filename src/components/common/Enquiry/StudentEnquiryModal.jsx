// frontend/src/components/common/Enquiry/StudentEnquiryModal.jsx
import { useState, useEffect } from "react";
import StudentEnquiryForm from "./StudentEnquiryForm";
import { requestBrochureOTP, verifyBrochureOTP } from "../../../../services/contactService";

const showToast = (message, type = "info") => {
  if (type === "error") {
    alert("⚠ " + message);
  }
};

export default function StudentEnquiryModal({ open, onClose, initialIntent }) {
  const [mode, setMode] = useState("enquiry");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [brochureRecordId, setBrochureRecordId] = useState(null);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  useEffect(() => {
    if (initialIntent?.type === "brochure") {
      setMode("brochure-otp");
    } else {
      setMode("enquiry");
    }
  }, [initialIntent]);

  useEffect(() => {
    if (!open) {
      const timer = setTimeout(() => {
        setMode("enquiry");
        setPhone("");
        setOtp("");
        setCountdown(0);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleSendOTP = async (e) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      showToast("Please enter a valid 10-digit phone number", "error");
      return;
    }
    setLoading(true);
    try {
      const response = await requestBrochureOTP({
        name: name || "Student",
        phone: cleanPhone,
        course_interest: course || "general",
      });
      // Always go to OTP screen on 200 response
      setBrochureRecordId(response?.data?.brochure_record_id || response?.brochure_record_id || response?.id);
      setMode("brochure-otp-verify");
      setCountdown(30);
    } catch (error) {
      console.error("OTP Error:", error);
      showToast(error?.response?.data?.message || "Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    if (otp.length !== 6) {
      showToast("Please enter the complete 6-digit OTP", "error");
      return;
    }
    setLoading(true);
    try {
      const response = await verifyBrochureOTP({
        brochure_record_id: brochureRecordId,
        otp,
      });
      if (response?.success || response?.status === "success") {
        setMode("brochure-success");
        setTimeout(() => onClose?.(), 2500);
      } else {
        showToast(response?.message || "Invalid OTP", "error");
      }
    } catch (error) {
      console.error("Verify Error:", error);
      showToast(error?.response?.data?.message || "Invalid OTP", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (countdown > 0) return;
    setLoading(true);
    try {
      const response = await requestBrochureOTP({
        name: name || "Student",
        phone: phone.replace(/\D/g, ""),
        course_interest: course || "general",
      });
      if (response?.success || response?.status === "success") {
        setBrochureRecordId(response?.data?.brochure_record_id || response?.brochure_record_id);
      }
      if (response?.success || response?.status === "success") {
        setCountdown(30);
      }
    } catch {
      showToast("Failed to resend OTP", "error");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="z-50 fixed inset-0 flex justify-center items-end md:items-center bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="relative bg-[#001E31] shadow-2xl p-6 md:rounded-2xl rounded-t-2xl w-full max-w-md animate-slide-up">
        {/* Close Button */}
        <button
          onClick={() => {
            onClose?.();
            setTimeout(() => setMode("enquiry"), 300);
          }}
          className="top-3 right-4 absolute text-white/70 hover:text-white text-xl"
        >
          ✕
        </button>

        {/* MODE: General Enquiry */}
        {mode === "enquiry" && (
          <>
            <h3 className="mb-4 font-bold text-[#1A6FD8] text-xl">
              Student Enquiry
            </h3>
            <StudentEnquiryForm onSuccess={onClose} />
          </>
        )}

        {/* MODE: Brochure - Phone Input */}
        {mode === "brochure-otp" && (
          <>
            <h3 className="mb-2 font-bold text-[#1A6FD8] text-xl">
              Download Brochure
            </h3>
            <p className="mb-6 text-gray-300 text-sm">
              Enter your WhatsApp number to receive our course brochure instantly!
            </p>
            <form onSubmit={handleSendOTP} className="space-y-4">
              <div>
                <label className="block mb-2 font-medium text-gray-300 text-sm">
                  Your Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  className="bg-[#2a2a2a] px-4 py-3 border border-gray-600 focus:border-transparent rounded-lg focus:ring-[#1A6FD8] focus:ring-2 w-full text-white placeholder-gray-400"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 font-medium text-gray-300 text-sm">
                  Course Interest
                </label>
                <select
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  className="bg-[#2a2a2a] px-4 py-3 border border-gray-600 focus:border-transparent rounded-lg focus:ring-[#1A6FD8] focus:ring-2 w-full text-white"
                >
                  <option value="">Select a course (optional)</option>
                  <option value="ui-ux">UI/UX Design</option>
                  <option value="animation-vfx">Animation & VFX</option>
                  <option value="interior-design">Interior Design (BID)</option>
                  <option value="digital-marketing">Digital Marketing</option>
                </select>
              </div>
              <div>
                <label className="block mb-2 font-medium text-gray-300 text-sm">
                  WhatsApp Number <span className="text-red-400">*</span>
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 00000 00000"
                  className="bg-[#2a2a2a] px-4 py-3 border border-gray-600 focus:border-transparent rounded-lg focus:ring-[#1A6FD8] focus:ring-2 w-full text-white placeholder-gray-400"
                  required
                  inputMode="tel"
                />
                <p className="mt-2 text-text-muted text-xs">
                  🔐 We'll send an OTP to verify your number
                </p>
              </div>
              <button
                type="submit"
                disabled={loading || phone.replace(/\D/g, "").length < 10}
                className="bg-[#1A6FD8] hover:bg-[#1557B0] disabled:opacity-50 py-3 rounded-lg w-full font-bold text-black transition-all disabled:cursor-not-allowed"
              >
                {loading ? "Sending OTP..." : "Send OTP"}
              </button>
            </form>
          </>
        )}

        {/* MODE: Brochure - OTP Verification */}
        {mode === "brochure-otp-verify" && (
          <>
            <h3 className="mb-2 font-bold text-[#1A6FD8] text-xl">
              Verify OTP
            </h3>
            <p className="mb-6 text-gray-300 text-sm">
              Enter the 6-digit OTP sent to your WhatsApp
            </p>
            <form onSubmit={handleVerifyOTP} className="space-y-4">
              <div>
                <label className="block mb-2 font-medium text-gray-300 text-sm">
                  OTP <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  placeholder="123456"
                  className="bg-[#2a2a2a] px-4 py-3 border border-gray-600 focus:border-transparent rounded-lg focus:ring-[#1A6FD8] focus:ring-2 w-full font-mono text-white text-2xl text-center tracking-widest"
                  required
                  maxLength="6"
                  autoFocus
                  inputMode="numeric"
                />
              </div>
              <button
                type="submit"
                disabled={loading || otp.length !== 6}
                className="bg-[#1A6FD8] hover:bg-[#1557B0] disabled:opacity-50 py-3 rounded-lg w-full font-bold text-black transition-all disabled:cursor-not-allowed"
              >
                {loading ? "Verifying..." : "Verify & Download"}
              </button>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleResendOTP}
                  disabled={loading || countdown > 0}
                  className={`w-full font-semibold text-sm ${
                    countdown > 0 ? 'text-text-muted cursor-not-allowed' : 'text-[#1A6FD8] hover:text-[#1557B0]'
                  }`}
                >
                  {countdown > 0 ? `Resend in ${countdown}s` : "Resend OTP"}
                </button>
                <button
                  type="button"
                  onClick={() => setMode("brochure-otp")}
                  className="w-full text-text-muted hover:text-gray-200 text-sm"
                >
                  ✎ Change Number
                </button>
              </div>
            </form>
          </>
        )}

        {/* MODE: Brochure - Success */}
        {mode === "brochure-success" && (
          <div className="py-8 text-center">
            <div className="mb-4 text-6xl animate-bounce">✅</div>
            <h4 className="mb-2 font-bold text-white text-xl">
              Brochure Sent!
            </h4>
            <p className="text-gray-300">
              Check your WhatsApp for the PDF brochure.
            </p>
            <p className="mt-4 text-text-muted text-xs">
              Closing in a moment...
            </p>
          </div>
        )}

        {/* Security Badge */}
        <div className="mt-6 pt-4 border-gray-700 border-t text-center">
          <p className="text-text-muted text-xs">
            🔒 Your information is secure and encrypted
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        .animate-slide-up { animation: slide-up 0.3s ease-out; }
      `}</style>
    </div>
  );
}
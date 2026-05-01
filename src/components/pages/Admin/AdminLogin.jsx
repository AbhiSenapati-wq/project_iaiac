// src/components/pages/Admin/AdminLogin.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail } from "lucide-react";
import DashboardLayout from "../../layout/DashboardLayout";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (localStorage.getItem("access_token")) navigate("/admin-dashboard");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API}/api/v1/auth/admin-login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok || data.status !== "success") {
        setError(data.message || "Invalid credentials");
        setLoading(false);
        return;
      }
      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("admin_user", JSON.stringify(data.user));
      navigate("/admin-dashboard");
    } catch {
      setError("Server error. Please try again.");
    }
    setLoading(false);
  };

  return (
    <DashboardLayout>
      <div className="flex justify-center items-center bg-[#F8F9FA] min-h-screen">
        <div className="flex shadow-xl border border-gray-200 rounded-xl w-full max-w-md overflow-hidden bg-white">
          <div className="flex flex-col justify-center p-8 sm:p-12 w-full">
            <div className="flex justify-center mb-6">
              <img 
                src="/assets/images/logo/logo-icon.png" 
                alt="IAIAC Logo"
                className="w-16 h-16 object-contain"
              />
            </div>
            
            <div className="mb-8 text-center">
              <div className="inline-block bg-yellow-100 mb-3 px-3 py-1 rounded-full font-semibold text-yellow-700 text-xs uppercase tracking-wider">
                System Administration
              </div>
              <h2 className="font-bold text-gray-900 text-2xl">Admin Sign In</h2>
              <p className="mt-2 text-gray-500 text-sm">Authorized access only for system administrators.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block mb-1.5 font-medium text-gray-700 text-xs uppercase tracking-wider">Email Address</label>
                <div className="relative">
                  <Mail className="top-3 left-3 absolute text-gray-400" size={18} />
                  <input
                    type="email"
                    placeholder="admin@iaiaclearning.org"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    className="border-gray-200 focus:border-gray-900 bg-gray-50 p-3 pl-10 border rounded-lg focus:ring-0 w-full text-gray-900 focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1.5 font-medium text-gray-700 text-xs uppercase tracking-wider">Security Password</label>
                <div className="relative">
                  <Lock className="top-3 left-3 absolute text-gray-400" size={18} />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    className="border-gray-200 focus:border-gray-900 bg-gray-50 p-3 pl-10 border rounded-lg focus:ring-0 w-full text-gray-900 focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 bg-red-50 p-3 border border-red-100 rounded-lg text-red-600 text-xs">
                  <span className="text-sm">⚠️</span> {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className={`bg-gray-900 py-3 rounded-lg w-full font-bold text-white transition-all duration-200 ${
                  loading ? "opacity-70 cursor-not-allowed" : "hover:bg-black active:transform active:scale-[0.98]"
                }`}
              >
                {loading ? "Authenticating..." : "Sign In to Console"}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-gray-100 text-center">
              <p className="text-gray-400 text-xs">
                © {new Date().getFullYear()} IAIAC Learning Systems. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}